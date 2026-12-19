/**
 * CHÚ GIẢI THEO NGỮ CẢNH: điển tích, điển cố, từ khó, từ cổ…
 * - Nguồn: (1) bảng chú giải của nhóm (trường `chuGiai`, mỗi dòng "Loại | Từ ngữ | Giải nghĩa"),
 *          (2) chú thích SGK (trường `chuThich`, dạng "(n) Từ ngữ: giải nghĩa" hoặc "n. Từ ngữ: giải nghĩa"),
 *          (3) kho điển tích chung ALLUSIONS_DB.
 * - Tìm từ ngữ trong văn bản theo từng âm tiết (không phân biệt hoa/thường, chuẩn hoá cách bỏ dấu
 *   "hoà/hòa", "thuỷ/thủy"); tên riêng một âm tiết thì phải đúng chữ hoa.
 */
const GLOSS_TYPES = {
  'Điển tích': { cls: 'g-dien', label: 'Điển tích' },
  'Điển cố': { cls: 'g-dien', label: 'Điển cố' },
  'Điển tích, điển cố': { cls: 'g-dien', label: 'Điển tích, điển cố' },
  'Từ khó': { cls: 'g-tu', label: 'Từ khó' },
  'Từ cổ': { cls: 'g-tu', label: 'Từ cổ' },
  'Chú giải': { cls: 'g-tu', label: 'Chú giải' }
};
const GLOSS_WORD_RE = /[\p{L}\p{M}\p{N}]+/gu;
// dấu hiệu của điển tích, điển cố trong lời chú thích SGK
const GLOSS_DIEN_RE = /(điển|tương truyền|truyền thuyết|sự tích|tích xưa|chuyện xưa|cố sự|theo sách|Kinh (thi|thư|Dịch|Lễ|Xuân Thu)|Luận ngữ|Mạnh Tử|Trang Tử|Lão Tử|Liệt Tử|Sử kí|Sử ký|Hán thư|Tả truyện|Chu lễ|Lễ kí|Văn tuyển|Hoài Nam|dẫn chữ|dẫn ý|dẫn câu|dẫn lời|lấy ý|lấy chữ|dùng chữ|mượn (ý|chữ|câu)|câu (thơ|nói|văn) (của|trong)|vua (Nghiêu|Thuấn|Ngu|Thang))/i;

const Gloss = {
  normTok(w) {
    let s = w.normalize('NFC').toLowerCase();
    // chuẩn hoá vị trí dấu thanh kiểu cũ/mới: hoà→hòa, thuỷ→thủy
    const map = { 'oà': 'òa', 'oá': 'óa', 'oả': 'ỏa', 'oã': 'õa', 'oạ': 'ọa', 'oè': 'òe', 'oé': 'óe', 'oẻ': 'ỏe', 'oẽ': 'õe', 'oẹ': 'ọe',
      'uỳ': 'ùy', 'uý': 'úy', 'uỷ': 'ủy', 'uỹ': 'ũy', 'uỵ': 'ụy' };
    s = s.replace(/(oà|oá|oả|oã|oạ|oè|oé|oẻ|oẽ|oẹ|uỳ|uý|uỷ|uỹ|uỵ)(?![\p{L}])/gu, m => map[m]);
    return s;
  },

  words(text) {
    const out = []; let m;
    const re = new RegExp(GLOSS_WORD_RE.source, 'gu');
    while ((m = re.exec(text)) !== null) out.push({ w: m[0], n: Gloss.normTok(m[0]), start: m.index, end: m.index + m[0].length });
    return out;
  },

  cleanTerm(t) {
    return t.replace(/\s*\((?:\d+|\*)\)/g, '').replace(/\([^)]*\)/g, '').replace(/[“”"'‘’«»\[\]]/g, '')
      .replace(/^\s*[-–•]\s*/, '').replace(/\s+/g, ' ').trim();
  },

  makeEntry(type, term, meaning, src) {
    term = Gloss.cleanTerm(term);
    const toks = Gloss.words(term);
    if (!toks.length || toks.length > 8) return null;
    return {
      type: GLOSS_TYPES[type] ? type : 'Chú giải',
      term, meaning: (meaning || '').trim(), src,
      toks: toks.map(t => t.n),
      // tên riêng 1 âm tiết (vd: "Trái", "Nhạc") phải khớp đúng chữ hoa
      caseSensitive: toks.length === 1 && /^\p{Lu}/u.test(term),
      key: toks.map(t => t.n).join(' ')
    };
  },

  // Bảng của nhóm: "Loại | Từ ngữ | Giải nghĩa"
  parseTable(text) {
    const out = [];
    String(text || '').split('\n').forEach(line => {
      const p = line.split('|').map(x => x.trim());
      if (p.length < 3 || !p[1]) return;
      const e = Gloss.makeEntry(p[0], p[1], p.slice(2).join(' | '), 'Bảng từ ngữ của nhóm nghiên cứu');
      if (e) out.push(e);
    });
    return out;
  },

  // Chú thích SGK: "(n) Từ: nghĩa" / "n. Từ: nghĩa" / "(*) Từ: nghĩa"
  parseNotes(text) {
    const out = [];
    String(text || '').split('\n').forEach(raw => {
      const line = raw.trim();
      let m = line.match(/^((?:\((?:\d+|\*)\)[\s,]*)+|\d+\.\s+)(.+)$/);
      // chú thích không đánh số: "Từ ngữ: giải nghĩa" (từ ngữ ngắn, viết hoa đầu)
      if (!m && /^(\[[^\]]+\]\s*)?\p{Lu}[^:：]{0,40}[:：]\s*\S/u.test(line)) m = [line, '', line];
      if (!m) return;
      const rest = m[2];
      const c = rest.search(/[:：]/);
      if (c < 1 || c > 70) return;
      let termPart = rest.slice(0, c), meaning = rest.slice(c + 1).trim();
      // "Đau lòng nhức óc (nguyên văn: ...": dấu hai chấm nằm trong ngoặc -> từ ngữ là phần trước ngoặc
      const op = termPart.indexOf('(');
      if (op > 0 && termPart.indexOf(')', op) < 0) { meaning = rest.slice(op).trim(); termPart = termPart.slice(0, op); }
      // "Nguyên văn là hoa uyển: ..." -> từ cần chú giải chính là chữ trong nguyên văn/phiên âm
      termPart = termPart.replace(/^\s*(nguyên văn( là)?|nguyên tác( là)?|chữ)\s+/i, '');
      const forced = termPart.match(/^\s*\[(Điển tích|Điển cố|Từ khó|Từ cổ|Chú giải)\]\s*/i);
      let type = null;
      if (forced) { type = forced[1].charAt(0).toUpperCase() + forced[1].slice(1).toLowerCase(); termPart = termPart.slice(forced[0].length); }
      if (!type) type = GLOSS_DIEN_RE.test(meaning) ? 'Điển tích, điển cố' : 'Chú giải';
      const multi = (m[1].match(/\(\d+\)/g) || []).length > 1;
      const terms = multi ? termPart.split(/,\s*/) : [termPart];
      terms.forEach(t => {
        // bỏ phần "Câu 3:", "Bài 1"…
        if (/^(câu|bài|dòng|đoạn)\s+\d/i.test(t.trim())) return;
        const e = Gloss.makeEntry(type, t, meaning, 'Chú thích SGK');
        if (e && e.term.length <= 60) out.push(e);
      });
    });
    return out;
  },

  fromAllusionsDb() {
    const all = Object.assign({}, typeof ALLUSIONS_DB !== 'undefined' ? ALLUSIONS_DB : {},
      (window.workDetail && workDetail.customAllusions) || {});
    const out = [];
    Object.values(all).forEach(a => {
      if (!a || !a.term) return;
      const e = Gloss.makeEntry('Điển tích, điển cố', a.term, [a.meaning, a.context].filter(Boolean).join(' '), a.source ? `Kho điển tích (${a.source})` : 'Kho điển tích');
      if (e) out.push(e);
    });
    return out;
  },

  // danh sách chú giải của một tác phẩm (bảng của nhóm ưu tiên hơn chú thích SGK)
  entriesFor(t) {
    const seen = new Map();
    const add = e => {
      if (!e) return;
      const old = seen.get(e.key);
      if (!old) seen.set(e.key, e);
      else if (!old.meaning && e.meaning) { old.meaning = e.meaning; old.src += ' · ' + e.src; }
    };
    Gloss.parseTable(t.chuGiai).forEach(add);
    Gloss.parseNotes(t.chuThich).forEach(add);
    return Array.from(seen.values());
  },

  // so khớp trên một dãy âm tiết; trả về mảng các đoạn {a, b, e} (chỉ số âm tiết [a,b))
  match(words, entries, extra) {
    const byFirst = new Map();
    entries.concat(extra || []).forEach(e => {
      const k = e.toks[0];
      if (!byFirst.has(k)) byFirst.set(k, []);
      byFirst.get(k).push(e);
    });
    byFirst.forEach(list => list.sort((x, y) => y.toks.length - x.toks.length));
    const spans = [];
    for (let i = 0; i < words.length;) {
      const cand = byFirst.get(words[i].n);
      let hit = null;
      if (cand) {
        for (const e of cand) {
          if (i + e.toks.length > words.length) continue;
          let ok = true;
          for (let j = 1; j < e.toks.length; j++) if (words[i + j].n !== e.toks[j]) { ok = false; break; }
          // tên riêng một âm tiết: phải đúng chữ hoa, và không tính chữ đầu dòng (viết hoa vì đầu câu, vd "Bằng nay…")
          if (ok && e.caseSensitive && (words[i].w !== e.term || i === 0)) ok = false;
          if (ok) { hit = e; break; }
        }
      }
      if (hit) { spans.push({ a: i, b: i + hit.toks.length, e: hit }); i += hit.toks.length; }
      else i++;
    }
    return spans;
  },

  // HTML cho một đoạn văn xuôi/thơ có tô sáng chú giải
  markupText(text, entries, extra, register) {
    const ws = Gloss.words(text);
    const spans = Gloss.match(ws, entries, extra);
    let out = '', last = 0;
    spans.forEach(s => {
      const st = ws[s.a].start, en = ws[s.b - 1].end;
      out += escHtml(text.slice(last, st));
      const gid = register(s.e);
      const cls = (GLOSS_TYPES[s.e.type] || GLOSS_TYPES['Chú giải']).cls;
      out += `<span class="g-term ${cls}" data-g="${gid}" tabindex="0">${escHtml(text.slice(st, en))}</span>`;
      if (cls === 'g-dien') out += `<sup class="g-i" data-g="${gid}" aria-hidden="true">i</sup>`;
      last = en;
    });
    return out + escHtml(text.slice(last));
  }
};
window.Gloss = Gloss;
