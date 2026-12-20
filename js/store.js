/**
 * LỚP DỮ LIỆU CHUNG (Store)
 * Mỗi loại nội dung là một collection trên Firestore, MỖI MỤC LÀ MỘT TÀI LIỆU:
 *   works, workTexts, images, authors, periods, quizzes, games, documents, methods, allusions
 * Chế độ:
 *   - local : chưa kết nối Firebase -> đọc/ghi trên trình duyệt (localStorage), khởi đầu từ dữ liệu gốc trong code.
 *   - cloud, chưa chuyển dữ liệu (meta/state.migrated != true) -> hiển thị dữ liệu gốc, KHÓA ghi.
 *   - cloud, đã chuyển dữ liệu -> Firestore là nguồn duy nhất; mọi thay đổi đồng bộ tức thì cho mọi người.
 */
const STORE_LOCAL_PREFIX = 'STORE_v1_';

const STORE_DEFS = {
  works:     { label: 'Tác phẩm',              titleField: 'title' },
  workTexts: { label: 'Văn bản tác phẩm',      titleField: 'id' },
  authors:   { label: 'Tác giả',               titleField: 'name' },
  periods:   { label: 'Giai đoạn văn học',     titleField: 'name' },
  quizzes:   { label: 'Câu hỏi củng cố',       titleField: 'question' },
  games:     { label: 'Trò chơi học tập',      titleField: 'title' },
  documents: { label: 'Kho tài liệu',          titleField: 'name' },
  methods:   { label: 'Phương pháp dạy học (cũ)', titleField: 'title' },
  allusions: { label: 'Kho điển tích chung',   titleField: 'term' },
  knowledge: { label: 'Kiến thức Hán Nôm',     titleField: 'title' },
  worksheets:{ label: 'Phiếu học tập',         titleField: 'title' },
  practices: { label: 'Hoạt động thực hành',   titleField: 'title' },
  lexicon:   { label: 'Hệ thống từ ngữ',       titleField: 'term' },
  textbooks: { label: 'Kho sách giáo khoa',    titleField: 'title' }
};
// Các mục mới (từ bản cập nhật tháng 12/2026): khi máy chủ chưa có dữ liệu (hoặc Rules chưa cho đọc) thì hiển thị dữ liệu gốc.
const STORE_SEED_FALLBACK = ['knowledge', 'worksheets', 'practices', 'lexicon', 'textbooks'];
// Bản nội dung hiện tại; nội dung bổ sung (CONTENT_UPDATE) do js/content-extended.js khai báo.
// version: bản nội dung mới nhất; dataVersion: bản có các thay đổi trên mục cũ (thêm tác phẩm, điền ô trống, sửa lỗi).
const STORE_CONTENT_VERSION = (window.CONTENT_UPDATE && CONTENT_UPDATE.version) || 1;
// dataVersion: bản có các thay đổi trên mục cũ (điền ô trống, sửa lỗi) và lô "add"; các lô "adds" mang số bản riêng (v).
const STORE_FILL_VERSION = (window.CONTENT_UPDATE && CONTENT_UPDATE.dataVersion) || STORE_CONTENT_VERSION;
const STORE_DATA_VERSION = Math.max(STORE_FILL_VERSION, ...(((window.CONTENT_UPDATE || {}).adds || []).map(b => b.v || 0)));

// hồ sơ tác giả cũ có hai kiểu trường khác nhau -> quy về một kiểu
function normAuthor(a) {
  const o = Object.assign({}, a);
  if (!o.years && o.lifespan) o.years = o.lifespan;
  if (!o.bio && o.description) o.bio = o.description;
  if ((!o.majorWorks || !o.majorWorks.length) && o.famousWorks) o.majorWorks = o.famousWorks;
  if (typeof o.majorWorks === 'string') o.majorWorks = o.majorWorks.split(',').map(x => x.trim()).filter(Boolean);
  delete o.lifespan; delete o.description; delete o.famousWorks;
  return o;
}

const Store = {
  mode: 'local',
  migrated: false,
  ready: false,
  seed: {},
  data: {},
  raw: {},          // dữ liệu đúng như trên máy chủ (chưa ghép nội dung bổ sung)
  state: {},        // meta/state
  denied: {},       // collection bị Rules chặn đọc
  fallback: {},     // collection đang hiển thị dữ liệu gốc vì máy chủ trống
  listeners: [],
  updating: false,  // đang ghi bản cập nhật nội dung
  imgCache: {},
  imgWatch: {},

  /* ---------- gắn dữ liệu vào các phần của trang ---------- */
  bind: {
    works:     { get: () => MEDIEVAL_DATA.works,   set: a => { MEDIEVAL_DATA.works = a; } },
    authors:   { get: () => MEDIEVAL_DATA.authors, set: a => { MEDIEVAL_DATA.authors = a.map(normAuthor); } },
    periods:   { get: () => MEDIEVAL_DATA.periods, set: a => { MEDIEVAL_DATA.periods = a; } },
    quizzes:   { get: () => MEDIEVAL_DATA.quizzes, set: a => { MEDIEVAL_DATA.quizzes = a; } },
    games:     { get: () => gamesManager.games,      set: a => { gamesManager.games = a; } },
    documents: { get: () => docManager.documents,    set: a => { docManager.documents = a; } },
    methods:   { get: () => docManager.teachingMethods, set: a => { docManager.teachingMethods = a; } },
    knowledge:  { get: () => window.HN_KNOWLEDGE || [],  set: a => { window.HN_KNOWLEDGE = a; } },
    worksheets: { get: () => window.HN_WORKSHEETS || [], set: a => { window.HN_WORKSHEETS = a; } },
    practices:  { get: () => window.HN_PRACTICES || [],  set: a => { window.HN_PRACTICES = a; } },
    lexicon:    { get: () => window.HN_LEXICON || [],    set: a => { window.HN_LEXICON = a; } },
    textbooks:  { get: () => window.HN_TEXTBOOKS || [],  set: a => { window.HN_TEXTBOOKS = a; } },
    allusions: {
      get: () => Object.keys(ALLUSIONS_DB).map(id => Object.assign({ id }, ALLUSIONS_DB[id])),
      set: a => { Object.keys(ALLUSIONS_DB).forEach(k => delete ALLUSIONS_DB[k]); a.forEach(x => { const c = Object.assign({}, x); delete c.id; ALLUSIONS_DB[x.id] = c; }); }
    },
    workTexts: {
      get: () => Object.keys(workDetail.texts).map(id => Object.assign({ id }, workDetail.texts[id])),
      set: a => workDetail.setTexts(a)
    }
  },

  db() {
    try { return (window.firebase && firebase.apps && firebase.apps.length) ? firebase.firestore() : null; } catch (e) { return null; }
  },

  clone(x) { return JSON.parse(JSON.stringify(x === undefined ? null : x)); },

  sortItems(name, arr) {
    return arr.slice().sort((a, b) => {
      const oa = typeof a.order === 'number' ? a.order : 1e9, ob = typeof b.order === 'number' ? b.order : 1e9;
      return oa - ob;
    });
  },

  init() {
    MEDIEVAL_DATA.authors = MEDIEVAL_DATA.authors.map(normAuthor);
    Object.keys(STORE_DEFS).forEach(n => { this.seed[n] = this.clone(this.bind[n].get()) || []; });
    const db = this.db();
    if (!db) {
      this.mode = 'local';
      Object.keys(STORE_DEFS).forEach(n => {
        let arr = null;
        try { arr = JSON.parse(localStorage.getItem(STORE_LOCAL_PREFIX + n) || 'null'); } catch (e) {}
        if (Array.isArray(arr)) { this.apply(n, arr); if (this.needsContentUpdate()) this.persistLocal(n); }
      });
      try { localStorage.setItem(STORE_LOCAL_PREFIX + 'contentVersion', String(STORE_CONTENT_VERSION)); } catch (e) {}
      this.ready = true;
      return;
    }
    this.mode = 'cloud';
    // hiển thị ngay bản đã lưu lần trước (nếu có) trong lúc chờ máy chủ
    Object.keys(STORE_DEFS).forEach(n => {
      try {
        const c = JSON.parse(localStorage.getItem(STORE_LOCAL_PREFIX + 'cache_' + n) || 'null');
        if (Array.isArray(c) && c.length) this.apply(n, c, true);
      } catch (e) {}
    });
    db.collection('meta').doc('state').onSnapshot(snap => {
      const was = this.migrated;
      const before = this.state.contentVersion;
      this.state = snap.exists ? (snap.data() || {}) : {};
      this.migrated = !!this.state.migrated;
      // vừa cập nhật nội dung xong -> áp lại dữ liệu thô để bỏ phần xem trước
      if (was && before !== this.state.contentVersion) Object.keys(this.raw).forEach(n => this.apply(n, this.raw[n], true));
      if (this.migrated && !was) this.listenAll();
      this.ready = true;
      this.emit('meta');
    }, err => { console.error('Không đọc được meta/state', err); this.ready = true; this.emit('meta'); });
  },

  listenAll() {
    const db = this.db();
    Object.keys(STORE_DEFS).forEach(n => {
      db.collection(n).onSnapshot(snap => {
        const arr = snap.docs.map(d => Object.assign({}, d.data(), { id: d.id }));
        this.denied[n] = false;
        // mục mới, máy chủ chưa có dữ liệu -> giữ dữ liệu gốc để trang không trống
        if (STORE_SEED_FALLBACK.includes(n) && !arr.length && !(this.state.seeded || []).includes(n)) {
          this.raw[n] = [];
          this.fallback[n] = true;
          this.bind[n].set(this.sortItems(n, this.clone(this.seed[n])));
          this.emit(n);
          return;
        }
        this.fallback[n] = false;
        this.apply(n, arr);
        try { localStorage.setItem(STORE_LOCAL_PREFIX + 'cache_' + n, JSON.stringify(arr)); } catch (e) {}
      }, err => {
        console.error('Lỗi đọc ' + n, err);
        if (STORE_SEED_FALLBACK.includes(n)) {
          this.denied[n] = true; this.fallback[n] = true; this.raw[n] = [];
          this.bind[n].set(this.sortItems(n, this.clone(this.seed[n])));
          this.emit(n); this.emit('meta');
        }
      });
    });
  },

  apply(name, arr, silent) {
    if (this.mode === 'cloud') this.raw[name] = arr;
    this.bind[name].set(this.sortItems(name, this.preview(name, arr)));
    if (!silent) this.emit(name);
  },

  /* ---------- nội dung bổ sung của bản cập nhật (xem trước khi giáo viên bấm "Cập nhật") ---------- */
  localVersion() { let v = 1; try { v = Number(localStorage.getItem(STORE_LOCAL_PREFIX + 'contentVersion')) || 1; } catch (e) {} return v; },

  needsContentUpdate() {
    if (this.mode === 'local') return !this.ready && this.localVersion() < STORE_CONTENT_VERSION;
    return this.mode === 'cloud' && this.migrated && (this.state.contentVersion || 1) < STORE_CONTENT_VERSION;
  },

  empty(v) { return v == null || v === '' || (Array.isArray(v) && !v.length) || (typeof v === 'string' && !v.trim()); },

  // ghép nội dung gốc mới vào một mục trên máy chủ (chỉ điền ô trống, thêm ảnh mới, sửa lỗi đã liệt kê)
  mergeSeedItem(name, cur, sd) {
    const U = window.CONTENT_UPDATE || {};
    const out = this.clone(cur);
    let changed = false;
    ((U.fill || {})[name] || []).forEach(f => {
      if (this.empty(out[f]) && !this.empty(sd[f])) { out[f] = this.clone(sd[f]); changed = true; }
    });
    if (name === 'workTexts' && Array.isArray(sd.images) && sd.images.length) {
      const have = new Set((out.images || []).map(im => im.src || im.ref));
      const add = sd.images.filter(im => im.src && !have.has(im.src) && (U.newImages || []).includes(im.src));
      if (add.length) { out.images = (out.images || []).concat(this.clone(add)); changed = true; }
    }
    (U.fixes || []).forEach(fx => {
      if (fx.coll !== name || fx.id !== cur.id) return;
      const v = out[fx.field];
      const hit = fx.match ? (typeof v === 'string' && new RegExp(fx.match).test(v)) : v === fx.from;
      if (hit) { out[fx.field] = this.clone(fx.to); changed = true; }
    });
    return changed ? out : null;
  },

  // bản nội dung máy chủ (hoặc trình duyệt) đang có
  baseVersion() { return this.mode === 'local' ? this.localVersion() : (this.state.contentVersion || 1); },
  // các mục cần thêm của bộ sưu tập name, theo bản nội dung đang có
  addIds(name, base) {
    const U = window.CONTENT_UPDATE || {};
    let ids = base < STORE_FILL_VERSION ? ((U.add || {})[name] || []).slice() : [];
    (U.adds || []).forEach(b => { if (base < (b.v || 0)) ids = ids.concat((b.add || {})[name] || []); });
    return ids;
  },

  // máy chủ chưa có các thay đổi trên mục cũ (bản dataVersion)?
  needsDataMerge() {
    if (this.mode === 'local') return !this.ready && this.localVersion() < STORE_DATA_VERSION;
    return this.needsContentUpdate() && (this.state.contentVersion || 1) < STORE_DATA_VERSION;
  },

  preview(name, arr) {
    if (!this.needsDataMerge()) return arr;
    const base = this.baseVersion();
    const seed = this.seed[name] || [];
    const byId = new Map(seed.map(x => [x.id, x]));
    let out = base < STORE_FILL_VERSION ? arr.map(x => { const sd = byId.get(x.id); const m = sd ? this.mergeSeedItem(name, x, sd) : null; return m || x; }) : arr.slice();
    const ids = new Set(arr.map(x => x.id));
    this.addIds(name, base).forEach(id => { if (!ids.has(id) && byId.has(id)) { out.push(this.clone(byId.get(id))); ids.add(id); } });
    return out;
  },

  // Ghi nội dung bổ sung lên máy chủ (một lần). Không ghi đè những gì giáo viên đã sửa.
  async applyContentUpdate(log) {
    const denied = STORE_SEED_FALLBACK.filter(c => this.denied[c]);
    if (denied.length) throw new Error('Máy chủ chưa cho phép các mục mới (' + denied.map(c => STORE_DEFS[c].label).join(', ') + '). Hãy cập nhật Firestore Rules theo tệp firestore.rules rồi tải lại trang.');
    this.updating = true;
    try { await this.applyContentUpdateInner(log); } finally { this.updating = false; }
  },

  async applyContentUpdateInner(log) {
    const cw = this.canWrite(); if (!cw.ok) throw new Error(cw.why);
    const U = window.CONTENT_UPDATE || {};
    const db = this.db();
    const seeded = new Set(this.state.seeded || []);
    let n = 0;
    // 1) Mục mới: máy chủ trống thì đưa toàn bộ dữ liệu gốc lên
    for (const c of STORE_SEED_FALLBACK) {
      if (seeded.has(c)) continue;
      const snap = await db.collection(c).get();
      if (!snap.docs.length) {
        const items = this.clone(this.seed[c]).map((x, i) => { if (typeof x.order !== 'number') x.order = i + 1; return x; });
        await this.writeCollections({ [c]: items }, log, false);
        n += items.length;
      } else log(`${STORE_DEFS[c].label}: máy chủ đã có ${snap.docs.length} mục, giữ nguyên.`);
      seeded.add(c);
    }
    // 2) Thêm các mục mới của bản cập nhật; điền ô trống; thêm ảnh tư liệu; sửa lỗi chính tả đã liệt kê
    //    (chỉ khi máy chủ chưa nhận các thay đổi này, để không thêm lại mục thầy cô đã xoá)
    const base = this.state.contentVersion || 1;
    const merge = base < STORE_DATA_VERSION, fill = base < STORE_FILL_VERSION;
    for (const c of Object.keys(STORE_DEFS)) {
      if (!merge) break;
      if (STORE_SEED_FALLBACK.includes(c)) continue;
      const raw = this.raw[c] || [];
      const have = new Map(raw.map(x => [x.id, x]));
      const seed = new Map((this.seed[c] || []).map(x => [x.id, x]));
      let added = 0, filled = 0;
      for (const id of this.addIds(c, base)) {
        if (have.has(id) || !seed.has(id)) continue;
        await this.save(c, this.clone(seed.get(id))); added++; have.set(id, true);
      }
      if (fill) for (const cur of raw) {
        const sd = seed.get(cur.id); if (!sd) continue;
        const m = this.mergeSeedItem(c, cur, sd);
        if (m) { await this.save(c, m); filled++; }
      }
      if (added || filled) log(`✓ ${STORE_DEFS[c].label}: thêm ${added} mục, bổ sung ${filled} mục.`);
      n += added + filled;
    }
    const st = Object.assign({}, this.state, { contentVersion: STORE_CONTENT_VERSION, seeded: Array.from(seeded), contentUpdatedAt: new Date().toISOString() });
    await db.collection('meta').doc('state').set(st);
    log(`Hoàn tất cập nhật nội dung (${n} thay đổi).`);
  },

  onChange(fn) { this.listeners.push(fn); },
  emit(name) { this.listeners.forEach(fn => { try { fn(name); } catch (e) { console.error(e); } }); },

  items(name) { return this.bind[name].get(); },

  canWrite() {
    if (!window.isTeacher) return { ok: false, why: 'Chỉ giáo viên mới có quyền chỉnh sửa. Hãy đăng nhập Giáo viên.' };
    if (this.mode === 'cloud' && !this.migrated) return { ok: false, why: 'Dữ liệu chưa được chuyển lên máy chủ. Vào mục "Quản trị" và bấm "Chuyển dữ liệu lên máy chủ" trước khi chỉnh sửa.' };
    if (!this.updating && this.needsContentUpdate()) return { ok: false, why: 'Web vừa có bản cập nhật nội dung mới. Vào mục "Quản trị" và bấm "Cập nhật nội dung lên máy chủ" trước khi chỉnh sửa (nội dung thầy cô đã sửa được giữ nguyên).' };
    return { ok: true };
  },

  newId(name) { return `${name}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`; },

  persistLocal(name) {
    if (this.mode !== 'local') return;
    try { localStorage.setItem(STORE_LOCAL_PREFIX + name, JSON.stringify(this.items(name))); }
    catch (e) { alert('Bộ nhớ trình duyệt đã đầy, không lưu được. Hãy kết nối máy chủ (Firebase).'); }
  },

  async save(name, item) {
    const cw = this.canWrite(); if (!cw.ok) { alert(cw.why); throw new Error(cw.why); }
    const it = this.clone(item);
    if (!it.id) it.id = this.newId(name);
    if (typeof it.order !== 'number') {
      const cur = this.items(name);
      const old = cur.find(x => x.id === it.id);
      it.order = old && typeof old.order === 'number' ? old.order : cur.reduce((m, x) => Math.max(m, typeof x.order === 'number' ? x.order : 0), 0) + 1;
    }
    if (this.mode === 'cloud') {
      const id = it.id; const doc = Object.assign({}, it); delete doc.id;
      doc._updated = new Date().toISOString();
      await this.db().collection(name).doc(id).set(doc);
    } else {
      const arr = this.items(name).filter(x => x.id !== it.id);
      arr.push(it);
      this.apply(name, arr);
      this.persistLocal(name);
    }
    return it;
  },

  async remove(name, id) {
    const cw = this.canWrite(); if (!cw.ok) { alert(cw.why); throw new Error(cw.why); }
    if (this.mode === 'cloud') await this.db().collection(name).doc(id).delete();
    else { this.apply(name, this.items(name).filter(x => x.id !== id)); this.persistLocal(name); }
  },

  async reorder(name, ids) {
    const cw = this.canWrite(); if (!cw.ok) { alert(cw.why); return; }
    const arr = this.items(name);
    if (this.mode === 'cloud') {
      const batch = this.db().batch();
      ids.forEach((id, i) => batch.update(this.db().collection(name).doc(id), { order: i + 1 }));
      await batch.commit();
    } else {
      ids.forEach((id, i) => { const x = arr.find(y => y.id === id); if (x) x.order = i + 1; });
      this.apply(name, arr); this.persistLocal(name);
    }
  },

  /* ---------- ảnh (mỗi ảnh một tài liệu trong collection "images") ---------- */
  watchImage(ref, cb) {
    if (this.imgCache[ref]) return cb(this.imgCache[ref]);
    if (this.mode === 'local') {
      try { const d = localStorage.getItem(STORE_LOCAL_PREFIX + 'img_' + ref); if (d) { this.imgCache[ref] = d; cb(d); } } catch (e) {}
      return;
    }
    if (this.imgWatch[ref]) return;
    this.imgWatch[ref] = true;
    const db = this.db();
    const col = this.migrated ? 'images' : 'appData';
    db.collection(col).doc(ref).get().then(s => {
      if (!s.exists) return;
      const d = s.data();
      const data = d.data || (d.items && d.items[0] && d.items[0].data);
      if (data) { this.imgCache[ref] = data; cb(data); }
    }).catch(e => console.error('Không tải được ảnh ' + ref, e));
  },
  async saveImage(ref, dataUrl) {
    this.imgCache[ref] = dataUrl;
    if (this.mode === 'cloud') await this.db().collection('images').doc(ref).set({ data: dataUrl, _updated: new Date().toISOString() });
    else { try { localStorage.setItem(STORE_LOCAL_PREFIX + 'img_' + ref, dataUrl); } catch (e) { alert('Bộ nhớ trình duyệt đầy, ảnh chỉ giữ tạm đến khi tải lại trang.'); } }
  },
  async removeImage(ref) {
    delete this.imgCache[ref];
    if (this.mode === 'cloud') await this.db().collection('images').doc(ref).delete().catch(() => {});
    else { try { localStorage.removeItem(STORE_LOCAL_PREFIX + 'img_' + ref); } catch (e) {} }
  },

  /* ---------- chuyển dữ liệu, sao lưu ---------- */
  async readLegacy(key) {
    try { const s = await this.db().collection('appData').doc(key).get(); return s.exists ? (s.data().items || null) : null; }
    catch (e) { return null; }
  },

  // dữ liệu ban đầu = dữ liệu gốc trong code + các chỉnh sửa cũ (appData) đã lưu trên máy chủ
  async buildInitial(log, withLegacy) {
    const out = {};
    Object.keys(STORE_DEFS).forEach(n => { out[n] = this.clone(this.seed[n]); });
    const images = [];
    if (this.mode === 'cloud' && withLegacy !== false) {
      const mergeById = (n, extra) => {
        if (!Array.isArray(extra)) return 0;
        extra.forEach(x => { if (!x || !x.id) return; const i = out[n].findIndex(y => y.id === x.id); if (i >= 0) out[n][i] = x; else out[n].push(x); });
        return extra.length;
      };
      const replaceIf = (n, extra) => { if (Array.isArray(extra) && extra.length) { out[n] = extra; return extra.length; } return 0; };
      log(`Đọc chỉnh sửa cũ: tác phẩm ${mergeById('works', await this.readLegacy('CUSTOM_MEDIEVAL_WORKS'))}, tác giả ${mergeById('authors', await this.readLegacy('CUSTOM_MEDIEVAL_AUTHORS'))}, giai đoạn ${mergeById('periods', await this.readLegacy('CUSTOM_MEDIEVAL_PERIODS'))}.`);
      log(`Tài liệu ${replaceIf('documents', await this.readLegacy('MEDIEVAL_DOCUMENTS'))}, phương pháp ${replaceIf('methods', await this.readLegacy('MEDIEVAL_TEACHING_METHODS'))}, trò chơi ${replaceIf('games', await this.readLegacy('MEDIEVAL_GAMES'))}.`);
      const al = await this.readLegacy('CUSTOM_ALLUSIONS');
      if (al && !Array.isArray(al)) Object.keys(al).forEach(k => out.allusions.push(Object.assign({ id: k }, al[k])));
      const wt = await this.readLegacy('WORK_TEXTS');
      if (Array.isArray(wt)) {
        wt.forEach(it => {
          if (!it || !it.workId) return;
          const i = out.workTexts.findIndex(y => y.id === it.workId);
          const rec = Object.assign({}, i >= 0 ? out.workTexts[i] : {});
          Object.keys(it).forEach(k => {
            const v = it[k];
            const empty = v === '' || v == null || (Array.isArray(v) && !v.length);
            if (!empty || !(k in rec)) rec[k] = v;
          });
          rec.id = it.workId;
          delete rec.workId;
          if (i >= 0) out.workTexts[i] = rec; else out.workTexts.push(rec);
          (rec.images || []).forEach(im => { if (im.ref) images.push(im.ref); });
        });
        log(`Văn bản đã sửa trước đây: ${wt.length} bài; ảnh tải lên: ${images.length}.`);
      }
    }
    Object.keys(out).forEach(n => out[n].forEach((x, i) => { if (typeof x.order !== 'number') x.order = i + 1; }));
    return { collections: out, legacyImages: images };
  },

  async writeCollections(collections, log, overwrite) {
    const db = this.db();
    for (const n of Object.keys(collections)) {
      if (!STORE_DEFS[n] && n !== 'images') continue;
      const col = db.collection(n);
      if (overwrite) {
        const old = await col.get();
        const keep = new Set(collections[n].map(x => x.id));
        const dels = old.docs.filter(d => !keep.has(d.id));
        for (let i = 0; i < dels.length; i += 400) {
          const b = db.batch(); dels.slice(i, i + 400).forEach(d => b.delete(d.ref)); await b.commit();
        }
      }
      const arr = collections[n];
      for (let i = 0; i < arr.length; i += 50) {   // 50 mục/lượt: tránh vượt giới hạn dung lượng 1 lượt ghi
        const b = db.batch();
        arr.slice(i, i + 50).forEach(x => { const d = this.clone(x); const id = d.id; delete d.id; b.set(col.doc(id), d); });
        await b.commit();
      }
      log(`✓ ${STORE_DEFS[n] ? STORE_DEFS[n].label : n}: ${arr.length} mục`);
    }
  },

  async migrate(log) {
    if (!window.isTeacher) throw new Error('Cần đăng nhập Giáo viên.');
    if (this.mode !== 'cloud') throw new Error('Chưa kết nối máy chủ (Firebase).');
    // Lần đầu: gộp cả chỉnh sửa kiểu cũ (appData). Chuyển lại: chỉ dùng dữ liệu gốc, tránh nhập lại tác phẩm cũ.
    const first = !this.migrated;
    if (!first) log('Chuyển lại: chỉ dùng dữ liệu gốc trong mã nguồn (không nhập lại dữ liệu kiểu cũ).');
    const { collections, legacyImages } = await this.buildInitial(log, first);
    await this.writeCollections(collections, log, false);
    let nImg = 0;
    for (const ref of legacyImages) {
      const s = await this.db().collection('appData').doc(ref).get();
      const d = s.exists && s.data().items && s.data().items[0] && s.data().items[0].data;
      if (d) { await this.db().collection('images').doc(ref).set({ data: d }); nImg++; }
    }
    if (legacyImages.length) log(`✓ Ảnh: ${nImg}/${legacyImages.length}`);
    await this.db().collection('meta').doc('state').set({ migrated: true, migratedAt: new Date().toISOString(), version: 1,
      contentVersion: STORE_CONTENT_VERSION, seeded: STORE_SEED_FALLBACK.slice() });
    log('Hoàn tất. Từ giờ mọi chỉnh sửa được lưu thẳng lên máy chủ.');
  },

  // Tìm các văn bản trên máy chủ bị trống ở những ô mà dữ liệu gốc có nội dung
  findEmptyFromSeed() {
    const fields = ['han', 'quocNgu', 'vanBan', 'vanBanSgk', 'dichNghia', 'dichTho', 'giaiThich', 'chuGiai', 'chuThich', 'nguon'];
    const cur = this.items('workTexts');
    const res = [];
    (this.seed.workTexts || []).forEach(sd => {
      const c = cur.find(x => x.id === sd.id);
      const miss = fields.filter(f => (sd[f] || '').trim() && !((c && c[f]) || '').trim());
      const imgs = !(c && (c.images || []).length) && (sd.images || []).length;
      if (miss.length || imgs) res.push({ id: sd.id, miss, imgs: !!imgs, current: c, seed: sd });
    });
    return res;
  },

  async repairFromSeed(log) {
    const cw = this.canWrite(); if (!cw.ok) throw new Error(cw.why);
    const list = this.findEmptyFromSeed();
    for (const r of list) {
      const rec = Object.assign({}, this.clone(r.current || { id: r.id }));
      r.miss.forEach(f => { rec[f] = r.seed[f]; });
      if (r.imgs) rec.images = this.clone(r.seed.images);
      if (r.seed.titleRow !== undefined && rec.titleRow === undefined) rec.titleRow = r.seed.titleRow;
      rec.id = r.id;
      await this.save('workTexts', rec);
      const w = (MEDIEVAL_DATA.works.find(x => x.id === r.id) || {}).title || r.id;
      log(`✓ ${w}: khôi phục ${r.miss.join(', ')}${r.imgs ? (r.miss.length ? ', ' : '') + 'ảnh' : ''}`);
    }
    log(list.length ? `Đã khôi phục ${list.length} bài.` : 'Không có bài nào bị trống.');
  },

  // Chuyển sang 5 nhóm thời đại: ghi đè giai đoạn theo dữ liệu gốc, xếp lại các tác phẩm gốc
  async upgradePeriods() {
    const cw = this.canWrite(); if (!cw.ok) throw new Error(cw.why);
    const seedP = this.seed.periods, seedIds = new Set(seedP.map(p => p.id));
    for (const p of seedP) await this.save('periods', this.clone(p));
    for (const p of this.items('periods').slice()) if (!seedIds.has(p.id)) await this.remove('periods', p.id);
    for (const sw of this.seed.works) {
      const cur = this.items('works').find(w => w.id === sw.id);
      if (cur && cur.periodId !== sw.periodId) await this.save('works', Object.assign(this.clone(cur), { periodId: sw.periodId }));
    }
  },

  async exportAll(withImages) {
    const out = { app: 'van-hoc-trung-dai', version: 1, exportedAt: new Date().toISOString(), mode: this.mode, collections: {} };
    Object.keys(STORE_DEFS).forEach(n => { out.collections[n] = this.clone(this.items(n)); });
    if (withImages) {
      out.collections.images = [];
      if (this.mode === 'cloud' && this.migrated) {
        const s = await this.db().collection('images').get();
        s.docs.forEach(d => out.collections.images.push({ id: d.id, data: d.data().data }));
      } else {
        Object.keys(this.imgCache).forEach(ref => out.collections.images.push({ id: ref, data: this.imgCache[ref] }));
      }
    }
    return out;
  },

  async importAll(json, log) {
    const cw = this.canWrite(); if (!cw.ok) throw new Error(cw.why);
    if (!json || !json.collections) throw new Error('Tệp không đúng định dạng sao lưu của web.');
    const cols = {};
    Object.keys(json.collections).forEach(n => { if (STORE_DEFS[n] || n === 'images') cols[n] = json.collections[n]; });
    if (this.mode === 'cloud') {
      await this.writeCollections(cols, log, true);
    } else {
      Object.keys(cols).forEach(n => {
        if (n === 'images') { cols[n].forEach(im => this.saveImage(im.id, im.data)); return; }
        this.apply(n, cols[n]); this.persistLocal(n); log(`✓ ${STORE_DEFS[n].label}: ${cols[n].length} mục`);
      });
    }
    log('Đã nhập xong.');
  },

  resetLocal() {
    Object.keys(STORE_DEFS).forEach(n => { try { localStorage.removeItem(STORE_LOCAL_PREFIX + n); } catch (e) {} this.apply(n, this.clone(this.seed[n])); });
  }
};
window.Store = Store;
