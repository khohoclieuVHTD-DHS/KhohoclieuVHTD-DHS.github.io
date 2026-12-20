/**
 * KHO TÀI LIỆU – các tab nội dung:
 *   - Kiến thức Hán Nôm: hệ thống hóa bằng sơ đồ (dòng thời gian, bảng so sánh, thẻ cấu tạo chữ, sơ đồ tỏa nhánh…)
 *   - Phiếu học tập: chia theo lớp 10, 11, 12; in được
 *   - Hoạt động thực hành
 * Dữ liệu: Store "knowledge", "worksheets", "practices" (dữ liệu gốc trong js/content-knowledge.js, js/content-worksheets.js).
 */
const KNOWLEDGE_KINDS = {
  timeline: { label: 'Dòng thời gian', fmt: 'Mốc thời gian | Tiêu đề | Nội dung | hệ chữ (han, nom, qn hoặc bt)' },
  compare:  { label: 'Bảng so sánh', fmt: 'Dòng đầu là tên các cột; các ô cách nhau bằng dấu |' },
  nom:      { label: 'Thẻ cấu tạo chữ', fmt: 'Cách tạo chữ | Chữ | Cách đọc | Giải thích' },
  steps:    { label: 'Sơ đồ các bước', fmt: 'Số | Tiêu đề | Nội dung' },
  mindmap:  { label: 'Sơ đồ tỏa nhánh', fmt: 'Tên nhánh | Nội dung | biểu tượng (vd: scroll, globe)' },
  heritage: { label: 'Danh sách di sản', fmt: 'Năm | Tên di sản | Cấp ghi danh | Mô tả' },
  cards:    { label: 'Thẻ thông tin', fmt: 'biểu tượng | Tiêu đề | Nội dung' },
  gallery:  { label: 'Bộ ảnh tư liệu', fmt: 'Đường link ảnh | Chú thích | Đường link nguồn' },
  sources:  { label: 'Danh sách tài liệu', fmt: 'Tên tài liệu | Đường link (nếu có)' }
};
const KN_SYS = {
  han: { label: 'Chữ Hán', color: '#8B1E1E' },
  nom: { label: 'Chữ Nôm', color: '#B7791F' },
  qn:  { label: 'Chữ Quốc ngữ', color: '#1F5F8B' },
  bt:  { label: 'Bảo tồn – số hóa', color: '#6B46C1' }
};
const WS_STEPS = [
  ['buoc1', 'Văn bản', 'fa-book-open'],
  ['buoc2', 'Chú giải', 'fa-language'],
  ['buoc3', 'Đối chiếu nguyên tác', 'fa-code-compare'],
  ['buoc4', 'Tổng hợp – vận dụng', 'fa-lightbulb']
];

const Knowledge = {
  wsGrade: 'all',

  split(line) { return String(line || '').split('|').map(s => s.trim()); },
  e(s) { return edEsc(s); },
  safeUrl(u) { u = String(u || '').trim(); return /^(https?:\/\/|assets\/)/i.test(u) ? u : ''; },
  icon(name, def) { const n = String(name || '').trim().replace(/^fa-/, ''); return 'fa-' + (/^[a-z0-9-]+$/.test(n) ? n : (def || 'circle-info')); },

  /* ======================= KIẾN THỨC HÁN NÔM ======================= */
  renderKnowledge() {
    const list = Store.items('knowledge');
    if (!list.length) return '<div class="kn-empty">Chưa có nội dung kiến thức.</div>';
    const toc = list.map((k, i) => `<a href="#kn-${this.e(k.id)}" onclick="event.preventDefault(); Knowledge.jump('${this.e(k.id)}')"><span>${i + 1}</span>${this.e(k.title)}</a>`).join('');
    return `
      <div class="kn-intro">
        <div class="kn-intro-text">
          <h3><i class="fa-solid fa-diagram-project"></i> Chữ viết của người Việt và giá trị của di sản Hán Nôm</h3>
          <p>Kiến thức được hệ thống hóa thành sơ đồ từ các bài báo, tài liệu nghiên cứu (nguồn ghi cuối mỗi mục). Bấm vào một mục để đi tới.</p>
        </div>
        <div class="kn-legend">${Object.keys(KN_SYS).map(k => `<span><i style="background:${KN_SYS[k].color}"></i>${KN_SYS[k].label}</span>`).join('')}</div>
      </div>
      <nav class="kn-toc">${toc}</nav>
      ${list.map((k, i) => this.renderSection(k, i)).join('')}`;
  },

  jump(id) {
    const el = document.getElementById('kn-' + id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  renderSection(k, i) {
    const fn = { timeline: 'kTimeline', compare: 'kCompare', nom: 'kNom', steps: 'kSteps', mindmap: 'kMind', heritage: 'kHeritage', cards: 'kCards', gallery: 'kGallery', sources: 'kSources' }[k.kind] || 'kCards';
    const items = (k.items || []).filter(x => String(x).trim());
    const src = (k.sources || []).filter(x => String(x).trim());
    return `
      <section class="kn-sec ed-item animated-fade-in" id="kn-${this.e(k.id)}">
        ${Editor.tools('knowledge', k.id)}
        <h3 class="kn-title"><span class="kn-num">${i + 1}</span>${this.e(k.title)}</h3>
        ${k.intro ? `<p class="kn-lead">${this.e(k.intro)}</p>` : ''}
        ${this[fn](items, k)}
        ${k.note ? `<div class="kn-note"><i class="fa-solid fa-lightbulb"></i> ${this.e(k.note)}</div>` : ''}
        ${src.length ? `<details class="kn-src"><summary><i class="fa-solid fa-book"></i> Nguồn tham khảo (${src.length})</summary><ul>${src.map(s => this.srcItem(s)).join('')}</ul></details>` : ''}
      </section>`;
  },

  srcItem(line) {
    const [name, url] = this.split(line);
    const u = this.safeUrl(url);
    return `<li>${u ? `<a href="${this.e(u)}" target="_blank" rel="noopener">${this.e(name)}</a>` : this.e(name)}</li>`;
  },

  // "Từ 111 TCN" -> -111; "1070 – 1076" -> 1070; không có số -> null
  yearOf(s) {
    const m = String(s || '').match(/(\d{3,4})/);
    if (!m) return null;
    const y = Number(m[1]);
    return /TCN/i.test(s) ? -y : y;
  },

  kTimeline(items, k) {
    const rows = items.map(l => this.split(l));
    // Sơ đồ ba dòng chữ song hành
    const spans = (k.spans || []).map(l => this.split(l)).filter(p => KN_SYS[p[0]] && !isNaN(+p[1]) && !isNaN(+p[2]));
    let chart = '';
    if (spans.length) {
      const y0 = -200, y1 = 2040, X0 = 150, X1 = 985;
      const x = y => X0 + (Math.max(y0, Math.min(y1, y)) - y0) / (y1 - y0) * (X1 - X0);
      const H = 40 + spans.length * 52 + 40;
      const ticks = [[-111, '111 TCN'], [500, '500'], [1000, '1000'], [1500, '1500'], [1919, '1919'], [2026, 'nay']];
      let svg = `<svg class="kn-streams" viewBox="0 0 1000 ${H}" role="img" aria-label="Ba hệ chữ của người Việt theo thời gian">`;
      ticks.forEach(([y, lb]) => {
        svg += `<line x1="${x(y)}" y1="22" x2="${x(y)}" y2="${H - 26}" class="kn-grid"/><text x="${x(y)}" y="${H - 8}" class="kn-tick" text-anchor="middle">${lb}</text>`;
      });
      spans.forEach((p, r) => {
        const sys = KN_SYS[p[0]], yy = 36 + r * 52, a = x(+p[1]), b = x(+p[2]);
        svg += `<text x="8" y="${yy + 15}" class="kn-row-lb" fill="${sys.color}">${this.e(sys.label)}</text>`;
        svg += `<rect x="${a}" y="${yy}" width="${Math.max(6, b - a)}" height="20" rx="10" fill="${sys.color}" opacity=".9"><title>${this.e(p[3] || sys.label)}</title></rect>`;
        if (+p[2] >= 2026) svg += `<path d="M${b - 2} ${yy} l12 10 l-12 10 z" fill="${sys.color}"/>`;
        const right = a > 560;   // thanh nằm bên phải: canh nhãn theo cuối thanh để không tràn
        svg += `<text x="${right ? b : a}" y="${yy - 5}" class="kn-span-lb" text-anchor="${right ? 'end' : 'start'}">${this.e(p[3] || '')}</text>`;
        rows.filter(rw => rw[3] === p[0]).forEach(rw => {
          const y = this.yearOf(rw[0]); if (y === null) return;
          svg += `<circle cx="${x(y)}" cy="${yy + 10}" r="5.5" fill="#fff" stroke="${sys.color}" stroke-width="2.5"><title>${this.e(rw[0] + ': ' + rw[1])}</title></circle>`;
        });
      });
      svg += '</svg>';
      chart = `<div class="kn-chart">${svg}<p class="kn-chart-cap">Sơ đồ: thời gian sử dụng của ba hệ chữ (mỗi chấm tròn là một mốc trong dòng thời gian bên dưới; rê chuột để xem).</p></div>`;
    }
    const tl = rows.map(([yr, title, text, sys]) => {
      const c = (KN_SYS[sys] || KN_SYS.han).color;
      return `<li style="--c:${c}"><div class="kn-tl-year">${this.e(yr)}</div>
        <div class="kn-tl-body"><span class="kn-tl-tag" style="background:${c}">${this.e((KN_SYS[sys] || {}).label || '')}</span>
        <h4>${this.e(title)}</h4><p>${this.e(text)}</p></div></li>`;
    }).join('');
    return `${chart}<ol class="kn-timeline">${tl}</ol>`;
  },

  kCompare(items) {
    if (!items.length) return '';
    const [head, ...body] = items.map(l => this.split(l));
    const colCls = i => ['', 'kn-c-han', 'kn-c-nom', 'kn-c-qn'][i] || '';
    return `<div class="kn-table-wrap"><table class="kn-table">
      <thead><tr>${head.map((h, i) => `<th class="${colCls(i)}">${this.e(h)}</th>`).join('')}</tr></thead>
      <tbody>${body.map(r => `<tr>${head.map((_, i) => `<${i ? 'td' : 'th'} class="${i ? colCls(i) : ''}">${this.e(r[i] || '')}</${i ? 'td' : 'th'}>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
  },

  kNom(items) {
    return `<div class="kn-nom-grid">${items.map(l => {
      const [how, ch, read, exp] = this.split(l);
      const self = /tự tạo/i.test(how);
      return `<div class="kn-nom ${self ? 'kn-nom-self' : ''}">
        <div class="kn-nom-glyph" lang="vi-Hani">${this.e(ch)}</div>
        <div class="kn-nom-read">${this.e(read)}</div>
        <div class="kn-nom-how">${this.e(how)}</div>
        <p>${this.e(exp)}</p></div>`;
    }).join('')}</div>
    <p class="kn-hint"><i class="fa-solid fa-circle-info"></i> Thẻ viền vàng: chữ Nôm do người Việt tự tạo; thẻ viền đỏ: mượn nguyên chữ Hán. Bấm vào chữ trên trang tác phẩm để tra nghĩa từng chữ.</p>`;
  },

  kSteps(items) {
    return `<ol class="kn-steps">${items.map(l => {
      const [n, title, text] = this.split(l);
      return `<li><span class="kn-step-n">${this.e(n)}</span><h4>${this.e(title)}</h4><p>${this.e(text)}</p></li>`;
    }).join('')}</ol>`;
  },

  kMind(items, k) {
    return `<div class="kn-mind">
      <div class="kn-mind-hub"><i class="fa-solid fa-landmark-dome"></i><span>${this.e(k.hub || k.title)}</span></div>
      <div class="kn-mind-branches">${items.map((l, i) => {
        const [name, text, ic] = this.split(l);
        return `<div class="kn-mind-node" style="--i:${i}"><div class="kn-mind-ic"><i class="fa-solid ${this.icon(ic, 'circle-nodes')}"></i></div>
          <h4>${this.e(name)}</h4><p>${this.e(text)}</p></div>`;
      }).join('')}</div></div>`;
  },

  kHeritage(items) {
    return `<div class="kn-heri">${items.map(l => {
      const [yr, name, level, text] = this.split(l);
      const world = /thế giới/i.test(level);
      return `<div class="kn-heri-item ${world ? 'kn-world' : ''}">
        <div class="kn-heri-top"><span class="kn-heri-year">${this.e(yr)}</span><span class="kn-heri-lv">${world ? '<i class="fa-solid fa-globe"></i> ' : '<i class="fa-solid fa-earth-asia"></i> '}${this.e(level)}</span></div>
        <h4>${this.e(name)}</h4><p>${this.e(text)}</p></div>`;
    }).join('')}</div>`;
  },

  kCards(items) {
    return `<div class="kn-cards">${items.map(l => {
      const [ic, title, text] = this.split(l);
      return `<div class="kn-card"><i class="fa-solid ${this.icon(ic)}"></i><h4>${this.e(title)}</h4><p>${this.e(text)}</p></div>`;
    }).join('')}</div>`;
  },

  kGallery(items) {
    return `<div class="kn-gallery">${items.map(l => {
      const [src, cap, link] = this.split(l);
      const s = this.safeUrl(src), u = this.safeUrl(link) || s;
      if (!s) return '';
      return `<figure><a href="${this.e(u)}" target="_blank" rel="noopener"><img src="${this.e(s)}" alt="${this.e(cap)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.closest('figure').classList.add('kn-img-err')"></a>
        <figcaption>${this.e(cap)}</figcaption></figure>`;
    }).join('')}</div>`;
  },

  kSources(items) {
    return `<ul class="kn-sources">${items.map(l => this.srcItem(l)).join('')}</ul>`;
  },

  /* ======================= PHIẾU HỌC TẬP ======================= */
  setGrade(g) { this.wsGrade = g; docManager.renderDocumentsView(); },

  renderWorksheets() {
    const all = Store.items('worksheets');
    const cnt = g => all.filter(w => String(w.lop) === g).length;
    const pill = (g, label) => `<button class="pill-btn ${this.wsGrade === g ? 'active' : ''}" onclick="Knowledge.setGrade('${g}')">${label}</button>`;
    const grades = this.wsGrade === 'all' ? ['10', '11', '12'] : [this.wsGrade];
    const groups = grades.map(g => {
      const list = all.filter(w => String(w.lop) === g);
      if (!list.length) return '';
      return `<h3 class="ws-group"><i class="fa-solid fa-layer-group"></i> Lớp ${g} <span>${list.length} phiếu</span></h3>
        <div class="ws-grid">${list.map(w => this.wsCard(w)).join('')}</div>`;
    }).join('');
    const other = all.filter(w => !['10', '11', '12'].includes(String(w.lop)));
    return `
      <div class="ws-top">
        <div class="period-pills">${pill('all', `Tất cả (${all.length})`)}${pill('10', `Lớp 10 (${cnt('10')})`)}${pill('11', `Lớp 11 (${cnt('11')})`)}${pill('12', `Lớp 12 (${cnt('12')})`)}</div>
        <p class="ws-howto"><i class="fa-solid fa-route"></i> Mỗi phiếu gồm 4 bước khai thác văn bản: <b>Văn bản → Chú giải → Đối chiếu nguyên tác → Tổng hợp – vận dụng</b>. Bấm <b>In phiếu</b> để in hoặc lưu thành PDF.</p>
      </div>
      ${groups || '<div class="kn-empty">Chưa có phiếu học tập cho lớp này.</div>'}
      ${this.wsGrade === 'all' && other.length ? `<h3 class="ws-group">Phiếu chung</h3><div class="ws-grid">${other.map(w => this.wsCard(w)).join('')}</div>` : ''}`;
  },

  workTitle(id) { const w = MEDIEVAL_DATA.works.find(x => x.id === id); return w ? w.title : ''; },

  wsCard(w) {
    const id = this.e(w.id);
    const hasWork = w.workId && MEDIEVAL_DATA.works.some(x => x.id === w.workId);
    return `
      <article class="ws-card ed-item animated-fade-in">
        ${Editor.tools('worksheets', w.id)}
        <div class="ws-head"><span class="ws-lop">${w.lop ? 'Lớp ' + this.e(w.lop) : 'Chung'}</span><h4>${this.e(w.title)}</h4></div>
        ${w.mucTieu ? `<p class="ws-goal"><b>Mục tiêu:</b> ${this.e(w.mucTieu)}</p>` : ''}
        <div class="ws-steps">${WS_STEPS.map(([key, label, ic], i) => (w[key] || []).length ? `
          <details${i === 0 ? ' open' : ''}><summary><span class="ws-n">${i + 1}</span><i class="fa-solid ${ic}"></i> ${label}</summary>
            <ol>${w[key].map(q => `<li>${this.e(q)}</li>`).join('')}</ol></details>` : '').join('')}</div>
        ${w.ghiChu ? `<p class="ws-note"><i class="fa-solid fa-chalkboard-user"></i> ${this.e(w.ghiChu)}</p>` : ''}
        <div class="ws-actions">
          <button class="btn btn-primary btn-sm" onclick="Knowledge.printWorksheet('${id}')"><i class="fa-solid fa-print"></i> In phiếu</button>
          ${hasWork ? `<button class="btn btn-outline btn-sm" onclick="workDetail.open('${this.e(w.workId)}')"><i class="fa-solid fa-book-open"></i> Mở văn bản</button>` : ''}
          ${hasWork ? `<button class="btn btn-outline btn-sm" onclick="Lexicon.openForWork('${this.e(w.workId)}')"><i class="fa-solid fa-spell-check"></i> Từ ngữ của bài</button>` : ''}
        </div>
      </article>`;
  },

  // văn bản kèm theo phiếu (chỉ khi đủ ngắn)
  textAppendix(workId) {
    if (!window.workDetail) return '';
    const t = workDetail.get(workId) || {};
    const lines = x => String(x || '').split('\n').map(s => s.trim()).filter(Boolean);
    const Q = lines(t.quocNgu), D = lines(t.dichNghia), V = lines(t.vanBan);
    const esc = s => this.e(s);
    if (Q.length && Q.length <= 45) {
      const off = D.length === Q.length - 1 ? 1 : 0;
      return `<div class="sec"><h3>VĂN BẢN THAM KHẢO</h3><table class="tx"><tr><th>Phiên âm</th><th>Dịch nghĩa</th></tr>
        ${Q.map((q, i) => `<tr><td>${esc(q)}</td><td>${esc(i - off >= 0 ? (D[i - off] || '') : '')}</td></tr>`).join('')}</table></div>`;
    }
    if (!Q.length && V.length && V.length <= 45) return `<div class="sec"><h3>VĂN BẢN THAM KHẢO</h3><div class="vb">${V.map(esc).join('<br>')}</div></div>`;
    return `<p class="muted">Văn bản: xem sách giáo khoa hoặc trang tác phẩm trên web Văn Học Trung Đại.</p>`;
  },

  printWorksheet(id) {
    const w = Store.items('worksheets').find(x => x.id === id);
    if (!w) return;
    const work = MEDIEVAL_DATA.works.find(x => x.id === w.workId) || {};
    const esc = s => this.e(s);
    let n = 0;
    const steps = WS_STEPS.map(([key, label], i) => (w[key] || []).length ? `
      <div class="sec"><h3>BƯỚC ${i + 1}. ${label.toUpperCase()}</h3>
        ${w[key].map(q => `<p class="q"><b>Câu ${++n}.</b> ${esc(q)}</p><div class="box"></div>`).join('')}</div>` : '').join('');
    const win = window.open('', '_blank');
    if (!win) { alert('Trình duyệt đã chặn cửa sổ in. Hãy cho phép cửa sổ bật lên (pop-up) rồi bấm lại.'); return; }
    win.document.write(`<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>Phiếu học tập – ${esc(w.title)}</title>
      <style>
        body{font-family:'Times New Roman',serif;font-size:13pt;line-height:1.45;color:#000;margin:28px 40px}
        .head{text-align:center;border-bottom:2px solid #000;padding-bottom:8px;margin-bottom:14px}
        .head h1{font-size:16pt;margin:0 0 4px;text-transform:uppercase}.head p{margin:2px 0}
        .info{display:flex;justify-content:space-between;gap:16px;margin:8px 0 12px}
        .goal{border:1px solid #000;padding:8px 10px;margin-bottom:14px}
        .sec{margin:0 0 12px;page-break-inside:auto}.sec h3{font-size:12.5pt;background:#eee;padding:4px 8px;margin:10px 0 6px}
        .q{margin:6px 0 2px}.box{border:1px dashed #777;min-height:62px;margin:2px 0 8px}
        table.tx{border-collapse:collapse;width:100%;font-size:12pt}table.tx th,table.tx td{border:1px solid #999;padding:3px 6px;vertical-align:top;text-align:left}
        .vb{font-size:12pt}.muted{font-style:italic;color:#444}
        .foot{margin-top:18px;font-size:11pt;color:#333;border-top:1px solid #999;padding-top:6px}
        @media print{body{margin:12mm 14mm}}
      </style></head><body>
      <div class="head"><h1>Phiếu học tập – Ngữ văn ${w.lop ? esc(w.lop) : ''}</h1>
        <p><b>${esc(w.title)}</b></p>
        ${work.genre ? `<p>${esc(work.genre)}${work.year ? ' · ' + esc(work.year) : ''}</p>` : ''}</div>
      <div class="info"><span>Họ và tên: ..............................................................</span><span>Lớp: ..............</span><span>Nhóm: ........</span></div>
      ${w.mucTieu ? `<div class="goal"><b>Mục tiêu:</b> ${esc(w.mucTieu)}</div>` : ''}
      ${steps}
      ${w.workId ? this.textAppendix(w.workId) : ''}
      <div class="foot">Kho học liệu số Văn học trung đại (đề tài T.26.XH.503.09, Trường ĐHSP – Đại học Huế) · Tra từ: hvdic.thivien.net</div>
      <script>window.onload=function(){window.print()}<\/script></body></html>`);
    win.document.close();
  },

  /* ======================= KHO SÁCH GIÁO KHOA ======================= */
  tbGrade: 'all',
  tbFocus: null,
  setTbGrade(g) { this.tbGrade = g; this.tbFocus = null; docManager.renderDocumentsView(); },

  // các văn bản của kho học liệu nằm trong một cuốn SGK (theo lớp, tập), nhóm theo bài
  tbWorks(b) {
    if (!b.chinh || !b.lop || !b.tap) return [];
    return (MEDIEVAL_DATA.works || []).filter(w => w.sgk && Number(w.sgk.lop) === Number(b.lop) && Number(w.sgk.tap) === Number(b.tap))
      .sort((x, y) => (x.sgk.bai - y.sgk.bai) || (x.sgk.trang - y.sgk.trang));
  },

  renderTextbooks() {
    const all = Store.items('textbooks');
    const byGrade = g => all.filter(b => String(b.lop) === g);
    const pill = (g, label) => `<button class="pill-btn ${this.tbGrade === g ? 'active' : ''}" onclick="Knowledge.setTbGrade('${g}')">${label}</button>`;
    const grades = this.tbGrade === 'all' ? ['10', '11', '12'] : (['10', '11', '12'].includes(this.tbGrade) ? [this.tbGrade] : []);
    const nWorks = all.reduce((n, b) => n + this.tbWorks(b).length, 0);
    const main = all.find(b => b.chinh);
    const groups = grades.map(g => {
      const list = byGrade(g);
      if (!list.length) return '';
      return `<h3 class="ws-group"><i class="fa-solid fa-layer-group"></i> Lớp ${g} <span>${list.length} cuốn</span></h3>
        <div class="tb-grid">${list.map(b => this.tbCard(b)).join('')}</div>`;
    }).join('');
    const others = all.filter(b => !['10', '11', '12'].includes(String(b.lop)));
    return `
      <div class="tb-intro">
        <div><h3><i class="fa-solid fa-book"></i> Sách giáo khoa Ngữ văn THPT (Chương trình GDPT 2018)</h3>
          <p>Kho học liệu bám theo bộ <b>${this.e(main ? main.boSach : 'Kết nối tri thức với cuộc sống')}</b>${main && main.nxb ? ` (NXB ${this.e(main.nxb)})` : ''}: số bài, số trang ghi ở mỗi tác phẩm là của bộ sách này (${nWorks} văn bản đã gắn vào sách). Bấm <b>Đọc sách điện tử</b> để mở nền tảng chính thức của nhà xuất bản; bấm tên văn bản để mở trong kho học liệu.</p></div>
        <p class="tb-copy"><i class="fa-solid fa-circle-info"></i> Sách giáo khoa có bản quyền. Web chỉ dẫn link tới nơi đọc chính thức (thường phải đăng ký tài khoản miễn phí), không lưu bản sao sách.</p>
      </div>
      <div class="period-pills" style="margin-bottom:6px;">${pill('all', `Tất cả (${all.length})`)}${pill('10', 'Lớp 10')}${pill('11', 'Lớp 11')}${pill('12', 'Lớp 12')}${others.length ? pill('khac', 'Bộ sách khác') : ''}</div>
      ${groups}
      ${(this.tbGrade === 'all' || this.tbGrade === 'khac') && others.length ? `<h3 class="ws-group"><i class="fa-solid fa-book-bookmark"></i> Các bộ sách khác (đối chiếu) <span>${others.length}</span></h3>
        <div class="tb-grid">${others.map(b => this.tbCard(b)).join('')}</div>` : ''}
      ${!groups && !((this.tbGrade === 'all' || this.tbGrade === 'khac') && others.length) ? '<div class="kn-empty">Chưa có sách trong mục này.</div>' : ''}`;
  },

  tbCard(b) {
    const works = this.tbWorks(b);
    const titles = {};
    (b.baiHoc || []).forEach(l => { const [n, t] = this.split(l); const m = String(n).match(/\d+/); if (m) titles[m[0]] = t; });
    const byBai = {};
    works.forEach(w => { (byBai[w.sgk.bai] = byBai[w.sgk.bai] || []).push(w); });
    const kind = { sgk: 'Sách giáo khoa', chuyende: 'Chuyên đề học tập', bosach: 'Bộ sách' }[b.loai] || 'Sách';
    const tapLabel = b.loai === 'chuyende' ? 'CHUYÊN ĐỀ' : (b.tap ? (Number(b.tap) === 1 ? 'TẬP MỘT' : 'TẬP HAI') : '');
    const cover = this.safeUrl(b.bia)
      ? `<img class="tb-cover-img" src="${this.e(this.safeUrl(b.bia))}" alt="${this.e(b.title)}" loading="lazy" referrerpolicy="no-referrer">`
      : `<div class="tb-cover tb-g${this.e(b.lop || 0)}${b.loai === 'chuyende' ? ' tb-cd' : ''}${b.loai === 'bosach' ? ' tb-bo' : ''}" aria-hidden="true">
          <span class="tb-c-sub">${this.e(b.boSach || '')}</span>
          <span class="tb-c-title">NGỮ VĂN</span>
          <span class="tb-c-grade">${b.lop ? this.e(b.lop) : '10 · 11 · 12'}</span>
          <span class="tb-c-tap">${this.e(tapLabel)}</span></div>`;
    const links = [];
    const u = this.safeUrl(b.docOnline);
    if (u) links.push(`<a class="btn btn-primary btn-sm" href="${this.e(u)}" target="_blank" rel="noopener" title="${this.e(b.docOnlineTen || '')}"><i class="fa-solid fa-book-open-reader"></i> Đọc sách điện tử</a>`);
    (b.lienKet || []).forEach(l => { const [name, url] = this.split(l); const v = this.safeUrl(url); if (v) links.push(`<a class="btn btn-outline btn-sm" href="${this.e(v)}" target="_blank" rel="noopener"><i class="fa-solid fa-link"></i> ${this.e(name || 'Liên kết')}</a>`); });
    const meta = [b.nxb ? 'NXB ' + b.nxb : '', b.nam].filter(Boolean).map(x => this.e(x)).join(' · ');
    return `
      <article class="tb-card ed-item animated-fade-in${this.tbFocus === b.id ? ' tb-focus' : ''}" id="tb-${this.e(b.id)}">
        ${Editor.tools('textbooks', b.id)}
        <div class="tb-top">
          ${cover}
          <div class="tb-info">
            <span class="tb-kind">${kind}${b.loai === 'bosach' ? ' (đối chiếu)' : ''}</span>
            <h4>${this.e(b.title)}</h4>
            ${b.boSach && b.loai !== 'bosach' ? `<p class="tb-series">Bộ ${this.e(b.boSach)}</p>` : ''}
            ${b.tacGia ? `<p class="tb-meta"><i class="fa-solid fa-user-pen"></i> ${this.e(b.tacGia)}</p>` : ''}
            ${meta ? `<p class="tb-meta"><i class="fa-solid fa-building-columns"></i> ${meta}</p>` : ''}
            ${b.docOnlineTen && u ? `<p class="tb-meta"><i class="fa-solid fa-globe"></i> Đọc tại: ${this.e(b.docOnlineTen)}</p>` : ''}
          </div>
        </div>
        ${b.ghiChu ? `<p class="tb-note">${this.e(b.ghiChu)}</p>` : ''}
        ${works.length ? `<div class="tb-works"><b><i class="fa-solid fa-scroll"></i> Văn bản trong kho học liệu (${works.length})</b>
          ${Object.keys(byBai).sort((x, y) => x - y).map(n => `
            <div class="tb-bai"><span class="tb-bai-n">Bài ${this.e(n)}${titles[n] ? `. ${this.e(titles[n])}` : ''}</span>
              <ul>${byBai[n].map(w => `<li><button onclick="workDetail.open('${this.e(w.id)}')"><span class="tb-page">tr. ${this.e(w.sgk.trang)}</span> ${this.e(w.title)}${w.sgk.docThem ? ' <small>(đọc thêm)</small>' : ''}</button></li>`).join('')}</ul></div>`).join('')}
        </div>` : (b.chinh && b.loai === 'sgk' ? '<p class="tb-none">Kho học liệu hiện chưa có văn bản Hán Nôm nào thuộc cuốn này.</p>' : '')}
        ${links.length ? `<div class="ws-actions">${links.join('')}</div>` : ''}
      </article>`;
  },

  // mở Kho SGK đúng cuốn chứa tác phẩm (gọi từ trang tác phẩm)
  openTextbook(lop, tap) {
    const b = Store.items('textbooks').find(x => x.chinh && Number(x.lop) === Number(lop) && Number(x.tap) === Number(tap));
    if (window.workDetail && workDetail.currentWorkId) workDetail.close();
    this.tbGrade = String(lop); this.tbFocus = b ? b.id : null;
    docManager.activeTab = 'textbooks';
    app.goto('documents');
    setTimeout(() => { const el = b && document.getElementById('tb-' + b.id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60);
  },

  /* ======================= HOẠT ĐỘNG THỰC HÀNH ======================= */
  renderPractices() {
    const list = Store.items('practices');
    if (!list.length) return '<div class="kn-empty">Chưa có hoạt động thực hành.</div>';
    return `<p class="ws-howto"><i class="fa-solid fa-person-chalkboard"></i> Các hoạt động gắn học Hán Nôm với trải nghiệm: tra cứu, giải mã chữ, dịch thơ, điền dã, tranh biện, sân khấu hóa… Có thể dùng trong giờ học, tiết ôn tập hoặc câu lạc bộ.</p>
      <div class="pr-grid">${list.map(p => this.prCard(p)).join('')}</div>`;
  },

  lopLabel(l) { l = String(l || '').trim(); return !l || l === 'all' ? 'Mọi lớp' : 'Lớp ' + l; },

  prCard(p) {
    const id = this.e(p.id);
    const sec = (title, arr, ordered) => (arr || []).length ? `<div class="pr-sec"><b>${title}</b>${ordered ? '<ol>' : '<ul>'}${arr.map(x => `<li>${this.e(x)}</li>`).join('')}${ordered ? '</ol>' : '</ul>'}</div>` : '';
    return `
      <article class="pr-card ed-item animated-fade-in">
        ${Editor.tools('practices', p.id)}
        <div class="pr-head"><div class="pr-ic"><i class="fa-solid ${this.icon(p.icon, 'person-chalkboard')}"></i></div>
          <div><h4>${this.e(p.title)}</h4>
          <div class="pr-chips"><span>${this.e(this.lopLabel(p.lop))}</span>${p.hinhThuc ? `<span><i class="fa-solid fa-users"></i> ${this.e(p.hinhThuc)}</span>` : ''}${p.thoiLuong ? `<span><i class="fa-regular fa-clock"></i> ${this.e(p.thoiLuong)}</span>` : ''}</div></div></div>
        ${p.mucTieu ? `<p class="pr-goal">${this.e(p.mucTieu)}</p>` : ''}
        <details><summary>Cách tổ chức</summary>
          ${sec('Chuẩn bị', p.chuanBi)}
          ${sec('Các bước', p.cacBuoc, true)}
          ${p.sanPham ? `<div class="pr-sec"><b>Sản phẩm</b><p>${this.e(p.sanPham)}</p></div>` : ''}
          ${sec('Tiêu chí đánh giá', p.danhGia)}
        </details>
        <div class="ws-actions"><button class="btn btn-outline btn-sm" onclick="Knowledge.printPractice('${id}')"><i class="fa-solid fa-print"></i> In hướng dẫn</button></div>
      </article>`;
  },

  printPractice(id) {
    const p = Store.items('practices').find(x => x.id === id);
    if (!p) return;
    const esc = s => this.e(s);
    const list = (title, arr, ol) => (arr || []).length ? `<h3>${title}</h3>${ol ? '<ol>' : '<ul>'}${arr.map(x => `<li>${esc(x)}</li>`).join('')}${ol ? '</ol>' : '</ul>'}` : '';
    const win = window.open('', '_blank');
    if (!win) { alert('Trình duyệt đã chặn cửa sổ in. Hãy cho phép cửa sổ bật lên (pop-up) rồi bấm lại.'); return; }
    win.document.write(`<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>${esc(p.title)}</title>
      <style>body{font-family:'Times New Roman',serif;font-size:13pt;line-height:1.5;margin:28px 40px}h1{font-size:16pt;text-align:center;margin:0 0 6px}
      .meta{text-align:center;margin-bottom:12px}h3{font-size:12.5pt;background:#eee;padding:4px 8px;margin:14px 0 6px}@media print{body{margin:12mm 14mm}}</style></head><body>
      <h1>${esc(p.title)}</h1><div class="meta">${esc(this.lopLabel(p.lop))}${p.hinhThuc ? ' · ' + esc(p.hinhThuc) : ''}${p.thoiLuong ? ' · ' + esc(p.thoiLuong) : ''}</div>
      ${p.mucTieu ? `<h3>Mục tiêu</h3><p>${esc(p.mucTieu)}</p>` : ''}
      ${list('Chuẩn bị', p.chuanBi)}${list('Các bước thực hiện', p.cacBuoc, true)}
      ${p.sanPham ? `<h3>Sản phẩm</h3><p>${esc(p.sanPham)}</p>` : ''}${list('Tiêu chí đánh giá', p.danhGia)}
      <script>window.onload=function(){window.print()}<\/script></body></html>`);
    win.document.close();
  }
};
window.Knowledge = Knowledge;
