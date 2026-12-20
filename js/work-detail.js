/**
 * BẢNG CHI TIẾT TÁC PHẨM — toàn màn hình, 3 vùng:
 *   [ Ảnh khắc in mộc bản ] [ Văn bản Hán Nôm ] [ Phiên âm quốc ngữ ]
 * - Rê chuột vào một chữ -> sáng chữ tương ứng ở cột bên kia; bấm -> tra hvdic.thivien.net.
 * - Chế độ CHỈNH SỬA (giáo viên): sửa / thêm / xoá từng chữ, từng dòng; thêm / xoá / sắp xếp ảnh;
 *   có Hoàn tác; chỉ lưu lên máy chủ khi bấm "Lưu thay đổi".
 *
 * Quy tắc ghép cặp: trong MỖI DÒNG, chữ Hán Nôm thứ k ứng với âm tiết quốc ngữ thứ k (bỏ qua dấu câu).
 *
 * Nguồn dữ liệu (ưu tiên từ cao xuống thấp):
 *   1. Bản giáo viên đã lưu (Firestore "WORK_TEXTS"; ảnh tải lên nằm ở các tài liệu "WORK_IMG_...")
 *   2. WORK_TEXTS_SEED (js/work-texts.js)
 *   3. parallelContent cũ trong js/data.js
 */
const HVDIC_URL = 'https://hvdic.thivien.net/whv/';
const HAN_CHAR_RE = /[\p{Script=Han}\p{Co}〇]/u;
const QN_WORD_RE = /[\p{L}\p{M}\p{N}]+/gu;
const WD_TEXT_FIELDS = ['han', 'quocNgu', 'vanBan', 'vanBanSgk', 'dichNghia', 'dichTho', 'giaiThich', 'chuGiai', 'chuThich', 'nguon'];
const WD_IMG_MAX_SIDE = 1400;       // px, ảnh tải lên được thu nhỏ về cạnh dài tối đa này
const WD_IMG_MAX_CHARS = 900000;    // giới hạn dung lượng 1 ảnh (Firestore: 1 MB / tài liệu)

function escHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

class WorkDetail {
  constructor() {
    this.texts = {};
        this.imageData = {};          // ref -> dataURL (ảnh giáo viên tải lên)
        this.pendingUploads = {};     // ref -> dataURL chưa lưu lên máy chủ
        this.currentWorkId = null;
    this.editMode = false;
    this.rawEditing = false;
    this.draft = null;
    this.undoStack = [];
    this.dirty = false;
    this.sel = null;              // {li, k}
    this.popMode = null;
    this.zoom = 100;
    this.loadTexts();
  }

  /* ================= DỮ LIỆU ================= */
  loadTexts() {
    (MEDIEVAL_DATA.works || []).forEach(w => {
      const lines = (w.parallelContent || []).filter(l => l.hanOriginal && l.sinoVietnamese);
      if (lines.length) {
        this.texts[w.id] = {
          han: lines.map(l => l.hanOriginal.split(/\s*\/\s*/).join('\n')).join('\n'),
          quocNgu: lines.map(l => l.sinoVietnamese.split(/\s*\/\s*/).join('\n')).join('\n'),
          dichNghia: lines.map(l => (l.translation || '').split(/\s*\/\s*/).join('\n')).join('\n')
        };
      }
    });
    if (typeof WORK_TEXTS_SEED !== 'undefined') {
      Object.keys(WORK_TEXTS_SEED).forEach(id => {
        this.texts[id] = JSON.parse(JSON.stringify(WORK_TEXTS_SEED[id]));
      });
    }
  }

  // Store gọi khi collection "workTexts" thay đổi (mỗi tác phẩm một tài liệu)
  setTexts(arr) {
    const next = {};
    (arr || []).forEach(item => {
      if (!item || !item.id) return;
      const o = {};
      WD_TEXT_FIELDS.forEach(f => { o[f] = typeof item[f] === 'string' ? item[f] : ''; });
      o.images = Array.isArray(item.images) ? item.images.map(im => ({ src: im.src || '', ref: im.ref || '', caption: im.caption || '' })) : [];
      if (typeof item.titleRow === 'boolean') o.titleRow = item.titleRow;
      if (typeof item.order === 'number') o.order = item.order;
      next[item.id] = o;
    });
    this.texts = next;
    this.glIndex = null;
    if (this.currentWorkId && !this.editMode && !this.rawEditing) this.render();
  }

  serialize(id, t) {
    t = t || this.texts[id] || {};
    const o = { id };
    WD_TEXT_FIELDS.forEach(f => { o[f] = t[f] || ''; });
    o.images = (t.images || []).map(im => ({ src: im.src || '', ref: im.ref || '', caption: im.caption || '' }));
    if (typeof t.titleRow === 'boolean') o.titleRow = t.titleRow;
    if (typeof t.order === 'number') o.order = t.order;
    return o;
  }

  async saveRecord(id, rec) {
    const cw = Store.canWrite(); if (!cw.ok) { alert(cw.why); return false; }
    const before = this.texts[id] || {};
    const newRefs = new Set((rec.images || []).filter(im => im.ref).map(im => im.ref));
    try {
      for (const ref of newRefs) {
        if (this.pendingUploads[ref]) { await Store.saveImage(ref, this.pendingUploads[ref]); delete this.pendingUploads[ref]; }
      }
      await Store.save('workTexts', this.serialize(id, rec));
      for (const im of (before.images || [])) { if (im.ref && !newRefs.has(im.ref)) await Store.removeImage(im.ref); }
      return true;
    } catch (e) {
      console.error(e);
      alert('Lưu không thành công: ' + (e.code === 'permission-denied' ? 'tài khoản không có quyền ghi (kiểm tra UID trong firestore.rules).' : e.message));
      return false;
    }
  }

  get(workId) { return this.texts[workId] || {}; }
  cur() { return this.editMode ? this.draft : this.get(this.currentWorkId); }
  static hasHanIn(t) { return !!((t.han || '').trim() && (t.quocNgu || '').trim()); }
  hasHan(workId) { return WorkDetail.hasHanIn(this.get(workId)); }

  imageSrc(im) {
    if (im.src) return im.src;
    if (!im.ref) return '';
    if (this.imageData[im.ref]) return this.imageData[im.ref];
    Store.watchImage(im.ref, (data) => {
      const first = !this.imageData[im.ref];
      this.imageData[im.ref] = data;
      if (first && this.currentWorkId) this.renderImages();
    });
    return this.imageData[im.ref] || '';
  }

  /* ================= CHÚ GIẢI (điển tích, điển cố, từ ngữ) ================= */
  glossOn() { return !this.editMode && typeof Gloss !== 'undefined'; }
  prepareGloss(t) {
    this.gl = [];
    this.glMap = new Map();
    this.glEntries = this.glossOn() ? Gloss.entriesFor(t) : [];
    this.glExtra = this.glossOn() ? Gloss.fromAllusionsDb().concat(window.Lexicon && this.currentWorkId ? Lexicon.glossFor(this.currentWorkId) : []) : [];
  }
  regGloss(e) {
    if (this.glMap.has(e)) return this.glMap.get(e);
    const id = this.gl.length; this.gl.push(e); this.glMap.set(e, id); return id;
  }
  glossText(text) {
    return this.glossOn() ? Gloss.markupText(text, this.glEntries, this.glExtra, e => this.regGloss(e)) : escHtml(text);
  }
  // các tác phẩm khác có cùng chú giải
  relatedWorks(e) {
    if (!this.glIndex) {
      this.glIndex = new Map();
      (MEDIEVAL_DATA.works || []).forEach(w => {
        const t = this.get(w.id);
        const keys = new Set(Gloss.entriesFor(t).map(x => x.key));
        const words = Gloss.words([t.quocNgu, t.vanBan, t.vanBanSgk, t.dichNghia, t.dichTho].filter(Boolean).join('\n')).map(x => x.n).join(' ');
        this.glIndex.set(w.id, { keys, words: ' ' + words + ' ' });
      });
    }
    const out = [];
    this.glIndex.forEach((v, id) => {
      if (id === this.currentWorkId) return;
      if (v.keys.has(e.key) || (e.toks.length >= 2 && v.words.includes(' ' + e.key + ' '))) out.push(id);
    });
    return out;
  }

  /* ================= TÁCH CHỮ ================= */
  static splitLines(text) {
    return String(text || '').replace(/\r/g, '').split('\n').map(l => l.trim()).filter(l => l.length);
  }
  static hanTokens(line) { return Array.from(line).filter(ch => HAN_CHAR_RE.test(ch)); }
  static qnTokens(line) { return line.match(QN_WORD_RE) || []; }
  static checkAlignment(han, quocNgu) {
    const H = WorkDetail.splitLines(han), Q = WorkDetail.splitLines(quocNgu);
    const issues = [];
    if (!H.length && !Q.length) return issues;
    if (H.length !== Q.length) issues.push(`Số dòng khác nhau: Hán Nôm ${H.length} dòng, quốc ngữ ${Q.length} dòng.`);
    for (let i = 0; i < Math.min(H.length, Q.length); i++) {
      const h = WorkDetail.hanTokens(H[i]).length, q = WorkDetail.qnTokens(Q[i]).length;
      if (h !== q) issues.push(`Dòng ${i + 1}: ${h} chữ Hán Nôm ↔ ${q} chữ quốc ngữ.`);
    }
    return issues;
  }
  // vị trí (trong Array.from(line)) của chữ Hán thứ k
  static hanPos(arr, k) {
    let n = -1;
    for (let i = 0; i < arr.length; i++) if (HAN_CHAR_RE.test(arr[i]) && ++n === k) return i;
    return -1;
  }
  // khoảng [start,end) của âm tiết quốc ngữ thứ k
  static qnSpan(line, k) {
    let m, n = -1;
    const re = new RegExp(QN_WORD_RE.source, 'gu');
    while ((m = re.exec(line)) !== null) if (++n === k) return { start: m.index, end: m.index + m[0].length, word: m[0] };
    return null;
  }

  /* ================= HIỂN THỊ ================= */
  renderHanLine(line, li, pairCount, marks) {
    let k = 0;
    return Array.from(line).map(ch => {
      if (!HAN_CHAR_RE.test(ch)) return escHtml(ch);
      const idx = k++;
      const g = marks && idx < pairCount && marks[idx] && marks[idx].dien ? marks[idx] : null;   // cột Hán Nôm: chỉ tô điển tích, điển cố
      const cls = 'wd-han-ch' + (idx < pairCount ? '' : ' wd-unpaired') + (this.isSel(li, idx) ? ' wd-sel' : '') + (g ? ` g-term ${g.cls}` : '');
      return `<a class="${cls}" data-k="${li}-${idx}"${g ? ` data-g="${g.id}"` : ''} href="${HVDIC_URL}${encodeURIComponent(ch)}" target="_blank" rel="noopener" title="Tra chữ ${escHtml(ch)} trên hvdic.thivien.net">${escHtml(ch)}</a>`;
    }).join('');
  }

  renderQnLine(line, li, hanChars, marks) {
    let out = '', last = 0, k = 0, m;
    const re = new RegExp(QN_WORD_RE.source, 'gu');
    while ((m = re.exec(line)) !== null) {
      out += escHtml(line.slice(last, m.index));
      const idx = k++;
      const ch = hanChars[idx];
      const sel = this.isSel(li, idx) ? ' wd-sel' : '';
      const g = marks ? marks[idx] : null;
      const gc = g ? ` g-term ${g.cls}` : '', ga = g ? ` data-g="${g.id}"` : '';
      if (ch) {
        out += `<a class="wd-qn-w${sel}${gc}" data-k="${li}-${idx}"${ga} href="${HVDIC_URL}${encodeURIComponent(ch)}" target="_blank" rel="noopener"${g ? '' : ` title="${escHtml(m[0])} — ${escHtml(ch)}"`}>${escHtml(m[0])}</a>`;
      } else {
        out += this.editMode
          ? `<a class="wd-qn-w wd-unpaired${sel}" data-k="${li}-${idx}" href="#">${escHtml(m[0])}</a>`
          : `<span class="wd-qn-w wd-unpaired${gc}"${ga}${g ? ' tabindex="0"' : ''}>${escHtml(m[0])}</span>`;
      }
      if (g && g.last && g.dien) out += `<sup class="g-i" data-g="${g.id}" aria-hidden="true">i</sup>`;
      last = m.index + m[0].length;
    }
    return out + escHtml(line.slice(last));
  }

  isSel(li, k) { return !!(this.editMode && this.sel && this.sel.li === li && this.sel.k === k); }

  renderParallel(t) {
    const H = WorkDetail.splitLines(t.han), Q = WorkDetail.splitLines(t.quocNgu);
    const n = Math.max(H.length, Q.length);
    // Dịch nghĩa: nếu số dòng khớp (thường ít hơn 1 dòng vì không dịch nhan đề) thì đặt ngang hàng từng câu,
    // không khớp thì hiển thị thành một cột liền mạch bên phải.
    const D = WorkDetail.splitLines((t.dichNghia || '').trim() ? t.dichNghia : (WorkDetail.hasHanIn(t) ? '' : t.vanBan));
    const hasTitle = t.titleRow !== false && n > 0;
    let dOff = null;
    if (D.length && D.length === n - (hasTitle ? 1 : 0)) dOff = hasTitle ? 1 : 0;
    else if (D.length && D.length === n) dOff = 0;
    const perRow = dOff !== null;
    let rows = '';
    for (let i = 0; i < n; i++) {
      const hLine = H[i] || '', qLine = Q[i] || '';
      const hanChars = WorkDetail.hanTokens(hLine);
      const pairCount = Math.min(hanChars.length, WorkDetail.qnTokens(qLine).length);
      let marks = null;
      if (this.glossOn() && i > 0) {
        marks = [];
        Gloss.match(Gloss.words(qLine), this.glEntries, this.glExtra).forEach(sp => {
          const id = this.regGloss(sp.e);
          const cls = (GLOSS_TYPES[sp.e.type] || GLOSS_TYPES['Chú giải']).cls;
          for (let x = sp.a; x < sp.b; x++) marks[x] = { id, cls, dien: cls === 'g-dien', last: x === sp.b - 1 };
        });
      }
      const title = i === 0 && t.titleRow !== false ? ' wd-title-row' : '';
      const selLine = this.editMode && this.sel && this.sel.li === i ? ' wd-sel-line' : '';
      const dLine = perRow && i >= dOff ? D[i - dOff] : '';
      rows += `
        <div class="wd-row${title}${selLine}${perRow ? ' wd-row3' : ''}" data-line="${i}">
          <div class="wd-han">${this.renderHanLine(hLine, i, pairCount, marks) || '&nbsp;'}</div>
          <div class="wd-qn">${this.renderQnLine(qLine, i, this.editMode ? hanChars : hanChars.slice(0, pairCount), marks) || '&nbsp;'}</div>
          ${perRow ? `<div class="wd-dn">${dLine ? this.glossText(dLine) : '&nbsp;'}</div>` : ''}
        </div>`;
    }
    if (!n && this.editMode) {
      rows = `<div class="wd-empty-edit">Chưa có dòng nào. Bấm <b>Thêm dòng</b> trên thanh công cụ để bắt đầu.</div>`;
    }
    const issues = WorkDetail.checkAlignment(t.han, t.quocNgu);
    return `
      ${issues.length ? `<div class="wd-warn teacher-only-block"><i class="fa-solid fa-triangle-exclamation"></i> Chưa khớp chữ (chỉ giáo viên thấy):<ul>${issues.slice(0, 8).map(x => `<li>${escHtml(x)}</li>`).join('')}</ul></div>` : ''}
      <div class="wd-head-row wd-head3"><div>Văn bản Hán Nôm</div><div>Phiên âm quốc ngữ</div><div>Dịch nghĩa</div></div>
      ${perRow ? `<div class="wd-text">${rows}</div>` : `
      <div class="wd-par3">
        <div class="wd-text">${rows}</div>
        <div class="wd-dn-col">${D.length ? D.map(l => `<p>${this.glossText(l)}</p>`).join('')
          : `<p class="wd-muted wd-dn-empty"><i class="fa-solid fa-hourglass-half"></i> Dịch nghĩa đang được cập nhật.</p>`}</div>
      </div>`}
      ${this.editMode ? '' : `<p class="wd-hint"><i class="fa-solid fa-hand-pointer"></i> Rê chuột vào một chữ để thấy chữ tương ứng; bấm vào chữ để tra nghĩa trên hvdic.thivien.net.</p>`}
      ${this.glossLegend()}`;
  }

  // Tác phẩm chưa có văn bản Hán Nôm: giữ đúng bố cục 3 cột như Bình Ngô đại cáo,
  // văn bản tiếng Việt (bản dịch) nằm ở cột Dịch nghĩa.
  renderVietOnly(t) {
    const D = WorkDetail.splitLines((t.dichNghia || '').trim() ? t.dichNghia : t.vanBan);
    return `
      <div class="wd-head-row wd-head3"><div>Văn bản Hán Nôm</div><div>Phiên âm quốc ngữ</div><div>Dịch nghĩa</div></div>
      <div class="wd-par3">
        <div class="wd-han-pending"><i class="fa-solid fa-hourglass-half"></i> Văn bản Hán Nôm và phiên âm đang được cập nhật.</div>
        <div class="wd-dn-col">${D.map(l => `<p>${this.glossText(l)}</p>`).join('')}</div>
      </div>
      ${this.glossLegend()}`;
  }

  glossLegend() {
    if (!this.glossOn() || !this.gl.length) return '';
    const nd = this.gl.filter(e => (GLOSS_TYPES[e.type] || {}).cls === 'g-dien').length;
    return `<p class="wd-hint g-legend"><span class="g-term g-dien">Tô vàng</span><sup class="g-i">i</sup>: điển tích, điển cố (${nd}) &nbsp;·&nbsp; <span class="g-term g-tu">gạch chấm</span>: từ ngữ có chú giải (${this.gl.length - nd}). Rê chuột (hoặc chạm) vào để xem giải nghĩa.</p>`;
  }

  static block(title, text, open, cls = '', fmt) {
    const lines = WorkDetail.splitLines(text);
    if (!lines.length) return '';
    return `<details class="wd-sec ${cls}"${open ? ' open' : ''}><summary>${title}</summary>${lines.map(l => `<p>${fmt ? fmt(l) : escHtml(l)}</p>`).join('')}</details>`;
  }

  renderGlossList() {
    if (!this.glossOn()) return '';
    const all = this.glEntries.slice();
    const used = new Set(this.gl);
    this.gl.forEach(e => { if (!all.includes(e)) all.push(e); });
    if (!all.length) return '';
    const dien = all.filter(e => (GLOSS_TYPES[e.type] || {}).cls === 'g-dien');
    const tu = all.filter(e => (GLOSS_TYPES[e.type] || {}).cls !== 'g-dien');
    const item = e => `<div class="wd-allusion"><b>${escHtml(e.term)}</b> <span class="g-badge ${GLOSS_TYPES[e.type].cls}">${escHtml(e.type)}</span>${used.has(e) ? '' : ' <span class="wd-muted">(không có trong văn bản đang hiển thị)</span>'}<p>${escHtml(e.meaning || '—')}</p></div>`;
    return `${dien.length ? `<details class="wd-sec" open><summary>Điển tích, điển cố (${dien.length})</summary>${dien.map(item).join('')}</details>` : ''}
      ${tu.length ? `<details class="wd-sec"><summary>Từ ngữ có chú giải (${tu.length})</summary>${tu.map(item).join('')}</details>` : ''}`;
  }

  renderAllusions(t) {
    const all = Object.assign({}, typeof ALLUSIONS_DB !== 'undefined' ? ALLUSIONS_DB : {});
    const hay = [t.quocNgu, t.vanBan, t.vanBanSgk, t.dichNghia, t.dichTho].join('\n').toLowerCase();
    const found = Object.values(all).filter(a => {
      if (!a || !a.term) return false;
      const raw = a.term.split('(')[0].trim().toLowerCase();
      return raw.length > 1 && hay.includes(raw);
    });
    if (!found.length) return '';
    return `<details class="wd-sec"><summary>Điển tích, điển cố (${found.length})</summary>${found.map(a => `
      <div class="wd-allusion"><b>${escHtml(a.term)}</b>${a.source ? ` <span class="wd-muted">— ${escHtml(a.source)}</span>` : ''}
      <p>${escHtml(a.meaning || '')}</p>${a.context ? `<p class="wd-muted">${escHtml(a.context)}</p>` : ''}</div>`).join('')}</details>`;
  }

  renderTextPane() {
    const t = this.cur();
    this.prepareGloss(t);
    let main;
    if (this.editMode || WorkDetail.hasHanIn(t)) main = this.renderParallel(t);
    else if ((t.vanBan || '').trim() || (t.dichNghia || '').trim()) main = this.renderVietOnly(t);
    else main = `<div class="wd-empty"><i class="fa-solid fa-hourglass-half"></i><p>Văn bản của tác phẩm này đang được cập nhật.</p></div>`;
    const extra = this.editMode ? '' : `
      ${WorkDetail.hasHanIn(t) ? WorkDetail.block('Văn bản theo SGK', t.vanBanSgk, false, 'wd-poem', l => this.glossText(l)) : ''}
      ${!WorkDetail.hasHanIn(t) && (t.dichNghia || '').trim() ? WorkDetail.block('Văn bản tiếng Việt', t.vanBan, false, '', l => this.glossText(l)) : ''}
      ${WorkDetail.block('Dịch thơ', t.dichTho, true, 'wd-poem', l => this.glossText(l))}
      ${WorkDetail.block('Giải thích từ ngữ', t.giaiThich, false)}
      ${this.renderGlossList()}
      ${WorkDetail.block('Chú thích', t.chuThich, false, 'wd-notes', l => escHtml(l.replace(/\[(Điển tích|Điển cố|Chú giải|Từ khó|Từ cổ)\]\s*/gi, '')))}
      ${(t.nguon || '').trim() ? `<p class="wd-source"><i class="fa-solid fa-book"></i> Nguồn: ${escHtml(t.nguon)}</p>` : ''}
      ${this.renderRelated()}`;
    return main + extra;
  }

  /* ================= TÁC PHẨM LIÊN QUAN (cùng tác giả / cùng thể loại / cùng chủ đề; trong và ngoài SGK) ================= */
  relatedGroups(work) {
    const all = (MEDIEVAL_DATA.works || []).filter(w => w.id !== work.id);
    const outAll = (window.HN_RELATED || []).slice().sort((a, b) => (a.order || 0) - (b.order || 0));
    const sgkKey = w => w.sgk ? (w.sgk.lop * 1e6 + (w.sgk.docThem ? 5e5 : 0) + (w.sgk.tap || 0) * 1e4 + (w.sgk.trang || 0)) : 9e9 + (w.order || 0);
    const sort = arr => arr.slice().sort((a, b) => sgkKey(a) - sgkKey(b));
    const themes = work.themes || [];
    const gg = window.GENRE_GROUPS || {};
    const pack = (lib, out) => { lib = sort(lib); return { inSgk: lib.filter(w => w.sgk && !w.extended), libOut: lib.filter(w => !w.sgk || w.extended), outside: out }; };
    const byTheme = x => (x.themes || []).some(t => themes.includes(t));
    return [
      Object.assign({ key: 'author', icon: 'fa-user-pen', title: 'Cùng tác giả', sub: work.authorName || '' },
        work.authorId ? pack(all.filter(w => w.authorId === work.authorId), outAll.filter(x => (x.authorIds || []).includes(work.authorId))) : pack([], [])),
      Object.assign({ key: 'genre', icon: 'fa-shapes', title: 'Cùng thể loại', sub: gg[work.genreGroup] || work.genre || '' },
        work.genreGroup ? pack(all.filter(w => w.genreGroup === work.genreGroup), outAll.filter(x => x.genreGroup === work.genreGroup)) : pack([], [])),
      Object.assign({ key: 'theme', icon: 'fa-tags', title: 'Cùng chủ đề', sub: themes.join(' · '), themes },
        themes.length ? pack(all.filter(byTheme), outAll.filter(byTheme)) : pack([], []))
    ].map(g => Object.assign(g, { total: g.inSgk.length + g.libOut.length + g.outside.length }));
  }

  renderRelated() {
    const work = (MEDIEVAL_DATA.works || []).find(w => w.id === this.currentWorkId);
    if (!work || this.editMode) return '';
    const groups = this.relatedGroups(work).filter(g => g.total);
    const lex = window.Lexicon ? Lexicon.forWork(work.id) : [];
    const teacher = !!window.isTeacher;
    if (!groups.length && !lex.length && !teacher) return '';
    const sharedTh = (x, g) => g.themes ? (x.themes || []).filter(t => g.themes.includes(t)) : [];
    const thLine = sh => sh.length ? `<small class="wd-rel-th"><i class="fa-solid fa-tag"></i> ${escHtml(sh.join(' · '))}</small>` : '';
    const chip = (w, g) => {
      const tag = w.extended ? '<span class="wd-rel-ext">Đủ văn bản</span>' : (w.sgk ? `<span class="wd-rel-sgk">Lớp ${escHtml(w.sgk.lop)}${w.sgk.docThem ? ' · đọc thêm' : ''}</span>` : '');
      return `<li><button onclick="workDetail.open('${escHtml(w.id)}')"><b>${escHtml(w.title)}</b>${tag}
        <small>${escHtml(w.authorName || '')}${w.genre ? ' · ' + escHtml(w.genre) : ''}</small>${thLine(sharedTh(w, g))}</button></li>`;
    };
    const outChip = (x, g) => `<li><button class="wd-rel-outbtn" onclick="workDetail.openOutside('${escHtml(x.id)}')"><b>${escHtml(x.title)}</b><span class="wd-rel-intro">Giới thiệu</span>
        <small>${escHtml(x.tacGia || '')}${x.theLoai ? ' · ' + escHtml(x.theLoai) : ''}</small>${thLine(sharedTh(x, g))}</button></li>`;
    const nIn = new Set(), nOut = new Set();
    groups.forEach(g => { g.inSgk.forEach(w => nIn.add(w.id)); g.libOut.concat(g.outside).forEach(w => nOut.add(w.id)); });
    return `
      <section class="wd-related" id="wd-related">
        <h3><i class="fa-solid fa-diagram-project"></i> Tác phẩm liên quan</h3>
        <p class="wd-muted">Mở rộng đọc hiểu theo tác giả, thể loại, chủ đề: <b>${nIn.size}</b> tác phẩm trong sách giáo khoa và <b>${nOut.size}</b> tác phẩm ngoài sách giáo khoa.
          Nhãn <span class="wd-rel-ext">Đủ văn bản</span> mở trang đầy đủ nguyên tác, phiên âm, dịch nghĩa, chú thích; nhãn <span class="wd-rel-intro">Giới thiệu</span> mở thẻ tóm tắt tác giả, thể loại, nội dung và giá trị.</p>
        ${teacher ? `<button class="btn btn-outline btn-sm wd-rel-add" onclick="Editor.open('relatedWorks')"><i class="fa-solid fa-plus"></i> Thêm tác phẩm ngoài SGK</button>` : ''}
        <div class="wd-rel-grid">${groups.map(g => `
          <div class="wd-rel-col"><h4><i class="fa-solid ${g.icon}"></i> ${g.title} <span>${g.total}</span></h4>
            ${g.sub ? `<p class="wd-rel-sub">${escHtml(g.sub)}</p>` : ''}
            <div class="wd-rel-lists">
              ${g.inSgk.length ? `<p class="wd-rel-part"><i class="fa-solid fa-book"></i> Trong sách giáo khoa · ${g.inSgk.length}</p><ul>${g.inSgk.map(w => chip(w, g)).join('')}</ul>` : ''}
              ${g.libOut.length + g.outside.length ? `<p class="wd-rel-part wd-rel-part-out"><i class="fa-solid fa-book-open-reader"></i> Ngoài sách giáo khoa · ${g.libOut.length + g.outside.length}</p>
                <ul>${g.libOut.map(w => chip(w, g)).join('')}${g.outside.map(x => outChip(x, g)).join('')}</ul>` : ''}
            </div></div>`).join('')}</div>
        ${lex.length ? `<div class="wd-rel-lex"><h4><i class="fa-solid fa-spell-check"></i> Mở rộng vốn từ: ${lex.length} từ ngữ của bài trong Hệ thống từ ngữ</h4>
          <div class="wd-lex-chips">${lex.slice(0, 40).map(x => `<button onclick="Lexicon.openEntry('${escHtml(x.id)}')">${escHtml(x.term)}</button>`).join('')}</div>
          <button class="btn btn-outline btn-sm" onclick="Lexicon.openForWork('${escHtml(work.id)}')"><i class="fa-solid fa-arrow-right"></i> Xem giải thích và câu ví dụ</button></div>` : ''}
      </section>`;
  }

  // Thẻ giới thiệu tác phẩm ngoài SGK (chưa có văn bản đầy đủ trong thư viện)
  openOutside(id) {
    const x = (window.HN_RELATED || []).find(o => o.id === id);
    if (!x) return;
    this.closeOutside();
    const work = (MEDIEVAL_DATA.works || []).find(w => w.id === this.currentWorkId);
    const gg = window.GENRE_GROUPS || {};
    const authorNames = (x.authorIds || []).map(a => ((MEDIEVAL_DATA.authors || []).find(o => o.id === a) || {}).name).filter(Boolean);
    const why = [];
    if (work) {
      if (work.authorId && (x.authorIds || []).includes(work.authorId)) why.push('cùng tác giả ' + (work.authorName || ''));
      if (work.genreGroup && x.genreGroup === work.genreGroup) why.push('cùng thể loại ' + (gg[x.genreGroup] || '').toLowerCase());
      const sh = (x.themes || []).filter(t => (work.themes || []).includes(t));
      if (sh.length) why.push('chung chủ đề ' + sh.join(', ').toLowerCase());
    }
    const lib = (MEDIEVAL_DATA.works || []).filter(w => w.id !== (work && work.id) && (
      (x.authorIds || []).includes(w.authorId) || (x.genreGroup && w.genreGroup === x.genreGroup) || (w.themes || []).some(t => (x.themes || []).includes(t))));
    const q = String(x.title || '').split(' (')[0];
    const link = (x.lienKet || '').trim() || ('https://vi.wikisource.org/w/index.php?search=' + encodeURIComponent(q) + '&ns0=1');
    const sid = escHtml(x.id);
    const box = document.createElement('div');
    box.id = 'wd-out'; box.className = 'wd-out-overlay';
    box.onclick = e => { if (e.target === box) this.closeOutside(); };
    box.innerHTML = `
      <div class="wd-out-card" role="dialog" aria-modal="true" aria-label="${escHtml(x.title)}">
        <button class="wd-out-x" title="Đóng" onclick="workDetail.closeOutside()"><i class="fa-solid fa-xmark"></i></button>
        <p class="wd-out-kicker"><i class="fa-solid fa-book-open-reader"></i> Tác phẩm liên quan · ngoài sách giáo khoa</p>
        <h3>${escHtml(x.title)}</h3>
        ${x.han ? `<p class="wd-out-han">${escHtml(x.han)}</p>` : ''}
        <dl class="wd-out-meta">
          <div><dt>Tác giả</dt><dd>${escHtml(x.tacGia || authorNames.join(', ') || '—')}</dd></div>
          ${x.thoiGian ? `<div><dt>Thời gian</dt><dd>${escHtml(x.thoiGian)}</dd></div>` : ''}
          <div><dt>Thể loại</dt><dd>${escHtml(x.theLoai || gg[x.genreGroup] || '—')}</dd></div>
        </dl>
        ${(x.themes || []).length ? `<div class="wd-out-tags">${x.themes.map(t => `<span><i class="fa-solid fa-tag"></i> ${escHtml(t)}</span>`).join('')}</div>` : ''}
        <h4>Nội dung chính</h4><p>${escHtml(x.tomTat || '')}</p>
        ${x.giaTri ? `<h4>Giá trị · gợi ý đọc kết nối</h4><p>${escHtml(x.giaTri)}</p>` : ''}
        ${work && why.length ? `<p class="wd-out-why"><i class="fa-solid fa-link"></i> Liên hệ với <b>${escHtml(work.title)}</b>: ${escHtml(why.join('; '))}.</p>` : ''}
        ${lib.length ? `<h4>Đọc kết hợp trong thư viện</h4><div class="wd-lex-chips">${lib.slice(0, 10).map(w => `<button onclick="workDetail.closeOutside(); workDetail.open('${escHtml(w.id)}')">${escHtml(w.title)}</button>`).join('')}</div>` : ''}
        <div class="wd-out-actions">
          <a class="btn btn-primary btn-sm" href="${escHtml(link)}" target="_blank" rel="noopener"><i class="fa-solid fa-magnifying-glass"></i> Tìm đọc văn bản</a>
          ${window.isTeacher ? `<button class="btn btn-outline btn-sm" onclick="workDetail.closeOutside(); Editor.open('relatedWorks','${sid}')"><i class="fa-solid fa-pen"></i> Sửa</button>
            <button class="btn btn-outline btn-sm" onclick="workDetail.closeOutside(); Editor.remove('relatedWorks','${sid}')"><i class="fa-solid fa-trash"></i> Xoá</button>` : ''}
        </div>
        <p class="wd-out-note">Thẻ giới thiệu do nhóm biên soạn. Nguyên tác và bản dịch xem ở nguồn bên ngoài (mặc định tìm trên Wikisource tiếng Việt).</p>
      </div>`;
    document.body.appendChild(box);
    this._outKey = e => { if (e.key === 'Escape') { e.stopPropagation(); this.closeOutside(); } };
    document.addEventListener('keydown', this._outKey, true);
    const xb = box.querySelector('.wd-out-x'); if (xb) xb.focus();
  }

  closeOutside() {
    const el = document.getElementById('wd-out');
    if (el) el.remove();
    if (this._outKey) { document.removeEventListener('keydown', this._outKey, true); this._outKey = null; }
  }

  scrollToRelated() {
    const el = document.getElementById('wd-related');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  renderImagesPane() {
    const t = this.cur();
    const imgs = t.images || [];
    const tools = this.editMode
      ? `<label class="btn btn-primary wd-addimg"><i class="fa-solid fa-image"></i> Thêm ảnh
           <input type="file" accept="image/*" multiple hidden onchange="workDetail.addImages(this.files); this.value='';"></label>`
      : (imgs.length ? `<div class="wd-zoom">
           <button class="btn btn-outline" onclick="workDetail.setZoom(-25)" title="Thu nhỏ" aria-label="Thu nhỏ">−</button>
           <span>${this.zoom}%</span>
           <button class="btn btn-outline" onclick="workDetail.setZoom(25)" title="Phóng to" aria-label="Phóng to">+</button>
           <button class="btn btn-outline" onclick="workDetail.setZoom(0)" title="Vừa khung">Vừa khung</button></div>` : '');
    const list = imgs.map((im, i) => {
      const src = this.imageSrc(im);
      const media = src
        ? (this.editMode ? `<img src="${escHtml(src)}" alt="${escHtml(im.caption)}">`
                         : `<a href="${escHtml(src)}" target="_blank" rel="noopener"><img src="${escHtml(src)}" alt="${escHtml(im.caption)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.closest('figure').classList.add('wd-img-err')"></a>`)
        : `<div class="wd-img-loading">Đang tải ảnh…</div>`;
      const cap = this.editMode
        ? `<input class="wd-cap-in" value="${escHtml(im.caption)}" placeholder="Chú thích ảnh" onchange="workDetail.setCaption(${i}, this.value)">`
        : `<figcaption>${escHtml(im.caption)}</figcaption>`;
      const ctrl = this.editMode ? `<div class="wd-img-ctrl">
          <button class="btn btn-outline" onclick="workDetail.moveImage(${i},-1)" title="Đưa lên" ${i === 0 ? 'disabled' : ''}>↑</button>
          <button class="btn btn-outline" onclick="workDetail.moveImage(${i},1)" title="Đưa xuống" ${i === imgs.length - 1 ? 'disabled' : ''}>↓</button>
          <button class="btn btn-outline wd-danger" onclick="workDetail.deleteImage(${i})" title="Xoá ảnh"><i class="fa-solid fa-trash"></i> Xoá</button></div>` : '';
      return `<figure class="wd-fig">${media}${cap}${ctrl}</figure>`;
    }).join('');
    return `
      <div class="wd-pane-head"><span>Bản khắc mộc bản · Ảnh tư liệu</span>${tools}</div>
      <div class="wd-img-list" style="--wd-zoom:${this.zoom}%">
        ${list || `<div class="wd-img-empty"><i class="fa-regular fa-image"></i><p>Chưa có ảnh bản khắc mộc bản hoặc ảnh tư liệu.</p></div>`}
      </div>`;
  }

  renderHeader(work) {
    const s = work.sgk;
    const sgkText = s ? `Lớp ${s.lop} · Tập ${s.tap} · Bài ${s.bai} · tr. ${s.trang}${s.docThem ? ' · Đọc thêm' : ''}` : (work.extended ? 'Văn bản đọc mở rộng' : 'Ngoài danh mục SGK');
    const actions = this.editMode ? `
        <span class="wd-dirty">${this.dirty ? '● Chưa lưu' : ''}</span>
        <button class="btn btn-outline" onclick="workDetail.undo()" ${this.undoStack.length ? '' : 'disabled'}><i class="fa-solid fa-rotate-left"></i> Hoàn tác</button>
        <button class="btn btn-outline" onclick="workDetail.openLineAdd(-1)"><i class="fa-solid fa-plus"></i> Thêm dòng</button>
        <button class="btn btn-outline" onclick="workDetail.openRawEditor()"><i class="fa-solid fa-file-lines"></i> Sửa dạng văn bản</button>
        <button class="btn btn-outline" onclick="workDetail.cancelEdit()">Huỷ</button>
        <button class="btn btn-primary" onclick="workDetail.saveEdit()"><i class="fa-solid fa-floppy-disk"></i> Lưu thay đổi</button>`
      : `
        <button class="btn btn-outline teacher-only" onclick="workDetail.startEdit()"><i class="fa-solid fa-pen"></i> Chỉnh sửa</button>
        <button class="btn btn-outline" onclick="workDetail.scrollToRelated()"><i class="fa-solid fa-diagram-project"></i> Tác phẩm liên quan</button>
        <button class="btn btn-outline" onclick="printWorksheet('${escHtml(work.id)}')"><i class="fa-solid fa-print"></i> In phiếu học tập</button>
        <button class="btn btn-primary" onclick="workDetail.close()" aria-label="Đóng"><i class="fa-solid fa-xmark"></i> Đóng</button>`;
    return `
      <div class="wd-header${this.editMode ? ' wd-header-edit' : ''}">
        <div class="wd-title">
          <span class="wd-sgk">${escHtml(sgkText)}${s && !this.editMode && window.Knowledge ? ` <button class="wd-sgk-link" onclick="Knowledge.openTextbook(${Number(s.lop) || 0}, ${Number(s.tap) || 0})" title="Mở cuốn sách giáo khoa trong Kho tài liệu"><i class="fa-solid fa-book"></i> Xem SGK</button>` : ''}${this.editMode ? ' · <b>ĐANG CHỈNH SỬA</b>' : ''}</span>
          <h2>${escHtml(work.title)}</h2>
          <p>${escHtml(work.authorName)} · ${escHtml(work.year)} · ${escHtml(work.genre)}</p>
        </div>
        <div class="wd-actions">${actions}</div>
      </div>
      ${this.editMode ? `<div class="wd-edit-tip">Bấm vào một chữ (Hán Nôm hoặc quốc ngữ) để sửa, chèn hoặc xoá chữ đó; hoặc sửa, thêm, xoá cả dòng. Ảnh bản khắc chỉnh ở cột trái.</div>` : ''}`;
  }

  render() {
    const work = MEDIEVAL_DATA.works.find(w => w.id === this.currentWorkId);
    if (!work) return;
    const modal = document.getElementById('work-detail-modal');
    const textPane = document.getElementById('wd-text-pane');
    const keepScroll = textPane ? textPane.scrollTop : 0;
    modal.querySelector('.wd-card').innerHTML = `
      ${this.renderHeader(work)}
      <div class="wd-main">
        <aside class="wd-img-pane" id="wd-img-pane">${this.renderImagesPane()}</aside>
        <section class="wd-text-pane" id="wd-text-pane">${this.renderTextPane()}</section>
      </div>
      <div class="wd-pop" id="wd-pop" hidden></div>
      <div class="g-tip" id="g-tip" role="tooltip" hidden></div>`;
    const tp = document.getElementById('wd-text-pane');
    if (tp) tp.scrollTop = keepScroll;
  }
  renderImages() { const p = document.getElementById('wd-img-pane'); if (p) p.innerHTML = this.renderImagesPane(); }
  renderText() {
    const tp = document.getElementById('wd-text-pane');
    if (!tp) return;
    const y = tp.scrollTop;
    tp.innerHTML = this.renderTextPane();
    tp.scrollTop = y;
    const head = document.querySelector('#work-detail-modal .wd-header');
    const work = MEDIEVAL_DATA.works.find(w => w.id === this.currentWorkId);
    if (head && work) head.outerHTML = this.renderHeader(work).split('<div class="wd-edit-tip">')[0];
  }

  open(workId) {
    if (!MEDIEVAL_DATA.works.find(w => w.id === workId)) return;
    this.currentWorkId = workId;
    this.editMode = false;
    this.rawEditing = false;
    this.zoom = 100;
    this.render();
    const modal = document.getElementById('work-detail-modal');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    const tp = document.getElementById('wd-text-pane');
    if (tp) tp.scrollTop = 0;
  }

  close() {
    this.closeOutside();
    if (this.editMode && this.dirty && !confirm('Có thay đổi chưa lưu. Đóng và bỏ các thay đổi này?')) return;
    const modal = document.getElementById('work-detail-modal');
    if (modal) modal.style.display = 'none';
    document.body.style.overflow = '';
    this.currentWorkId = null;
    this.editMode = false;
    this.rawEditing = false;
    this.draft = null;
  }

  setZoom(step) {
    this.zoom = step === 0 ? 100 : Math.max(50, Math.min(400, this.zoom + step));
    this.renderImages();
  }

  /* ================= CHẾ ĐỘ CHỈNH SỬA ================= */
  startEdit() {
    const cw = Store.canWrite(); if (!cw.ok) { alert(cw.why); return; }
    const t = this.get(this.currentWorkId);
    this.draft = JSON.parse(JSON.stringify(Object.assign({ han: '', quocNgu: '', images: [] }, t)));
    if (!this.draft.images) this.draft.images = [];
    this.undoStack = [];
    this.dirty = false;
    this.sel = null;
    this.editMode = true;
    this.render();
  }

  pushUndo() {
    this.undoStack.push(JSON.stringify(this.draft));
    if (this.undoStack.length > 200) this.undoStack.shift();
    this.dirty = true;
  }

  undo() {
    if (!this.undoStack.length) return;
    this.draft = JSON.parse(this.undoStack.pop());
    this.dirty = this.undoStack.length > 0;
    this.hidePop();
    this.render();
  }

  cancelEdit() {
    if (this.dirty && !confirm('Bỏ mọi thay đổi chưa lưu?')) return;
    Object.keys(this.pendingUploads).forEach(ref => delete this.pendingUploads[ref]);
    this.editMode = false;
    this.draft = null;
    this.sel = null;
    this.render();
  }

  async saveEdit() {
    const issues = WorkDetail.checkAlignment(this.draft.han, this.draft.quocNgu);
    if (issues.length && !confirm(`Còn ${issues.length} chỗ chưa khớp số chữ giữa Hán Nôm và quốc ngữ. Vẫn lưu?`)) return;
    const ok = await this.saveRecord(this.currentWorkId, this.draft);
    if (!ok) return;
    this.texts[this.currentWorkId] = JSON.parse(JSON.stringify(this.draft));
    this.glIndex = null;
    this.editMode = false;
    this.draft = null;
    this.sel = null;
    this.dirty = false;
    this.render();
    if (Store.mode === 'local') alert('Đã lưu trên trình duyệt này. (Chưa kết nối máy chủ nên người khác chưa thấy thay đổi.)');
  }

  // --- thao tác trên bản nháp ---
  getLines() { return { H: WorkDetail.splitLines(this.draft.han), Q: WorkDetail.splitLines(this.draft.quocNgu) }; }
  setLines(H, Q) {
    this.draft.han = H.join('\n');
    this.draft.quocNgu = Q.join('\n');
  }

  editPair(li, k, newH, newQ) {
    const { H, Q } = this.getLines();
    const harr = Array.from(H[li] || '');
    const hp = WorkDetail.hanPos(harr, k);
    if (hp >= 0) harr.splice(hp, 1, ...Array.from(newH));
    else if (newH) harr.push(...Array.from(newH));
    let q = Q[li] || '';
    const sp = WorkDetail.qnSpan(q, k);
    if (sp) q = q.slice(0, sp.start) + newQ + q.slice(sp.end);
    else if (newQ) q = (q ? q + ' ' : '') + newQ;
    H[li] = harr.join(''); Q[li] = WorkDetail.tidy(q);
    this.setLines(H, Q);
  }

  insertPair(li, k, after, newH, newQ) {
    const { H, Q } = this.getLines();
    const harr = Array.from(H[li] || '');
    const hp = WorkDetail.hanPos(harr, k);
    const hi = hp < 0 ? harr.length : (after ? hp + 1 : hp);
    harr.splice(hi, 0, ...Array.from(newH));
    let q = Q[li] || '';
    const sp = WorkDetail.qnSpan(q, k);
    if (!sp) q = (q ? q + ' ' : '') + newQ;
    else if (after) q = q.slice(0, sp.end) + ' ' + newQ + q.slice(sp.end);
    else q = q.slice(0, sp.start) + newQ + ' ' + q.slice(sp.start);
    H[li] = harr.join(''); Q[li] = WorkDetail.tidy(q);
    this.setLines(H, Q);
  }

  deletePair(li, k) {
    const { H, Q } = this.getLines();
    const harr = Array.from(H[li] || '');
    const hp = WorkDetail.hanPos(harr, k);
    if (hp >= 0) harr.splice(hp, 1);
    let q = Q[li] || '';
    const sp = WorkDetail.qnSpan(q, k);
    if (sp) q = q.slice(0, sp.start) + q.slice(sp.end);
    H[li] = harr.join(''); Q[li] = WorkDetail.tidy(q);
    // dòng trống hoàn toàn thì bỏ
    if (!WorkDetail.hanTokens(H[li]).length && !WorkDetail.qnTokens(Q[li]).length) { H.splice(li, 1); Q.splice(li, 1); }
    this.setLines(H, Q);
  }

  static tidy(q) {
    return q.replace(/\s+/g, ' ').replace(/\s+([,.;:!?…])/g, '$1').replace(/^[\s,.;:]+/, '').trim();
  }

  editLine(li, h, q) {
    const { H, Q } = this.getLines();
    H[li] = h.trim(); Q[li] = q.trim();
    this.setLines(H.filter((x, i) => x || Q[i]), Q.filter((x, i) => x || H[i]));
  }
  insertLine(afterLi, h, q) {
    const { H, Q } = this.getLines();
    const at = afterLi < 0 ? H.length : afterLi + 1;
    while (Q.length < H.length) Q.push('');
    while (H.length < Q.length) H.push('');
    H.splice(at, 0, h.trim()); Q.splice(at, 0, q.trim());
    this.setLines(H, Q);
    return at;
  }
  deleteLine(li) {
    const { H, Q } = this.getLines();
    H.splice(li, 1); Q.splice(li, 1);
    this.setLines(H, Q);
  }

  // --- ảnh ---
  async addImages(files) {
    if (!files || !files.length) return;
    for (const f of Array.from(files)) {
      try {
        const data = await WorkDetail.fileToJpeg(f);
        const ref = `WORK_IMG_${this.currentWorkId}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
        this.imageData[ref] = data;
        this.pendingUploads[ref] = data;
        this.pushUndo();
        this.draft.images.push({ src: '', ref, caption: f.name.replace(/\.[^.]+$/, '') });
      } catch (e) {
        alert(`Không thêm được ảnh "${f.name}": ${e.message}`);
      }
    }
    this.renderImages();
    this.renderText();
  }

  static fileToJpeg(file) {
    return new Promise((resolve, reject) => {
      if (!/^image\//.test(file.type)) return reject(new Error('không phải tệp ảnh'));
      const fr = new FileReader();
      fr.onerror = () => reject(new Error('không đọc được tệp'));
      fr.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('định dạng ảnh không hỗ trợ'));
        img.onload = () => {
          let w = img.naturalWidth, h = img.naturalHeight;
          const scale = Math.min(1, WD_IMG_MAX_SIDE / Math.max(w, h));
          w = Math.round(w * scale); h = Math.round(h * scale);
          const c = document.createElement('canvas');
          c.width = w; c.height = h;
          const ctx = c.getContext('2d');
          ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          let q = 0.82, out = c.toDataURL('image/jpeg', q);
          while (out.length > WD_IMG_MAX_CHARS && q > 0.35) { q -= 0.1; out = c.toDataURL('image/jpeg', q); }
          if (out.length > WD_IMG_MAX_CHARS) return reject(new Error('ảnh quá lớn, hãy cắt nhỏ ảnh rồi thử lại'));
          resolve(out);
        };
        img.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }

  moveImage(i, d) {
    const a = this.draft.images, j = i + d;
    if (j < 0 || j >= a.length) return;
    this.pushUndo();
    [a[i], a[j]] = [a[j], a[i]];
    this.renderImages(); this.renderText();
  }
  deleteImage(i) {
    if (!confirm('Xoá ảnh này khỏi tác phẩm?')) return;
    this.pushUndo();
    this.draft.images.splice(i, 1);
    this.renderImages(); this.renderText();
  }
  setCaption(i, v) {
    this.pushUndo();
    this.draft.images[i].caption = v;
    this.renderText();
  }

  // --- bảng nổi chỉnh sửa ---
  select(el) {
    const [li, k] = el.dataset.k.split('-').map(Number);
    this.sel = { li, k };
    this.renderTextKeepPop();
    this.showPop('pair', el);
  }
  selectLine(li, el) {
    this.sel = { li, k: -1 };
    this.renderTextKeepPop();
    this.showPop('line', el);
  }
  renderTextKeepPop() {
    const tp = document.getElementById('wd-text-pane');
    if (!tp) return;
    const y = tp.scrollTop;
    tp.innerHTML = this.renderTextPane();
    tp.scrollTop = y;
  }

  pairValues() {
    const { H, Q } = this.getLines();
    const { li, k } = this.sel;
    const harr = Array.from(H[li] || '');
    const hp = WorkDetail.hanPos(harr, k);
    const sp = WorkDetail.qnSpan(Q[li] || '', k);
    return { h: hp >= 0 ? harr[hp] : '', q: sp ? sp.word : '', H, Q };
  }

  showPop(mode, anchor) {
    this.popMode = mode;
    const pop = document.getElementById('wd-pop');
    if (!pop) return;
    const { li, k } = this.sel || { li: -1, k: -1 };
    const v = (this.sel && k >= 0) ? this.pairValues() : null;
    const L = this.getLines();
    const field = (id, label, val, han) => `<label>${label}<input id="${id}" class="${han ? 'wd-in-han' : ''}" value="${escHtml(val)}" autocomplete="off"></label>`;
    let body = '';
    if (mode === 'pair') {
      body = `
        <div class="wd-pop-head">Dòng ${li + 1} · chữ thứ ${k + 1}</div>
        ${field('wd-pop-h', 'Chữ Hán Nôm', v.h, true)}
        ${field('wd-pop-q', 'Quốc ngữ', v.q)}
        <div class="wd-pop-btns">
          <button class="btn btn-primary" onclick="workDetail.popApply()">Cập nhật</button>
          <button class="btn btn-outline" onclick="workDetail.showPop('before')">Chèn trước</button>
          <button class="btn btn-outline" onclick="workDetail.showPop('after')">Chèn sau</button>
          <button class="btn btn-outline wd-danger" onclick="workDetail.popDeletePair()">Xoá chữ</button>
        </div>
        <div class="wd-pop-sub">Cả dòng:
          <button class="btn btn-outline" onclick="workDetail.showPop('lineEdit')">Sửa dòng</button>
          <button class="btn btn-outline" onclick="workDetail.showPop('lineAdd')">Thêm dòng dưới</button>
          <button class="btn btn-outline wd-danger" onclick="workDetail.popDeleteLine()">Xoá dòng</button>
        </div>`;
    } else if (mode === 'before' || mode === 'after') {
      body = `
        <div class="wd-pop-head">Chèn ${mode === 'before' ? 'trước' : 'sau'} chữ “${escHtml(v.h || v.q)}” (dòng ${li + 1})</div>
        ${field('wd-pop-h', 'Chữ Hán Nôm mới (có thể nhiều chữ)', '', true)}
        ${field('wd-pop-q', 'Quốc ngữ tương ứng', '')}
        <div class="wd-pop-btns">
          <button class="btn btn-primary" onclick="workDetail.popInsert('${mode}')">Chèn</button>
          <button class="btn btn-outline" onclick="workDetail.showPop('pair')">Quay lại</button>
        </div>`;
    } else if (mode === 'line') {
      body = `
        <div class="wd-pop-head">Dòng ${li + 1}</div>
        <div class="wd-pop-btns">
          <button class="btn btn-outline" onclick="workDetail.showPop('lineEdit')">Sửa dòng</button>
          <button class="btn btn-outline" onclick="workDetail.showPop('lineAdd')">Thêm dòng dưới</button>
          <button class="btn btn-outline wd-danger" onclick="workDetail.popDeleteLine()">Xoá dòng</button>
        </div>`;
    } else if (mode === 'lineEdit') {
      body = `
        <div class="wd-pop-head">Sửa cả dòng ${li + 1}</div>
        ${field('wd-pop-h', 'Dòng Hán Nôm', L.H[li] || '', true)}
        ${field('wd-pop-q', 'Dòng quốc ngữ', L.Q[li] || '')}
        <div class="wd-pop-count" id="wd-pop-count"></div>
        <div class="wd-pop-btns">
          <button class="btn btn-primary" onclick="workDetail.popLineSave()">Lưu dòng</button>
          <button class="btn btn-outline" onclick="workDetail.hidePop()">Đóng</button>
        </div>`;
    } else if (mode === 'lineAdd') {
      body = `
        <div class="wd-pop-head">${li < 0 ? 'Thêm dòng mới ở cuối văn bản' : `Thêm dòng mới sau dòng ${li + 1}`}</div>
        ${field('wd-pop-h', 'Dòng Hán Nôm', '', true)}
        ${field('wd-pop-q', 'Dòng quốc ngữ', '')}
        <div class="wd-pop-count" id="wd-pop-count"></div>
        <div class="wd-pop-btns">
          <button class="btn btn-primary" onclick="workDetail.popLineAdd()">Thêm dòng</button>
          <button class="btn btn-outline" onclick="workDetail.hidePop()">Đóng</button>
        </div>`;
    }
    pop.innerHTML = `<button class="wd-pop-x" onclick="workDetail.hidePop()" aria-label="Đóng">×</button>${body}`;
    pop.hidden = false;
    // vị trí: gần chữ được chọn, không tràn màn hình
    const a = (anchor && anchor.isConnected ? anchor : null) || (this.sel && document.querySelector(`#wd-text-pane [data-k="${li}-${k}"]`)) ||
              document.querySelector(`#wd-text-pane .wd-row[data-line="${li}"]`);
    const r = a ? a.getBoundingClientRect() : { left: window.innerWidth / 2 - 170, bottom: 120, top: 120 };
    const pw = Math.min(360, window.innerWidth - 16);
    pop.style.width = pw + 'px';
    let left = Math.min(Math.max(8, r.left), window.innerWidth - pw - 8);
    let top = r.bottom + 8;
    const ph = pop.offsetHeight || 260;
    if (top + ph > window.innerHeight - 8) top = Math.max(8, r.top - ph - 8);
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';
    const hIn = document.getElementById('wd-pop-h'), qIn = document.getElementById('wd-pop-q');
    const counter = () => {
      const c = document.getElementById('wd-pop-count');
      if (!c || !hIn || !qIn) return;
      const a1 = WorkDetail.hanTokens(hIn.value).length, b1 = WorkDetail.qnTokens(qIn.value).length;
      c.innerHTML = a1 === b1 ? `<span class="wd-ok">✓ ${a1} chữ khớp nhau</span>` : `<span class="wd-bad">${a1} chữ Hán Nôm ↔ ${b1} chữ quốc ngữ</span>`;
    };
    [hIn, qIn].forEach(x => x && x.addEventListener('input', counter));
    [hIn, qIn].forEach(x => x && x.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); const b = pop.querySelector('.btn-primary'); if (b) b.click(); }
      if (e.key === 'Escape') { e.stopPropagation(); this.hidePop(); }
    }));
    counter();
    if (hIn) setTimeout(() => hIn.focus(), 30);
  }

  hidePop() {
    const pop = document.getElementById('wd-pop');
    if (pop) pop.hidden = true;
    this.popMode = null;
  }

  popVals() { return { h: (document.getElementById('wd-pop-h') || {}).value || '', q: (document.getElementById('wd-pop-q') || {}).value || '' }; }

  popApply() {
    const { h, q } = this.popVals();
    if (!h.trim() && !q.trim()) return this.popDeletePair();
    this.pushUndo();
    this.editPair(this.sel.li, this.sel.k, h.trim(), q.trim());
    this.hidePop(); this.renderText();
  }
  popInsert(mode) {
    const { h, q } = this.popVals();
    if (!h.trim() && !q.trim()) return;
    this.pushUndo();
    this.insertPair(this.sel.li, this.sel.k, mode === 'after', h.trim(), q.trim());
    const added = Math.max(WorkDetail.hanTokens(h).length, 1);
    if (mode === 'after') this.sel.k += added;
    this.hidePop(); this.renderText();
  }
  popDeletePair() {
    this.pushUndo();
    this.deletePair(this.sel.li, this.sel.k);
    this.sel = null;
    this.hidePop(); this.renderText();
  }
  popLineSave() {
    const { h, q } = this.popVals();
    this.pushUndo();
    this.editLine(this.sel.li, h, q);
    this.hidePop(); this.renderText();
  }
  openLineAdd(afterLi) {
    this.sel = { li: afterLi, k: -1 };
    this.showPop('lineAdd', document.querySelector('#work-detail-modal .wd-actions'));
  }
  popLineAdd() {
    const { h, q } = this.popVals();
    if (!h.trim() && !q.trim()) return;
    this.pushUndo();
    const at = this.insertLine(this.sel ? this.sel.li : -1, h, q);
    this.sel = { li: at, k: -1 };
    this.hidePop(); this.renderText();
    const row = document.querySelector(`#wd-text-pane .wd-row[data-line="${at}"]`);
    if (row) row.scrollIntoView({ block: 'nearest' });
  }
  popDeleteLine() {
    if (!confirm(`Xoá cả dòng ${this.sel.li + 1}?`)) return;
    this.pushUndo();
    this.deleteLine(this.sel.li);
    this.sel = null;
    this.hidePop(); this.renderText();
  }

  /* ================= SỬA DẠNG VĂN BẢN (toàn bộ các mục) ================= */
  openRawEditor() {
    if (!window.isTeacher) { alert('Chỉ giáo viên mới có quyền thao tác!'); return; }
    this.hidePop();
    this.rawEditing = true;
    const t = this.draft || this.get(this.currentWorkId);
    const ta = (field, label, rows, cls = '') =>
      `<label class="wd-edit-field">${label}<textarea id="wd-in-${field}" class="${cls}" rows="${rows}">${escHtml(t[field] || '')}</textarea></label>`;
    const pane = document.getElementById('wd-text-pane');
    pane.innerHTML = `
      <p class="wd-hint">Mỗi câu/dòng một dòng. Dòng thứ <b>n</b> bên Hán Nôm ứng với dòng thứ <b>n</b> bên quốc ngữ, mỗi dòng cùng số chữ (dấu câu không tính). Dòng đầu tiên nên là nhan đề.</p>
      <div class="wd-edit-grid">
        ${ta('han', 'Văn bản Hán Nôm', 14, 'wd-in-han')}
        ${ta('quocNgu', 'Phiên âm quốc ngữ', 14)}
      </div>
      <div id="wd-check" class="wd-check"></div>
      ${ta('vanBan', 'Văn bản tiếng Việt (dùng khi chưa có chữ Hán Nôm)', 6)}
      ${ta('vanBanSgk', 'Văn bản theo SGK (để đối chiếu)', 4)}
      ${ta('dichNghia', 'Dịch nghĩa', 5)}
      ${ta('dichTho', 'Dịch thơ', 5)}
      ${ta('giaiThich', 'Giải thích từ ngữ', 4)}
      ${ta('chuGiai', 'Bảng chú giải (mỗi dòng: Loại | Từ ngữ | Giải nghĩa — Loại là Điển tích, Điển cố, Từ khó hoặc Từ cổ)', 6)}
      ${ta('chuThich', 'Chú thích (muốn đổi loại thì thêm nhãn ngay trước từ ngữ: [Điển tích], [Điển cố] hoặc [Chú giải])', 5)}
      ${ta('nguon', 'Nguồn', 2)}
      <div style="text-align:right; margin:12px 0 30px;">
        <button class="btn btn-outline" onclick="workDetail.closeRawEditor()">Quay lại</button>
        <button class="btn btn-primary" onclick="workDetail.applyRawEditor()"><i class="fa-solid fa-check"></i> Áp dụng</button>
      </div>`;
    const recheck = () => {
      const issues = WorkDetail.checkAlignment(document.getElementById('wd-in-han').value, document.getElementById('wd-in-quocNgu').value);
      document.getElementById('wd-check').innerHTML = issues.length
        ? `<i class="fa-solid fa-triangle-exclamation"></i> ${issues.length} chỗ chưa khớp:<ul>${issues.slice(0, 10).map(x => `<li>${escHtml(x)}</li>`).join('')}</ul>`
        : `<span class="wd-ok"><i class="fa-solid fa-circle-check"></i> Hai bên khớp nhau.</span>`;
    };
    ['wd-in-han', 'wd-in-quocNgu'].forEach(x => document.getElementById(x).addEventListener('input', recheck));
    recheck();
  }
  closeRawEditor() { this.rawEditing = false; this.renderText(); }
  applyRawEditor() {
    const vals = {};
    WD_TEXT_FIELDS.forEach(f => { const el = document.getElementById('wd-in-' + f); if (el) vals[f] = el.value; });
    if (!this.editMode) this.startEdit();
    this.pushUndo();
    Object.assign(this.draft, vals);
    this.rawEditing = false;
    this.sel = null;
    this.render();
  }

  /* ================= KHUNG GIẢI NGHĨA (tooltip) ================= */
  showTip(el) {
    const tip = document.getElementById('g-tip');
    const e = this.gl && this.gl[Number(el.dataset.g)];
    if (!tip || !e) return;
    clearTimeout(this.tipTimer);
    if (this.tipFor === el.dataset.g && !tip.hidden) return;
    this.tipFor = el.dataset.g;
    const rel = this.relatedWorks(e).map(id => MEDIEVAL_DATA.works.find(w => w.id === id)).filter(Boolean);
    const cls = (GLOSS_TYPES[e.type] || GLOSS_TYPES['Chú giải']).cls;
    tip.innerHTML = `
      <div class="g-tip-head"><b>${escHtml(e.term)}</b><span class="g-badge ${cls}">${escHtml(e.type)}</span></div>
      <div class="g-tip-body">${escHtml(e.meaning || 'Chưa có lời giải.')}</div>
      ${(() => { const src = String(e.src || '').split(' · ').filter(x => x && x.trim() !== 'Chú thích SGK' && x.trim() !== 'Hệ thống từ ngữ').join(' · '); return src ? `<div class="g-tip-src">${escHtml(src)}</div>` : ''; })()}
      ${this.tipLexicon(e)}
      ${rel.length ? `<div class="g-tip-rel"><b>Có <span class="g-count">${rel.length}</span> bài cùng chú thích:</b>
        <ul>${rel.map(w => `<li><a href="#" onclick="event.preventDefault(); workDetail.open('${escHtml(w.id)}')">${escHtml(w.title)}</a> <span class="wd-muted">(${escHtml(w.authorName)})</span></li>`).join('')}</ul></div>` : ''}`;
    tip.hidden = false;
    const r = el.getBoundingClientRect();
    const tw = Math.min(380, window.innerWidth - 16);
    tip.style.width = tw + 'px';
    const left = Math.min(Math.max(8, r.left), window.innerWidth - tw - 8);
    let top = r.bottom + 6;
    const th = tip.offsetHeight;
    if (top + th > window.innerHeight - 8) top = Math.max(8, r.top - th - 6);
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
    document.querySelectorAll('#wd-text-pane .g-on').forEach(x => x.classList.remove('g-on'));
    document.querySelectorAll(`#wd-text-pane [data-g="${el.dataset.g}"]`).forEach(x => x.classList.add('g-on'));
  }
  // câu ví dụ (ngữ cảnh khác ngoài tác phẩm) lấy từ Hệ thống từ ngữ
  tipLexicon(e) {
    if (!window.Lexicon) return '';
    let x = null;
    try { x = e.lexId ? Lexicon.build().find(y => y.id === e.lexId) : Lexicon.entryForKey(e.key); } catch (err) { return ''; }
    if (!x) return '';
    const ex = (x.vidu || []).map(l => { const i = l.indexOf('|'); return i > 0 ? [l.slice(0, i).trim(), l.slice(i + 1).trim()] : ['Ví dụ', l.trim()]; });
    const pick = ex.filter(p => p[0] !== 'Văn chương').slice(0, 2);
    const show = pick.length ? pick : ex.slice(0, 1);
    return `${x.tich ? `<div class="g-tip-story">${escHtml(x.tich.length > 220 ? x.tich.slice(0, 217) + '…' : x.tich)}</div>` : ''}
      ${show.length ? `<div class="g-tip-ex"><b>Đặt câu:</b><ul>${show.map(p => `<li><span>${escHtml(p[0])}</span> ${escHtml(p[1])}</li>`).join('')}</ul></div>` : ''}
      <a class="g-tip-more" href="#" onclick="event.preventDefault(); Lexicon.openEntry('${escHtml(x.id)}')"><i class="fa-solid fa-spell-check"></i> Xem trong Hệ thống từ ngữ</a>`;
  }

  hideTip(delay = 250) {
    clearTimeout(this.tipTimer);
    this.tipTimer = setTimeout(() => {
      const tip = document.getElementById('g-tip');
      if (tip) tip.hidden = true;
      this.tipFor = null;
      document.querySelectorAll('#wd-text-pane .g-on').forEach(x => x.classList.remove('g-on'));
    }, delay);
  }

  /* ================= SỰ KIỆN ================= */
  bindEvents() {
    const modal = document.getElementById('work-detail-modal');
    const noHover = window.matchMedia && window.matchMedia('(hover: none)').matches;
    modal.addEventListener('mouseover', e => {
      if (this.editMode) return;
      const g = e.target.closest && e.target.closest('#wd-text-pane [data-g]');
      if (g) this.showTip(g);
      else if (e.target.closest && e.target.closest('#g-tip')) clearTimeout(this.tipTimer);
    });
    modal.addEventListener('mouseout', e => {
      const from = e.target.closest && (e.target.closest('#wd-text-pane [data-g]') || e.target.closest('#g-tip'));
      const to = e.relatedTarget && e.relatedTarget.closest && (e.relatedTarget.closest('#g-tip') || e.relatedTarget.closest('#wd-text-pane [data-g]'));
      if (from && !to) this.hideTip();
    });
    modal.addEventListener('focusin', e => { const g = e.target.closest && e.target.closest('#wd-text-pane [data-g]'); if (g && !this.editMode) this.showTip(g); });
    modal.addEventListener('click', e => {
      if (this.editMode) return;
      const g = e.target.closest('#wd-text-pane [data-g]');
      // màn hình cảm ứng: chạm lần đầu để xem giải nghĩa, chạm lần nữa mới mở từ điển
      if (g && noHover && this.tipFor !== g.dataset.g) { e.preventDefault(); this.showTip(g); return; }
      if (!g && !e.target.closest('#g-tip')) this.hideTip(0);
    });
    modal.querySelector('.wd-card').addEventListener('scroll', () => this.hideTip(0), true);
    const setHl = (target, on) => {
      const el = target.closest && target.closest('#wd-text-pane [data-k]');
      if (!el) return;
      modal.querySelectorAll(`#wd-text-pane [data-k="${el.dataset.k}"]`).forEach(x => x.classList.toggle('wd-hl', on));
    };
    modal.addEventListener('mouseover', e => setHl(e.target, true));
    modal.addEventListener('mouseout', e => setHl(e.target, false));
    modal.addEventListener('focusin', e => setHl(e.target, true));
    modal.addEventListener('focusout', e => setHl(e.target, false));
    modal.addEventListener('click', e => {
      if (this.editMode && !this.rawEditing) {
        const ch = e.target.closest('#wd-text-pane [data-k]');
        if (ch) { e.preventDefault(); this.select(ch); return; }
        const row = e.target.closest('#wd-text-pane .wd-row[data-line]');
        if (row) { this.selectLine(Number(row.dataset.line), row); return; }
      }
    });
    document.addEventListener('keydown', e => {
      if (!this.currentWorkId) return;
      if (e.key === 'Escape') {
        if (this.popMode) this.hidePop();
        else if (!this.editMode) this.close();
      }
      if (this.editMode && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
        e.preventDefault(); this.undo();
      }
    });
    window.addEventListener('beforeunload', e => {
      if (this.editMode && this.dirty) { e.preventDefault(); e.returnValue = ''; }
    });
  }
}

const workDetail = new WorkDetail();
window.workDetail = workDetail;
document.addEventListener('DOMContentLoaded', () => workDetail.bindEvents());
