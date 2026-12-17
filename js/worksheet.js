/**
 * In phiếu học tập cho một tác phẩm (mở cửa sổ in của trình duyệt).
 */
function printWorksheet(workId) {
  const work = MEDIEVAL_DATA.works.find(w => w.id === workId);
  if (!work) return;

  const printWindow = window.open('', '_blank');
  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>PHIẾU HỌC TẬP - ${work.title.toUpperCase()}</title>
      <style>
        body { font-family: 'Times New Roman', serif; padding: 40px; line-height: 1.5; color: #000; }
        .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 12px; margin-bottom: 20px; }
        .header h2 { margin: 0; text-transform: uppercase; }
        .section { margin-bottom: 20px; }
        .section h3 { background: #eee; padding: 6px; margin: 0 0 10px 0; font-size: 1.1rem; }
        .box { border: 1px dashed #666; min-height: 100px; padding: 10px; margin-top: 6px; }
        .footer { margin-top: 40px; text-align: right; font-style: italic; }
      </style>
    </head>
    <body>
      <div class="header">
        <h2>PHIẾU HỌC TẬP MÔN NGỮ VĂN - TRUNG ĐẠI</h2>
        <p><strong>Tác phẩm:</strong> ${work.title} | <strong>Tác giả:</strong> ${work.authorName} (${work.year})</p>
      </div>

      <div class="section">
        <h3>I. TRI THỨC VĂN HỌC & NGHỆ THUẬT</h3>
        <p><strong>Thể loại:</strong> ${work.genre}</p>
        <p><strong>Tóm tắt nội dung chính:</strong> ${work.description}</p>
      </div>

      <div class="section">
        <h3>II. CÂU HỎI ĐỌC HIỂU TƯƠNG TÁC</h3>
        <p>1. Phân tích bối cảnh ra đời và cảm hứng chủ đạo của tác phẩm?</p>
        <div class="box"></div>
        <p>2. Chỉ ra các điển tích/điển cố hoặc biện pháp nghệ thuật tiêu biểu được sử dụng trong bài?</p>
        <div class="box"></div>
      </div>

      <div class="section">
        <h3>III. ĐỀ BÀI KẾT NỐI TRI THỨC (GDPT 2018)</h3>
        <p>${work.writingPrompt || 'Viết đoạn văn ngắn (150 - 200 chữ) thể hiện suy nghĩ của em sau khi học xong tác phẩm.'}</p>
        <div class="box" style="min-height: 180px;"></div>
      </div>

      <div class="footer">
        <p>Họ và tên học sinh: .............................................................. Lớp: .............</p>
      </div>

      <script>
        window.onload = function() { window.print(); }
      </script>
    </body>
    </html>
  `);
  printWindow.document.close();
}
