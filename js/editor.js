/**
 * TRÌNH CHỈNH SỬA CHUNG (Editor)
 * - Mỗi loại nội dung khai báo một "lược đồ" (danh sách trường) -> tự sinh biểu mẫu thêm / sửa.
 * - Chế độ "Chỉnh sửa trang": hiện thanh công cụ trên từng mục (sửa, lên, xuống, xoá) và nút "Thêm".
 * - Hoàn tác: mọi thao tác thêm / sửa / xoá / đổi thứ tự đều hoàn tác được (nút Hoàn tác hoặc Ctrl+Z).
 */
function edEsc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

const ED_SCHEMAS = {
  works: [
    { key: 'title', label: 'Tên tác phẩm', type: 'text', required: true },
    { key: 'authorName', label: 'Tác giả (tên hiển thị)', type: 'text', required: true },
    { key: 'authorId', label: 'Liên kết hồ sơ tác giả', type: 'select', options: () => [['', '— không —']].concat(MEDIEVAL_DATA.authors.map(a => [a.id, a.name])) },
    { key: 'periodId', label: 'Giai đoạn', type: 'select', options: () => MEDIEVAL_DATA.periods.map(p => [p.id, p.name]) },
    { key: 'year', label: 'Năm sáng tác', type: 'text', half: true },
    { key: 'genre', label: 'Thể loại', type: 'text', half: true },
    { key: 'description', label: 'Giới thiệu ngắn', type: 'textarea', rows: 3 },
    { key: 'sgk.lop', label: 'SGK – Lớp', type: 'select', options: [['', 'Ngoài SGK'], ['10', '10'], ['11', '11'], ['12', '12']], num: true, quarter: true },
    { key: 'sgk.tap', label: 'Tập', type: 'number', quarter: true },
    { key: 'sgk.bai', label: 'Bài', type: 'number', quarter: true },
    { key: 'sgk.trang', label: 'Trang', type: 'number', quarter: true },
    { key: 'sgk.docThem', label: 'Văn bản đọc thêm', type: 'checkbox' },
    { key: 'extended', label: 'Văn bản đọc mở rộng (ngoài danh mục SGK, không xếp vào Tiến trình lịch sử)', type: 'checkbox' },
    { key: 'genreGroup', label: 'Nhóm thể loại (để gợi ý "cùng thể loại")', type: 'select', half: true, options: () => [['', '— chưa xếp —']].concat(Object.entries(window.GENRE_GROUPS || {})) },
    { key: 'form', label: 'Thể thơ / thể văn', type: 'text', half: true },
    { key: 'themes', label: 'Chủ đề (mỗi dòng một chủ đề, để gợi ý "cùng chủ đề")', type: 'list', rows: 3, hint: 'Ghi giống hệt nhau giữa các tác phẩm, ví dụ: Lòng yêu nước – ý thức độc lập, chủ quyền' },
    { key: 'writingPrompt', label: 'Đề viết / câu hỏi vận dụng (in trong phiếu học tập)', type: 'textarea', rows: 2 }
  ],
  authors: [
    { key: 'name', label: 'Tên tác giả', type: 'text', required: true, half: true },
    { key: 'courtesyName', label: 'Tên tự / hiệu', type: 'text', half: true },
    { key: 'years', label: 'Năm sinh – năm mất', type: 'text', half: true },
    { key: 'hometown', label: 'Quê quán', type: 'text', half: true },
    { key: 'dynasty', label: 'Thời đại', type: 'text', half: true },
    { key: 'title', label: 'Danh hiệu / vị trí', type: 'text', half: true },
    { key: 'bio', label: 'Tiểu sử', type: 'textarea', rows: 4 },
    { key: 'style', label: 'Phong cách nghệ thuật', type: 'textarea', rows: 2 },
    { key: 'majorWorks', label: 'Tác phẩm tiêu biểu (mỗi dòng một tác phẩm)', type: 'list' },
    { key: 'quote', label: 'Câu thơ / câu nói tiêu biểu', type: 'textarea', rows: 2 },
    { key: 'avatar', label: 'Ảnh chân dung (đường link ảnh)', type: 'text', hint: 'Để trống sẽ dùng biểu tượng mặc định.' },
    { key: 'videos', label: 'Video (mỗi dòng một video: Tiêu đề | đường link)', type: 'list', rows: 3, hint: 'Dán link YouTube, Google Drive (đã chia sẻ "Bất kỳ ai có đường liên kết"), Vimeo, tệp .mp4, hoặc tệp đặt trong web: assets/video/ten-tep.mp4 (không quảng cáo). Ví dụ: Cuộc đời Nguyễn Trãi | https://youtu.be/xxxxxxxxxxx' }
  ],
  periods: [
    { key: 'name', label: 'Tên giai đoạn (thời gian)', type: 'text', required: true },
    { key: 'title', label: 'Tiêu đề / đặc điểm cốt lõi', type: 'text' },
    { key: 'description', label: 'Bối cảnh lịch sử – xã hội', type: 'textarea', rows: 4 },
    { key: 'characteristics', label: 'Đặc điểm nổi bật (mỗi dòng một ý)', type: 'list' },
    { key: 'videos', label: 'Video (mỗi dòng một video: Tiêu đề | đường link)', type: 'list', rows: 3, hint: 'Dán link YouTube, Google Drive (đã chia sẻ "Bất kỳ ai có đường liên kết"), Vimeo, tệp .mp4, hoặc tệp đặt trong web: assets/video/ten-tep.mp4 (không quảng cáo). Ví dụ: Cuộc đời Nguyễn Trãi | https://youtu.be/xxxxxxxxxxx' }
  ],
  quizzes: [
    { key: 'question', label: 'Câu hỏi', type: 'textarea', rows: 2, required: true },
    { key: 'workId', label: 'Gắn với tác phẩm', type: 'select', options: () => [['', '— chung —']].concat(MEDIEVAL_DATA.works.map(w => [w.id, w.title])) },
    { key: 'options', label: 'Các phương án (mỗi dòng một phương án)', type: 'list', required: true },
    { key: 'correctAnswer', label: 'Phương án đúng là dòng số (1, 2, 3…)', type: 'number', oneBased: true, required: true },
    { key: 'explanation', label: 'Giải thích đáp án', type: 'textarea', rows: 3 }
  ],
  games: [
    { key: 'title', label: 'Tên trò chơi', type: 'text', required: true },
    { key: 'platform', label: 'Nền tảng', type: 'select', options: [['kahoot', 'Kahoot!'], ['quizizz', 'Quizizz'], ['wordwall', 'Wordwall'], ['quizlet', 'Quizlet'], ['blooket', 'Blooket'], ['other', 'Khác']], half: true },
    { key: 'gamePin', label: 'Mã PIN (nếu có)', type: 'text', half: true },
    { key: 'url', label: 'Đường link vào chơi', type: 'text', required: true },
    { key: 'workTitle', label: 'Gắn với bài', type: 'text' },
    { key: 'description', label: 'Mô tả', type: 'textarea', rows: 3 }
  ],
  documents: [
    { key: 'name', label: 'Tên tài liệu', type: 'text', required: true },
    { key: 'type', label: 'Loại tệp', type: 'select', options: [['word', 'Word'], ['ppt', 'PowerPoint'], ['pdf', 'PDF'], ['other', 'Khác']], half: true },
    { key: 'size', label: 'Dung lượng (ghi chú)', type: 'text', half: true },
    { key: 'url', label: 'Đường link tải / xem (Google Drive, OneDrive…)', type: 'text', hint: 'Đặt tệp trên Google Drive, bật "Bất kỳ ai có đường liên kết", rồi dán link vào đây.' },
    { key: 'uploadDate', label: 'Ngày đăng', type: 'text', half: true, def: () => new Date().toISOString().split('T')[0] },
    { key: 'description', label: 'Mô tả', type: 'textarea', rows: 3 }
  ],
  methods: [
    { key: 'title', label: 'Tên phương pháp / kỹ thuật', type: 'text', required: true },
    { key: 'category', label: 'Phân loại', type: 'text' },
    { key: 'description', label: 'Mô tả', type: 'textarea', rows: 3 },
    { key: 'steps', label: 'Các bước thực hiện (mỗi dòng một bước)', type: 'list' }
  ],
  knowledge: [
    { key: 'title', label: 'Tên mục kiến thức', type: 'text', required: true },
    { key: 'kind', label: 'Kiểu sơ đồ', type: 'select', options: () => Object.entries(KNOWLEDGE_KINDS).map(([k, v]) => [k, v.label]) },
    { key: 'hub', label: 'Ý trung tâm (chỉ dùng cho "Sơ đồ tỏa nhánh")', type: 'text' },
    { key: 'intro', label: 'Lời dẫn', type: 'textarea', rows: 3 },
    { key: 'items', label: 'Nội dung sơ đồ (mỗi dòng một ý)', type: 'list', rows: 12,
      hint: 'Cách ghi từng dòng theo kiểu sơ đồ — Dòng thời gian: Mốc | Tiêu đề | Nội dung | han/nom/qn/bt · Bảng so sánh: dòng đầu là tên cột, các ô cách nhau bằng | · Thẻ cấu tạo chữ: Cách tạo | Chữ | Cách đọc | Giải thích · Các bước: Số | Tiêu đề | Nội dung · Sơ đồ tỏa nhánh: Nhánh | Nội dung | biểu tượng · Di sản: Năm | Tên | Cấp | Mô tả · Thẻ: biểu tượng | Tiêu đề | Nội dung · Ảnh: Link ảnh | Chú thích | Link nguồn · Tài liệu: Tên | Link' },
    { key: 'spans', label: 'Thanh thời gian của các hệ chữ (chỉ cho "Dòng thời gian"): han/nom/qn | năm bắt đầu | năm kết thúc | ghi chú', type: 'list', rows: 3 },
    { key: 'note', label: 'Ghi nhớ / gợi ý', type: 'textarea', rows: 2 },
    { key: 'sources', label: 'Nguồn tham khảo (mỗi dòng: Tên | đường link)', type: 'list', rows: 4 }
  ],
  worksheets: [
    { key: 'title', label: 'Tên phiếu', type: 'text', required: true },
    { key: 'lop', label: 'Lớp', type: 'select', half: true, options: [['10', 'Lớp 10'], ['11', 'Lớp 11'], ['12', 'Lớp 12'], ['', 'Chung']], num: true },
    { key: 'workId', label: 'Gắn với tác phẩm', type: 'select', half: true, options: () => [['', '— không —']].concat(MEDIEVAL_DATA.works.map(w => [w.id, w.title])) },
    { key: 'mucTieu', label: 'Mục tiêu', type: 'textarea', rows: 2 },
    { key: 'buoc1', label: 'Bước 1 – Văn bản (mỗi dòng một câu hỏi / nhiệm vụ)', type: 'list', rows: 3 },
    { key: 'buoc2', label: 'Bước 2 – Chú giải', type: 'list', rows: 3 },
    { key: 'buoc3', label: 'Bước 3 – Đối chiếu nguyên tác', type: 'list', rows: 3 },
    { key: 'buoc4', label: 'Bước 4 – Tổng hợp, vận dụng', type: 'list', rows: 3 },
    { key: 'ghiChu', label: 'Gợi ý cho giáo viên (không in)', type: 'textarea', rows: 2 }
  ],
  practices: [
    { key: 'title', label: 'Tên hoạt động', type: 'text', required: true },
    { key: 'icon', label: 'Biểu tượng (tên Font Awesome, vd: map-location-dot)', type: 'text', half: true },
    { key: 'lop', label: 'Lớp (vd: 10 hoặc 11, 12; để "all" nếu mọi lớp)', type: 'text', half: true },
    { key: 'hinhThuc', label: 'Hình thức', type: 'text', half: true },
    { key: 'thoiLuong', label: 'Thời lượng', type: 'text', half: true },
    { key: 'mucTieu', label: 'Mục tiêu', type: 'textarea', rows: 2 },
    { key: 'chuanBi', label: 'Chuẩn bị (mỗi dòng một ý)', type: 'list', rows: 3 },
    { key: 'cacBuoc', label: 'Các bước thực hiện (mỗi dòng một bước)', type: 'list', rows: 4 },
    { key: 'sanPham', label: 'Sản phẩm', type: 'textarea', rows: 2 },
    { key: 'danhGia', label: 'Tiêu chí đánh giá (mỗi dòng một tiêu chí)', type: 'list', rows: 3 }
  ],
  lexicon: [
    { key: 'term', label: 'Từ ngữ', type: 'text', required: true, half: true },
    { key: 'han', label: 'Chữ Hán / Nôm', type: 'text', half: true },
    { key: 'loai', label: 'Loại', type: 'select', half: true, options: () => LEX_TYPES.map(t => [t, t]) },
    { key: 'tuLoai', label: 'Từ loại (danh từ, động từ, thành ngữ…)', type: 'text', half: true },
    { key: 'nguonGoc', label: 'Nguồn gốc (để trống sẽ ghi theo loại)', type: 'text' },
    { key: 'nghia', label: 'Giải thích', type: 'textarea', rows: 3, required: true },
    { key: 'tich', label: 'Câu chuyện gốc / xuất xứ', type: 'textarea', rows: 3 },
    { key: 'vidu', label: 'Câu ví dụ (mỗi dòng: Ngữ cảnh | Câu)', type: 'list', rows: 4, hint: 'Ví dụ: Đời sống | Sau mấy năm thua lỗ, năm nay cửa hàng đông khách trở lại, đúng là bĩ cực thái lai.' },
    { key: 'works', label: 'Có trong tác phẩm', type: 'multiselect', options: () => MEDIEVAL_DATA.works.map(w => [w.id, w.title]) },
    { key: 'alias', label: 'Cách viết khác để tìm trong văn bản (mỗi dòng một cách)', type: 'list', rows: 2 }
  ],
  textbooks: [
    { key: 'title', label: 'Tên sách (vd: Ngữ văn 10, tập một)', type: 'text', required: true },
    { key: 'loai', label: 'Loại', type: 'select', half: true, options: [['sgk', 'Sách giáo khoa'], ['chuyende', 'Chuyên đề học tập'], ['bosach', 'Bộ sách (tham khảo)']] },
    { key: 'lop', label: 'Lớp', type: 'select', half: true, num: true, options: [['10', 'Lớp 10'], ['11', 'Lớp 11'], ['12', 'Lớp 12'], ['', 'Nhiều lớp']] },
    { key: 'tap', label: 'Tập (1, 2; để trống nếu không chia tập)', type: 'number', half: true },
    { key: 'nam', label: 'Năm xuất bản', type: 'text', half: true },
    { key: 'boSach', label: 'Bộ sách', type: 'text', half: true },
    { key: 'nxb', label: 'Nhà xuất bản (không ghi chữ NXB)', type: 'text', half: true },
    { key: 'tacGia', label: 'Tổng chủ biên / chủ biên', type: 'text' },
    { key: 'chinh', label: 'Bộ sách của kho học liệu (tự liệt kê các văn bản có trong cuốn này theo lớp và tập)', type: 'checkbox' },
    { key: 'baiHoc', label: 'Tên các bài học (mỗi dòng: Bài n | Tên bài)', type: 'list', rows: 3 },
    { key: 'docOnline', label: 'Đường link đọc sách điện tử chính thức', type: 'text' },
    { key: 'docOnlineTen', label: 'Tên nơi đọc (vd: Hành trang số)', type: 'text' },
    { key: 'lienKet', label: 'Liên kết khác (mỗi dòng: Tên | đường link), vd. tài liệu tập huấn của NXB', type: 'list', rows: 2 },
    { key: 'bia', label: 'Ảnh bìa (đường link; để trống sẽ dùng bìa vẽ sẵn)', type: 'text' },
    { key: 'ghiChu', label: 'Ghi chú', type: 'textarea', rows: 2 }
  ],
  relatedWorks: [
    { key: 'title', label: 'Tên tác phẩm', type: 'text', required: true },
    { key: 'han', label: 'Nhan đề chữ Hán (nếu có)', type: 'text', half: true },
    { key: 'thoiGian', label: 'Thời gian sáng tác', type: 'text', half: true },
    { key: 'tacGia', label: 'Tác giả (cách ghi hiển thị)', type: 'text' },
    { key: 'authorIds', label: 'Là tác giả trong thư viện (để hiện ở cột "Cùng tác giả")', type: 'multiselect', options: () => MEDIEVAL_DATA.authors.map(a => [a.id, a.name]) },
    { key: 'genreGroup', label: 'Nhóm thể loại (để hiện ở cột "Cùng thể loại")', type: 'select', half: true, options: () => [['', '(khác)']].concat(Object.entries(window.GENRE_GROUPS || {})) },
    { key: 'theLoai', label: 'Thể loại cụ thể', type: 'text', half: true },
    { key: 'themes', label: 'Chủ đề (để hiện ở cột "Cùng chủ đề")', type: 'multiselect', options: () => Array.from(new Set(MEDIEVAL_DATA.works.flatMap(w => w.themes || []))).sort((a, b) => a.localeCompare(b, 'vi')).map(t => [t, t]) },
    { key: 'tomTat', label: 'Nội dung chính', type: 'textarea', rows: 4, required: true },
    { key: 'giaTri', label: 'Giá trị / gợi ý đọc kết nối', type: 'textarea', rows: 3 },
    { key: 'lienKet', label: 'Đường link đọc văn bản (để trống sẽ tìm trên Wikisource)', type: 'text' }
  ],
  allusions: [
    { key: 'term', label: 'Điển tích / điển cố (kèm chữ Hán nếu có)', type: 'text', required: true },
    { key: 'source', label: 'Xuất xứ', type: 'text' },
    { key: 'meaning', label: 'Nghĩa', type: 'textarea', rows: 3, required: true },
    { key: 'context', label: 'Ngữ cảnh sử dụng', type: 'textarea', rows: 2 }
  ]
};

const Editor = {
  pageEdit: false,
  history: [],
  current: null,      // {name, id, isNew}

  /* ---------- tiện ích đường dẫn trường lồng nhau (vd "sgk.lop") ---------- */
  getPath(o, path) { return path.split('.').reduce((a, k) => (a == null ? undefined : a[k]), o); },
  setPath(o, path, v) {
    const ks = path.split('.'); let cur = o;
    ks.slice(0, -1).forEach(k => { if (!cur[k] || typeof cur[k] !== 'object') cur[k] = {}; cur = cur[k]; });
    cur[ks[ks.length - 1]] = v;
  },

  /* ---------- chế độ chỉnh sửa trang ---------- */
  togglePage(on) {
    if (on && !this.guard()) return;
    this.pageEdit = on === undefined ? !this.pageEdit : !!on;
    document.documentElement.classList.toggle('page-edit', this.pageEdit);
    this.refreshBars();
  },

  guard() {
    const cw = Store.canWrite();
    if (!cw.ok) { alert(cw.why); return false; }
    return true;
  },

  // thanh trên đầu mỗi trang: [Chỉnh sửa trang] / [Hoàn tác] [Xong]
  pageBar(name, addLabel) {
    return `<div class="ed-pagebar teacher-only-flex" data-ed-bar="${name}">
      <button class="btn btn-outline ed-when-off" onclick="Editor.togglePage(true)"><i class="fa-solid fa-pen-to-square"></i> Chỉnh sửa trang</button>
      <button class="btn btn-primary ed-when-on" onclick="Editor.open('${name}')"><i class="fa-solid fa-plus"></i> ${edEsc(addLabel || 'Thêm mới')}</button>
      <button class="btn btn-outline ed-when-on ed-undo-btn" onclick="Editor.undo()" ${this.history.length ? '' : 'disabled'}><i class="fa-solid fa-rotate-left"></i> Hoàn tác${this.history.length ? ` (${this.history.length})` : ''}</button>
      <button class="btn btn-accent ed-when-on" onclick="Editor.togglePage(false)"><i class="fa-solid fa-check"></i> Xong</button>
    </div>`;
  },

  refreshBars() {
    document.querySelectorAll('.ed-undo-btn').forEach(b => {
      b.disabled = !this.history.length;
      b.innerHTML = `<i class="fa-solid fa-rotate-left"></i> Hoàn tác${this.history.length ? ` (${this.history.length})` : ''}`;
    });
  },

  // thanh công cụ trên từng mục
  tools(name, id, opts) {
    opts = opts || {};
    const sid = edEsc(id);
    return `<div class="ed-tools" onclick="event.stopPropagation()">
      <button title="Sửa" onclick="Editor.open('${name}','${sid}')"><i class="fa-solid fa-pen"></i></button>
      ${opts.noMove ? '' : `<button title="Lên trên" onclick="Editor.move('${name}','${sid}',-1)"><i class="fa-solid fa-arrow-up"></i></button>
      <button title="Xuống dưới" onclick="Editor.move('${name}','${sid}',1)"><i class="fa-solid fa-arrow-down"></i></button>`}
      <button title="Xoá" class="ed-del" onclick="Editor.remove('${name}','${sid}')"><i class="fa-solid fa-trash"></i></button>
    </div>`;
  },

  /* ---------- biểu mẫu ---------- */
  open(name, id, preset) {
    if (!this.guard()) return;
    const schema = ED_SCHEMAS[name];
    const item = id ? Store.items(name).find(x => x.id === id) : null;
    if (id && !item) { alert('Không tìm thấy mục cần sửa.'); return; }
    const data = item ? Store.clone(item) : Object.assign({}, preset || {});
    this.current = { name, id: id || null, base: data };
    const fields = schema.map((f, i) => this.fieldHtml(f, i, item ? this.getPath(data, f.key) : (this.getPath(data, f.key) !== undefined ? this.getPath(data, f.key) : (f.def ? f.def() : undefined)))).join('');
    let ov = document.getElementById('ed-modal');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'ed-modal';
      ov.className = 'modal-overlay';
      document.body.appendChild(ov);
    }
    ov.innerHTML = `<div class="modal-card ed-card animated-fade-in" onclick="event.stopPropagation()">
      <h3>${item ? 'Sửa' : 'Thêm'}: ${edEsc(STORE_DEFS[name].label)}</h3>
      <form id="ed-form" class="ed-form" onsubmit="event.preventDefault(); Editor.submit()">${fields}</form>
      <div class="ed-foot">
        <button class="btn btn-outline" onclick="Editor.close()">Hủy</button>
        <button class="btn btn-primary" onclick="Editor.submit()"><i class="fa-solid fa-floppy-disk"></i> Lưu</button>
      </div></div>`;
    ov.style.display = 'flex';
    const first = ov.querySelector('input,textarea,select'); if (first) first.focus();
  },

  fieldHtml(f, i, v) {
    const id = `ed-f-${i}`;
    const cls = f.quarter ? 'ed-q' : (f.half ? 'ed-h' : 'ed-full');
    const lab = `<label for="${id}">${edEsc(f.label)}${f.required ? ' <b class="ed-req">*</b>' : ''}</label>`;
    const hint = f.hint ? `<small>${edEsc(f.hint)}</small>` : '';
    let input = '';
    if (f.type === 'textarea') input = `<textarea id="${id}" rows="${f.rows || 3}">${edEsc(v || '')}</textarea>`;
    else if (f.type === 'list') input = `<textarea id="${id}" rows="${f.rows || 4}">${edEsc(Array.isArray(v) ? v.join('\n') : (v || ''))}</textarea>`;
    else if (f.type === 'number') input = `<input id="${id}" type="number" value="${v === undefined || v === null || v === '' ? '' : edEsc(f.oneBased ? Number(v) + 1 : v)}">`;
    else if (f.type === 'checkbox') return `<div class="${cls} ed-check"><label><input id="${id}" type="checkbox" ${v ? 'checked' : ''}> ${edEsc(f.label)}</label></div>`;
    else if (f.type === 'multiselect') {
      const opts = typeof f.options === 'function' ? f.options() : f.options;
      const sel = new Set(Array.isArray(v) ? v.map(String) : []);
      input = `<div id="${id}" class="ed-multi">${opts.map(([val, lb]) => `<label><input type="checkbox" value="${edEsc(val)}" ${sel.has(String(val)) ? 'checked' : ''}> ${edEsc(lb)}</label>`).join('')}</div>`;
    }
    else if (f.type === 'select') {
      const opts = typeof f.options === 'function' ? f.options() : f.options;
      const sv = v === undefined || v === null ? '' : String(v);
      input = `<select id="${id}">${opts.map(([val, lb]) => `<option value="${edEsc(val)}" ${String(val) === sv ? 'selected' : ''}>${edEsc(lb)}</option>`).join('')}</select>`;
    } else input = `<input id="${id}" type="text" value="${edEsc(v || '')}">`;
    return `<div class="${cls}">${lab}${input}${hint}</div>`;
  },

  readForm() {
    const { name, base } = this.current;
    const out = Store.clone(base);
    for (const [i, f] of ED_SCHEMAS[name].entries()) {
      const el = document.getElementById(`ed-f-${i}`);
      let v;
      if (f.type === 'checkbox') v = el.checked;
      else if (f.type === 'multiselect') v = [...el.querySelectorAll('input:checked')].map(c => c.value);
      else if (f.type === 'list') v = el.value.split('\n').map(s => s.trim()).filter(Boolean);
      else if (f.type === 'number') v = el.value.trim() === '' ? null : Number(el.value) - (f.oneBased ? 1 : 0);
      else if (f.type === 'select' && f.num) v = el.value === '' ? null : Number(el.value);
      else v = el.value.trim();
      const empty = v === '' || v === null || (Array.isArray(v) && !v.length);
      if (f.required && empty) { alert(`Vui lòng nhập: ${f.label}`); el.focus(); return null; }
      this.setPath(out, f.key, v);
    }
    return this.finalize(name, out);
  },

  // chuẩn hoá dữ liệu sau khi đọc biểu mẫu
  finalize(name, o) {
    if (name === 'works') {
      if (!o.extended) delete o.extended;
      if (!o.sgk || !o.sgk.lop) delete o.sgk;
      else ['tap', 'bai', 'trang'].forEach(k => { if (o.sgk[k] == null) o.sgk[k] = 0; });
      if (!o.authorId) delete o.authorId;
    }
    if ((name === 'authors' || name === 'periods') && (o.videos || []).length) {
      const bad = o.videos.filter(l => { const k = l.lastIndexOf('|'); return !VideoPlayer.parse((k > 0 ? l.slice(k + 1) : l).trim()); });
      if (bad.length) { alert('Dòng video chưa có đường link hợp lệ (phải bắt đầu bằng https:// hoặc là tệp trong assets/video/):\n' + bad.join('\n')); return null; }
    }
    if (name === 'games') {
      const m = { kahoot: 'Kahoot!', quizizz: 'Quizizz', wordwall: 'Wordwall', quizlet: 'Quizlet', blooket: 'Blooket', other: 'Khác' };
      o.platformName = m[o.platform] || o.platform;
    }
    if (name === 'quizzes') {
      const n = (o.options || []).length;
      if (!(o.correctAnswer >= 0 && o.correctAnswer < n)) { alert(`Phương án đúng phải là số từ 1 đến ${n}.`); return null; }
    }
    return o;
  },

  close() { const ov = document.getElementById('ed-modal'); if (ov) ov.style.display = 'none'; this.current = null; },

  async submit() {
    if (!this.current) return;
    const item = this.readForm(); if (!item) return;
    const { name, id } = this.current;
    const before = id ? Store.clone(Store.items(name).find(x => x.id === id)) : null;
    try {
      const saved = await Store.save(name, item);
      this.history.push({ name, before, afterId: saved.id, label: (before ? 'Sửa ' : 'Thêm ') + STORE_DEFS[name].label.toLowerCase() });
      this.close();
      this.toast(`Đã lưu "${this.titleOf(name, saved)}".`);
    } catch (e) { this.fail(e); }
  },

  async remove(name, id) {
    if (!this.guard()) return;
    const item = Store.items(name).find(x => x.id === id); if (!item) return;
    if (!confirm(`Xoá "${this.titleOf(name, item)}"? (Có thể bấm Hoàn tác để khôi phục.)`)) return;
    try {
      await Store.remove(name, id);
      this.history.push({ name, before: Store.clone(item), afterId: null, label: 'Xoá' });
      this.toast(`Đã xoá "${this.titleOf(name, item)}".`);
    } catch (e) { this.fail(e); }
  },

  async move(name, id, dir) {
    if (!this.guard()) return;
    const arr = Store.items(name).slice();
    const i = arr.findIndex(x => x.id === id), j = i + dir;
    if (i < 0 || j < 0 || j >= arr.length) return;
    const oldIds = arr.map(x => x.id);
    [arr[i], arr[j]] = [arr[j], arr[i]];
    try {
      await Store.reorder(name, arr.map(x => x.id));
      this.history.push({ name, reorder: oldIds, label: 'Đổi thứ tự' });
      this.refreshBars();
    } catch (e) { this.fail(e); }
  },

  async undo() {
    const h = this.history.pop();
    if (!h) { this.toast('Không còn thao tác nào để hoàn tác.'); return; }
    try {
      if (h.reorder) await Store.reorder(h.name, h.reorder);
      else if (h.before) await Store.save(h.name, h.before);
      else if (h.afterId) await Store.remove(h.name, h.afterId);
      this.toast(`Đã hoàn tác: ${h.label}.`);
    } catch (e) { this.history.push(h); this.fail(e); }
    this.refreshBars();
  },

  titleOf(name, it) { const f = STORE_DEFS[name].titleField; return String((it && it[f]) || '').slice(0, 60); },

  fail(e) {
    console.error(e);
    if (e && e.code === 'permission-denied') alert('Máy chủ từ chối ghi: tài khoản này chưa có quyền (kiểm tra UID trong firestore.rules).');
    else if (e && !/Chỉ giáo viên|chưa được chuyển/.test(e.message || '')) alert('Thao tác không thành công: ' + (e.message || e));
  },

  toast(msg) {
    let t = document.getElementById('ed-toast');
    if (!t) { t = document.createElement('div'); t.id = 'ed-toast'; document.body.appendChild(t); }
    t.innerHTML = `<span>${edEsc(msg)}</span>${this.history.length ? '<button onclick="Editor.undo()">Hoàn tác</button>' : ''}`;
    t.classList.add('show');
    clearTimeout(this._tt);
    this._tt = setTimeout(() => t.classList.remove('show'), 5000);
    this.refreshBars();
  }
};
window.Editor = Editor;

document.addEventListener('keydown', e => {
  if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'z' || e.shiftKey) return;
  if (!Editor.pageEdit || !window.isTeacher) return;
  if (window.workDetail && workDetail.currentWorkId) return;            // bảng tác phẩm có hoàn tác riêng
  const ov = document.getElementById('ed-modal'); if (ov && ov.style.display === 'flex') return;
  if (/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) return;
  e.preventDefault(); Editor.undo();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && Editor.current) Editor.close(); });
