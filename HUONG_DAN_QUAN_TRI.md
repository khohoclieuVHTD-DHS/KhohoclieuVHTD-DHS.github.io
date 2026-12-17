# Hướng dẫn quản trị nội dung – Văn Học Trung Đại

## Cài đặt một lần
1. Firebase Console > Authentication > Users: tạo tài khoản giáo viên (Email/Password) và chép **User UID**.
2. Firebase Console > Firestore Database > Rules: dán nội dung `firestore.rules`, thay `UID_GIAO_VIEN_1` bằng UID vừa chép (nhiều giáo viên: `['uid1','uid2']`), bấm **Publish**.
3. Mở web, bấm **Giáo viên**, đăng nhập. Vào **Quản Trị Dữ Liệu** > **Chuyển dữ liệu lên máy chủ**. Đợi nhật ký báo "Hoàn tất".

## Chỉnh sửa hằng ngày
- Mỗi trang (Thư viện, Kho tài liệu, Trò chơi, Tác giả, Tiến trình, Câu hỏi, Kho điển tích) có nút **Chỉnh sửa trang**.
  Bật lên sẽ thấy trên từng mục: sửa, lên, xuống, xoá; trên đầu trang: Thêm, Hoàn tác, Xong.
- Văn bản Hán Nôm – quốc ngữ, ảnh bản khắc: mở tác phẩm > **Chỉnh sửa** (như trước).
- Lưu là lên máy chủ ngay; người xem khác thấy thay đổi mà không cần tải lại trang.
- Tài liệu Word/PPT/PDF: đặt tệp trên Google Drive (chia sẻ "Bất kỳ ai có đường liên kết"), dán link vào ô "Đường link tải / xem".

## Sao lưu
Quản Trị Dữ Liệu > **Tải bản sao lưu kèm ảnh** (nên làm hằng tuần, cất lên Google Drive). Khôi phục bằng nút **Khôi phục từ tệp sao lưu**.

## Cấu trúc dữ liệu (Firestore)
Mỗi mục là một tài liệu: `works`, `workTexts` (văn bản theo mã tác phẩm), `images`, `authors`, `periods`, `quizzes`, `games`, `documents`, `methods`, `allusions`; `meta/state` ghi đã chuyển dữ liệu hay chưa.
Collection cũ `appData` chỉ còn để đọc khi chuyển dữ liệu.
