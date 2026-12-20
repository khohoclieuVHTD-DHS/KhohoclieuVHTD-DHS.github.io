/**
 * HỆ THỐNG TỪ NGỮ: thuật ngữ, từ khó, điển tích – điển cố trong các văn bản, xếp theo thứ tự chữ cái tiếng Việt.
 * - Mục biên soạn (Store "lexicon", dữ liệu gốc js/content-lexicon.js): giải thích, phân loại, câu chuyện gốc, câu ví dụ.
 * - Tự bổ sung các từ ngữ có chú giải trong từng tác phẩm (bảng chú giải, chú thích SGK, kho điển tích chung).
 * - Với mỗi từ ngữ, tìm câu trong tác phẩm có chứa từ ngữ đó.
 */
const LEX_TYPES = ['Điển tích', 'Điển cố', 'Thuật ngữ', 'Từ Hán Việt', 'Từ thuần Việt', 'Tên riêng'];
const LEX_FILTERS = [
  ['all', 'Tất cả', null],
  ['dt', 'Điển tích', ['Điển tích', 'Điển tích, điển cố']],
  ['dc', 'Điển cố', ['Điển cố', 'Điển tích, điển cố']],
  ['tn', 'Thuật ngữ', ['Thuật ngữ']],
  ['hv', 'Từ Hán Việt', ['Từ Hán Việt']],
  ['tv', 'Từ thuần Việt', ['Từ thuần Việt']],
  ['tr', 'Tên riêng', ['Tên riêng']],
  ['auto', 'Từ khó (chú giải trong văn bản)', ['Từ khó', 'Từ cổ', 'Chú giải']]
];
const LEX_CLS = { 'Điển tích': 'lx-dt', 'Điển cố': 'lx-dc', 'Điển tích, điển cố': 'lx-dc', 'Thuật ngữ': 'lx-tn', 'Từ Hán Việt': 'lx-hv', 'Từ thuần Việt': 'lx-tv', 'Tên riêng': 'lx-tr' };
const LEX_ORIGIN = { 'Điển tích': 'Gốc Hán (điển tích)', 'Điển cố': 'Gốc Hán (điển cố)', 'Thuật ngữ': 'Hán Việt / thuật ngữ chuyên môn', 'Từ Hán Việt': 'Hán Việt', 'Từ thuần Việt': 'Thuần Việt', 'Tên riêng': 'Tên riêng' };
const VI_LETTERS = ['A', 'Ă', 'Â', 'B', 'C', 'D', 'Đ', 'E', 'Ê', 'G', 'H', 'I', 'K', 'L', 'M', 'N', 'O', 'Ô', 'Ơ', 'P', 'Q', 'R', 'S', 'T', 'U', 'Ư', 'V', 'X', 'Y'];

const Lexicon = {
  q: '', type: 'all', work: 'all', onlyEx: false, openId: null,
  cache: null, hooked: false, lineCache: {},

  e(s) { return edEsc(s); },

  /* ---------- khóa so khớp (cùng cách chuẩn hóa với chú giải trên trang tác phẩm) ---------- */
  toks(term) { const e = Gloss.makeEntry('Chú giải', term, '', ''); return e ? e.toks : []; },
  keyOf(term) { return this.toks(term).join(' '); },
  termsOf(x) { return [x.term].concat(x.alias || []).filter(Boolean); },

  // chữ cái đầu theo bảng chữ cái tiếng Việt (giữ Ă Â Đ Ê Ô Ơ Ư, bỏ dấu thanh)
  letterOf(term) {
    const ch = (String(term || '').trim().match(/\p{L}/u) || ['#'])[0];
    if (/[đĐ]/.test(ch)) return 'Đ';
    const d = ch.normalize('NFD');
    const keep = Array.from(d.slice(1)).filter(m => /[\u0306\u0302\u031B]/.test(m)).join('');
    const L = (d[0] + keep).normalize('NFC').toUpperCase();
    return VI_LETTERS.includes(L) ? L : '#';
  },

  hook() {
    if (this.hooked || !window.Store) return;
    this.hooked = true;
    Store.onChange(n => { if (['lexicon', 'workTexts', 'works', 'allusions', 'meta'].includes(n)) { this.cache = null; this.lineCache = {}; } });
  },

  /* ---------- gộp mục biên soạn + chú giải của các tác phẩm ---------- */
  build() {
    this.hook();
    if (this.cache) return this.cache;
    const curated = Store.items('lexicon').map(x => Object.assign({}, x, { works: (x.works || []).slice(), auto: false }));
    const byKey = new Map();
    curated.forEach(x => this.termsOf(x).forEach(t => { const k = this.keyOf(t); if (k && !byKey.has(k)) byKey.set(k, x); }));
    const autos = new Map();
    const works = MEDIEVAL_DATA.works || [];
    const addAuto = (e, wid) => {
      const cur = byKey.get(e.key);
      if (cur) { if (wid && !cur.works.includes(wid)) cur.works.push(wid); return; }
      let a = autos.get(e.key);
      if (!a) {
        a = { id: 'auto-' + e.key.replace(/\s+/g, '-'), term: e.term, loai: e.type, nghia: e.meaning, works: [], meanings: [], auto: true, src: e.src };
        autos.set(e.key, a);
      }
      if (wid && !a.works.includes(wid)) a.works.push(wid);
      if (e.meaning && !a.meanings.some(m => m.text === e.meaning)) a.meanings.push({ text: e.meaning, work: wid });
      if (!a.nghia && e.meaning) a.nghia = e.meaning;
    };
    works.forEach(w => {
      const t = workDetail.get(w.id);
      Gloss.entriesFor(t).forEach(e => addAuto(e, w.id));
    });
    // kho điển tích chung: gắn với tác phẩm có chứa từ ngữ đó
    Gloss.fromAllusionsDb().forEach(e => {
      const hit = works.filter(w => this.findLine(w.id, [e.toks]));
      if (!hit.length) addAuto(e, null); else hit.forEach(w => addAuto(e, w.id));
    });
    const all = curated.concat(Array.from(autos.values()));
    all.forEach(x => { x.letter = this.letterOf(x.term); x.hasEx = (x.vidu || []).length > 0; });
    all.sort((a, b) => a.term.localeCompare(b.term, 'vi', { sensitivity: 'base' }) || a.term.localeCompare(b.term, 'vi'));
    this.cache = all;
    return all;
  },

  /* ---------- tìm câu trong tác phẩm có chứa từ ngữ ---------- */
  workLines(wid) {
    if (this.lineCache[wid]) return this.lineCache[wid];
    const t = workDetail.get(wid) || {};
    const out = [];
    ['vanBan', 'quocNgu', 'dichNghia', 'dichTho', 'vanBanSgk'].forEach(f => {
      String(t[f] || '').split('\n').map(s => s.trim()).filter(Boolean).forEach(line => {
        out.push({ line, words: Gloss.words(line) });
      });
    });
    this.lineCache[wid] = out;
    return out;
  },

  // tìm lần xuất hiện đầu tiên của một trong các dãy âm tiết; trả về {line, a, b} (chỉ số âm tiết)
  findLine(wid, toksList) {
    const lines = this.workLines(wid);
    for (const L of lines) {
      const ws = L.words;
      for (const tk of toksList) {
        if (!tk.length) continue;
        for (let i = 0; i + tk.length <= ws.length; i++) {
          let ok = true;
          for (let j = 0; j < tk.length; j++) if (ws[i + j].n !== tk[j]) { ok = false; break; }
          if (ok) return { line: L.line, words: ws, a: i, b: i + tk.length };
        }
      }
    }
    return null;
  },

  markHit(hit) {
    const line = hit.line;
    let st = hit.words[hit.a].start, en = hit.words[hit.b - 1].end;
    let a = 0, b = line.length, pre = '', post = '';
    if (line.length > 220) {
      // đoạn văn dài: lấy câu chứa từ ngữ
      const before = line.slice(0, st), after = line.slice(en);
      const m = before.match(/.*[.!?…;:]["”’»]?\s+/s);
      if (m) { a = m[0].length; pre = '…'; }
      const n = after.search(/[.!?…](?=["”’»]?(\s|$))/);
      if (n >= 0) { b = en + n + 1; if (b < line.length - 2) post = '…'; }
    }
    // bỏ dấu ngoặc kép, khoảng trắng thừa ở hai đầu (thẻ q đã tự thêm ngoặc kép)
    while (a < st && /[\s“”"'‘’«»]/.test(line[a])) a++;
    while (b > en && /[\s“”"'‘’«»]/.test(line[b - 1])) b--;
    return pre + this.e(line.slice(a, st)) + '<mark>' + this.e(line.slice(st, en)) + '</mark>' + this.e(line.slice(en, b)) + post;
  },

  // in đậm từ ngữ trong câu ví dụ
  markIn(text, toksList) {
    const ws = Gloss.words(text);
    for (const tk of toksList) {
      if (!tk.length) continue;
      for (let i = 0; i + tk.length <= ws.length; i++) {
        let ok = true;
        for (let j = 0; j < tk.length; j++) if (ws[i + j].n !== tk[j]) { ok = false; break; }
        if (ok) { const st = ws[i].start, en = ws[i + tk.length - 1].end; return this.e(text.slice(0, st)) + '<b>' + this.e(text.slice(st, en)) + '</b>' + this.e(text.slice(en)); }
      }
    }
    return this.e(text);
  },

  /* ---------- lọc ---------- */
  filtered() {
    const all = this.build();
    const f = LEX_FILTERS.find(x => x[0] === this.type);
    const q = this.q.trim().toLowerCase();
    const qk = q ? this.keyOf(q) : '';
    return all.filter(x => {
      if (f && f[2] && !f[2].includes(x.loai)) return false;
      if (this.type === 'auto' && !x.auto) return false;
      if (this.work !== 'all' && !(x.works || []).includes(this.work)) return false;
      if (this.onlyEx && !x.hasEx) return false;
      if (q) {
        const hay = [x.term, x.han, (x.alias || []).join(' '), x.nghia].join(' ').toLowerCase();
        if (!hay.includes(q) && !(qk && this.termsOf(x).some(t => this.keyOf(t).includes(qk)))) return false;
      }
      return true;
    });
  },

  /* ---------- trang ---------- */
  renderView(container) {
    const works = (MEDIEVAL_DATA.works || []).slice().sort((a, b) => a.title.localeCompare(b.title, 'vi'));
    container.innerHTML = `
      <div class="animated-fade-in lx-page">
        ${app.pageHeader('fa-spell-check', 'Hệ Thống Từ Ngữ', 'Thuật ngữ, từ khó, điển tích – điển cố trong các văn bản; xếp theo thứ tự chữ cái, có giải thích, phân loại và câu ví dụ trong nhiều ngữ cảnh.', 'lexicon', 'Thêm từ ngữ')}
        <div class="lx-controls">
          <div class="search-box lx-search"><i class="fa-solid fa-magnifying-glass"></i>
            <input type="text" id="lx-q" placeholder="Tìm từ ngữ, chữ Hán hoặc nghĩa… (vd: bĩ cực, chín suối, 天)" value="${this.e(this.q)}" oninput="Lexicon.setQ(this.value)"></div>
          <select id="lx-work" onchange="Lexicon.setWork(this.value)" aria-label="Lọc theo tác phẩm">
            <option value="all">Tất cả tác phẩm</option>
            ${works.map(w => `<option value="${this.e(w.id)}" ${this.work === w.id ? 'selected' : ''}>${this.e(w.title)}${w.extended ? ' (đọc mở rộng)' : ''}</option>`).join('')}
          </select>
          <label class="lx-check"><input type="checkbox" ${this.onlyEx ? 'checked' : ''} onchange="Lexicon.setOnlyEx(this.checked)"> Chỉ mục có câu ví dụ</label>
        </div>
        <div class="period-pills lx-types" id="lx-types"></div>
        <nav class="lx-letters" id="lx-letters" aria-label="Chữ cái"></nav>
        <p class="lx-stats" id="lx-stats"></p>
        <div id="lx-list"></div>
      </div>`;
    this.refresh();
  },

  refresh() {
    const list = this.filtered();
    const all = this.build();
    const T = document.getElementById('lx-types');
    if (T) T.innerHTML = LEX_FILTERS.map(([k, label, set]) => {
      const n = all.filter(x => (!set || set.includes(x.loai)) && (k !== 'auto' || x.auto)).length;
      return `<button class="pill-btn ${this.type === k ? 'active' : ''}" onclick="Lexicon.setType('${k}')">${label} <small>${n}</small></button>`;
    }).join('');
    const have = new Set(list.map(x => x.letter));
    const Lb = document.getElementById('lx-letters');
    if (Lb) Lb.innerHTML = VI_LETTERS.map(L => have.has(L)
      ? `<a href="#lx-L-${L}" onclick="event.preventDefault(); Lexicon.jump('${L}')">${L}</a>` : `<span>${L}</span>`).join('');
    const S = document.getElementById('lx-stats');
    if (S) S.innerHTML = `Đang hiển thị <b>${list.length}</b> mục (${list.filter(x => x.hasEx).length} mục có câu ví dụ). Bấm vào một từ ngữ để xem giải thích, phân loại, câu chuyện gốc và câu ví dụ.`
      + (this.work !== 'all' ? ` <button class="btn btn-outline btn-sm" onclick="Lexicon.setWork('all')">Bỏ lọc tác phẩm</button>` : '');
    const box = document.getElementById('lx-list');
    if (!box) return;
    if (!list.length) { box.innerHTML = '<div class="kn-empty">Không tìm thấy từ ngữ phù hợp.</div>'; return; }
    let html = '', cur = null;
    list.forEach(x => {
      if (x.letter !== cur) {
        if (cur !== null) html += '</div>';
        cur = x.letter;
        html += `<h3 class="lx-letter" id="lx-L-${cur}">${cur}</h3><div class="lx-group">`;
      }
      html += this.itemHtml(x, list.length <= 3 || x.id === this.openId);
    });
    box.innerHTML = html + '</div>';
    box.querySelectorAll('details[open]').forEach(d => this.fill(d));
  },

  itemHtml(x, open) {
    const cls = LEX_CLS[x.loai] || 'lx-auto';
    return `<div class="lx-row ed-item">
      ${x.auto ? '' : Editor.tools('lexicon', x.id, { noMove: true })}
      <details class="lx-item${x.auto ? ' lx-is-auto' : ''}" data-id="${this.e(x.id)}"${open ? ' open' : ''} ontoggle="Lexicon.fill(this)">
        <summary>
          <span class="lx-term">${this.e(x.term)}</span>${x.han ? `<span class="lx-han" lang="zh-Hant">${this.e(x.han)}</span>` : ''}
          <span class="lx-badge ${cls}">${this.e(x.loai)}</span>${x.tuLoai ? `<span class="lx-pos">${this.e(x.tuLoai)}</span>` : ''}
          ${x.hasEx ? '<span class="lx-has-ex" title="Có câu ví dụ"><i class="fa-solid fa-pen-nib"></i></span>' : ''}
          <span class="lx-short">${this.e(x.nghia || '')}</span>
        </summary>
        <div class="lx-body"></div>
      </details></div>`;
  },

  fill(d) {
    if (!d.open) return;
    const body = d.querySelector('.lx-body');
    if (!body || body.dataset.done) return;
    const x = this.build().find(y => y.id === d.dataset.id);
    if (!x) return;
    body.dataset.done = '1';
    body.innerHTML = this.bodyHtml(x);
  },

  bodyHtml(x) {
    const toksList = this.termsOf(x).map(t => this.toks(t)).filter(t => t.length);
    const workOf = id => (MEDIEVAL_DATA.works || []).find(w => w.id === id);
    const meanings = x.auto && (x.meanings || []).length > 1
      ? `<ul class="lx-means">${x.meanings.map(m => `<li>${this.e(m.text)}${m.work && workOf(m.work) ? ` <small>(${this.e(workOf(m.work).title)})</small>` : ''}</li>`).join('')}</ul>`
      : `<p>${this.e(x.nghia || 'Chưa có lời giải.')}</p>`;
    const cls = [['Loại', x.loai], ['Từ loại', x.tuLoai], ['Nguồn gốc', x.nguonGoc || (x.auto ? '' : LEX_ORIGIN[x.loai])]].filter(p => p[1]);
    const ex = (x.vidu || []).map(l => {
      const i = l.indexOf('|');
      const ctx = i > 0 ? l.slice(0, i).trim() : 'Ví dụ', s = i > 0 ? l.slice(i + 1).trim() : l.trim();
      return `<li><span class="lx-ctx">${this.e(ctx)}</span> ${this.markIn(s, toksList)}</li>`;
    }).join('');
    const inWorks = (x.works || []).map(id => {
      const w = workOf(id); if (!w) return '';
      const hit = this.findLine(id, toksList);
      return `<li><a href="#" onclick="event.preventDefault(); workDetail.open('${this.e(id)}')"><i class="fa-solid fa-book-open"></i> ${this.e(w.title)}</a>${hit ? `<q>${this.markHit(hit)}</q>` : ''}</li>`;
    }).filter(Boolean).join('');
    return `
      <div class="lx-def"><b>Giải thích</b>${meanings}</div>
      ${cls.length ? `<div class="lx-class">${cls.map(([k, v]) => `<span><small>${k}</small>${this.e(v)}</span>`).join('')}</div>` : ''}
      ${x.tich ? `<div class="lx-story"><b><i class="fa-solid fa-scroll"></i> Câu chuyện gốc, xuất xứ</b><p>${this.e(x.tich)}</p></div>` : ''}
      ${ex ? `<div class="lx-ex"><b><i class="fa-solid fa-pen-nib"></i> Đặt câu trong các ngữ cảnh</b><ul>${ex}</ul></div>` : ''}
      ${inWorks ? `<div class="lx-in"><b><i class="fa-solid fa-quote-left"></i> Trong tác phẩm</b><ul>${inWorks}</ul></div>` : ''}`;
  },

  setQ(v) { this.q = v; this.openId = null; this.refresh(); },
  setType(t) { this.type = t; this.refresh(); },
  setWork(w) { this.work = w; const s = document.getElementById('lx-work'); if (s) s.value = w; this.refresh(); },
  setOnlyEx(v) { this.onlyEx = v; this.refresh(); },
  jump(L) { const el = document.getElementById('lx-L-' + L); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); },

  leaveWork() { if (window.workDetail && workDetail.currentWorkId) workDetail.close(); },
  openForWork(wid) { this.leaveWork(); this.work = wid; this.q = ''; this.type = 'all'; this.onlyEx = false; this.openId = null; app.goto('lexicon'); window.scrollTo(0, 0); },
  openEntry(id) {
    this.leaveWork();
    const x = this.build().find(y => y.id === id);
    this.work = 'all'; this.type = 'all'; this.onlyEx = false; this.q = x ? x.term : ''; this.openId = id;
    app.goto('lexicon');
    setTimeout(() => { const d = document.querySelector(`.lx-item[data-id="${CSS.escape(id)}"]`); if (d) { d.open = true; this.fill(d); d.scrollIntoView({ block: 'center' }); } }, 30);
  },

  /* ---------- dùng trên trang tác phẩm ---------- */
  // mục biên soạn khớp với khóa chú giải (để thêm câu ví dụ vào ô giải nghĩa)
  entryForKey(key) {
    if (!key) return null;
    return this.build().find(x => !x.auto && this.termsOf(x).some(t => this.keyOf(t) === key)) || null;
  },
  // mục biên soạn gắn với một tác phẩm
  forWork(wid) { return this.build().filter(x => !x.auto && (x.works || []).includes(wid)); },
  // chú giải bổ sung cho trang tác phẩm (để tô sáng các từ ngữ đã biên soạn có trong văn bản)
  glossFor(wid) {
    const map = { 'Điển tích': 'Điển tích', 'Điển cố': 'Điển cố', 'Từ Hán Việt': 'Từ khó', 'Từ thuần Việt': 'Từ cổ' };
    const out = [];
    Store.items('lexicon').filter(x => (x.works || []).includes(wid)).forEach(x => {
      const proper = x.loai === 'Tên riêng' || /riêng/.test(x.tuLoai || '');
      this.termsOf(x).forEach(t => {
        const e = Gloss.makeEntry(map[x.loai] || 'Chú giải', t, x.nghia, 'Hệ thống từ ngữ');
        if (!e) return;
        if (e.toks.length === 1 && !proper) return;      // từ một âm tiết dễ trùng nghĩa khác: không tự tô sáng
        e.caseSensitive = e.toks.length === 1 && proper;
        e.lexId = x.id;
        out.push(e);
      });
    });
    return out;
  }
};
window.Lexicon = Lexicon;
