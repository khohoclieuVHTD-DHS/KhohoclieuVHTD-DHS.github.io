# Hướng dẫn quản trị nội dung – Văn Học Trung Đại

## Cài đặt một lần
1. Firebase Console > Authentication > Users: tạo tài khoản giáo viên (Email/Password) và chép **User UID**.
2. Firebase Console > Firestore Database > Rules: dán nội dung `firestore.rules`, thay `UID_GIAO_VIEN_1` bằng UID vừa chép (nhiều giáo viên: `['uid1','uid2']`), bấm **Publish**.
3. Mở web, bấm **Giáo viên**, đăng nhập. Vào **Quản Trị Dữ Liệu** > **Chuyển dữ liệu lên máy chủ**. Đợi nhật ký báo "Hoàn tất".

## Bản cập nhật nội dung 12/2026 (làm một lần)
Bản này thêm: 9 văn bản đọc mở rộng, mục "Tác phẩm liên quan" (trong và ngoài sách giáo khoa) ở mọi tác phẩm, ảnh tư liệu, hồ sơ tác giả, câu hỏi củng cố,
Kho tài liệu mới (Kho sách giáo khoa, Kiến thức Hán Nôm, Phiếu học tập lớp 10 – 11 – 12, Hoạt động thực hành) và trang **Hệ Thống Từ Ngữ**.
1. Firebase Console > Firestore Database > **Rules**: dán lại toàn bộ tệp `firestore.rules` mới (đã thêm `knowledge`, `worksheets`,
   `practices`, `lexicon`, `textbooks`, `relatedWorks`; UID giáo viên giữ nguyên), bấm **Publish**.
2. Mở web, đăng nhập Giáo viên, vào **Quản Trị Dữ Liệu** > **Cập nhật nội dung lên máy chủ**. Đợi nhật ký báo "Hoàn tất".
   - Không ghi đè phần thầy cô đã sửa: chỉ thêm mục mới, điền ô đang trống, thêm ảnh tư liệu, sửa vài lỗi chính tả trong dữ liệu gốc.
   - Trước khi bấm, web vẫn hiển thị nội dung mới (xem trước) nhưng tạm khoá chỉnh sửa.
   - Nếu đã cập nhật bản trước đó (chưa có Kho sách giáo khoa), bấm lại nút này một lần: chỉ thêm Kho sách giáo khoa và các tác phẩm liên quan ngoài SGK,
     không thêm lại những tác phẩm thầy cô đã xoá.

## Chỉnh sửa hằng ngày
- Mỗi trang (Thư viện, Hệ thống từ ngữ, Kho tài liệu, Trò chơi, Tác giả, Tiến trình, Câu hỏi, Kho điển tích) có nút **Chỉnh sửa trang**.
  Bật lên sẽ thấy trên từng mục: sửa, lên, xuống, xoá; trên đầu trang: Thêm, Hoàn tác, Xong.
- Văn bản Hán Nôm – quốc ngữ, ảnh bản khắc / ảnh tư liệu: mở tác phẩm > **Chỉnh sửa** (như trước). Ảnh có thể là đường link (vd. Wikimedia Commons).
- Tác phẩm: các ô **Văn bản đọc mở rộng**, **Nhóm thể loại**, **Chủ đề** quyết định mục "Tác phẩm liên quan" (cùng tác giả / cùng thể loại / cùng chủ đề).
- Tác phẩm liên quan ngoài SGK: thẻ giới thiệu những tác phẩm chưa có văn bản đầy đủ trong thư viện (Hịch tướng sĩ, Truyện Kiều,
  Lục Vân Tiên, Chinh phụ ngâm…). Đăng nhập rồi mở một tác phẩm, bấm **Thêm tác phẩm ngoài SGK** ở mục Tác phẩm liên quan;
  chọn tác giả, nhóm thể loại, chủ đề để thẻ hiện đúng cột. Bấm vào thẻ để sửa hoặc xoá.
  Chủ đề phải ghi giống hệt nhau giữa các tác phẩm.
- Kho tài liệu > Kho sách giáo khoa: mỗi cuốn có lớp, tập, bộ sách, link đọc sách điện tử chính thức. Cuốn được đánh dấu
  "bộ sách của kho học liệu" tự liệt kê các tác phẩm có cùng lớp và tập (theo ô SGK của tác phẩm). Không đăng bản sao sách có bản quyền.
- Kho tài liệu > Kiến thức Hán Nôm: mỗi mục chọn một **kiểu sơ đồ**; nội dung ghi mỗi dòng một ý, các phần cách nhau bằng dấu `|` (cách ghi có trong biểu mẫu).
- Kho tài liệu > Phiếu học tập: chọn lớp, tác phẩm và ghi câu hỏi cho 4 bước. Nút **In phiếu** (cả trên trang tác phẩm) in đúng phiếu này.
- Hệ thống từ ngữ: mỗi mục có giải thích, loại, từ loại, câu chuyện gốc, câu ví dụ (mỗi dòng `Ngữ cảnh | Câu`) và các tác phẩm có từ ngữ đó.
  Trang tự xếp theo chữ cái và tự thêm các từ ngữ có chú giải trong văn bản; câu ví dụ hiện cả trong ô giải nghĩa khi rê chuột trên trang tác phẩm.
- Lưu là lên máy chủ ngay; người xem khác thấy thay đổi mà không cần tải lại trang.
- Tài liệu Word/PPT/PDF: đặt tệp trên Google Drive (chia sẻ "Bất kỳ ai có đường liên kết"), dán link vào ô "Đường link tải / xem".

## Sao lưu
Quản Trị Dữ Liệu > **Tải bản sao lưu kèm ảnh** (nên làm hằng tuần, cất lên Google Drive). Khôi phục bằng nút **Khôi phục từ tệp sao lưu**.

## Cấu trúc dữ liệu (Firestore)
Mỗi mục là một tài liệu: `works`, `workTexts` (văn bản theo mã tác phẩm), `images`, `authors`, `periods`, `quizzes`, `games`, `documents`,
`allusions`, `textbooks` (Kho sách giáo khoa), `relatedWorks` (Tác phẩm liên quan ngoài SGK), `knowledge` (Kiến thức Hán Nôm), `worksheets` (Phiếu học tập), `practices` (Hoạt động thực hành), `lexicon` (Hệ thống từ ngữ);
`methods` (phương pháp dạy học kiểu cũ, không còn hiển thị); `meta/state` ghi đã chuyển dữ liệu, bản nội dung (`contentVersion`).
Collection cũ `appData` chỉ còn để đọc khi chuyển dữ liệu.

## Nguồn nội dung bổ sung
- Nguyên tác, phiên âm các văn bản đọc mở rộng: đối chiếu Thi Viện (thivien.net) và tuyển tập Thơ văn Lý – Trần; dịch nghĩa, chú thích, diễn nghĩa văn bản Nôm do nhóm biên soạn.
- Kiến thức Hán Nôm: nguồn ghi cuối mỗi mục (báo Nhân Dân, VietnamPlus, VnExpress, Viện Hàn lâm KHXH, Wikipedia…). Ảnh tư liệu: Wikimedia Commons.
