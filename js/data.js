/**
 * Kho Dữ Liệu Văn Học Trung Đại Việt Nam - Academic & Dynamic CRUD Edition
 */

const ALLUSIONS_DB = {
  "to-nga": {
    term: "Tố Nga (素娥)",
    source: "Cổ thi Á Đông",
    meaning: "Hằng Nga trên cung trăng, nghĩa rộng chỉ người con gái đẹp thanh khiết như ánh trăng.",
    context: "Trong 'Chị em Thúy Kiều': Nguyễn Du dùng để chỉ vẻ đẹp thanh cao, trong trắng của Vân và Kiều."
  },
  "mai-cot-cach": {
    term: "Mai cốt cách (梅骨格)",
    source: "Ước lệ cổ điển",
    meaning: "Vóc dáng thanh tú, cứng cỏi và thanh cao như cành hoa mai giữa giá lạnh.",
    context: "Khắc họa thần thái tao nhã của người con gái quý tộc."
  },
  "tuyet-tinh-than": {
    term: "Tuyết tinh thần (雪精神)",
    source: "Ước lệ cổ điển",
    meaning: "Tâm hồn tinh khôi, trong sạch và băng thanh như tuyết trắng.",
    context: "Khắc họa vẻ đẹp nội tâm và đạo đức trong sáng."
  },
  "thu-thuy": {
    term: "Thu thủy (秋水)",
    source: "Trang Tử - 'Thu Thủy'",
    meaning: "Làn nước mùa thu trong veo, tĩnh lặng, gợi vẻ đẹp đôi mắt trong sáng, sâu thẳm của người phụ nữ.",
    context: "Dùng miêu tả đôi mắt Thúy Kiều: 'Làn thu thủy, nét xuân sơn'."
  },
  "xuan-son": {
    term: "Xuân sơn (春山)",
    source: "Cổ thi",
    meaning: "Dáng núi mùa xuân xanh tươi, thanh tú, gợi vẻ đẹp hàng lông mày thanh thoát.",
    context: "Vẻ đẹp nét mày như đôi núi mùa xuân của Thúy Kiều."
  },
  "truc-nam-son": {
    term: "Trúc Nam Sơn (南山竹)",
    source: "Hán thư - 'Tội ác không ghi hết'",
    meaning: "Núi Nam Sơn sản xuất nhiều trúc để làm thẻ tre viết chữ. Trúc Nam Sơn cũng không đủ ghi hết tội ác.",
    context: "Nguyễn Trãi dùng trong 'Bình Ngô Đại Cáo': 'Độc ác thay, trúc Nam Sơn không ghi hết tội'."
  },
  "nuoc-dong-hai": {
    term: "Nước Đông Hải (東海沲)",
    source: "Điển cổ chính luận Hán văn",
    meaning: "Biển Đông bao la rộng lớn. Nước cả biển Đông cũng không rửa sạch bẩn thỉu tội ác quân thù.",
    context: "Nguyễn Trãi dùng để nhấn mạnh sự dơ bẩn, dã man của quân Minh xâm lược."
  },
  "dieu-phat": {
    term: "Điếu phạt (吊伐)",
    source: "Kinh Thư - 'Thương Thang phạt Kiệt'",
    meaning: "Điếu dân phạt tội (Thương xóm xóm dân lành khổ sở, tiêu diệt kẻ bạo ngược cai trị).",
    context: "Tư tưởng chính nghĩa: 'Quân điếu phạt trước lo trừ bạo'."
  },
  "nam-de": {
    term: "Nam Đế (南帝)",
    source: "Tự tôn dân tộc",
    meaning: "Hoàng đế phương Nam. Thể hiện tư tưởng bình đẳng, ngang hàng tối cao với Hoàng đế phương Bắc (Bắc Đế).",
    context: "Bài thơ thần 'Nam Quốc Sơn Hà': 'Nam quốc sơn hà Nam đế cư'."
  }
};

const MEDIEVAL_DATA = {
  periods: [
    {
      "id": "p1",
      "name": "1407 – 1527",
      "title": "Chống quân Minh và nhà Lê sơ",
      "description": "Quân Minh xâm lược, đặt nước ta làm quận Giao Chỉ (1407). Khởi nghĩa Lam Sơn (1418–1427) giành lại độc lập, nhà Lê sơ thành lập năm 1428 và đạt đỉnh cao thời Lê Thánh Tông.",
      "characteristics": [
        "Chính trị: Minh thuộc (1407–1427), khởi nghĩa Lam Sơn, nhà Lê sơ; Lê Thánh Tông (1460–1497) ban hành luật Hồng Đức.",
        "Kinh tế: cho lính về quê sản xuất, khai hoang, đắp đê, phép quân điền.",
        "Xã hội – văn hóa: Nho giáo độc tôn, khoa cử thịnh đạt; năm 1484 dựng bia tiến sĩ ở Văn Miếu."
      ],
      "videos": [
        "Chống quân Minh và nhà Lê sơ | assets/video/nhom1-chong-minh-le-so.mp4"
      ]
    },
    {
      "id": "p2",
      "name": "Thế kỷ XVI – XVII",
      "title": "Lê sơ suy tàn, Mạc và Trịnh – Nguyễn phân tranh",
      "description": "Nhà Lê sơ suy yếu, Mạc Đăng Dung lập nhà Mạc (1527), Nam – Bắc triều đánh nhau (1533–1592), rồi Trịnh – Nguyễn phân tranh (1627–1672) lấy sông Gianh làm giới tuyến.",
      "characteristics": [
        "Chính trị: chiến tranh liên miên, đất nước bị chia cắt.",
        "Kinh tế: ruộng đồng bỏ hoang, đói kém; thế kỷ XVII thương nghiệp phát triển (Kẻ Chợ, Phố Hiến, Hội An).",
        "Xã hội – văn hóa: Nho giáo giảm uy tín, trí thức ở ẩn; thể truyền kỳ ra đời; đạo Thiên Chúa truyền vào."
      ],
      "videos": [
        "Mạc – Trịnh – Nguyễn | assets/video/nhom2-mac-trinh-nguyen.mp4"
      ]
    },
    {
      "id": "p3",
      "name": "Thế kỷ XVIII",
      "title": "Khủng hoảng Lê – Trịnh và phong trào Tây Sơn",
      "description": "Chính quyền Lê – Trịnh và chúa Nguyễn mục nát, khởi nghĩa nông dân bùng nổ. Tây Sơn khởi nghĩa (1771), lật đổ họ Trịnh (1786), Quang Trung đại phá quân Thanh (1789).",
      "characteristics": [
        "Chính trị: chúa Trịnh lấn át vua Lê; khởi nghĩa nông dân thập niên 1740; phong trào Tây Sơn.",
        "Kinh tế: ruộng đất bị chiếm đoạt, mất mùa, dân phiêu tán.",
        "Xã hội – văn hóa: Nho giáo khủng hoảng, ý thức cá nhân trỗi dậy; sĩ phu Bắc Hà phân hóa; văn học Nôm rực rỡ."
      ],
      "videos": [
        "Khủng hoảng Lê – Trịnh và Tây Sơn | assets/video/nhom3-le-trinh-tay-son.mp4"
      ]
    },
    {
      "id": "p4",
      "name": "1802 – 1858",
      "title": "Nhà Nguyễn trước khi Pháp xâm lược",
      "description": "Gia Long lên ngôi (1802), đất nước thống nhất từ Bắc vào Nam. Nhà Nguyễn xây dựng chế độ quân chủ chuyên chế, đề cao Nho giáo, khép kín với phương Tây.",
      "characteristics": [
        "Chính trị: Gia Long, Minh Mạng, Thiệu Trị, Tự Đức; luật Gia Long (1815); 30 tỉnh và phủ Thừa Thiên.",
        "Kinh tế: ruộng đất tập trung vào địa chủ, thiên tai đê vỡ; hạn chế buôn bán với nước ngoài.",
        "Xã hội – văn hóa: khoảng 400 cuộc nổi dậy; khoa cử nghiêm ngặt; bắt đầu tiếp xúc phương Tây."
      ],
      "videos": [
        "Nhà Nguyễn trước khi Pháp xâm lược | assets/video/nhom4-nha-nguyen.mp4"
      ]
    },
    {
      "id": "p5",
      "name": "Từ 1858",
      "title": "Pháp xâm lược Nam Kỳ",
      "description": "Pháp nổ súng ở Đà Nẵng (1/9/1858), chiếm Gia Định (1859), Hòa ước Nhâm Tuất cắt ba tỉnh miền Đông (1862), năm 1867 chiếm nốt miền Tây Nam Kỳ. Nhân dân Nam Kỳ tự đứng lên kháng chiến.",
      "characteristics": [
        "Chính trị: triều đình nhượng bộ; phong trào kháng chiến của Trương Định, Nguyễn Trung Trực.",
        "Kinh tế: vựa lúa Nam Kỳ trở thành nguồn lợi của thực dân, cảng Sài Gòn mở cho tàu buôn.",
        "Xã hội – văn hóa: nông dân là lực lượng kháng chiến chính; sĩ phu phân hóa; văn học yêu nước chống Pháp."
      ],
      "videos": [
        "Pháp xâm lược Nam Kỳ | assets/video/nhom5-phap-xam-luoc-nam-ky.mp4"
      ]
    }
  ],

  authors: [
    {
      id: "nguyen-cong-tru",
      name: "Nguyễn Công Trứ",
      lifespan: "1778 - 1858",
      dynasty: "Thời nhà Nguyễn",
      description: "Nhà quân sự, kinh tế tài ba, nhà nho tài tử lỗi lạc với phong cách sống và sáng tác 'ngất ngưởng', tự do, khát vọng lập công danh.",
      famousWorks: ["Bài ca ngất ngưởng", "Chí nam nhi"],
      avatar: "fa-chess-knight"
    },
    {
      id: "dang-dung",
      name: "Đặng Dung",
      lifespan: "Cuối thế kỷ XIV - 1414",
      dynasty: "Nhà Hậu Trần",
      description: "Danh tướng nhà Hậu Trần, nổi tiếng với tấm lòng tận trung báo quốc, chí khí anh hùng và bi kịch của người anh hùng lỡ vận.",
      famousWorks: ["Cảm hoài"],
      avatar: "fa-user-ninja"
    },
    {
      id: "doan-thi-diem",
      name: "Đoàn Thị Điểm",
      lifespan: "1705 - 1748",
      dynasty: "Thời Lê Trung Hưng",
      description: "Nữ sĩ tài danh bậc nhất thế kỷ 18, tác giả Truyền kỳ tân phả và người dịch Chinh phụ ngâm khúc vô cùng thành công.",
      famousWorks: ["Truyền kỳ tân phả", "Chinh phụ ngâm (dịch)"],
      avatar: "fa-pen-fancy"
    },
    {
      id: "nguyen-du-truyen-ky",
      name: "Nguyễn Dữ",
      lifespan: "Thế kỷ XVI",
      dynasty: "Thời Lê Trung Hưng",
      description: "Nguyễn Dữ là học trò xuất sắc của Tuyết Giang Phu Tử Nguyễn Bỉnh Khiêm. Ông chỉ làm quan một năm rồi lui về ẩn cư, để lại kiệt tác Truyền kỳ mạn lục.",
      famousWorks: ["Truyền kỳ mạn lục"],
      avatar: "fa-feather"
    },
    {
      id: "nguyen-trai",
      name: "Nguyễn Trãi",
      courtesyName: "Ức Trai",
      years: "1380 - 1442",
      hometown: "Làng Chi Căng, Nhị Khê (Hà Nội) / Chí Linh (Hải Dương)",
      title: "Anh hùng dân tộc - Danh nhân văn hóa thế giới",
      avatar: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=400&auto=format&fit=crop&q=80",
      bio: "Nguyễn Trãi là nhà chính trị, quân sự, triết gia, nhà thơ lớn của dân tộc Việt Nam. Ông đã cùng Lê Lợi lãnh đạo cuộc khởi nghĩa Lam Sơn chiến thắng giặc Minh xâm lược. Năm 1980, ông được UNESCO công nhận là Danh nhân văn hóa thế giới.",
      style: "Văn chính luận kiệt xuất, mực thước, sắc bén, chan chứa tình yêu thiên nhiên và lòng thương dân sâu sắc.",
      majorWorks: ["Bình Ngô Đại Cáo", "Quân Trung Từ Mệnh Tập", "Ức Trai Thi Tập", "Quốc Âm Thi Tập"],
      quote: "Việc nhân nghĩa cốt ở yên dân / Quân điếu phạt trước lo trừ bạo."
    },
    {
      id: "nguyen-du",
      name: "Nguyễn Du",
      courtesyName: "Tố Như, hiệu Thanh Hiên",
      years: "1765 - 1820",
      hometown: "Làng Tiên Điền, huyện Nghi Xuân, tỉnh Hà Tĩnh",
      title: "Đại thi hào dân tộc - Danh nhân văn hóa thế giới",
      avatar: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&auto=format&fit=crop&q=80",
      bio: "Nguyễn Du sinh ra trong một gia đình đại quý tộc có truyền thống khoa bảng và văn học. Trải qua thời kỳ biến cố lịch sử Tây Sơn - Nguyễn, ông thấu hiểu sâu sắc nỗi đau khổ của nhân dân. Năm 2013, ông được UNESCO vinh danh là Danh nhân văn hóa thế giới.",
      style: "Thần đồng ngôn ngữ Nôm, bút pháp tả cảnh ngụ tình bậc thầy, trái tim nhân đạo mênh mông.",
      majorWorks: ["Truyện Kiều (Đoạn Trường Tân Thanh)", "Thanh Hiên Thi Tập", "Bắc Hành Tạp Lục"],
      quote: "Trải qua một cuộc dâu bể, / Những điều trông thấy mà đau đớn lòng."
    },
    {
      id: "tran-quoc-tuan",
      name: "Trần Quốc Tuấn",
      courtesyName: "Hưng Đạo Đại Vương",
      years: "1231 - 1300",
      hometown: "Tức Mặc, Thiên Trường (Nam Định)",
      title: "Anh hùng dân tộc - Nhà quân sự kiệt xuất",
      avatar: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&auto=format&fit=crop&q=80",
      bio: "Trần Quốc Tuấn là danh tướng đời Trần, người chỉ huy quân dân Đại Việt 3 lần đánh tan quân xâm lược Mông - Nguyên hùng mạnh bậc nhất thế giới đương thời.",
      style: "Văn phong hùng khí Đông A, hừng hực tinh thần yêu nước, lý luận quân sự sắc bén.",
      majorWorks: ["Hịch Tướng Sĩ (Dụ Chư Tướng Sĩ Văn)", "Binh Thư Yếu Lược"],
      quote: "Nửa đêm vỗ gối, ruột đau như cắt, nước mắt đầm đìa, chỉ căm tức rằng chưa xả thịt lột da, nuốt gan uống máu kẻ thù."
    },
    {
      id: "ly-thuong-kiet",
      name: "Lý Thường Kiệt",
      courtesyName: "Lý Thường Kiệt (Họ Ngô)",
      years: "1019 - 1105",
      hometown: "Phường Cơ Xá, Thăng Long (Hà Nội)",
      title: "Danh tướng đời Lý - Nhà chính trị tài ba",
      avatar: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&auto=format&fit=crop&q=80",
      bio: "Lý Thường Kiệt là người chỉ huy cuộc kháng chiến chống quân Tống (1075-1077), nổi tiếng với chiến thuật 'tiên phát chế nhân' và bài thơ thần khẳng định chủ quyền trên sông Như Nguyệt.",
      style: "Lời văn dũng mãnh, quyết đoán, tràn đầy lòng tự hào dân tộc.",
      majorWorks: ["Nam Quốc Sơn Hà", "Phạt Tống Lộ Bố Văn"],
      quote: "Nam quốc sơn hà Nam đế cư / Tiệt nhiên định phận tại thiên thư."
    },
    {
      id: "ho-xuan-huong",
      name: "Hồ Xuân Hương",
      courtesyName: "Bà chúa thơ Nôm",
      years: "Thế kỷ XVIII - XIX",
      hometown: "Làng Quỳnh Đôi, huyện Quỳnh Lưu, tỉnh Nghệ An",
      title: "Nữ sĩ kiệt xuất - Bà chúa Thơ Nôm",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
      bio: "Nữ sĩ tài hoa có cuộc đời nhiều truân chuyên. Thơ Hồ Xuân Hương vừa độc đáo, vừa thách thức lễ giáo phong kiến, cất lên tiếng nói đòi quyền sống cho phụ nữ.",
      style: "Thơ Nôm đường luật cá tính mạnh mẽ, ngôn ngữ bình dân hóm hỉnh trào phán.",
      majorWorks: ["Bánh Trôi Nước", "Tự Tình (I, II, III)", "Quả Mít"],
      quote: "Thân em vừa trắng lại vừa tròn / 7 nổi 3 chìm với nước non."
    }
  ],

  works: [
    {
      id: "hien-tai-nguyen-khi-quoc-gia",
      sgk: { lop: 10, tap: 1, bai: 3, trang: 74 },
      title: "Hiền tài là nguyên khí quốc gia (trích)",
      authorId: "than-nhan-trung",
      authorName: "Thân Nhân Trung",
      year: "1484",
      periodId: "p1",
      genre: "Văn bia (chữ Hán)",
      description: "Trích bài kí khắc trên bia tiến sĩ ở Văn Miếu, khẳng định vai trò của người hiền tài đối với vận mệnh quốc gia và ý nghĩa của việc khắc bia đề danh tiến sĩ.",
      parallelContent: [],
      slides: []
    },
    {
      id: "cau-hien-chieu",
      sgk: { lop: 11, tap: 1, bai: 3, trang: 76 },
      title: "Cầu hiền chiếu",
      authorId: "ngo-thi-nham",
      authorName: "Ngô Thì Nhậm",
      year: "Cuối Thế kỷ XVIII",
      periodId: "p3",
      genre: "Chiếu (chữ Hán)",
      description: "Bài chiếu Ngô Thì Nhậm soạn thay vua Quang Trung, kêu gọi người hiền tài ra giúp nước, thể hiện tầm nhìn chính trị và thái độ trọng dụng nhân tài.",
      parallelContent: [],
      slides: []
    },
    {
      id: "duong-phu-hanh",
      sgk: { lop: 11, tap: 1, bai: 4, trang: 107 },
      title: "Dương phụ hành",
      authorId: "cao-ba-quat",
      authorName: "Cao Bá Quát",
      year: "Thế kỷ XIX",
      periodId: "p4",
      genre: "Thơ chữ Hán (thể hành)",
      description: "Bài thơ ghi lại hình ảnh người thiếu phụ phương Tây trên tàu biển, cho thấy cái nhìn mới mẻ, cởi mở của Cao Bá Quát trước con người và văn hóa phương Tây.",
      parallelContent: [],
      slides: []
    },
    {
      id: "van-te-nghia-si-can-giuoc",
      sgk: { lop: 11, tap: 2, bai: 9, trang: 99 },
      title: "Văn tế nghĩa sĩ Cần Giuộc",
      authorId: "nguyen-dinh-chieu",
      authorName: "Nguyễn Đình Chiểu",
      year: "1861",
      periodId: "p5",
      genre: "Văn tế (chữ Nôm)",
      description: "Bài văn tế khắc họa hình tượng người nông dân nghĩa sĩ hy sinh trong trận tập kích đồn Cần Giuộc, bày tỏ niềm tiếc thương và lòng biết ơn sâu sắc.",
      parallelContent: [],
      slides: []
    },
    {
      id: "trao-duyen",
      sgk: { lop: 11, tap: 2, bai: 6, trang: 14 },
      title: "Trao duyên (Trích Truyện Kiều)",
      authorId: "nguyen-du",
      authorName: "Nguyễn Du",
      year: "Đầu Thế kỷ XIX",
      periodId: "p4",
      genre: "Truyện thơ Nôm",
      description: "Đoạn trích miêu tả bi kịch tình yêu tan vỡ và nỗi đau đớn tột cùng của Thúy Kiều khi phải trao mối tình dang dở với Kim Trọng cho Thúy Vân.",
      slides: [
        { slideNo: 1, title: "TRAO DUYÊN", subtitle: "Bi kịch tình yêu tan vỡ", type: "intro", content: ["**Vị trí**: Từ câu 723 đến câu 756.", "**Ý nghĩa**: Mở đầu cho kiếp đoạn trường 15 năm lưu lạc của Thúy Kiều."] },
        { slideNo: 2, title: "Lý Lẽ Trao Duyên", subtitle: "Cậy em em có chịu lời", type: "analysis", content: ["Từ ngữ: 'Cậy', 'chịu lời', 'Lạy', 'Thưa'.", "Sự nhún nhường, van vỉ, đặt Thúy Vân vào thế không thể chối từ."] }
      ]
    },
    {
      id: "doc-tieu-thanh-ki",
      sgk: { lop: 11, tap: 2, bai: 6, trang: 17 },
      title: "Độc Tiểu Thanh kí",
      authorId: "nguyen-du",
      authorName: "Nguyễn Du",
      year: "Đầu Thế kỷ XIX",
      periodId: "p4",
      genre: "Thơ chữ Hán",
      description: "Tiếng thở dài xót xa cho thân phận hồng nhan bạc mệnh của nàng Tiểu Thanh, đồng thời là lời tự vấn về nỗi niềm tài hoa bạc mệnh của chính Nguyễn Du.",
      slides: [
        { slideNo: 1, title: "ĐỘC TIỂU THANH KÍ", subtitle: "Nỗi đau tài hoa bạc mệnh", type: "intro", content: ["**Cảm hứng**: Từ câu chuyện nàng Tiểu Thanh thời Minh.", "**Chủ đề**: Sự đồng cảm sâu sắc với kiếp hồng nhan và tài tử."] }
      ]
    },
    {
      id: "chi-khi-anh-hung",
      sgk: { lop: 11, tap: 2, bai: 6, trang: 29, docThem: true },
      title: "Chí khí anh hùng (Trích Truyện Kiều)",
      authorId: "nguyen-du",
      authorName: "Nguyễn Du",
      year: "Đầu Thế kỷ XIX",
      periodId: "p4",
      genre: "Truyện thơ Nôm",
      description: "Khắc họa hình tượng Từ Hải - người anh hùng mang tầm vóc vũ trụ, với lý tưởng tự do và khát vọng lập công danh.",
      slides: [
        { slideNo: 1, title: "CHÍ KHÍ ANH HÙNG", subtitle: "Hình tượng Từ Hải", type: "intro", content: ["**Vị trí**: Nửa sau tác phẩm, khi Từ Hải dứt áo từ biệt Kiều để đi lập nghiệp lớn.", "**Đặc điểm**: Từ Hải là hiện thân của khát vọng tự do và công lý."] }
      ]
    },
    {
      id: "mong-dac-thai-lien",
      sgk: { lop: 11, tap: 2, bai: 6, trang: 30, docThem: true },
      title: "Mộng đắc thái liên (Mơ đi hái sen)",
      authorId: "nguyen-du",
      authorName: "Nguyễn Du",
      year: "Đầu Thế kỷ XIX",
      periodId: "p3",
      genre: "Thơ chữ Hán",
      description: "Bài thơ ghi lại một giấc mơ êm đềm, qua đó gửi gắm tình yêu thiên nhiên, sự gắn bó với quê hương và tâm hồn tinh tế của Nguyễn Du.",
      slides: [
        { slideNo: 1, title: "MỘNG ĐẮC THÁI LIÊN", subtitle: "Giấc mơ sen êm đềm", type: "intro", content: ["Thể loại: Ngũ ngôn.", "Bức tranh thơ mộng về cảnh hái sen và tình người xứ sen."] }
      ]
    },
    {
      id: "bai-ca-ngat-nguong",
      sgk: { lop: 11, tap: 2, bai: 9, trang: 95 },
      title: "Bài ca ngất ngưởng",
      authorId: "nguyen-cong-tru",
      authorName: "Nguyễn Công Trứ",
      year: "Thế kỷ XIX",
      periodId: "p4",
      genre: "Hát nói",
      description: "Bản tuyên ngôn về lối sống 'ngất ngưởng', vượt lên trên danh lợi tầm thường, khẳng định cá tính và bản lĩnh của một nhà Nho tài tử.",
      slides: [
        { slideNo: 1, title: "BÀI CA NGẤT NGƯỞNG", subtitle: "Tuyên ngôn về bản lĩnh cá nhân", type: "intro", content: ["**Hoàn cảnh**: Sáng tác sau khi cáo quan về hưu (1848).", "**Thể loại**: Hát nói - tự do, phóng khoáng, phù hợp bộc lộ cá tính cá nhân."] },
        { slideNo: 2, title: "Sự 'Ngất Ngưởng' Trên Lưng Bò", subtitle: "Đạc ngựa bò vàng đeo ngất ngưởng", type: "analysis", content: ["Khác người, khác đời: Về hưu không cưỡi ngựa mà cưỡi bò vàng.", "Thể hiện thái độ ung dung, tự tại, vượt ra ngoài khuôn khổ Nho giáo khắt khe."] }
      ]
    },
    {
      id: "cam-hoai-dang-dung",
      sgk: { lop: 12, tap: 1, bai: 2, trang: 42 },
      title: "Cảm hoài (Nỗi lòng)",
      authorId: "dang-dung",
      authorName: "Đặng Dung",
      year: "Đầu Thế kỷ XV",
      periodId: "p1",
      genre: "Thơ chữ Hán",
      description: "Bài thơ mang âm hưởng bi tráng, thể hiện khát vọng cứu nước chưa thành và chí khí anh hùng của Đặng Dung.",
      hanNomUrl: "https://hannom.misa.vn/",
      nomDictionaryLink: "http://nomfoundation.org/",
      writingPrompt: "Phân tích vẻ đẹp bi tráng của hình tượng người anh hùng trong bài thơ Cảm hoài (Đặng Dung).",
      slides: [
        {
          slideNo: 1,
          title: "CẢM HOÀI (NỖI LÒNG) - ĐẶNG DUNG",
          subtitle: "Bi Ca Của Người Anh Hùng Lỡ Vận",
          type: "intro",
          content: [
            "**Tác giả**: Đặng Dung - danh tướng nhà Hậu Trần chống quân Minh.",
            "**Đặc sắc**: Bài thơ mang âm hưởng bi tráng, hùng sầu.",
            "**Hình tượng trung tâm**: Người anh hùng mài gươm dưới trăng."
          ]
        },
        {
          slideNo: 2,
          title: "Khát Vọng & Bi Kịch",
          subtitle: "Quốc thù vị báo đầu tiên bạch",
          type: "analysis",
          content: [
            "Thế sự tuần hoàn không thể đoán trước, nhưng người anh hùng vẫn nỗ lực xoay chuyển càn khôn.",
            "Bóng dáng người tráng sĩ rèn gươm dưới trăng thể hiện tinh thần không khuất phục trước số phận."
          ]
        }
      ]
    },
    {
      id: "hai-khau-linh-tu",
      sgk: { lop: 12, tap: 1, bai: 4, trang: 94 },
      title: "Hải khẩu linh từ (Đền thiêng cửa bể)",
      authorId: "doan-thi-diem",
      authorName: "Đoàn Thị Điểm",
      year: "Thế kỷ XVIII",
      periodId: "p3",
      genre: "Truyện Truyền kỳ",
      description: "Đoạn trích từ Truyền kỳ tân phả, ca ngợi công đức và nỗi oan khuất của nữ thần Bích Châu, thể hiện tiếng nói nhân đạo sâu sắc.",
      slides: [
        {
          slideNo: 1,
          title: "HẢI KHẨU LINH TỪ - ĐOÀN THỊ ĐIỂM",
          subtitle: "Truyền Thuyết Về Đền Thiêng Cửa Bể",
          type: "intro",
          content: [
            "**Tác giả**: Hồng Hà nữ sĩ Đoàn Thị Điểm.",
            "**Tác phẩm**: Trích Truyền kỳ tân phả (Ghi chép mới về những chuyện kỳ lạ).",
            "**Nhân vật**: Nữ thần Bích Châu (Chế Thắng phu nhân) - biểu tượng người phụ nữ trung trinh, tài sắc."
          ]
        },
        {
          slideNo: 2,
          title: "Giá Trị Nội Dung & Nghệ Thuật",
          subtitle: "Tiếng nói nhân đạo của Nữ sĩ",
          type: "summary",
          content: [
            "Thể hiện niềm xót xa cho thân phận người phụ nữ trong xã hội phong kiến.",
            "Nghệ thuật kể chuyện truyền kỳ hấp dẫn, kết hợp yếu tố kỳ ảo và hiện thực."
          ]
        }
      ]
    },
    {
      id: "guong-bau-khuyen-ran-43",
      sgk: { lop: 10, tap: 2, bai: 6, trang: 22 },
      title: "Gương báu khuyên răn (Bài 43 - Cảnh ngày hè)",
      authorId: "nguyen-trai",
      authorName: "Nguyễn Trãi",
      year: "Thế kỷ XV",
      periodId: "p1",
      genre: "Thơ Nôm (Quốc âm thi tập)",
      description: "Bài thơ thể hiện tình yêu thiên nhiên, đất nước và tấm lòng ưu dân ái quốc sâu sắc của Nguyễn Trãi.",
      hanNomUrl: "https://hannom.misa.vn/",
      nomDictionaryLink: "http://nomfoundation.org/",
      writingPrompt: "Phân tích bức tranh thiên nhiên và tâm hồn Nguyễn Trãi trong bài Cảnh ngày hè (Gương báu khuyên răn, bài 43).",
      slides: [
        {
          slideNo: 1,
          title: "BẢO KÍNH CẢNH GIỚI (Bài 43) - NGUYỄN TRÃI",
          subtitle: "Bức Tranh Thiên Nhiên Và Tấm Lòng Ưu Dân Ái Quốc",
          type: "intro",
          content: [
            "**Tác giả**: Nguyễn Trãi (1380 - 1442).",
            "**Xuất xứ**: Bài số 43 thuộc chùm thơ Bảo kính cảnh giới (Gương báu khuyên răn) - Quốc âm thi tập.",
            "**Thể loại**: Thơ Nôm Đường luật (thất ngôn xen lục ngôn)."
          ]
        },
        {
          slideNo: 2,
          title: "Bức Tranh Cảnh Ngày Hè",
          subtitle: "Rực rỡ, tràn đầy sức sống",
          type: "analysis",
          content: [
            "Hòe lục đùn đùn tán rợp trương",
            "Thạch lựu hiên còn phun thức đỏ",
            "Hồng liên trì đã tiễn mùi hương",
            "-> Động từ mạnh 'đùn đùn', 'phun': Sức sống căng đầy từ bên trong tạo vật."
          ]
        },
        {
          slideNo: 3,
          title: "Tấm Lòng Nguyễn Trãi",
          subtitle: "Dân giàu đủ khắp đòi phương",
          type: "summary",
          content: [
            "Lẽ ra cáo quan về ở ẩn phải là lúc thảnh thơi, nhưng Nguyễn Trãi vẫn nặng lòng với dân nước.",
            "Khát vọng lớn nhất: Nhân dân được ấm no, hạnh phúc."
          ]
        }
      ]
    },
    {
      id: "tan-vien-tu-phan-su-luc",
      sgk: { lop: 10, tap: 1, bai: 1, trang: 15 },
      title: "Chuyện chức phán sự đền Tản Viên",
      authorId: "nguyen-du-truyen-ky",
      authorName: "Nguyễn Dữ",
      year: "Thế kỷ XVI",
      periodId: "p2",
      genre: "Truyền kỳ mạn lục",
      description: "Đề cao tinh thần khảng khái, cương trực, dám đấu tranh chống lại cái ác trừ hại cho dân của Ngô Tử Văn.",
      hanNomUrl: "https://hannom.misa.vn/",
      nomDictionaryLink: "http://nomfoundation.org/",
      writingPrompt: "Phân tích nhân vật Ngô Tử Văn trong Chuyện chức phán sự đền Tản Viên để làm nổi bật vẻ đẹp của kẻ sĩ Việt Nam.",
      slides: [
        {
          slideNo: 1,
          title: "CHUYỆN CHỨC PHÁN SỰ ĐỀN TẢN VIÊN",
          subtitle: "Nguyễn Dữ",
          type: "intro",
          content: [
            "**Tác giả**: Nguyễn Dữ (sống vào thế kỷ XVI).",
            "**Tác phẩm**: Truyền kỳ mạn lục - Thiên cổ kỳ bút.",
            "**Nhân vật chính**: Ngô Tử Văn - biểu tượng của người trí thức cương trực, khảng khái."
          ]
        }
      ]
    },
    {
      id: "duc-thuy-son",
      sgk: { lop: 10, tap: 2, bai: 6, trang: 24 },
      title: "Dục Thúy Sơn (Núi Dục Thúy)",
      authorId: "nguyen-trai",
      authorName: "Nguyễn Trãi",
      year: "Thế kỷ XV",
      periodId: "p1",
      genre: "Thơ chữ Hán",
      description: "Bài thơ chữ Hán miêu tả vẻ đẹp tiên cảnh của núi Dục Thúy và nỗi hoài cổ của tác giả về Trương Hán Siêu.",
      slides: [
        {
          slideNo: 1,
          title: "DỤC THÚY SƠN - NGUYỄN TRÃI",
          subtitle: "Vẻ Đẹp Tiên Cảnh & Nỗi Hoài Cổ",
          type: "intro",
          content: [
            "**Núi Dục Thúy**: Còn gọi là núi Non Nước ở Ninh Bình.",
            "Bài thơ vừa khắc họa bức tranh phong cảnh sơn thủy hữu tình, vừa gửi gắm nỗi niềm hoài cổ về Trương Hán Siêu."
          ]
        }
      ]
    },
    {
      id: "ngon-chi-bai-3",
      sgk: { lop: 10, tap: 2, bai: 6, trang: 34, docThem: true },
      title: "Ngôn chí (Bài 3)",
      authorId: "nguyen-trai",
      authorName: "Nguyễn Trãi",
      year: "Thế kỷ XV",
      periodId: "p1",
      genre: "Thơ Nôm",
      description: "Bài thơ bộc lộ vẻ đẹp tâm hồn Nguyễn Trãi: hòa hợp với thiên nhiên nhưng luôn canh cánh nỗi niềm quốc trí dân an.",
      slides: [
        {
          slideNo: 1,
          title: "NGÔN CHÍ (BÀI 3) - NGUYỄN TRÃI",
          subtitle: "Vẻ Đẹp Tâm Hồn Ưu Dân Ái Quốc",
          type: "intro",
          content: [
            "Thuộc chùm thơ Ngôn Chí - Quốc Âm Thi Tập.",
            "Thể hiện lối sống thanh cao, giản dị và lý tưởng yêu nước thương dân bất diệt."
          ]
        }
      ]
    },
    {
      id: "bach-dang-hai-khau",
      sgk: { lop: 10, tap: 2, bai: 6, trang: 35, docThem: true },
      title: "Bạch Đằng hải khẩu",
      authorId: "nguyen-trai",
      authorName: "Nguyễn Trãi",
      year: "Thế kỷ XV",
      periodId: "p1",
      genre: "Thơ chữ Hán",
      description: "Bài thơ thể hiện niềm tự hào về sông Bạch Đằng lịch sử và suy ngẫm sâu sắc về hưng vong của đất nước.",
      slides: [
        {
          slideNo: 1,
          title: "BẠCH ĐẰNG HẢI KHẨU - NGUYỄN TRÃI",
          subtitle: "Cửa Biển Bạch Đằng Hào Hùng",
          type: "intro",
          content: [
            "Bức tranh thiên nhiên hùng vĩ, hiểm trở.",
            "Khẳng định chân lý: Nhân tài mới là yếu tố quyết định sự tồn vong của đất nước, không phải địa hình hiểm trở."
          ]
        }
      ]
    },
    {
      id: "binh-ngo-dai-cao",
      sgk: { lop: 10, tap: 2, bai: 6, trang: 11 },
      title: "Bình Ngô Đại Cáo",
      authorId: "nguyen-trai",
      authorName: "Nguyễn Trãi",
      year: "1428",
      periodId: "p1",
      genre: "Cáo (Chính luận Hán văn)",
      description: "Bản Tuyên ngôn Độc lập thứ hai của dân tộc Việt Nam, tổng kết cuộc kháng chiến Lam Sơn 10 năm gian khổ đánh tan quân xâm lược nhà Minh.",
      hanNomUrl: "https://hannom.misa.vn/search?q=binh+ngo+dai+cao",
      nomDictionaryLink: "https://nomfoundation.org/",
      writingPrompt: "Viết một đoạn văn nghị luận (khoảng 150 - 200 chữ) trình bày suy nghĩ của em về tư tưởng Nhân nghĩa trong bài 'Bình Ngô Đại Cáo' và bài học đối với thế hệ trẻ ngày nay.",
      mindmap: {
        title: "Sơ Đồ Bố Cục Bình Ngô Đại Cáo",
        nodes: [
          { id: "m1", label: "1. Tiền đề tư tưởng Nhân nghĩa", details: "Yên dân, trừ bạo & Khẳng định chủ quyền Đại Việt." },
          { id: "m2", label: "2. Tố cáo tội ác kẻ thù nhà Minh", details: "Vạch trần âm mưu mạo danh, chính sách thuế bóc lột dã man." },
          { id: "m3", label: "3. Quá trình Kháng chiến Lam Sơn", details: "Giai đoạn đầu gian khổ -> Giai đoạn phản công hào hùng -> Chu cấp thuyền xe hiếu sinh." },
          { id: "m4", label: "4. Tuyên bố độc lập & Hòa bình", details: "Trịnh trọng tuyên bố đất nước thái bình, mở ra kỷ nguyên mới." }
        ]
      },
      parallelContent: [
        {
          lineNo: 1,
          hanOriginal: "仁義之舉，要在安民；吊伐之師，莫先去暴。",
          sinoVietnamese: "Nhân nghĩa chi cử, yếu tại an dân; / Điếu phạt chi sư, mạc tiên khứ bạo.",
          translation: "Việc nhân nghĩa cốt ở yên dân, / Quân điếu phạt trước lo trừ bạo.",
          notes: "Nêu tiền đề tư tưởng 'Nhân nghĩa'.",
          allusions: ["dieu-phat"]
        },
        {
          lineNo: 2,
          hanOriginal: "惟我大越之國，實爲文獻之邦。",
          sinoVietnamese: "Duy ngã Đại Việt chi quốc, / Thực vi văn hiến chi bang.",
          translation: "Như nước Đại Việt ta từ trước, / Vốn xưng nền văn hiến đã lâu.",
          notes: "Khẳng định nền văn hiến lâu đời."
        }
      ],
      slides: [
        {
          slideNo: 1,
          title: "BÌNH NGÔ ĐẠI CÁO - NGUYỄN TRÃI",
          subtitle: "Bản Tuyên Ngôn Độc Lập Thứ Hai Của Dân Tộc",
          type: "intro",
          content: [
            "**Tác giả**: Nguyễn Trãi (1380 - 1442) - Anh hùng dân tộc, Danh nhân văn hóa thế giới.",
            "**Hoàn cảnh sáng tác**: Đầu năm 1428, sau chiến thắng quân Minh.",
            "**Thể loại**: Cáo (văn biền ngẫu Hán văn)."
          ],
          teacherNotes: "Giáo viên nhấn mạnh bối cảnh lịch sử năm 1428."
        }
      ]
    }

  ],

  quizzes: [
    {
      id: "q1",
      workId: "binh-ngo-dai-cao",
      question: "Tư tưởng cốt lõi xuyên suốt bài 'Bình Ngô Đại Cáo' của Nguyễn Trãi là gì?",
      options: [
        "A. Khát vọng làm bá chủ các nước phương Nam",
        "B. Tư tưởng Nhân nghĩa cốt ở yên dân và trừ bạo",
        "C. Triết lý nhàn dật lánh đời tìm về thiên nhiên",
        "D. Ý định trả thù quân xâm lược Minh"
      ],
      correctAnswer: 1,
      explanation: "Nguyễn Trãi mở đầu tác phẩm bằng khẳng định: 'Việc nhân nghĩa cốt ở yên dân / Quân điếu phạt trước lo trừ bạo'."
    }
  ]
};
