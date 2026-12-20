/**
 * Điều hướng & hiển thị các trang. Dữ liệu lấy từ Store (js/store.js),
 * thêm / sửa / xoá qua Editor (js/editor.js).
 */
const esc = edEsc;

class MedievalApp {
  constructor() {
    this.currentView = 'library';
    this.selectedPeriod = 'all';
    this.selectedGrade = 'all';
    this.searchQuery = '';
    this.authorSearchQuery = '';
    this.periodSearchQuery = '';
    this.adminLog = [];

    Store.onChange(name => this.onStoreChange(name));
    Store.init();
    this.bindNavigation();
    this.bindSearch();
    this.renderView('library');
  }

  // dữ liệu đổi (do mình hoặc giáo viên khác sửa) -> vẽ lại trang đang xem, giữ vị trí cuộn
  onStoreChange(name) {
    const map = { library: ['works', 'periods', 'meta'], documents: ['documents', 'textbooks', 'knowledge', 'worksheets', 'practices', 'works', 'workTexts', 'meta'], games: ['games', 'meta'],
      lexicon: ['lexicon', 'works', 'workTexts', 'allusions', 'meta'],
      authors: ['authors', 'works', 'meta'], periods: ['periods', 'meta'], quizzes: ['quizzes', 'works', 'meta'], admin: Object.keys(STORE_DEFS).concat('meta') };
    if (!(map[this.currentView] || []).includes(name)) return;
    const main = document.querySelector('.main-content');
    const y = main ? main.scrollTop : 0, wy = window.scrollY;
    const inp = document.activeElement && document.activeElement.id;
    this.renderView(this.currentView, true);
    if (main) main.scrollTop = y;
    window.scrollTo(0, wy);
    const el = inp && document.getElementById(inp);
    if (el && el.tagName === 'INPUT') { el.focus(); if (el.setSelectionRange) el.setSelectionRange(el.value.length, el.value.length); }
  }

  onTeacherChange() {
    if (!window.isTeacher && this.currentView === 'admin') this.goto('library');
    else this.renderView(this.currentView, true);
  }

  goto(view) {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.view === view));
    this.renderView(view);
  }

  bindNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', (e) => { e.preventDefault(); this.goto(item.dataset.view); });
    });
  }

  bindSearch() {
    const searchInput = document.getElementById('global-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase();
        if (this.currentView === 'library') this.renderWorksGrid();
      });
    }
  }

  // dòng báo trạng thái dữ liệu cho giáo viên
  statusNote() {
    if (!window.isTeacher) return '';
    if (Store.mode === 'local') return `<div class="ed-note"><i class="fa-solid fa-circle-info"></i> Chưa kết nối máy chủ: thay đổi chỉ lưu trên trình duyệt này.</div>`;
    if (Store.ready && !Store.migrated) return `<div class="ed-note ed-note-warn"><i class="fa-solid fa-triangle-exclamation"></i> Dữ liệu chưa được chuyển lên máy chủ nên chưa sửa được. <a href="#" onclick="event.preventDefault(); app.goto('admin')">Vào trang Quản trị</a> để chuyển (chỉ làm một lần).</div>`;
    if (Store.needsContentUpdate()) return `<div class="ed-note ed-note-warn"><i class="fa-solid fa-gift"></i> Web có <b>bản cập nhật nội dung mới</b> (đang hiển thị ở chế độ xem trước). <a href="#" onclick="event.preventDefault(); app.goto('admin')">Vào Quản trị → Cập nhật nội dung</a> để lưu lên máy chủ; sau đó mới chỉnh sửa được.</div>`;
    return '';
  }

  pageHeader(icon, title, sub, coll, addLabel) {
    return `${this.statusNote()}
      <div class="page-head">
        <div>
          <h2 class="page-title"><i class="fa-solid ${icon}"></i> ${title}</h2>
          ${sub ? `<p style="color:var(--text-muted);">${sub}</p>` : ''}
        </div>
        ${coll ? Editor.pageBar(coll, addLabel) : ''}
      </div>`;
  }

  renderView(viewName, keep) {
    this.currentView = viewName;
    const contentBody = document.getElementById('app-content-body');
    if (!contentBody) return;
    document.documentElement.dataset.view = viewName;

    if (viewName === 'library') {
      contentBody.innerHTML = `
        <div class="hero-banner animated-fade-in">
          <div class="hero-content">
            <span class="hero-tag"><i class="fa-solid fa-graduation-cap"></i> Tài Liệu Giảng Dạy Văn Học</span>
            <h1 class="hero-title">Văn Học Trung Đại Việt Nam</h1>
            <p class="hero-desc">Hệ thống tra cứu tác phẩm, đối chiếu bản dịch Hán - Nôm, giải nghĩa Điển tích, soi luật Bằng-Trắc, kho tài liệu Word/PPT/PDF và trò chơi học tập.</p>
          </div>
        </div>

        <div class="filter-bar">
          <div class="period-pills">
            <button class="pill-btn ${this.selectedPeriod === 'all' ? 'active' : ''}" onclick="app.filterPeriod('all')">Tất cả Giai đoạn</button>
            ${MEDIEVAL_DATA.periods.map(p => `
              <button class="pill-btn ${this.selectedPeriod === p.id ? 'active' : ''}" onclick="app.filterPeriod('${esc(p.id)}')">${esc(p.name)}</button>
            `).join('')}
          </div>
          <div class="period-pills" style="margin-top:10px;">
            ${[['all','Tất cả các lớp'],['10','Lớp 10'],['11','Lớp 11'],['12','Lớp 12'],['ext','<i class="fa-solid fa-book-medical"></i> Văn bản đọc mở rộng']].map(([g,label]) => `
              <button class="pill-btn ${this.selectedGrade === g ? 'active' : ''}" onclick="app.filterGrade('${g}')">${label}</button>
            `).join('')}
          </div>
        </div>

        ${this.statusNote()}
        <div class="page-head" style="justify-content:flex-end;">${Editor.pageBar('works', 'Thêm tác phẩm')}</div>
        <div class="works-grid" id="works-grid-container"></div>
      `;
      this.renderWorksGrid();
    }
    else if (viewName === 'documents') docManager.renderDocumentsView();
    else if (viewName === 'games') gamesManager.renderGamesView();
    else if (viewName === 'authors') this.renderAuthorsView(contentBody);
    else if (viewName === 'periods') this.renderPeriodsView(contentBody);
    else if (viewName === 'quizzes') this.renderQuizzesView(contentBody);
    else if (viewName === 'lexicon') Lexicon.renderView(contentBody);
    else if (viewName === 'admin') this.renderAdminView(contentBody);
  }

  /* ================= THƯ VIỆN TÁC PHẨM ================= */
  filterGrade(grade) { this.selectedGrade = grade; this.renderView('library'); }
  filterPeriod(periodId) { this.selectedPeriod = periodId; this.renderView('library'); }

  renderWorksGrid() {
    const container = document.getElementById('works-grid-container');
    if (!container) return;
    let filtered = MEDIEVAL_DATA.works;
    if (this.selectedPeriod !== 'all') filtered = filtered.filter(w => w.periodId === this.selectedPeriod);
    if (this.selectedGrade === 'ext') filtered = filtered.filter(w => w.extended);
    else if (this.selectedGrade !== 'all') filtered = filtered.filter(w => w.sgk && String(w.sgk.lop) === this.selectedGrade);
    // Sắp theo trục SGK: lớp -> tập -> trang; văn bản đọc thêm sau văn bản chính; ngoài SGK xếp cuối
    const sgkKey = w => w.sgk ? (w.sgk.lop * 1e6 + (w.sgk.docThem ? 5e5 : 0) + (w.sgk.tap || 0) * 1e4 + (w.sgk.trang || 0)) : 9e9 + (w.order || 0);
    filtered = filtered.slice().sort((a, b) => sgkKey(a) - sgkKey(b));
    if (this.searchQuery) {
      const q = this.searchQuery;
      filtered = filtered.filter(w => [w.title, w.authorName, w.description, w.genre, (w.themes || []).join(' ')].some(x => (x || '').toLowerCase().includes(q)));
    }
    if (filtered.length === 0) {
      container.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:40px; color:var(--text-muted);">Không tìm thấy tác phẩm phù hợp.</div>`;
      return;
    }
    container.innerHTML = filtered.map(work => {
      const id = esc(work.id);
      return `
      <div class="work-card animated-fade-in work-card-clickable ed-item" role="button" tabindex="0"
           onclick="if(!event.target.closest('button')) workDetail.open('${id}')"
           onkeydown="if((event.key==='Enter'||event.key===' ') && event.target===this){event.preventDefault(); workDetail.open('${id}')}">
        ${Editor.tools('works', work.id, { noMove: true })}
        <div>
          ${work.sgk ? `<span class="work-sgk-badge">Lớp ${esc(work.sgk.lop)} · Bài ${esc(work.sgk.bai)}${work.sgk.docThem ? ' · Đọc thêm' : ''}</span>` : (work.extended ? '<span class="work-sgk-badge work-ext-badge"><i class="fa-solid fa-book-medical"></i> Đọc mở rộng</span>' : '')}
          <div class="work-header">
            <span class="work-genre">${esc(work.genre)}</span>
            <span class="work-year">${esc(work.year)}</span>
          </div>
          <h3 class="work-title">${esc(work.title)}</h3>
          <p class="work-author">Tác giả: ${esc(work.authorName)}</p>
          <p class="work-desc">${esc(work.description)}</p>
        </div>
      </div>`;
    }).join('');
  }

  // giữ tên cũ cho mã khác còn gọi tới
  editWork(id) { Editor.open('works', id); }
  deleteWork(id) { Editor.remove('works', id); }
  openAddWorkModal() { Editor.open('works'); }

  /* ================= TÁC GIẢ ================= */
  renderAuthorsView(container) {
    container.innerHTML = `
      <div class="animated-fade-in" style="max-width: 1050px; margin: 0 auto;">
        ${this.pageHeader('fa-users-viewfinder', 'Tác Giả Tiêu Biểu', 'Chân dung, phong cách nghệ thuật và các tác phẩm tiêu biểu của những tác giả văn học trung đại.', 'authors', 'Thêm tác giả')}
        <div class="search-box">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input type="text" id="author-search-input" placeholder="Tìm tác giả, tác phẩm..." value="${esc(this.authorSearchQuery)}" oninput="app.filterAuthors(this.value)">
        </div>
        <div class="authors-grid" id="authors-grid-container">${this.renderAuthorsGrid(this.filteredAuthors())}</div>
      </div>`;
  }

  filteredAuthors() {
    const q = this.authorSearchQuery;
    if (!q) return MEDIEVAL_DATA.authors;
    return MEDIEVAL_DATA.authors.filter(a => [a.name, a.title, a.bio, a.courtesyName, (a.majorWorks || []).join(' ')].some(x => (x || '').toLowerCase().includes(q)));
  }

  filterAuthors(query) {
    this.authorSearchQuery = query.toLowerCase();
    const c = document.getElementById('authors-grid-container');
    if (c) c.innerHTML = this.renderAuthorsGrid(this.filteredAuthors());
  }

  renderAuthorsGrid(list) {
    if (!list || !list.length) return `<div style="grid-column:1/-1; text-align:center; padding:40px; color:var(--text-muted);">Không tìm thấy tác giả phù hợp.</div>`;
    return list.map(a => {
      const av = a.avatar || '';
      const avatar = /^(https?:|data:|assets\/)/.test(av)
        ? `<img src="${esc(av)}" alt="${esc(a.name)}" class="author-avatar" onerror="this.outerHTML='<div class=&quot;author-avatar author-avatar-icon&quot;><i class=&quot;fa-solid fa-feather-pointed&quot;></i></div>'">`
        : `<div class="author-avatar author-avatar-icon"><i class="fa-solid ${esc(/^fa-/.test(av) ? av : 'fa-feather-pointed')}"></i></div>`;
      const meta = [a.years, a.hometown, a.dynasty].filter(Boolean).map(esc).join(' • ');
      const works = Array.isArray(a.majorWorks) ? a.majorWorks.join(', ') : (a.majorWorks || '');
      return `
      <div class="author-card animated-fade-in ed-item" style="position:relative;">
        ${Editor.tools('authors', a.id)}
        ${avatar}
        <h3 class="author-name">${esc(a.name)}</h3>
        ${a.courtesyName ? `<span style="font-size:0.82rem; color:var(--text-muted);">${esc(a.courtesyName)}</span>` : ''}
        ${a.title ? `<span class="author-title">${esc(a.title)}</span>` : ''}
        ${meta ? `<p style="font-size:0.82rem; color:var(--text-muted); margin-bottom:8px;">${meta}</p>` : ''}
        <p class="author-bio">${esc(a.bio)}</p>
        ${a.quote ? `<p style="font-style:italic; font-size:0.85rem; color:var(--primary); margin-bottom:8px;">“${esc(a.quote)}”</p>` : ''}
        ${a.style ? `<p class="author-style"><i class="fa-solid fa-feather"></i> ${esc(a.style)}</p>` : ''}
        ${works ? `<div style="margin-top:auto; width:100%; text-align:left; background:var(--bg-parchment); padding:10px; border-radius:8px; font-size:0.82rem;"><strong>Tác phẩm tiêu biểu:</strong> ${esc(works)}</div>` : ''}
        ${(() => { const ws = MEDIEVAL_DATA.works.filter(w => w.authorId === a.id); return ws.length ? `<div class="author-works"><strong><i class="fa-solid fa-book-open"></i> Đọc trong thư viện:</strong>${ws.map(w => `<button onclick="workDetail.open('${esc(w.id)}')">${esc(w.title)}${w.extended ? ' <small>(mở rộng)</small>' : ''}</button>`).join('')}</div>` : ''; })()}
        ${VideoPlayer.block('authors', a)}
      </div>`;
    }).join('');
  }

  /* ================= GIAI ĐOẠN ================= */
  renderPeriodsView(container) {
    container.innerHTML = `
      <div class="animated-fade-in" style="max-width: 1180px; margin:0 auto;">
        ${this.pageHeader('fa-timeline', 'Tiến Trình Lịch Sử (XV – XIX)', `Năm nhóm thời đại làm nền cho ${MEDIEVAL_DATA.works.filter(w => !w.extended).length} tác phẩm trong SGK: xem video bối cảnh bên trái, mở tác phẩm bên phải.`, 'periods', 'Thêm giai đoạn')}
        ${window.isTeacher && this.periodsOutdated() ? `<div class="ed-note ed-note-warn"><i class="fa-solid fa-triangle-exclamation"></i> Máy chủ đang lưu cách chia giai đoạn cũ. <a href="#" onclick="event.preventDefault(); app.upgradePeriods()">Cập nhật thành 5 nhóm thời đại kèm video</a>.</div>` : ''}
        <div class="search-box">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input type="text" id="period-search-input" placeholder="Tìm giai đoạn..." value="${esc(this.periodSearchQuery)}" oninput="app.filterPeriods(this.value)">
        </div>
        <div id="periods-list-container" style="display:flex; flex-direction:column; gap:24px;">${this.renderPeriodsList(this.filteredPeriods())}</div>
      </div>`;
  }

  filteredPeriods() {
    const q = this.periodSearchQuery;
    if (!q) return MEDIEVAL_DATA.periods;
    return MEDIEVAL_DATA.periods.filter(p => [p.name, p.title, p.description, ...this.periodWorks(p.id).map(w => w.title)].some(x => (x || '').toLowerCase().includes(q)));
  }

  filterPeriods(query) {
    this.periodSearchQuery = query.toLowerCase();
    const c = document.getElementById('periods-list-container');
    if (c) c.innerHTML = this.renderPeriodsList(this.filteredPeriods());
  }

  // Mỗi giai đoạn: video bên trái, danh sách tác phẩm bên phải, đặc điểm bên dưới
  periodWorks(pid) {
    const key = w => w.sgk ? (w.sgk.lop * 1e6 + (w.sgk.docThem ? 5e5 : 0) + (w.sgk.tap || 0) * 1e4 + (w.sgk.trang || 0)) : 9e9;
    return MEDIEVAL_DATA.works.filter(w => w.periodId === pid && !w.extended).sort((x, y) => key(x) - key(y));
  }

  renderPeriodsList(list) {
    if (!list || !list.length) return `<div style="text-align:center; padding:40px; color:var(--text-muted);">Không tìm thấy giai đoạn phù hợp.</div>`;
    return list.map((p, idx) => {
      const works = this.periodWorks(p.id);
      return `
      <div class="animated-fade-in ed-item period-card">
        ${Editor.tools('periods', p.id)}
        <div class="pd-head">
          <span class="pd-num">${idx + 1}</span>
          <div>
            <span class="pd-years">${esc(p.name)}</span>
            <h3 class="pd-title">${esc(p.title)}</h3>
          </div>
        </div>
        <p class="pd-desc">${esc(p.description)}</p>
        <div class="pd-grid">
          <div class="pd-video">${VideoPlayer.inline('periods', p) || `<div class="pd-novideo"><i class="fa-solid fa-film"></i><span>Chưa có video cho giai đoạn này.</span></div>`}</div>
          <div class="pd-works">
            <div class="pd-works-h"><i class="fa-solid fa-book-open"></i> Tác phẩm trong giai đoạn <span>${works.length}</span></div>
            ${works.length ? `<ol>${works.map(w => `
              <li><button onclick="workDetail.open('${esc(w.id)}')">
                <b>${esc(w.title)}</b>
                <small>${esc(w.authorName || '')}${w.year ? ' · ' + esc(w.year) : ''}${w.sgk ? ` · Lớp ${esc(w.sgk.lop)}` : ''}</small>
              </button></li>`).join('')}</ol>` : '<p class="pd-empty">Chưa có tác phẩm nào gắn với giai đoạn này.</p>'}
          </div>
        </div>
        ${(p.characteristics || []).length ? `<div class="pd-chars">
          <strong>Bối cảnh nổi bật</strong>
          <ul>${p.characteristics.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>` : ''}
      </div>`;
    }).join('');
  }

  // Dữ liệu trên máy chủ còn theo cách chia 4 giai đoạn cũ?
  periodsOutdated() {
    if (Store.mode !== 'cloud' || !Store.migrated) return false;
    const ids = MEDIEVAL_DATA.periods.map(p => p.id);
    return !ids.includes('p5') || !MEDIEVAL_DATA.periods.some(p => (p.videos || []).length);
  }

  async upgradePeriods() {
    if (!confirm('Thay các giai đoạn trên máy chủ bằng 5 nhóm thời đại mới (kèm video) và xếp lại 17 tác phẩm gốc vào đúng giai đoạn? Các tác phẩm bạn tự thêm không bị đổi.')) return;
    try {
      await Store.upgradePeriods();
      Editor.toast('Đã cập nhật 5 giai đoạn.');
    } catch (e) { alert('Không cập nhật được: ' + (e.code === 'permission-denied' ? 'máy chủ từ chối ghi (kiểm tra UID).' : e.message)); }
  }

  /* ================= CÂU HỎI CỦNG CỐ ================= */
  renderQuizzesView(container) {
    const titleOf = id => { const w = MEDIEVAL_DATA.works.find(x => x.id === id); return w ? w.title : ''; };
    container.innerHTML = `
      <div class="animated-fade-in" style="max-width: 800px; margin:0 auto;">
        ${this.pageHeader('fa-circle-question', 'Củng Cố Kiến Thức', 'Câu hỏi trắc nghiệm tương tác dùng cho tiết ôn tập hoặc khởi động.', 'quizzes', 'Thêm câu hỏi')}
        <div id="quiz-list-container">
          ${MEDIEVAL_DATA.quizzes.length ? MEDIEVAL_DATA.quizzes.map(q => `
            <div class="quiz-card ed-item" id="quiz-card-${esc(q.id)}" style="position:relative;">
              ${Editor.tools('quizzes', q.id)}
              ${q.workId && titleOf(q.workId) ? `<span class="work-sgk-badge">${esc(titleOf(q.workId))}</span>` : ''}
              <div class="quiz-question">${esc(q.question)}</div>
              <div class="quiz-options">
                ${(q.options || []).map((opt, idx) => `<button class="quiz-option-btn" onclick="app.checkQuizAnswer('${esc(q.id)}', ${idx})">${esc(opt)}</button>`).join('')}
              </div>
              <div id="quiz-feedback-${esc(q.id)}" style="margin-top:16px; display:none; padding:12px; border-radius:8px; font-size:0.9rem;"></div>
            </div>`).join('') : '<p style="color:var(--text-muted); text-align:center; padding:40px;">Chưa có câu hỏi nào.</p>'}
        </div>
      </div>`;
  }

  checkQuizAnswer(quizId, selectedIdx) {
    const quiz = MEDIEVAL_DATA.quizzes.find(q => q.id === quizId);
    if (!quiz) return;

    const feedbackEl = document.getElementById(`quiz-feedback-${quizId}`);
    const cardEl = document.getElementById(`quiz-card-${quizId}`);
    const optionBtns = cardEl.querySelectorAll('.quiz-option-btn');

    optionBtns.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === quiz.correctAnswer) {
        btn.classList.add('correct');
      } else if (idx === selectedIdx && selectedIdx !== quiz.correctAnswer) {
        btn.classList.add('wrong');
      }
    });

    if (feedbackEl) {
      feedbackEl.style.display = 'block';
      if (selectedIdx === quiz.correctAnswer) {
        feedbackEl.style.background = '#D4EDDA';
        feedbackEl.style.color = '#155724';
        feedbackEl.innerHTML = `<strong><i class="fa-solid fa-circle-check"></i> Chính xác!</strong> ${esc(quiz.explanation || '')}`;
      } else {
        feedbackEl.style.background = '#F8D7DA';
        feedbackEl.style.color = '#721C24';
        feedbackEl.innerHTML = `<strong><i class="fa-solid fa-circle-xmark"></i> Chưa đúng.</strong> ${esc(quiz.explanation || '')}`;
      }
    }
  }

  /* ================= QUẢN TRỊ DỮ LIỆU ================= */
  renderAdminView(container) {
    if (!window.isTeacher) { container.innerHTML = '<p style="padding:40px; text-align:center;">Trang này chỉ dành cho giáo viên.</p>'; return; }
    const rows = Object.keys(STORE_DEFS).map(n => `<tr><td>${esc(STORE_DEFS[n].label)}</td><td>${(Store.seed[n] || []).length}</td><td>${Store.items(n).length}</td></tr>`).join('');
    let state;
    if (Store.mode === 'local') state = '<span class="ad-badge ad-warn">Chưa kết nối máy chủ — dữ liệu chỉ nằm trên trình duyệt này</span>';
    else if (!Store.ready) state = '<span class="ad-badge">Đang kiểm tra máy chủ…</span>';
    else if (Store.migrated) state = '<span class="ad-badge ad-ok">Đã chuyển dữ liệu — web đang đọc từ máy chủ</span>';
    else state = '<span class="ad-badge ad-warn">Chưa chuyển dữ liệu — web đang hiển thị dữ liệu gốc trong mã nguồn</span>';
    container.innerHTML = `
      <div class="animated-fade-in admin-page">
        <h2 class="page-title"><i class="fa-solid fa-database"></i> Quản Trị Dữ Liệu</h2>
        <p style="margin:6px 0 16px;">${state}</p>
        ${window.teacherUid ? `<p class="ad-uid">UID tài khoản đang đăng nhập: <code id="ad-uid">${esc(window.teacherUid)}</code>
          <button class="btn btn-outline btn-sm" onclick="navigator.clipboard.writeText(document.getElementById('ad-uid').textContent); Editor.toast('Đã sao chép UID')">Sao chép</button><br>
          <small>UID này phải có trong firestore.rules (thay cho UID_GIAO_VIEN_1) thì tài khoản mới được ghi dữ liệu.</small></p>` : ''}

        ${this.contentUpdateSection()}

        <div class="ad-section">
          <h3>1. Chuyển dữ liệu lên máy chủ (làm một lần)</h3>
          <p>Đưa toàn bộ dữ liệu gốc trong mã nguồn (tác phẩm, văn bản Hán Nôm – quốc ngữ, chú giải, tác giả, giai đoạn, câu hỏi…) cùng các chỉnh sửa đã lưu theo cách cũ lên Firestore, <b>mỗi mục thành một tài liệu riêng</b>. Sau bước này mọi trang đọc dữ liệu từ máy chủ và sửa được trực tiếp.</p>
          <button class="btn btn-primary" id="ad-migrate" onclick="app.runMigrate()" ${Store.mode !== 'cloud' || !Store.ready ? 'disabled' : ''}>
            <i class="fa-solid fa-cloud-arrow-up"></i> ${Store.migrated ? 'Chuyển lại (ghi đè bằng dữ liệu gốc)' : 'Chuyển dữ liệu lên máy chủ'}</button>
        </div>

        ${(() => { const miss = Store.migrated || Store.mode === 'local' ? Store.findEmptyFromSeed() : []; return `
        <div class="ad-section${miss.length ? ' ad-alert' : ''}">
          <h3>Khôi phục văn bản bị trống</h3>
          ${miss.length ? `<p><b>${miss.length} bài</b> đang bị trống ở những ô mà dữ liệu gốc có nội dung:</p>
            <ul class="ad-miss">${miss.map(r => `<li><b>${esc((MEDIEVAL_DATA.works.find(w => w.id === r.id) || {}).title || r.id)}</b>: ${esc(r.miss.map(f => ({ han: 'Hán Nôm', quocNgu: 'Phiên âm', vanBan: 'Văn bản tiếng Việt', vanBanSgk: 'Văn bản SGK', dichNghia: 'Dịch nghĩa', dichTho: 'Dịch thơ', giaiThich: 'Giải thích', chuGiai: 'Chú giải', chuThich: 'Chú thích', nguon: 'Nguồn' })[f] || f).concat(r.imgs ? ['Ảnh'] : []).join(', '))}</li>`).join('')}</ul>
            <p>Bấm nút dưới để điền lại <b>chỉ những ô đang trống</b> bằng dữ liệu gốc; ô nào đã có nội dung (do bạn sửa) được giữ nguyên.</p>
            <button class="btn btn-primary" onclick="app.runRepair()"><i class="fa-solid fa-kit-medical"></i> Khôi phục ${miss.length} bài</button>`
          : '<p>Không có bài nào bị trống so với dữ liệu gốc.</p>'}
        </div>`; })()}

        ${this.extraWorksSection()}

        <div class="ad-section">
          <h3>2. Số lượng mục</h3>
          <table class="ad-table"><thead><tr><th>Loại nội dung</th><th>Dữ liệu gốc (mã nguồn)</th><th>Đang hiển thị</th></tr></thead><tbody>${rows}</tbody></table>
        </div>

        <div class="ad-section">
          <h3>3. Sao lưu và khôi phục</h3>
          <p>Nên tải bản sao lưu định kỳ (ví dụ cuối mỗi tuần) và cất vào Google Drive.</p>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-outline" onclick="app.exportBackup(false)"><i class="fa-solid fa-download"></i> Tải bản sao lưu (không kèm ảnh)</button>
            <button class="btn btn-outline" onclick="app.exportBackup(true)"><i class="fa-solid fa-images"></i> Tải bản sao lưu kèm ảnh</button>
            <label class="btn btn-outline"><i class="fa-solid fa-upload"></i> Khôi phục từ tệp sao lưu
              <input type="file" id="ad-import" accept=".json,application/json" style="display:none" onchange="app.importBackup(this.files[0]); this.value='';"></label>
            ${Store.mode === 'local' ? `<button class="btn btn-outline" style="color:#DC3545;border-color:#DC3545" onclick="if(confirm('Xoá mọi chỉnh sửa trên trình duyệt này và quay về dữ liệu gốc?')){Store.resetLocal(); app.renderView('admin');}"><i class="fa-solid fa-eraser"></i> Về dữ liệu gốc</button>` : ''}
          </div>
        </div>

        <div class="ad-section">
          <div class="page-head"><div><h3>4. Kho điển tích chung</h3>
          <p>Điển tích dùng chung cho mọi tác phẩm (hiện chú giải khi rê chuột).</p></div>
          ${Editor.pageBar('allusions', 'Thêm điển tích')}</div>
          <div class="ad-allusions">${Store.items('allusions').map(x => `<div class="ad-al ed-item">${Editor.tools('allusions', x.id, { noMove: true })}<b>${esc(x.term)}</b> <small>${esc(x.source || '')}</small><div>${esc(x.meaning)}</div></div>`).join('')}</div>
        </div>

        <div class="ad-section"><h3>Nhật ký</h3><pre id="ad-log" class="ad-log">${esc(this.adminLog.join('\n')) || '—'}</pre></div>
      </div>`;
  }

  // Bản cập nhật nội dung (văn bản đọc mở rộng, kiến thức Hán Nôm, phiếu học tập, hệ thống từ ngữ…)
  contentUpdateSection() {
    if (Store.mode !== 'cloud' || !Store.migrated) return '';
    const U = window.CONTENT_UPDATE || {};
    const denied = Object.keys(Store.denied || {}).filter(n => Store.denied[n]);
    const rulesNote = denied.length ? `<div class="ed-note ed-note-warn" style="margin:10px 0;"><i class="fa-solid fa-lock"></i> Máy chủ chưa cho phép các mục mới: <b>${denied.map(n => esc(STORE_DEFS[n].label)).join(', ')}</b>.
      Hãy mở <b>Firebase Console → Firestore Database → Rules</b>, dán toàn bộ nội dung tệp <code>firestore.rules</code> mới (đã có trong mã nguồn) rồi bấm <b>Publish</b>; sau đó tải lại trang này.</div>` : '';
    if (!Store.needsContentUpdate()) return denied.length ? `<div class="ad-section ad-alert"><h3>Quyền truy cập máy chủ</h3>${rulesNote}</div>` : '';
    const add = U.add || {};
    const fresh = (Store.state.contentVersion || 1) < (U.dataVersion || U.version || 1);
    const li = fresh ? [
      `${(add.works || []).length} văn bản đọc mở rộng (đủ nguyên tác, phiên âm, dịch nghĩa, chú thích) và mục "Tác phẩm liên quan" cho mọi tác phẩm`,
      `${(add.authors || []).length} hồ sơ tác giả mới; bổ sung tiểu sử, quê quán, phong cách cho các tác giả còn thiếu`,
      `${(add.quizzes || []).length} câu hỏi củng cố mới; chủ đề, nhóm thể loại, đề viết cho các tác phẩm`,
      `Diễn nghĩa cho các văn bản Nôm (Cảnh ngày hè, Ngôn chí 3, Trao duyên, Chí khí anh hùng) và ảnh tư liệu mới`,
      `Kho tài liệu: Kiến thức Hán Nôm (sơ đồ), ${(Store.seed.worksheets || []).length} phiếu học tập, ${(Store.seed.practices || []).length} hoạt động thực hành`,
      `Hệ thống từ ngữ: ${(Store.seed.lexicon || []).length} mục có giải thích, phân loại và câu ví dụ`,
      `Kho sách giáo khoa: ${(Store.seed.textbooks || []).length} mục (SGK, chuyên đề học tập Ngữ văn 10 – 12, liên kết đọc sách điện tử)`
    ].concat((U.adds || []).map(b => b.label)) : STORE_SEED_FALLBACK.filter(c => !(Store.state.seeded || []).includes(c)).map(c => `${STORE_DEFS[c].label}: ${(Store.seed[c] || []).length} mục`)
      .concat((U.adds || []).filter(b => (Store.state.contentVersion || 1) < (b.v || 0)).map(b => b.label));
    return `
        <div class="ad-section ad-alert">
          <h3><i class="fa-solid fa-gift"></i> Cập nhật nội dung mới</h3>
          <p>${esc(U.label || 'Bản cập nhật nội dung')}. Web đang <b>hiển thị trước</b> nội dung này; bấm nút dưới để lưu lên máy chủ (sau đó mới chỉnh sửa được):</p>
          <ul class="ad-miss">${li.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
          <p><b>Không ghi đè</b> những gì thầy cô đã sửa: chỉ thêm mục mới, điền các ô đang trống, thêm ảnh tư liệu và sửa vài lỗi chính tả trong dữ liệu gốc. Nên tải bản sao lưu trước (mục 3).</p>
          ${rulesNote}
          <button class="btn btn-primary" id="ad-cupdate" onclick="app.runContentUpdate()" ${denied.length ? 'disabled' : ''}><i class="fa-solid fa-cloud-arrow-up"></i> Cập nhật nội dung lên máy chủ</button>
        </div>`;
  }

  async runContentUpdate() {
    if (!confirm('Lưu nội dung mới lên máy chủ? (Không ghi đè phần thầy cô đã sửa.)')) return;
    const btn = document.getElementById('ad-cupdate'); if (btn) btn.disabled = true;
    try { await Store.applyContentUpdate(m => this.logAdmin(m)); Editor.toast('Đã cập nhật nội dung mới lên máy chủ.'); }
    catch (e) {
      this.logAdmin('LỖI: ' + (e.code === 'permission-denied' ? 'máy chủ từ chối (kiểm tra UID và đã cập nhật Rules theo tệp firestore.rules mới chưa).' : e.message));
      alert('Cập nhật không thành công, xem Nhật ký.');
      const b2 = document.getElementById('ad-cupdate'); if (b2) b2.disabled = false;
    }
  }

  logAdmin(msg) {
    this.adminLog.push(`[${new Date().toLocaleTimeString('vi-VN')}] ${msg}`);
    const el = document.getElementById('ad-log');
    if (el) { el.textContent = this.adminLog.join('\n'); el.scrollTop = el.scrollHeight; }
  }

  async runMigrate() {
    const msg = Store.migrated
      ? 'Dữ liệu đã có trên máy chủ. Chuyển lại sẽ GHI ĐÈ các mục trùng mã bằng dữ liệu gốc (mục mới tạo vẫn giữ). Nên tải bản sao lưu trước. Tiếp tục?'
      : 'Chuyển toàn bộ dữ liệu lên máy chủ? (Chỉ cần làm một lần.)';
    if (!confirm(msg)) return;
    const btn = document.getElementById('ad-migrate'); if (btn) btn.disabled = true;
    try { await Store.migrate(m => this.logAdmin(m)); Editor.toast('Đã chuyển dữ liệu lên máy chủ.'); }
    catch (e) {
      this.logAdmin('LỖI: ' + (e.code === 'permission-denied' ? 'máy chủ từ chối ghi — kiểm tra UID trong firestore.rules và đã bấm Publish chưa.' : e.message));
      alert('Chuyển dữ liệu không thành công, xem Nhật ký.');
    }
    const b2 = document.getElementById('ad-migrate'); if (b2) b2.disabled = false;
  }

  // Tác phẩm không có trong dữ liệu gốc (thường là bản thêm tay ở phiên bản web cũ, bị chuyển lên cùng lúc)
  extraWorks() {
    const seedIds = new Set((Store.seed.works || []).map(w => w.id));
    const norm = x => String(x || '').split('(')[0].normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim();
    const seedTitles = (Store.seed.works || []).map(w => norm(w.title)).filter(Boolean);
    return MEDIEVAL_DATA.works.filter(w => !seedIds.has(w.id)).map(w => {
      const t = norm(w.title);
      const dup = !!t && seedTitles.some(st => st === t || st.includes(t) || t.includes(st));
      return { w, dup };
    });
  }

  extraWorksSection() {
    if (Store.mode === 'cloud' && !Store.migrated) return '';
    const list = this.extraWorks();
    if (!list.length) return '';
    const nd = list.filter(x => x.dup).length;
    return `
        <div class="ad-section ad-alert">
          <h3>Tác phẩm ngoài dữ liệu gốc (${list.length})</h3>
          <p>Các tác phẩm dưới đây không thuộc 17 tác phẩm gốc, phần lớn được thêm tay ở phiên bản web cũ. <b>${nd}</b> mục trùng tên với tác phẩm gốc đã được đánh dấu sẵn. Kiểm tra lại, bỏ dấu những mục muốn giữ rồi bấm Xoá.</p>
          <div class="ad-extra">
            ${list.map(({ w, dup }) => `<label class="ad-ex-item"><input type="checkbox" class="ad-ex-cb" value="${esc(w.id)}" ${dup ? 'checked' : ''}>
              <span><b>${esc(w.title)}</b>${dup ? ' <span class="ad-tag">trùng tên</span>' : ''}<br><small>${esc([w.authorName, w.genre, w.year].filter(Boolean).join(' · '))} — mã: ${esc(w.id)}</small></span></label>`).join('')}
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:12px;">
            <button class="btn btn-outline btn-sm" onclick="document.querySelectorAll('.ad-ex-cb').forEach(c => c.checked = true)">Chọn tất cả</button>
            <button class="btn btn-outline btn-sm" onclick="document.querySelectorAll('.ad-ex-cb').forEach(c => c.checked = false)">Bỏ chọn tất cả</button>
            <button class="btn btn-primary" onclick="app.removeExtraWorks()"><i class="fa-solid fa-trash"></i> Xoá các tác phẩm đã chọn</button>
          </div>
        </div>`;
  }

  async removeExtraWorks() {
    const ids = [...document.querySelectorAll('.ad-ex-cb:checked')].map(c => c.value);
    if (!ids.length) { alert('Chưa chọn tác phẩm nào.'); return; }
    if (!confirm(`Xoá ${ids.length} tác phẩm đã chọn? Nên tải bản sao lưu trước nếu chưa chắc.`)) return;
    try {
      for (const id of ids) {
        const w = MEDIEVAL_DATA.works.find(x => x.id === id);
        await Store.remove('works', id);
        if (Store.items('workTexts').some(x => x.id === id)) await Store.remove('workTexts', id);
        this.logAdmin(`✓ Đã xoá: ${w ? w.title : id}`);
      }
      Editor.toast(`Đã xoá ${ids.length} tác phẩm.`);
      this.renderView('admin');
    } catch (e) { this.logAdmin('LỖI: ' + (e.code === 'permission-denied' ? 'máy chủ từ chối ghi (kiểm tra UID).' : e.message)); alert('Xoá không thành công, xem Nhật ký.'); }
  }

  async runRepair() {
    if (!confirm('Điền lại các ô đang trống bằng dữ liệu gốc? Ô đã có nội dung được giữ nguyên.')) return;
    try { await Store.repairFromSeed(m => this.logAdmin(m)); Editor.toast('Đã khôi phục văn bản.'); this.renderView('admin'); }
    catch (e) { this.logAdmin('LỖI: ' + (e.code === 'permission-denied' ? 'máy chủ từ chối ghi (kiểm tra UID).' : e.message)); alert('Khôi phục không thành công, xem Nhật ký.'); }
  }

  async exportBackup(withImages) {
    try {
      const data = await Store.exportAll(withImages);
      const blob = new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `van-hoc-trung-dai-saoluu-${new Date().toISOString().slice(0, 10)}${withImages ? '-kemanh' : ''}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      this.logAdmin('Đã tạo bản sao lưu.');
    } catch (e) { alert('Không tạo được bản sao lưu: ' + e.message); }
  }

  async importBackup(file) {
    if (!file) return;
    if (!confirm(`Khôi phục từ "${file.name}"? Dữ liệu hiện tại sẽ được THAY bằng nội dung trong tệp.`)) return;
    try {
      const json = JSON.parse(await file.text());
      await Store.importAll(json, m => this.logAdmin(m));
      Editor.history = [];
      Editor.toast('Đã khôi phục dữ liệu.');
    } catch (e) { this.logAdmin('LỖI khôi phục: ' + e.message); alert('Khôi phục không thành công: ' + e.message); }
  }

  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    document.documentElement.setAttribute('data-theme', currentTheme === 'dark' ? 'light' : 'dark');
  }
}

let app;
document.addEventListener('DOMContentLoaded', () => {
  app = new MedievalApp();
  window.app = app;
});
