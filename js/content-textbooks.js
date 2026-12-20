/**
 * KHO SÁCH GIÁO KHOA (Kho tài liệu → Kho sách giáo khoa) – dữ liệu gốc, giáo viên sửa được trên web.
 * Kho học liệu bám theo bộ SGK Ngữ văn "Kết nối tri thức với cuộc sống" (NXB Giáo dục Việt Nam):
 * số bài, số trang ghi ở mỗi tác phẩm (trường sgk của tác phẩm) là của bộ sách này. Sách có "chinh: true"
 * sẽ tự liệt kê các văn bản của kho học liệu nằm trong cuốn đó (theo lớp và tập).
 * Trường baiHoc: mỗi dòng "Bài n | Tên bài học".
 * Web chỉ dẫn tới nền tảng đọc sách điện tử chính thức của nhà xuất bản, không lưu bản sao sách.
 */
(function () {
  const HTS = 'https://hanhtrangso.nxbgd.vn/';
  const HOC10 = 'https://hoc10.vn/';
  const KNTT = { boSach: 'Kết nối tri thức với cuộc sống', nxb: 'Giáo dục Việt Nam', chinh: true, docOnline: HTS,
    docOnlineTen: 'Hành trang số (NXB Giáo dục Việt Nam)' };
  const B = (o) => Object.assign({}, KNTT, o);
  window.HN_TEXTBOOKS = [
    B({ id: 'kntt-nv10-1', order: 1, loai: 'sgk', lop: 10, tap: 1, nam: '2022', title: 'Ngữ văn 10, tập một',
      tacGia: 'Bùi Mạnh Hùng (Tổng Chủ biên)',
      baiHoc: ['Bài 1 | Sức hấp dẫn của truyện kể', 'Bài 3 | Nghệ thuật thuyết phục trong văn nghị luận'],
      ghiChu: 'Mở đầu bằng truyện truyền kỳ (Tản Viên từ phán sự lục) và văn bản nghị luận trung đại (Hiền tài là nguyên khí của quốc gia).' }),
    B({ id: 'kntt-nv10-2', order: 2, loai: 'sgk', lop: 10, tap: 2, nam: '2022', title: 'Ngữ văn 10, tập hai',
      tacGia: 'Bùi Mạnh Hùng (Tổng Chủ biên)',
      baiHoc: ['Bài 6 | Nguyễn Trãi – “Dành còn để trợ dân này”'],
      ghiChu: 'Bài 6 là bài học về tác gia Nguyễn Trãi: Bình Ngô đại cáo, Bảo kính cảnh giới (bài 43), Dục Thúy sơn; thực hành đọc Ngôn chí (bài 3), Bạch Đằng hải khẩu.' }),
    B({ id: 'kntt-cd10', order: 3, loai: 'chuyende', lop: 10, tap: 0, nam: '2022', title: 'Chuyên đề học tập Ngữ văn 10',
      tacGia: 'Bùi Mạnh Hùng (Tổng Chủ biên), Phan Huy Dũng (Chủ biên)', baiHoc: [], ghiChu: '' }),
    B({ id: 'kntt-nv11-1', order: 4, loai: 'sgk', lop: 11, tap: 1, nam: '2023', title: 'Ngữ văn 11, tập một',
      tacGia: 'Bùi Mạnh Hùng (Tổng Chủ biên)',
      baiHoc: ['Bài 3 | Cấu trúc của văn bản nghị luận'],
      ghiChu: 'Cầu hiền chiếu (Ngô Thì Nhậm) học trong bài về cấu trúc văn bản nghị luận; Dương phụ hành (Cao Bá Quát) ở Bài 4.' }),
    B({ id: 'kntt-nv11-2', order: 5, loai: 'sgk', lop: 11, tap: 2, nam: '2023', title: 'Ngữ văn 11, tập hai',
      tacGia: 'Bùi Mạnh Hùng (Tổng Chủ biên)',
      baiHoc: ['Bài 6 | Nguyễn Du – “Những điều trông thấy mà đau đớn lòng”'],
      ghiChu: 'Bài 6 là bài học về tác gia Nguyễn Du: Trao duyên, Độc Tiểu Thanh kí; đọc thêm Chí khí anh hùng, Mộng đắc thái liên. Bài 9 có Bài ca ngất ngưởng và Văn tế nghĩa sĩ Cần Giuộc.' }),
    B({ id: 'kntt-cd11', order: 6, loai: 'chuyende', lop: 11, tap: 0, nam: '2023', title: 'Chuyên đề học tập Ngữ văn 11',
      tacGia: 'Bùi Mạnh Hùng (Tổng Chủ biên)', baiHoc: [], ghiChu: '' }),
    B({ id: 'kntt-nv12-1', order: 7, loai: 'sgk', lop: 12, tap: 1, nam: '2024', title: 'Ngữ văn 12, tập một',
      tacGia: 'Bùi Mạnh Hùng (Tổng Chủ biên)',
      baiHoc: ['Bài 2 | Những thế giới thơ', 'Bài 4 | Yếu tố kì ảo trong truyện kể'],
      ghiChu: 'Bài 4 có phần Thực hành tiếng Việt "Nghệ thuật sử dụng điển cố trong tác phẩm văn học" – có thể dùng kèm trang Hệ thống từ ngữ của web.' }),
    B({ id: 'kntt-nv12-2', order: 8, loai: 'sgk', lop: 12, tap: 2, nam: '2024', title: 'Ngữ văn 12, tập hai',
      tacGia: 'Bùi Mạnh Hùng (Tổng Chủ biên)', baiHoc: [], ghiChu: '' }),
    B({ id: 'kntt-cd12', order: 9, loai: 'chuyende', lop: 12, tap: 0, nam: '2024', title: 'Chuyên đề học tập Ngữ văn 12',
      tacGia: 'Bùi Mạnh Hùng (Tổng Chủ biên)', baiHoc: [], ghiChu: '' }),
    { id: 'bo-ctst', order: 10, loai: 'bosach', lop: 0, tap: 0, chinh: false, title: 'Ngữ văn 10, 11, 12 – bộ Chân trời sáng tạo',
      boSach: 'Chân trời sáng tạo', nxb: 'Giáo dục Việt Nam', nam: '2022 – 2024', tacGia: 'Nguyễn Thành Thi (Chủ biên Ngữ văn 10)',
      docOnline: HTS, docOnlineTen: 'Hành trang số (NXB Giáo dục Việt Nam)', baiHoc: [],
      ghiChu: 'Dùng để đối chiếu. Số bài, số trang ghi trên web là của bộ Kết nối tri thức; thầy cô dùng bộ này hãy tìm văn bản theo tên.' },
    { id: 'bo-canh-dieu', order: 11, loai: 'bosach', lop: 0, tap: 0, chinh: false, title: 'Ngữ văn 10, 11, 12 – bộ Cánh diều',
      boSach: 'Cánh diều', nxb: '', nam: '2022 – 2024', tacGia: 'Lã Nhâm Thìn, Đỗ Ngọc Thống (đồng Tổng Chủ biên)',
      docOnline: HOC10, docOnlineTen: 'Hoc10 (nền tảng của bộ sách Cánh diều)', baiHoc: [],
      ghiChu: 'Dùng để đối chiếu. Số bài, số trang ghi trên web là của bộ Kết nối tri thức; thầy cô dùng bộ này hãy tìm văn bản theo tên.' }
  ];
})();
