/**
 * KIẾN THỨC HÁN NÔM (dữ liệu gốc của tab "Kiến thức Hán Nôm" trong Kho tài liệu).
 * Mỗi mục là một khối kiến thức; trường "items" gồm các dòng, các phần cách nhau bằng dấu " | ",
 * ý nghĩa từng phần tùy loại sơ đồ (kind) — xem KNOWLEDGE_KINDS trong js/knowledge.js.
 * Giáo viên sửa được từng khối trên web (chế độ Chỉnh sửa trang).
 */
window.HN_KNOWLEDGE = [
  {
    id: 'kn-hanh-trinh', order: 1, kind: 'timeline',
    title: 'Hành trình chữ viết của người Việt: Hán → Nôm → Quốc ngữ',
    intro: 'Trong hơn hai nghìn năm, người Việt lần lượt dùng ba hệ chữ. Chữ Hán là văn tự của nhà nước và khoa cử; chữ Nôm do người Việt sáng tạo trên nền chữ Hán để ghi tiếng nói của mình; chữ Quốc ngữ dùng chữ cái La-tinh, trở thành chữ viết chính thức của cả dân tộc từ thế kỷ XX. Ba hệ chữ không thay nhau một cách đột ngột mà cùng tồn tại trong nhiều thế kỷ.',
    items: [
      'Từ 111 TCN | Chữ Hán theo chân thời Bắc thuộc | Nhà Hán đặt ách đô hộ; chữ Hán và Hán văn bắt đầu được dùng trong hành chính, học thuật ở nước ta. | han',
      '938 – 1010 | Chữ Hán – văn tự của nhà nước độc lập | Sau chiến thắng Bạch Đằng (938), các triều đại tự chủ tiếp tục dùng chữ Hán làm văn tự chính thức; Chiếu dời đô (1010) của Lý Công Uẩn là một văn kiện tiêu biểu. | han',
      '1070 – 1076 | Văn Miếu, khoa thi đầu tiên, Quốc Tử Giám | 1070 dựng Văn Miếu; 1075 mở khoa thi Nho học đầu tiên; 1076 lập Quốc Tử Giám. Học chữ Hán trở thành con đường lập thân. | han',
      '1209 | Dấu vết sớm của chữ Nôm | Bia chùa Báo Ân ghi tên người, tên làng bằng chữ Nôm – văn bản có chữ Nôm sớm nhất còn lại (có ý kiến định niên đại năm 1210). | nom',
      '1282 | Chữ Nôm đi vào văn chương | Sử chép Nguyễn Thuyên (Hàn Thuyên) làm bài văn ném xuống sông đuổi cá sấu; từ đời Trần xuất hiện thơ phú viết bằng chữ Nôm. | nom',
      'Cuối thế kỷ XIV | Hồ Quý Ly đề cao chữ Nôm | Hồ Quý Ly dịch thiên Vô dật (Kinh Thư) ra chữ Nôm để dạy vua, soạn sách Thi nghĩa bằng chữ Nôm. | nom',
      'Thế kỷ XV | Đỉnh cao đầu tiên của thơ Nôm | Quốc âm thi tập của Nguyễn Trãi; Hồng Đức quốc âm thi tập thời Lê Thánh Tông. | nom',
      '1778 – 1802 | Tây Sơn đưa chữ Nôm vào chiếu chỉ, thi cử | Triều Tây Sơn dùng chữ Nôm trong văn bản hành chính và thi cử; chính sách này không được duy trì sau khi triều đại sụp đổ. | nom',
      'Cuối XVIII – XIX | Thời rực rỡ của văn chương Nôm | Truyện Kiều (Nguyễn Du), thơ Hồ Xuân Hương, Lục Vân Tiên (Nguyễn Đình Chiểu)… | nom',
      '1615 – 1651 | Chữ Quốc ngữ ra đời | Giáo sĩ Dòng Tên đến Đàng Trong (1615). Francisco de Pina (1585 – 1625) được xem là người đầu tiên ghi tiếng Việt bằng chữ La-tinh có hệ thống; năm 1651 Alexandre de Rhodes in Từ điển Việt – Bồ – La tại Rome. | qn',
      '1865 | Gia Định báo – tờ báo quốc ngữ đầu tiên | Số đầu ra ngày 15/4/1865 tại Sài Gòn; Trương Vĩnh Ký là người gắn bó lâu dài với tờ báo. | qn',
      '1907 | Đông Kinh Nghĩa Thục | Trường học không lấy tiền ở Hà Nội cổ động học chữ quốc ngữ và tư tưởng canh tân. | qn',
      '1919 | Khoa cử chữ Hán chấm dứt | Kỳ thi Hội cuối cùng tổ chức ở Huế; chữ Hán – Nôm lùi dần khỏi đời sống hành chính. | han',
      '1938 | Hội Truyền bá Quốc ngữ | Thành lập tại Hà Nội (5/1938), cụ Nguyễn Văn Tố làm Hội trưởng, mở lớp dạy chữ cho người nghèo. | qn',
      '8/9/1945 | Nha Bình dân học vụ | Sắc lệnh 19/SL và 20/SL: học chữ Quốc ngữ bắt buộc và không mất tiền – chữ Quốc ngữ trở thành chữ viết của toàn dân. | qn',
      '1970 – nay | Bảo tồn và số hóa Hán Nôm | Ban Hán Nôm (1970), nay là Viện Nghiên cứu Hán Nôm; chữ Nôm được mã hóa trong Unicode; trí tuệ nhân tạo hỗ trợ chuyển tự Hán Nôm sang quốc ngữ. | bt'
    ],
    spans: [
      'han | -111 | 1919 | Chữ Hán: văn tự hành chính, khoa cử (111 TCN – 1919)',
      'nom | 1209 | 1945 | Chữ Nôm: ghi tiếng Việt (văn bản sớm nhất còn lại: 1209)',
      'qn | 1620 | 2030 | Chữ Quốc ngữ: hình thành thế kỷ XVII, phổ cập từ 1945'
    ],
    note: 'Màu sắc: đỏ – chữ Hán; vàng – chữ Nôm; xanh – chữ Quốc ngữ; tím – bảo tồn, số hóa. Ba hệ chữ không thay nhau đột ngột mà cùng tồn tại trong nhiều thế kỷ.',
    sources: [
      'Nguyễn Quang Hồng, "Chữ Nôm: nguồn gốc, cấu tạo, diễn biến", Thời Đại số 5 (2005) | https://tapchithoidai.diendan.org/ThoiDai5/200505_NguyenQuangHong_1.pdf',
      'Wikipedia: Chữ Nôm (Chu Nom) | https://en.wikipedia.org/wiki/Ch%E1%BB%AF_N%C3%B4m',
      'Wikipedia: Francisco de Pina; Dictionarium Annamiticum Lusitanum et Latinum | https://en.wikipedia.org/wiki/Francisco_de_Pina',
      'Báo Nhân Dân: Báo chí Việt Nam trước 1925 (Gia Định báo) | https://special.nhandan.vn/bao-chi-Viet-Nam-truoc-1925/index.html',
      'Báo Nhân Dân: Chữ quốc ngữ và người đồng hành không mỏi (Hội Truyền bá Quốc ngữ) | https://nhandan.vn/chu-quoc-ngu-va-nguoi-dong-hanh-khong-moi-post567966.html',
      'Viện Hàn lâm KHXH Việt Nam: Xóa nạn mù chữ (1945) | https://storage-vnportal.vnpt.vn/vass/6475/FileQuanTriTinTuc/240.%20X%C3%93A%20N%E1%BA%A0N%20M%C3%99%20CH%E1%BB%AE%20(1945).docx'
    ]
  },
  {
    id: 'kn-so-sanh', order: 2, kind: 'compare',
    title: 'Ba hệ chữ: so sánh nhanh',
    intro: 'Bảng dưới đây giúp phân biệt bản chất, phạm vi sử dụng và giá trị của từng hệ chữ.',
    items: [
      'Tiêu chí | Chữ Hán | Chữ Nôm | Chữ Quốc ngữ',
      'Bản chất | Chữ vuông của tiếng Hán; người Việt đọc theo âm Hán Việt | Chữ vuông do người Việt tạo trên cơ sở chữ Hán để ghi tiếng Việt | Chữ cái La-tinh ghi âm tiếng Việt, có dấu thanh',
      'Thời gian | Từ thời Bắc thuộc đến đầu thế kỷ XX | Hình thành khoảng thế kỷ X – XIII; thịnh nhất thế kỷ XV – XIX | Ra đời thế kỷ XVII; phổ cập từ đầu thế kỷ XX',
      'Người dùng chủ yếu | Triều đình, nho sĩ, khoa cử | Văn nhân, nhà sư, dân gian (thơ ca, truyện, kinh sách) | Toàn dân',
      'Vị trí | Văn tự chính thức: hành chính, thi cử, sử sách | Văn tự ghi tiếng Việt, mạnh nhất trong văn chương | Chữ viết chính thức hiện nay',
      'Điểm mạnh | Chuẩn mực, kết nối kho tri thức Hán văn | Ghi được lời ăn tiếng nói của người Việt | Dễ học, dễ phổ cập, ghi âm chính xác',
      'Hạn chế | Phải học một ngoại ngữ; không ghi được từ thuần Việt | Phải biết chữ Hán mới học được; chưa thống nhất cách viết | Mặt chữ không còn cho thấy nghĩa gốc của từ Hán Việt',
      'Ví dụ: "người" | 人 (nhân) | 𠊛 (người) | người',
      'Tác phẩm tiêu biểu | Bình Ngô đại cáo, Độc Tiểu Thanh kí | Quốc âm thi tập, Truyện Kiều | Gia Định báo, văn học hiện đại'
    ],
    note: 'Gợi ý: Khi đọc văn học trung đại qua bản phiên âm, hãy nhớ phiên âm chỉ ghi lại cách đọc; nghĩa thật của chữ nằm ở mặt chữ Hán Nôm.',
    sources: []
  },
  {
    id: 'kn-cau-tao-nom', order: 3, kind: 'nom',
    title: 'Chữ Nôm được tạo ra như thế nào?',
    intro: 'Người Việt mượn chữ Hán theo nhiều cách và ghép các bộ phận chữ Hán để tạo chữ mới. Cách phổ biến nhất là ghép một phần gợi nghĩa với một phần gợi âm.',
    items: [
      'Mượn chữ Hán, giữ âm và nghĩa | 才 | tài | Dùng nguyên chữ 才 (tài) với âm Hán Việt và nghĩa "tài năng"; tương tự 命 (mệnh).',
      'Mượn chữ Hán, lấy nghĩa, đọc theo tiếng Việt | 本 | vốn | Chữ 本 (bản: gốc) được đọc thành "vốn".',
      'Mượn chữ Hán, chỉ lấy âm | 沒 | một | Chữ 沒 (một: chìm) được mượn âm để ghi số "một".',
      'Tự tạo: hình thanh (nghĩa + âm) | 𠀧 | ba | 三 (tam: ba) gợi nghĩa + 巴 (ba) gợi âm.',
      'Tự tạo: hình thanh | 𢆥 | năm | 年 (niên: năm) gợi nghĩa + 南 (nam) gợi âm.',
      'Tự tạo: hình thanh | 𠊛 | người | 人 (nhân: người) gợi nghĩa + 㝵 (ngại) gợi âm.',
      'Tự tạo: hình thanh | 𤾓 | trăm | 百 (bách: trăm) gợi nghĩa + 林 (lâm) gợi âm.',
      'Tự tạo: hình thanh | 𡨸 | chữ | 字 (tự: chữ) gợi nghĩa + 宁 (trữ) gợi âm.',
      'Tự tạo: hội ý (ghép hai nghĩa) | 𡗶 | trời | 天 (thiên: trời) + 上 (thượng: trên) – "trời là ở trên".',
      'Tự tạo: giản lược chữ Hán | 𠬠 | một | Lấy một phần của chữ 沒 để viết gọn chữ "một".'
    ],
    note: 'Chữ Nôm chưa bao giờ được chuẩn hóa hoàn toàn: một từ có thể viết bằng nhiều chữ (ví dụ "chữ" viết là 字, 𡦂 hoặc 𡨸). Máy tính cần phông chữ Nôm để hiển thị các chữ ở vùng mở rộng của Unicode.',
    sources: ['Wikipedia: Chữ Nôm – mục "Structure" | https://en.wikipedia.org/wiki/Ch%E1%BB%AF_N%C3%B4m', 'ngonngu.net: Chữ Nôm trong lịch sử tiếng Việt | https://ngonngu.net/cv_lstv_02/97']
  },
  {
    id: 'kn-quoc-ngu', order: 4, kind: 'steps',
    title: 'Chữ Quốc ngữ: từ công cụ học tiếng đến chữ viết của toàn dân',
    intro: 'Chữ Quốc ngữ là thành quả của một quá trình dài, có sự góp sức của nhiều thế hệ người nước ngoài và người Việt.',
    items: [
      '1 | Ghi âm để học tiếng (từ 1615) | Các giáo sĩ Dòng Tên người Bồ Đào Nha, Ý, Pháp dùng chữ La-tinh ghi tiếng Việt để học và giảng đạo; Francisco de Pina là người tiên phong.',
      '2 | Định hình (1651) | Alexandre de Rhodes in Từ điển Việt – Bồ – La và sách giáo lý song ngữ tại Rome; chính tả còn có những chữ nay không dùng như ꞗ.',
      '3 | Hoàn thiện dần (thế kỷ XVIII – XIX) | Các từ điển, sách học tiếng tiếp tục điều chỉnh cách viết; trong khoảng 200 năm, chữ này chủ yếu dùng trong cộng đồng Công giáo.',
      '4 | Lan rộng (1865 – 1945) | Gia Định báo (1865), phong trào Đông Kinh Nghĩa Thục (1907), báo chí, nhà in; Hội Truyền bá Quốc ngữ (1938) mở lớp xóa mù chữ.',
      '5 | Chữ viết quốc gia (từ 1945) | Nha Bình dân học vụ và chiến dịch "diệt giặc dốt" đưa chữ Quốc ngữ đến mọi người dân; nay là chữ viết chính thức.'
    ],
    note: 'Bài học cho người học hôm nay: chữ Quốc ngữ giúp ta đọc viết dễ dàng, nhưng muốn hiểu sâu văn học trung đại vẫn cần biết đến chữ Hán – Nôm.',
    sources: ['Jesuit Online Bibliography: The first metalinguistic works on Vietnamese (1651) | https://jesuitonlinebibliography.bc.edu/catalog/23499', 'Tuổi Trẻ: 130 năm thăng trầm chữ Việt – Ngọn lửa Đông Kinh nghĩa thục | https://tuoitre.vn/130-nam-thang-tram-chu-viet---ky-6-ngon-lua-dong-kinh-nghia-thuc-470716.htm']
  },
  {
    id: 'kn-gia-tri', order: 5, kind: 'mindmap',
    title: 'Giá trị bảo tồn Hán Nôm trong đời sống hiện đại',
    intro: 'Hán Nôm không chỉ là chuyện của quá khứ: nó là chìa khóa mở kho ký ức dân tộc, là bằng chứng lịch sử, là nền tảng để hiểu tiếng Việt và văn hóa quanh ta.',
    items: [
      'Kho ký ức dân tộc | Phần lớn di sản thành văn từ thế kỷ X đến đầu XX viết bằng chữ Hán – Nôm: sử sách, luật lệ, địa chí, văn bia, gia phả, sắc phong; Viện Nghiên cứu Hán Nôm lưu giữ gần 35 nghìn cuốn sách và gần 70 nghìn thác bản văn bia | scroll',
      'Chứng cứ lịch sử, chủ quyền | Châu bản, địa chí, bản đồ triều Nguyễn ghi chép việc quản lý, thực thi chủ quyền ở Hoàng Sa, Trường Sa; tư liệu Hán Nôm là bằng chứng có giá trị lịch sử – pháp lý | landmark-flag',
      'Hiểu tiếng Việt sâu hơn | Nhiều nhà ngôn ngữ học ước tính từ Hán Việt chiếm khoảng 60 – 70% vốn từ; hiểu yếu tố Hán Việt giúp dùng từ chính xác (độc lập, thiên nhiên, hiếu sinh…) | spell-check',
      'Đọc đúng văn học trung đại | Đối chiếu nguyên tác giúp phân biệt từ đồng âm, nhận ra điển cố, phép đối, hình ảnh ẩn trong mặt chữ; bản dịch không thay thế được nguyên tác | book-open',
      'Văn hóa sống quanh ta | Hoành phi, câu đối ở đình, chùa, nhà thờ họ; tục xin chữ đầu xuân; tên đất, tên người, tên đường mang gốc Hán Việt | torii-gate',
      'Di sản của nhân loại | 12 trong 13 di sản tư liệu của Việt Nam được UNESCO ghi danh gắn với chữ Hán – Nôm | globe',
      'Kết nối công nghệ | Chữ Nôm có trong Unicode, có phông chữ và bộ gõ; trí tuệ nhân tạo hỗ trợ nhận dạng, chuyển tự, số hóa thư tịch | microchip'
    ],
    hub: 'Bảo tồn Hán Nôm = giữ gìn ký ức, bản sắc và chủ quyền',
    note: '',
    sources: [
      'Báo Nhân Dân: 50 năm "kho báu" Hán Nôm (2020) | https://nhandan.vn/50-nam-kho-bau-han-nom-post627620.html',
      'Báo Nhân Dân: Phát huy giá trị của di sản Châu bản triều Nguyễn | https://nhandan.vn/post-745031.html',
      'Tạp chí KHXH: Châu bản triều Nguyễn là bằng chứng xác thực khẳng định chủ quyền Việt Nam tại Hoàng Sa – Trường Sa | https://vjol.info.vn/khxh/article/view/34624',
      'Tạp chí Khoa học ĐH Hải Phòng: Đặc điểm từ Hán Việt trong văn bản đọc hiểu (ước tính 60 – 70%) | https://vjol.info.vn/index.php/dhhp/article/download/107090/90078/'
    ]
  },
  {
    id: 'kn-di-san', order: 6, kind: 'heritage',
    title: 'Di sản tư liệu Hán Nôm được UNESCO ghi danh',
    intro: 'Tính đến tháng 11/2026, Việt Nam có 13 di sản tư liệu được UNESCO ghi danh (4 thuộc danh mục thế giới, 9 thuộc danh mục khu vực châu Á – Thái Bình Dương). Trừ bộ sưu tập tài liệu của nhạc sĩ Hoàng Vân (2025), các di sản còn lại đều gắn với chữ Hán – Nôm.',
    items: [
      '2009 | Mộc bản triều Nguyễn | Thế giới | Ván gỗ khắc chữ Hán – Nôm để in sách của Quốc sử quán triều Nguyễn; di sản tư liệu thế giới đầu tiên của Việt Nam.',
      '2010 · 2011 | 82 bia tiến sĩ Văn Miếu – Quốc Tử Giám | Khu vực → Thế giới | Ghi danh các tiến sĩ khoa thi triều Lê – Mạc (1442 – 1779). Bài "Hiền tài là nguyên khí quốc gia" trích từ văn bia đầu tiên.',
      '2012 | Mộc bản kinh Phật chùa Vĩnh Nghiêm | Khu vực | Ván khắc kinh sách Phật giáo, gắn với Thiền phái Trúc Lâm.',
      '2014 · 2017 | Châu bản triều Nguyễn | Khu vực → Thế giới | Văn bản hành chính có bút phê của vua; có nhiều ghi chép về Hoàng Sa, Trường Sa.',
      '2016 | Thơ văn trên kiến trúc cung đình Huế | Khu vực | Thơ văn chữ Hán khảm, chạm trên các công trình cung đình.',
      '2016 | Mộc bản Trường học Phúc Giang (Hà Tĩnh) | Khu vực | Ván khắc sách giáo khoa của dòng họ Nguyễn Huy.',
      '2018 | Hoàng Hoa sứ trình đồ | Khu vực | Bản đồ – nhật ký đi sứ của Nguyễn Huy Oánh (thế kỷ XVIII).',
      '2022 | Bia ma nhai danh thắng Ngũ Hành Sơn (Đà Nẵng) | Khu vực | 78 bia khắc trên vách núi, gồm 76 bia chữ Hán và 2 bia chữ Nôm.',
      '2022 | Văn bản Hán Nôm làng Trường Lưu (Hà Tĩnh) | Khu vực | 48 tư liệu Hán Nôm (1689 – 1943) của các dòng họ làng Trường Lưu.',
      '2024 | Cửu đỉnh ở Hoàng cung Huế | Khu vực | Chín đỉnh đồng triều Nguyễn với hình chạm và chữ Hán khắc tên từng hình.',
      '2026 | Văn bia Phố Hiến (Hưng Yên) | Khu vực | 41 văn bia chữ Hán, chữ Nôm (thế kỷ XVII – XX), ghi dấu một thương cảng quốc tế.',
      '2026 | Ma nhai trên núi Non Nước (Ninh Bình) | Khu vực | 43 bản văn khắc chữ Hán, Nôm, Quốc ngữ (thế kỷ XIV – XX), trong đó có bài ký "Dục Thúy sơn Linh Tế tháp ký" của Trương Hán Siêu khắc năm 1343 – chính là tấm bia Nguyễn Trãi nhắc tới trong Dục Thúy sơn.'
    ],
    note: 'Gợi ý liên hệ: Khi học Dục Thúy sơn, hãy cho học sinh tìm hiểu ma nhai núi Non Nước; khi học Hiền tài là nguyên khí quốc gia, hãy xem 82 bia tiến sĩ.',
    sources: [
      'VietnamPlus: Hai di sản tư liệu Việt Nam vừa được UNESCO ghi danh cấp khu vực (11/2026) | https://www.vietnamplus.vn/hai-di-san-tu-lieu-viet-nam-vua-duoc-unesco-ghi-danh-cap-khu-vuc-co-gi-dac-biet-post1146395.vnp',
      'Báo Văn hóa: Việt Nam có thêm 2 di sản tư liệu được UNESCO ghi danh | https://baovanhoa.vn/viet-nam-co-them-2-di-san-tu-lieu-duoc-unesco-ghi-danh.html',
      'Báo Quốc tế: Làm giàu kho tàng di sản tư liệu Việt Nam | https://baoquocte.vn/lam-giau-kho-tang-di-san-tu-lieu-viet-nam-467021.html',
      'Báo Nhân Dân: Cửu đỉnh ở Huế được ghi danh | https://nhandan.vn/ocop/nhung-ban-duc-noi-tren-cuu-dinh-o-hue-duoc-ghi-danh-di-san-tu-lieu-khu-vuc-chau-a-thai-binh-duong-post808393.html',
      'Báo Nhân Dân: Hai di sản tư liệu Ngũ Hành Sơn và Trường Lưu (2022) | https://nhandan.vn/ocop/viet-nam-co-them-hai-di-san-tu-lieu-duoc-ghi-vao-danh-muc-di-san-tu-lieu-khu-vuc-chau-a-thai-binh-duong-post727064.html',
      'VnExpress: 10 di sản tư liệu của Việt Nam | https://vnexpress.net/10-di-san-tu-lieu-cua-viet-nam-4746403.html',
      'RFA: Bia tiến sĩ Văn Miếu – di sản tư liệu thế giới | https://www.rfa.org/vietnamese/in_depth/Van-mieu-scholar-stele-honoured-world-documentary-heritage-QNhu--03152010165716.html'
    ]
  },
  {
    id: 'kn-thach-thuc', order: 7, kind: 'cards',
    title: 'Thách thức và hướng bảo tồn',
    intro: 'Di sản Hán Nôm còn rất lớn nhưng người đọc được ngày càng ít. Công nghệ và nhà trường đều có thể góp sức.',
    items: [
      'user-clock | Người đọc được ngày càng ít | Theo VnExpress, trên thế giới chỉ còn khoảng 100 người đọc – viết thành thạo chữ Nôm, trong khi hơn 90% thư tịch Nôm chưa được dịch sang chữ Quốc ngữ.',
      'house-crack | Tư liệu dễ hư hại | Sách giấy dó, ván gỗ, bia đá bị mối mọt, ẩm mốc, phong hóa; nhiều gia phả, sắc phong còn nằm rải rác trong dân.',
      'robot | Số hóa và trí tuệ nhân tạo | Nhóm của PGS.TS Đinh Điền (ĐH Khoa học tự nhiên, ĐHQG TP.HCM) xây dựng hệ thống chuyển tự, dịch Hán Nôm bằng AI; các thư viện, viện nghiên cứu số hóa thư tịch để mọi người tra cứu.',
      'school | Vai trò của nhà trường | Học sinh biết đọc mặt chữ cơ bản, biết tra từ điển, biết đối chiếu nguyên tác; tham gia sưu tầm, giới thiệu di sản Hán Nôm ở địa phương.',
      'landmark | Ở di tích: diễn giải thay vì thay thế | Thay vì thay hoành phi, câu đối bằng chữ Quốc ngữ, nên đặt bảng phiên âm – dịch nghĩa – câu chuyện để người xem hiểu giá trị của chữ gốc.'
    ],
    note: '',
    sources: [
      'VnExpress: Nôm Easy – nền tảng hỗ trợ tra cứu chữ Nôm | https://vnexpress.net/nom-easy-4776091.html',
      'Báo Sài Gòn Giải Phóng: AI phát huy di sản Hán Nôm | https://www.sggp.org.vn/ai-phat-huy-di-san-han-nom-post706003.html',
      'Báo Pháp luật Việt Nam: Ứng dụng công nghệ để những con chữ không còn xa lạ | https://baophapluat.vn/di-tim-loi-giai-gop-phan-phat-huy-gia-tri-van-tu-o-cac-di-tich-bai-2-ung-dung-cong-nghe-de-nhung-con-chu-khong-con-xa-la.html'
    ]
  },
  {
    id: 'kn-anh', order: 8, kind: 'gallery',
    title: 'Ảnh tư liệu',
    intro: 'Một số hình ảnh tư liệu minh họa cho ba hệ chữ và di sản Hán Nôm (nguồn: Wikimedia Commons; bấm vào ảnh để xem bản lớn và thông tin giấy phép).',
    items: [
      'https://commons.wikimedia.org/wiki/Special:FilePath/L-2360-a_0008_1_t24-C-R0072.jpg?width=700 | Một trang Từ điển Việt – Bồ – La của Alexandre de Rhodes (Rome, 1651) | https://commons.wikimedia.org/wiki/File:L-2360-a_0008_1_t24-C-R0072.jpg',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Tale_of_Kieu_parallel_text.svg?width=900 | Hai câu mở đầu Truyện Kiều (bản 1866): chữ Nôm và chữ Quốc ngữ; màu chữ cho biết cách tạo chữ | https://commons.wikimedia.org/wiki/File:Tale_of_Kieu_parallel_text.svg',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Woodblocks_of_the_Nguy%E1%BB%85n_Dynasty_01.jpg?width=900 | Mộc bản triều Nguyễn – di sản tư liệu thế giới (2009) | https://commons.wikimedia.org/wiki/File:Woodblocks_of_the_Nguy%E1%BB%85n_Dynasty_01.jpg',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Stelae_of_Doctors_-_Temple_of_Literature,_Hanoi_-_DSC04561.JPG?width=900 | Bia tiến sĩ ở Văn Miếu – Quốc Tử Giám (ảnh: Daderot) | https://commons.wikimedia.org/wiki/File:Stelae_of_Doctors_-_Temple_of_Literature,_Hanoi_-_DSC04561.JPG',
      'https://commons.wikimedia.org/wiki/Special:FilePath/C%E1%BB%ADu_%C4%90%E1%BB%89nh_Hu%E1%BA%BF,_th%C3%A1ng_3_n%C4%83m_2021_(19).jpg?width=700 | Cửu đỉnh ở Hoàng cung Huế – di sản tư liệu khu vực (2024) | https://commons.wikimedia.org/wiki/File:C%E1%BB%ADu_%C4%90%E1%BB%89nh_Hu%E1%BA%BF,_th%C3%A1ng_3_n%C4%83m_2021_(19).jpg'
    ],
    note: '',
    sources: []
  },
  {
    id: 'kn-nguon', order: 9, kind: 'sources',
    title: 'Tài liệu tham khảo thêm',
    intro: 'Những nguồn đáng tin cậy để giáo viên, học sinh tra cứu thêm.',
    items: [
      'Lê Vũ Thúy Quỳnh và cộng sự, "Đối chiếu nguyên tác trong dạy đọc hiểu văn bản thơ chữ Hán trung đại ở THPT và định hướng thiết kế học liệu số" (đề tài T.26.XH.503.09, Trường ĐHSP, Đại học Huế)',
      'Từ điển Hán Nôm trực tuyến (Thi Viện) | https://hvdic.thivien.net/',
      'Hội Bảo tồn di sản chữ Nôm (VNPF) – tra cứu chữ Nôm, thư tịch số | https://www.nomfoundation.org/',
      'Viện Nghiên cứu Hán Nôm | http://www.hannom.org.vn/',
      'Tạp chí Nghiên cứu Phật học: Hình thành văn chương chữ Nôm | https://www.tapchinghiencuuphathoc.vn/hinh-thanh-van-chuong-chu-nom.html',
      'ngonngu.net: Chữ Nôm trong lịch sử tiếng Việt | https://ngonngu.net/cv_lstv_02/97'
    ],
    note: '',
    sources: []
  }
];
