/**
 * Kho tài liệu: tổng kho tệp Word/PPT/PDF, Kho sách giáo khoa, Kiến thức Hán Nôm, Phiếu học tập (lớp 10, 11, 12), Hoạt động thực hành.
 * Dữ liệu ban đầu dưới đây chỉ dùng khi chưa chuyển dữ liệu lên máy chủ; sau đó đọc từ Store.
 * (Collection "methods" – phương pháp dạy học kiểu cũ – vẫn được giữ trên máy chủ nhưng không còn hiển thị.)
 */

class DocumentManager {
  constructor() {
    this.activeTab = 'general'; // 'general' | 'textbooks' | 'knowledge' | 'worksheets' | 'practices'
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

  switchTab(tabName) { this.activeTab = tabName; this.renderDocumentsView(); window.scrollTo(0, 0); }
  filterDocs(type) { this.docFilterType = type; this.renderDocumentsView(); }

  renderDocumentsView() {
    const contentBody = document.getElementById('app-content-body');
    if (!contentBody) return;
    const tabs = [
      ['general', 'fa-box-archive', 'Tổng kho tài liệu', 'documents', 'Thêm tài liệu', () => this.documents.length],
      ['textbooks', 'fa-book', 'Kho sách giáo khoa', 'textbooks', 'Thêm sách', () => Store.items('textbooks').length],
      ['knowledge', 'fa-diagram-project', 'Kiến thức Hán Nôm', 'knowledge', 'Thêm mục kiến thức', () => Store.items('knowledge').length],
      ['worksheets', 'fa-file-pen', 'Phiếu học tập', 'worksheets', 'Thêm phiếu học tập', () => Store.items('worksheets').length],
      ['practices', 'fa-person-chalkboard', 'Hoạt động thực hành', 'practices', 'Thêm hoạt động', () => Store.items('practices').length]
    ];
    if (!tabs.some(t => t[0] === this.activeTab)) this.activeTab = 'general';
    const cur = tabs.find(t => t[0] === this.activeTab);
    const body = { general: () => this.renderGeneralDocsSection(), textbooks: () => Knowledge.renderTextbooks(), knowledge: () => Knowledge.renderKnowledge(),
      worksheets: () => Knowledge.renderWorksheets(), practices: () => Knowledge.renderPractices() }[this.activeTab]();
    contentBody.innerHTML = `
      <div class="animated-fade-in docs-page">
        ${app.pageHeader('fa-folder-open', 'Kho Tài Liệu', '', cur[3], cur[4])}
        ${window.isTeacher && Store.fallback && Store.fallback[cur[3]] ? `<div class="ed-note ed-note-warn"><i class="fa-solid fa-triangle-exclamation"></i> Mục này đang hiển thị dữ liệu gốc, chưa lưu trên máy chủ. <a href="#" onclick="event.preventDefault(); app.goto('admin')">Vào Quản trị → Cập nhật nội dung</a> để lưu và chỉnh sửa được.</div>` : ''}
        <div class="doc-tabs" role="tablist">
          ${tabs.map(([key, icon, label, , , count]) => `
          <button class="btn ${this.activeTab === key ? 'btn-primary' : 'btn-outline'}" role="tab" aria-selected="${this.activeTab === key}" onclick="docManager.switchTab('${key}')">
            <i class="fa-solid ${icon}"></i> ${label} <span class="doc-tab-n">${count()}</span>
          </button>`).join('')}
        </div>
        <div id="tab-content-container">${body}</div>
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
        <div style="display:flex; gap:8px; margin-top:auto;">
          ${hasUrl ? `<a class="btn btn-outline" style="flex:1; font-size:0.8rem; padding:6px; justify-content:center; text-decoration:none;" href="${esc(doc.url)}" target="_blank" rel="noopener"><i class="fa-solid fa-download"></i> Mở / Tải về</a>`
            : `<span class="btn btn-outline" style="flex:1; font-size:0.8rem; padding:6px; justify-content:center; opacity:.6; cursor:default;">Chưa có đường link</span>`}
        </div>
      </div>`;
  }
}

const docManager = new DocumentManager();
