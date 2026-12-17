/**
 * Kho tài liệu & phương pháp dạy học.
 * Dữ liệu ban đầu dưới đây chỉ dùng khi chưa chuyển dữ liệu lên máy chủ; sau đó đọc từ Store (collections "documents", "methods").
 */

class DocumentManager {
  constructor() {
    this.activeTab = 'general'; // 'general' | 'methods'
    this.docFilterType = 'all';
    this.methodSearchQuery = '';
    
    this.documents = [
      {
        id: 'doc-grade11-1',
        name: 'Giao_an_Bai_Ca_Ngat_Nguong.docx',
        type: 'word',
        size: '1.5 MB',
        uploadDate: '2026-09-23',
        description: 'Giáo án Ngữ văn 11: Bài ca ngất ngưởng (Nguyễn Công Trứ).',
        url: '#'
      },
      {
        id: 'doc-grade11-2',
        name: 'Chuyen_De_Truyen_Kieu_Lop_11.pdf',
        type: 'pdf',
        size: '3.2 MB',
        uploadDate: '2026-09-23',
        description: 'Chuyên đề ôn tập Truyện Kiều: Trao duyên, Chí khí anh hùng.',
        url: '#'
      },
      {
        id: 'doc-grade11-3',
        name: 'Phieu_Doc_Tieu_Thanh_Ki.docx',
        type: 'word',
        size: '0.5 MB',
        uploadDate: '2026-09-23',
        description: 'Phiếu học tập Độc Tiểu Thanh kí và Mộng đắc thái liên.',
        url: '#'
      },
      {
        id: 'doc-grade12-1',
        name: 'Giao_an_Cam_Hoai_Dang_Dung_L12.docx',
        type: 'word',
        size: '1.3 MB',
        uploadDate: '2026-09-23',
        description: 'Giáo án Ngữ văn 12: Bài thơ Cảm hoài (Nỗi lòng) của Đặng Dung.',
        url: '#'
      },
      {
        id: 'doc-grade12-2',
        name: 'PBT_Hai_Khau_Linh_Tu_Doan_Thi_Diem.pdf',
        type: 'pdf',
        size: '1.0 MB',
        uploadDate: '2026-09-23',
        description: 'Phiếu học tập và hướng dẫn đọc hiểu Hải khẩu linh từ (Đền thiêng cửa bể).',
        url: '#'
      },
      {
        id: 'doc-grade10-1',
        name: 'Giao_an_Tan_Vien_Tu_Phan_Su_Luc_Nang_Luc.docx',
        type: 'word',
        size: '1.4 MB',
        uploadDate: '2026-09-23',
        description: 'Giáo án Ngữ văn 10: Chuyện chức phán sự đền Tản Viên (Nguyễn Dữ).',
        methodId: 'method-1',
        url: '#'
      },
      {
        id: 'doc-grade10-2',
        name: 'Slide_Bao_Kinh_Canh_Gioi_43_Chuan.pptx',
        type: 'ppt',
        size: '5.2 MB',
        uploadDate: '2026-09-23',
        description: 'Bài giảng điện tử Gương báu khuyên răn (Cảnh ngày hè) - Nguyễn Trãi.',
        methodId: 'method-2',
        url: '#'
      },
      {
        id: 'doc-grade10-3',
        name: 'Phieu_Hoc_Tap_Tho_Nom_Nguyen_Trai.pdf',
        type: 'pdf',
        size: '0.8 MB',
        uploadDate: '2026-09-23',
        description: 'Phiếu bài tập tìm hiểu Dục Thúy sơn, Ngôn chí bài 3 và Bạch Đằng hải khẩu.',
        url: '#'
      },
      {
        id: 'doc-1',
        name: 'Giao_an_Binh_Ngo_Dai_Cao_GDPT2018.docx',
        type: 'word',
        size: '1.2 MB',
        uploadDate: '2026-07-25',
        description: 'Giáo án chi tiết phát triển năng lực bài Bình Ngô Đại Cáo theo chương trình GDPT 2018.',
        methodId: 'method-1',
        url: '#'
      },
      {
        slideNo: 1,
        id: 'doc-2',
        name: 'Slide_Giang_Day_Truyen_Kieu_Full.pptx',
        type: 'ppt',
        size: '4.8 MB',
        uploadDate: '2026-07-26',
        description: 'Bộ Slide trình chiếu bài Chị Em Thúy Kiều kèm ghi chú sư phạm.',
        methodId: 'method-2',
        url: '#'
      },
      {
        id: 'doc-3',
        name: 'Phieu_Hoc_Tap_Dien_Tich_Han_Nom.pdf',
        type: 'pdf',
        size: '850 KB',
        uploadDate: '2026-07-27',
        description: 'Phiếu bài tập tra cứu 20 Điển tích điển cố tiêu biểu trong Văn học Trung đại.',
        methodId: 'method-3',
        url: '#'
      }
    ];

    this.teachingMethods = [
      {
        id: 'method-1',
        title: 'Kỹ Thuật Mảnh Ghép Trong Phân Tích Bình Ngô Đại Cáo',
        category: 'Kỹ Thuật Dạy Học Tương Tác',
        description: 'Chia lớp thành các nhóm chuyên gia phân tích 4 đoạn của Bình Ngô Đại Cáo, sau đó ghép lại nhóm mảnh ghép để tổng hợp bức tranh toàn cảnh.',
        steps: [
          'Vòng 1 (Nhóm chuyên gia): Nhóm 1 tìm hiểu Tiền đề Nhân nghĩa; Nhóm 2 tìm hiểu Tội ác giặc Minh; Nhóm 3 tìm hiểu Kháng chiến Lam Sơn.',
          'Vòng 2 (Nhóm mảnh ghép): Mỗi nhóm mới gồm đại diện từ 3 nhóm trên, chia sẻ và tổng hợp toàn bộ bài học.'
        ],
        attachedDocs: [
          { name: 'Phan_Cong_Nhom_Manh_Ghep.docx', type: 'word', size: '450 KB' }
        ]
      },
      {
        id: 'method-2',
        title: 'Phương Pháp Đóng Vai & Sân Sấu Hóa Tác Phẩm Hán - Nôm',
        category: 'Phương Pháp Diễn Xướng & Sân Sấu',
        description: 'Học sinh chuyển thể các đoạn trích Truyện Kiều hoặc Hịch Tướng Sĩ thành kịch bản sân khấu nhỏ để hiểu sâu tâm lý nhân vật.',
        steps: [
          'Bước 1: Đọc hiểu và phân tích tâm lý nhân vật.',
          'Bước 2: Viết kịch bản đoạn hội thoại ngắn (10-15 phút).',
          'Bước 3: Tập luyện diễn xuất và trình diễn trước lớp.'
        ],
        attachedDocs: [
          { name: 'Kich_Ban_San_Stau_Thuy_Kieu.docx', type: 'word', size: '1.1 MB' }
        ]
      },
      {
        id: 'method-3',
        title: 'Phương Pháp Dạy Học Dự Án: Triển Lãm Điển Tích Văn Học',
        category: 'Dạy Học Dự Án GDPT 2018',
        description: 'Học sinh thiết kế ấn phẩm, infographics hoặc poster giải nghĩa các Điển tích Điển cố trong Thơ Nôm.',
        steps: [
          'Bước 1: Chọn danh mục 5 điển tích trong tác phẩm.',
          'Bước 2: Nguồn gốc điển tích và ý nghĩa sáng tạo của tác giả.',
          'Bước 3: Trưng bày ấn phẩm tại góc học tập của lớp.'
        ],
        attachedDocs: [
          { name: 'Huong_Dan_Du_An_Dien_Tich.pdf', type: 'pdf', size: '920 KB' }
        ]
      }
    ];

  }

  switchTab(tabName) { this.activeTab = tabName; this.renderDocumentsView(); }
  filterDocs(type) { this.docFilterType = type; this.renderDocumentsView(); }
  filterMethods(query) {
    this.methodSearchQuery = query.toLowerCase();
    const c = document.getElementById('methods-list');
    if (c) c.innerHTML = this.renderMethodsList();
  }

  renderDocumentsView() {
    const contentBody = document.getElementById('app-content-body');
    if (!contentBody) return;
    const general = this.activeTab === 'general';
    contentBody.innerHTML = `
      <div class="animated-fade-in" style="max-width: 1050px; margin: 0 auto;">
        ${app.pageHeader('fa-folder-open', 'Kho Tài Liệu & Phương Pháp Dạy Học', 'Tài liệu Word, PPT, PDF và các phương pháp dạy học theo Chương trình GDPT 2018.',
          general ? 'documents' : 'methods', general ? 'Thêm tài liệu' : 'Thêm phương pháp')}
        <div class="doc-tabs">
          <button class="btn ${general ? 'btn-primary' : 'btn-outline'}" onclick="docManager.switchTab('general')">
            <i class="fa-solid fa-box-archive"></i> Tổng kho tài liệu (${this.documents.length})
          </button>
          <button class="btn ${!general ? 'btn-primary' : 'btn-outline'}" onclick="docManager.switchTab('methods')">
            <i class="fa-solid fa-chalkboard-user"></i> Phương pháp dạy học (${this.teachingMethods.length})
          </button>
        </div>
        <div id="tab-content-container">${general ? this.renderGeneralDocsSection() : this.renderTeachingMethodsSection()}</div>
      </div>`;
  }

  /* ================= PHẦN 1: TỔNG KHO TÀI LIỆU ================= */
  renderGeneralDocsSection() {
    let docs = this.documents;
    if (this.docFilterType !== 'all') docs = docs.filter(d => d.type === this.docFilterType);
    const pill = (t, label) => `<button class="pill-btn ${this.docFilterType === t ? 'active' : ''}" onclick="docManager.filterDocs('${t}')">${label}</button>`;
    return `
      <div class="period-pills" style="margin-bottom:20px;">
        ${pill('all', `Tất cả (${this.documents.length})`)}
        ${pill('word', '<i class="fa-solid fa-file-word"></i> Word')}
        ${pill('ppt', '<i class="fa-solid fa-file-powerpoint"></i> PowerPoint')}
        ${pill('pdf', '<i class="fa-solid fa-file-pdf"></i> PDF')}
      </div>
      <div class="documents-grid">
        ${docs.length ? docs.map(d => this.renderDocCard(d)).join('') : '<div style="grid-column:1/-1; text-align:center; padding:40px; color:var(--text-muted);">Chưa có tài liệu nào trong mục này.</div>'}
      </div>`;
  }

  renderDocCard(doc) {
    const look = { word: ['fa-file-word', '#E8F1FF', '#0B5ED7'], ppt: ['fa-file-powerpoint', '#FFF0EB', '#D9381E'], pdf: ['fa-file-pdf', '#FFEBEB', '#DC3545'] }[doc.type] || ['fa-file-lines', '#E9ECEF', '#495057'];
    const method = this.teachingMethods.find(m => m.id === doc.methodId);
    const hasUrl = doc.url && doc.url !== '#';
    return `
      <div class="doc-card animated-fade-in ed-item">
        ${Editor.tools('documents', doc.id)}
        <div style="display:flex; gap:14px; align-items:flex-start; margin-bottom:12px;">
          <div class="doc-icon-badge" style="background:${look[1]}; color:${look[2]};"><i class="fa-solid ${look[0]}"></i></div>
          <div style="flex:1; overflow:hidden;">
            <h4 class="doc-title" title="${esc(doc.name)}">${esc(doc.name)}</h4>
            <div class="doc-meta">${[doc.size, doc.uploadDate].filter(Boolean).map(esc).join(' • ')}</div>
          </div>
        </div>
        <p style="font-size:0.84rem; color:var(--text-muted); margin-bottom:12px;">${esc(doc.description || 'Không có mô tả.')}</p>
        ${method ? `<div style="font-size:0.78rem; background:var(--accent-light); border:1px solid var(--accent); padding:4px 8px; border-radius:6px; margin-bottom:12px; color:#7A5C00;">
            <i class="fa-solid fa-link"></i> Phương pháp: <strong>${esc(method.title)}</strong></div>` : ''}
        <div style="display:flex; gap:8px; margin-top:auto;">
          ${hasUrl ? `<a class="btn btn-outline" style="flex:1; font-size:0.8rem; padding:6px; justify-content:center; text-decoration:none;" href="${esc(doc.url)}" target="_blank" rel="noopener"><i class="fa-solid fa-download"></i> Mở / Tải về</a>`
            : `<span class="btn btn-outline" style="flex:1; font-size:0.8rem; padding:6px; justify-content:center; opacity:.6; cursor:default;">Chưa có đường link</span>`}
        </div>
      </div>`;
  }

  /* ================= PHẦN 2: PHƯƠNG PHÁP DẠY HỌC ================= */
  renderTeachingMethodsSection() {
    return `
      <div class="search-box" style="max-width:360px;">
        <i class="fa-solid fa-magnifying-glass"></i>
        <input type="text" id="method-search-input" placeholder="Tìm phương pháp dạy học..." value="${esc(this.methodSearchQuery)}" oninput="docManager.filterMethods(this.value)">
      </div>
      <div id="methods-list" style="display:flex; flex-direction:column; gap:20px;">${this.renderMethodsList()}</div>`;
  }

  renderMethodsList() {
    const q = this.methodSearchQuery;
    const list = q ? this.teachingMethods.filter(m => [m.title, m.category, m.description].some(x => (x || '').toLowerCase().includes(q))) : this.teachingMethods;
    return list.length ? list.map(m => this.renderMethodCard(m)).join('')
      : '<div style="text-align:center; padding:40px; color:var(--text-muted); background:var(--bg-card); border-radius:12px;">Không tìm thấy phương pháp dạy học phù hợp.</div>';
  }

  renderMethodCard(method) {
    const linked = this.documents.filter(d => d.methodId === method.id);
    const legacy = method.attachedDocs || [];
    const chip = (name, url) => url && url !== '#'
      ? `<a class="doc-chip" href="${esc(url)}" target="_blank" rel="noopener"><i class="fa-solid fa-file"></i> ${esc(name)}</a>`
      : `<span class="doc-chip"><i class="fa-solid fa-file"></i> ${esc(name)}</span>`;
    const chips = linked.map(d => chip(d.name, d.url)).concat(legacy.map(d => chip(d.name, d.url)));
    return `
      <div class="animated-fade-in ed-item method-card">
        ${Editor.tools('methods', method.id)}
        ${method.category ? `<span style="font-size:0.78rem; font-weight:700; color:var(--primary); background:var(--primary-light); padding:4px 10px; border-radius:6px;">${esc(method.category)}</span>` : ''}
        <h3 style="font-family:var(--font-heading); font-size:1.35rem; margin:10px 0 8px 0; color:var(--text-main);">${esc(method.title)}</h3>
        <p style="color:var(--text-muted); font-size:0.92rem; margin-bottom:16px;">${esc(method.description)}</p>
        ${(method.steps || []).length ? `<div style="background:var(--bg-parchment); padding:16px; border-radius:10px; margin-bottom:16px;">
          <strong style="font-size:0.85rem; color:var(--primary);"><i class="fa-solid fa-list-check"></i> Các bước thực hiện:</strong>
          <ul style="margin-top:8px; padding-left:20px; font-size:0.88rem; color:var(--text-main);">
            ${method.steps.map(s => `<li style="margin-bottom:4px;">${esc(s)}</li>`).join('')}
          </ul></div>` : ''}
        <div style="border-top:1px solid var(--border-color); padding-top:14px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div>
            <strong style="font-size:0.82rem; color:var(--text-muted);"><i class="fa-solid fa-paperclip"></i> Tài liệu đi kèm (${chips.length}):</strong>
            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:6px;">${chips.join('') || '<span style="font-size:0.78rem; color:var(--text-muted); font-style:italic;">Chưa gắn tài liệu.</span>'}</div>
          </div>
          <button class="btn btn-outline ed-show" style="font-size:0.8rem; padding:6px 12px;" onclick="docManager.attachDoc('${esc(method.id)}')">
            <i class="fa-solid fa-paperclip"></i> Gắn tài liệu
          </button>
        </div>
      </div>`;
  }

  // thêm một tài liệu mới vào kho, gắn sẵn với phương pháp này
  attachDoc(methodId) { Editor.open('documents', null, { methodId, type: 'word' }); }
}

const docManager = new DocumentManager();
