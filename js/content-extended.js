/**
 * NỘI DUNG BỔ SUNG (bản cập nhật 12/2026)
 *  - Văn bản đọc mở rộng (cùng tác giả / cùng thể loại / cùng chủ đề) có đủ nguyên tác, phiên âm, dịch nghĩa, chú thích.
 *  - Chủ đề, nhóm thể loại, đề viết cho 17 tác phẩm; hồ sơ tác giả còn thiếu; câu hỏi củng cố; ảnh tư liệu.
 *  - Phần "diễn nghĩa" cho các văn bản Nôm (để cột Dịch nghĩa không còn trống).
 * Dịch nghĩa và chú thích của các văn bản đọc mở rộng do nhóm biên soạn thực hiện; nguyên tác và phiên âm
 * đối chiếu với Thi Viện (thivien.net) và các nguồn ghi ở từng bài.
 * Tệp này phải nạp SAU js/data.js và js/work-texts.js, TRƯỚC js/work-detail.js và js/store.js.
 */
(function () {
  const C = 'https://commons.wikimedia.org/wiki/Special:FilePath/';
  const IMG = {
    cocBachDang: C + 'C%E1%BB%8Dc_B%E1%BA%A1ch_%C4%90%E1%BA%B1ng.jpg?width=960',
    dongHoBachDang: C + 'Ng%C3%B4_Quy%E1%BB%81n_%C4%91%E1%BA%A1i_ph%C3%A1_qu%C3%A2n_Nam_H%C3%A1n_tr%C3%AAn_s%C3%B4ng_B%E1%BA%A1ch_%C4%90%E1%BA%B1ng.jpg?width=960',
    biaTienSi: C + 'Stelae_of_Doctors_-_Temple_of_Literature,_Hanoi_-_DSC04561.JPG?width=960',
    kieuNom: C + 'Tale_of_Kieu_parallel_text.svg?width=960',
    cuaBac: C + 'C%E1%BB%95ng_B%E1%BA%AFc_ho%C3%A0ng_th%C3%A0nh_Th%C4%83ng_Long.JPG?width=960'
  };
  window.HN_IMG = IMG;

  /* ======================= 1. VĂN BẢN ĐỌC MỞ RỘNG ======================= */
  const EXT_WORKS = [
    {
      id: 'thuat-hoai-pham-ngu-lao', extended: true,
      title: 'Thuật hoài (Tỏ lòng)', authorId: 'pham-ngu-lao', authorName: 'Phạm Ngũ Lão', year: 'Cuối thế kỷ XIII',
      periodId: '', genre: 'Thơ chữ Hán (thất ngôn tứ tuyệt)', genreGroup: 'tho-duong-luat-han', form: 'Thất ngôn tứ tuyệt Đường luật',
      themes: ['Chí làm trai – lí tưởng công danh', 'Lòng yêu nước – hào khí dân tộc'],
      description: 'Bài thơ khắc họa tư thế cầm ngang ngọn giáo giữ non sông và nỗi "thẹn" của người làm trai khi chưa trả xong nợ công danh — tiếng nói tiêu biểu của hào khí Đông A thời Trần.',
      writingPrompt: 'So sánh "nợ công danh" trong Thuật hoài (Phạm Ngũ Lão) với nỗi "ẩm hận" của người anh hùng trong Cảm hoài (Đặng Dung).'
    },
    {
      id: 'nam-quoc-son-ha', extended: true,
      title: 'Nam quốc sơn hà (Sông núi nước Nam)', authorId: 'ly-thuong-kiet', authorName: 'Tương truyền của Lý Thường Kiệt', year: '1077 (theo truyền thuyết)',
      periodId: '', genre: 'Thơ chữ Hán (thất ngôn tứ tuyệt)', genreGroup: 'tho-duong-luat-han', form: 'Thất ngôn tứ tuyệt Đường luật',
      themes: ['Lòng yêu nước – ý thức độc lập, chủ quyền'],
      description: 'Bài thơ khẳng định chủ quyền "Nam đế cư" và niềm tin tất thắng; thường được xem là bản tuyên ngôn độc lập đầu tiên, gắn với kháng chiến chống Tống trên sông Như Nguyệt.',
      writingPrompt: 'Từ Nam quốc sơn hà đến Bình Ngô đại cáo, ý thức về chủ quyền dân tộc đã được bổ sung những yếu tố nào?'
    },
    {
      id: 'thien-do-chieu', extended: true,
      title: 'Thiên đô chiếu (Chiếu dời đô)', authorId: 'ly-cong-uan', authorName: 'Lý Công Uẩn', year: '1010',
      periodId: '', genre: 'Chiếu (chữ Hán)', genreGroup: 'van-chinh-luan', form: 'Chiếu',
      themes: ['Vận nước – khát vọng xây dựng đất nước', 'Lòng yêu nước – ý thức độc lập, chủ quyền'],
      description: 'Bài chiếu của vua Lý Thái Tổ bày tỏ ý định dời đô từ Hoa Lư ra thành Đại La (sau đổi là Thăng Long), lập luận chặt chẽ bằng lí lẽ lịch sử và thế đất.',
      writingPrompt: 'So sánh cách lập luận và giọng điệu của "Thiên đô chiếu" với "Cầu hiền chiếu" (Ngô Thì Nhậm).'
    },
    {
      id: 'bach-dang-giang-tran-minh-tong', extended: true,
      title: 'Bạch Đằng giang (Sông Bạch Đằng)', authorId: 'tran-minh-tong', authorName: 'Trần Minh Tông', year: 'Đầu thế kỷ XIV',
      periodId: '', genre: 'Thơ chữ Hán (thất ngôn bát cú)', genreGroup: 'tho-duong-luat-han', form: 'Thất ngôn bát cú Đường luật',
      themes: ['Hoài cổ – suy ngẫm lịch sử', 'Lòng yêu nước – ý thức độc lập, chủ quyền'],
      description: 'Đứng trước sông Bạch Đằng, nhà vua – thi sĩ nhớ lại những chiến thắng lẫy lừng; cảnh sông chiều đỏ ối gợi liên tưởng "máu trận chưa khô".',
      writingPrompt: 'Cùng viết về Bạch Đằng, Trần Minh Tông và Nguyễn Trãi gửi gắm suy nghĩ gì khác nhau về lịch sử?'
    },
    {
      id: 'sa-hanh-doan-ca', extended: true,
      title: 'Sa hành đoản ca (Bài ca ngắn đi trên bãi cát)', authorId: 'cao-ba-quat', authorName: 'Cao Bá Quát', year: 'Thế kỷ XIX',
      periodId: 'p4', genre: 'Thơ chữ Hán (thể ca hành)', genreGroup: 'tho-co-the-han', form: 'Ca hành (cổ thể)',
      themes: ['Thái độ trước danh lợi', 'Khát vọng – bế tắc của người trí thức'],
      description: 'Hình ảnh người đi trên bãi cát dài "đi một bước như lùi một bước" là ẩn dụ cho con đường khoa cử – danh lợi; bài thơ thể hiện sự chán ghét lối học, lối sống cũ và khát vọng tìm đường mới.',
      writingPrompt: 'Hình tượng "bãi cát dài" trong Sa hành đoản ca và lối sống "ngất ngưởng" của Nguyễn Công Trứ: hai cách ứng xử của nhà Nho trước danh lợi.'
    },
    {
      id: 'so-kien-hanh', extended: true,
      title: 'Sở kiến hành (Những điều trông thấy)', authorId: 'nguyen-du', authorName: 'Nguyễn Du', year: '1813 – 1814',
      periodId: 'p4', genre: 'Thơ chữ Hán (thể hành)', genreGroup: 'tho-co-the-han', form: 'Ngũ ngôn cổ phong (thể hành)',
      themes: ['Thân phận con người – cảm hứng nhân đạo'],
      description: 'Trong chuyến đi sứ, Nguyễn Du chứng kiến cảnh mẹ con người ăn xin đói khát bên đường, đặt cạnh mâm cỗ thừa mứa của quan lại ở trạm dịch — bức tranh hiện thực đầy tương phản và tấm lòng nhân đạo lớn.',
      writingPrompt: 'Phân tích nghệ thuật tương phản trong Sở kiến hành và so sánh với cái nhìn về con người trong Dương phụ hành (Cao Bá Quát).'
    },
    {
      id: 'dieu-la-thanh-ca-gia', extended: true,
      title: 'Điếu La Thành ca giả (Viếng người ca nữ đất La Thành)', authorId: 'nguyen-du', authorName: 'Nguyễn Du', year: '1796 – 1802',
      periodId: 'p3', genre: 'Thơ chữ Hán (thất ngôn bát cú)', genreGroup: 'tho-duong-luat-han', form: 'Thất ngôn bát cú Đường luật',
      themes: ['Thân phận con người – cảm hứng nhân đạo', 'Người phụ nữ – tài hoa bạc mệnh'],
      description: 'Bài thơ viếng một ca nữ tài sắc ở thành Nghệ An (La Thành), cùng mạch cảm hứng "tài hoa bạc mệnh" với Độc Tiểu Thanh kí.',
      writingPrompt: 'Đọc Điếu La Thành ca giả bên cạnh Độc Tiểu Thanh kí: Nguyễn Du "tự đặt mình" vào thân phận người tài hoa như thế nào?'
    },
    {
      id: 'huong-son-phong-canh-ca', extended: true,
      title: 'Hương Sơn phong cảnh ca', authorId: 'chu-manh-trinh', authorName: 'Chu Mạnh Trinh', year: 'Cuối thế kỷ XIX',
      periodId: 'p5', genre: 'Hát nói (ca trù)', genreGroup: 'hat-noi', form: 'Hát nói (mưỡu đầu + hát nói)',
      themes: ['Thiên nhiên – tâm hồn thi nhân'],
      description: 'Bài hát nói nổi tiếng vẽ nên vẻ đẹp "bầu trời cảnh Bụt" của chùa Hương bằng nhịp điệu phóng khoáng, cách liệt kê và câu hỏi tu từ đặc trưng của ca trù.',
      writingPrompt: 'So sánh hình thức thể hát nói trong Hương Sơn phong cảnh ca và Bài ca ngất ngưởng.'
    },
    {
      id: 'van-te-thap-loai-chung-sinh', extended: true,
      title: 'Văn tế thập loại chúng sinh (trích)', authorId: 'nguyen-du', authorName: 'Nguyễn Du (tương truyền)', year: 'Đầu thế kỷ XIX',
      periodId: 'p4', genre: 'Văn tế (chữ Nôm, song thất lục bát)', genreGroup: 'van-te', form: 'Văn tế viết theo thể song thất lục bát',
      themes: ['Thân phận con người – cảm hứng nhân đạo'],
      description: 'Bài văn tế (còn gọi Văn chiêu hồn) thương xót mọi kiếp người bất hạnh — kẻ đi lính, người buôn bán, người phụ nữ lỡ làng, kẻ hành khất… — không phân biệt sang hèn.',
      writingPrompt: 'Cùng là văn tế, Văn tế thập loại chúng sinh và Văn tế nghĩa sĩ Cần Giuộc khác nhau ở đối tượng được tế và cảm hứng chủ đạo như thế nào?'
    }
  ];

  const EXT_TEXTS = {
    'thuat-hoai-pham-ngu-lao': {
      han: '述懷\n橫槊江山恰幾秋，\n三軍貔虎氣吞牛。\n男兒未了功名債，\n羞聽人間說武侯。',
      quocNgu: 'Thuật hoài\nHoành sóc giang sơn cáp kỷ thu,\nTam quân tỳ hổ khí thôn ngưu.\nNam nhi vị liễu công danh trái,\nTu thính nhân gian thuyết Vũ hầu.',
      dichNghia: 'Cầm ngang ngọn giáo gìn giữ non sông đã vừa mấy mùa thu,\nBa quân mạnh như hổ báo, khí thế nuốt trôi trâu (có cách hiểu: át cả sao Ngưu).\nLàm trai mà chưa trả xong món nợ công danh,\nThì thẹn thùng khi nghe người đời kể chuyện Vũ hầu.',
      chuThich: '(1) Thuật hoài: bày tỏ nỗi lòng, hoài bão (thuật: kể ra; hoài: điều ôm ấp trong lòng).\n(2) Hoành sóc: cầm ngang ngọn giáo (sóc: giáo dài) – tư thế người lính trấn giữ non sông.\n(3) Tỳ hổ: tỳ là loài thú dữ thuộc họ báo; "tỳ hổ" chỉ đội quân dũng mãnh.\n(4) Khí thôn ngưu: khí thế nuốt trôi trâu; có cách hiểu khác là khí thế át cả sao Ngưu trên trời.\n(5) Công danh trái: món nợ công danh – theo quan niệm nhà Nho, làm trai phải lập công, để danh với đời.\n(6) [Điển tích] Vũ hầu: Gia Cát Lượng (181 – 234), thừa tướng nhà Thục thời Tam Quốc, được phong Vũ Hương hầu – biểu tượng của bậc tài trí hết lòng vì nghiệp lớn.',
      nguon: 'Nguyên tác, phiên âm: Thơ văn Lý – Trần, tập II (NXB Khoa học xã hội, 1988), đối chiếu Thi Viện (thivien.net). Dịch nghĩa, chú thích: nhóm biên soạn kho học liệu.',
      images: []
    },
    'nam-quoc-son-ha': {
      han: '南國山河\n南國山河南帝居，\n截然定分在天書。\n如何逆虜來侵犯，\n汝等行看取敗虛。',
      quocNgu: 'Nam quốc sơn hà\nNam quốc sơn hà Nam đế cư,\nTiệt nhiên định phận tại thiên thư.\nNhư hà nghịch lỗ lai xâm phạm?\nNhữ đẳng hành khan thủ bại hư.',
      dichNghia: 'Núi sông nước Nam là nơi vua Nam ngự trị,\nĐiều ấy đã được định phận rõ ràng trong sách trời.\nCớ sao bọn giặc trái đạo lại dám sang xâm phạm?\nCác ngươi rồi sẽ thấy mình chuốc lấy thất bại.',
      chuThich: '(1) Nam đế: vua nước Nam. Dùng chữ "đế" (ngang hàng với hoàng đế phương Bắc) để khẳng định nước Nam là một quốc gia độc lập.\n(2) Tiệt nhiên: rõ ràng, dứt khoát.\n(3) Định phận: phần đất đã được phân định.\n(4) [Điển cố] Thiên thư: sách trời – theo quan niệm xưa, cương vực mỗi nước do trời định, ghi trong "sách trời".\n(5) Nghịch lỗ: giặc trái đạo, ngang ngược.\n(6) Thủ bại hư: chuốc lấy thất bại tan tành.\n(7) Về tác giả: bài thơ gắn với cuộc kháng chiến chống Tống trên sông Như Nguyệt (1077), tương truyền của Lý Thường Kiệt; bài có nhiều dị bản và có ý kiến cho là thơ khuyết danh.',
      nguon: 'Nguyên tác, phiên âm: theo bản phổ biến trong Thơ văn Lý – Trần, tập I. Dịch nghĩa, chú thích: nhóm biên soạn kho học liệu.',
      images: []
    },
    'thien-do-chieu': {
      han: '遷都詔\n昔商家至盤庚五遷，\n周室迨成王三徙。\n豈三代之數君徇于己私，妄自遷徙。\n以其圖大宅中，爲億萬世子孫之計，\n上謹天命，下因民志，苟有便輒改。\n故國祚延長，風俗富阜。\n而丁黎二家，乃徇己私，忽天命，\n罔蹈商周之跡，常安厥邑于茲，\n致世代弗長，算數短促，百姓耗損，萬物失宜。\n朕甚痛之，不得不徙。\n況高王故都大羅城，宅天地區域之中，\n得龍蟠虎踞之勢。\n正南北東西之位，便江山向背之宜。\n其地廣而坦平，厥土高而爽塏。\n民居蔑昏墊之困，萬物極繁阜之丰。\n遍覽越邦，斯爲勝地。\n誠四方輻輳之要會，爲萬世帝王之上都。\n朕欲因此地利以定厥居，卿等如何？',
      quocNgu: 'Thiên đô chiếu\nTích Thương gia chí Bàn Canh ngũ thiên,\nChu thất đãi Thành Vương tam tỉ.\nKhởi Tam Đại chi sổ quân tuẫn vu kỷ tư, vọng tự thiên tỉ.\nDĩ kỳ đồ đại trạch trung, vi ức vạn thế tử tôn chi kế,\nThượng cẩn thiên mệnh, hạ nhân dân chí, cẩu hữu tiện triếp cải.\nCố quốc tộ diên trường, phong tục phú phụ.\nNhi Đinh Lê nhị gia, nãi tuẫn kỷ tư, hốt thiên mệnh,\nVõng đạo Thương Chu chi tích, thường an quyết ấp vu tư,\nTrí thế đại phất trường, toán số đoản xúc, bách tính hao tổn, vạn vật thất nghi.\nTrẫm thậm thống chi, bất đắc bất tỉ.\nHuống Cao Vương cố đô Đại La thành, trạch thiên địa khu vực chi trung,\nĐắc long bàn hổ cứ chi thế.\nChính nam bắc đông tây chi vị, tiện giang sơn hướng bối chi nghi.\nKỳ địa quảng nhi thản bình, quyết thổ cao nhi sảng khải.\nDân cư miệt hôn điếm chi khốn, vạn vật cực phồn phụ chi phong.\nBiến lãm Việt bang, tư vi thắng địa.\nThành tứ phương bức thấu chi yếu hội, vi vạn thế đế vương chi thượng đô.\nTrẫm dục nhân thử địa lợi dĩ định quyết cư, khanh đẳng như hà?',
      dichNghia: 'Xưa nhà Thương đến đời vua Bàn Canh đã năm lần dời đô;\nNhà Chu đến đời vua Thành Vương cũng ba lần dời đổi.\nĐâu phải các vua thời Tam Đại chạy theo ý riêng mà tự tiện dời chuyển.\nHọ làm thế là để mưu nghiệp lớn, chọn nơi trung tâm, tính kế lâu dài cho con cháu muôn đời;\nTrên kính mệnh trời, dưới theo ý dân, hễ thấy thuận tiện thì thay đổi.\nNhờ vậy vận nước được lâu bền, phong tục giàu thịnh.\nThế mà hai nhà Đinh, Lê lại theo ý riêng, xem nhẹ mệnh trời,\nKhông noi theo dấu cũ của nhà Thương, nhà Chu, cứ yên ổn đóng đô mãi ở nơi đây,\nKhiến triều đại không dài lâu, vận số ngắn ngủi, trăm họ hao tổn, muôn vật mất chỗ thích nghi.\nTrẫm rất đau xót về điều ấy, không thể không dời đổi.\nHuống chi thành Đại La – kinh đô cũ của Cao Vương – nằm ở chính giữa trời đất,\nCó được thế rồng cuộn hổ ngồi.\nVị trí ngay ngắn theo bốn phương nam bắc đông tây, thuận thế trước sông sau núi.\nĐất đai rộng rãi bằng phẳng, nền đất cao ráo sáng sủa.\nDân cư không phải chịu cảnh ngập lụt tối tăm, muôn vật hết sức tốt tươi, đầy đủ.\nXem khắp nước Việt, đây là nơi đất đẹp hơn cả.\nThật là nơi các phương tụ hội, xứng đáng làm kinh đô bậc nhất của đế vương muôn đời.\nTrẫm muốn nhân cái lợi của địa thế này mà định nơi đóng đô, các khanh thấy thế nào?',
      chuThich: '(1) Chiếu: văn bản vua dùng để ban bố mệnh lệnh, bày tỏ chủ trương cho bề tôi và muôn dân.\n(2) [Điển tích] Bàn Canh: vua nhà Thương (Trung Quốc cổ đại); nhà Thương nhiều lần dời đô, đến đời Bàn Canh dời về đất Ân.\n(3) [Điển tích] Thành Vương: vua nhà Chu; nhà Chu dời đô ba lần, thời Thành Vương lập thêm kinh đô ở Lạc Ấp.\n(4) Tam Đại: ba triều đại Hạ, Thương, Chu.\n(5) Đinh, Lê: nhà Đinh (968 – 980) và nhà Tiền Lê (980 – 1009), đều đóng đô ở Hoa Lư (Ninh Bình).\n(6) Cao Vương: tức Cao Biền, viên quan đô hộ nhà Đường, từng đắp thành Đại La.\n(7) [Điển cố] Long bàn hổ cứ: rồng cuộn hổ ngồi – chỉ địa thế hiểm yếu, đẹp đẽ, xứng làm kinh đô.\n(8) Hôn điếm: ngập lụt, tối tăm.\n(9) Thắng địa: đất có phong cảnh và địa thế đẹp.\n(10) Thượng đô: kinh đô bậc nhất.\n(11) Năm 1010, Lý Công Uẩn dời đô ra Đại La và đổi tên thành Thăng Long.',
      nguon: 'Nguyên tác: Đại Việt sử ký toàn thư (Bản kỷ, quyển 2), theo bản chép phổ biến (đối chiếu Wikipedia – "Edict on the Transfer of the Capital"). Phiên âm, dịch nghĩa, chú thích: nhóm biên soạn kho học liệu.',
      images: [{ src: IMG.cuaBac, ref: '', caption: 'Cửa Bắc thành Hà Nội (xây thời Nguyễn) – trên đất Thăng Long, kinh đô mà Lý Công Uẩn chọn năm 1010. Ảnh: Wikimedia Commons.' }]
    },
    'bach-dang-giang-tran-minh-tong': {
      han: '白藤江\n挽雲劍戟碧巑岏，\n海唇吞潮捲雪瀾。\n綴地花鈿春雨霽，\n撼天松籟晚霜寒。\n山河今古雙開眼，\n胡越贏輸一倚欄。\n江水渟涵斜日影，\n錯疑戰血未曾乾。',
      quocNgu: 'Bạch Đằng giang\nVãn vân kiếm kích bích toàn ngoan,\nHải thẩn thôn triều quyển tuyết lan.\nXuyết địa hoa điền xuân vũ tễ,\nHám thiên tùng lại vãn sương hàn.\nSơn hà kim cổ song khai nhãn,\nHồ Việt doanh thâu nhất ỷ lan.\nGiang thuỷ đình hàm tà nhật ảnh,\nThác nghi chiến huyết vị tằng can.',
      dichNghia: 'Núi biếc chọc trời, nhọn hoắt như gươm giáo kéo cả mây xuống,\nCửa biển nuốt thủy triều, cuộn lên những đợt sóng trắng như tuyết.\nMưa xuân vừa tạnh, hoa điểm xuyết mặt đất như đồ trang sức,\nChiều sương lạnh, tiếng gió thông rung chuyển cả bầu trời.\nNon sông xưa nay đã hai lần mở mắt,\nCuộc được thua giữa giặc Hồ và nước Việt, tựa lan can nhìn lại chỉ thoáng chốc.\nNước sông lắng đọng, chứa chan bóng mặt trời xế chiều,\nNgỡ như máu trận năm xưa vẫn chưa khô.',
      chuThich: '(1) Toàn ngoan: núi cao, nhọn và đứng sừng sững.\n(2) Hải thẩn: môi biển, tức cửa biển.\n(3) Hoa điền: đồ trang sức hình hoa phụ nữ xưa cài trên tóc; ở đây ví hoa nở khắp mặt đất.\n(4) Tùng lại: tiếng gió thổi qua rừng thông như tiếng sáo.\n(5) [Điển cố] Song khai nhãn: hai lần mở mắt – chỉ hai lần đại thắng quân xâm lược phương Bắc trên sông Bạch Đằng: năm 938 (Ngô Quyền) và năm 1288 (Trần Hưng Đạo).\n(6) Hồ Việt: "Hồ" là cách người xưa gọi các tộc phương Bắc, ở đây chỉ quân xâm lược; "Việt" là nước ta.\n(7) Ỷ lan: tựa vào lan can (nhìn ngắm, suy ngẫm).\n(8) Đình hàm: lắng đọng, chứa chan.',
      nguon: 'Nguyên tác, phiên âm: Thơ văn Lý – Trần, tập II (1988), đối chiếu Thi Viện (thivien.net). Dịch nghĩa, chú thích: nhóm biên soạn kho học liệu.',
      images: [
        { src: IMG.cocBachDang, ref: '', caption: 'Cọc gỗ trận Bạch Đằng (thời Trần) trưng bày trước tranh mô phỏng trận đánh. Ảnh: Bùi Thụy Đào Nguyên, Wikimedia Commons.' },
        { src: IMG.dongHoBachDang, ref: '', caption: 'Tranh khắc gỗ Đông Hồ "Ngô Quyền đại phá quân Nam Hán trên sông Bạch Đằng". Ảnh: Wikimedia Commons.' }
      ]
    },
    'sa-hanh-doan-ca': {
      han: '沙行短歌\n長沙復長沙，\n一步一回卻。\n日入行未已，\n客子淚交落。\n君不學仙家美睡翁，\n登山涉水怨何窮。\n古來名利人，\n奔走路途中。\n風前酒店有美酒，\n醒者常少醉者同。\n長沙長沙奈渠何，\n坦路茫茫畏路多。\n聽我一倡窮途歌。\n北山之北山萬疊，\n南山之南波萬級，\n君胡為乎沙上立。',
      quocNgu: 'Sa hành đoản ca\nTrường sa phục trường sa,\nNhất bộ nhất hồi khước.\nNhật nhập hành vị dĩ,\nKhách tử lệ giao lạc.\nQuân bất học tiên gia mỹ thuỵ ông,\nĐăng sơn thiệp thuỷ oán hà cùng.\nCổ lai danh lợi nhân,\nBôn tẩu lộ đồ trung.\nPhong tiền tửu điếm hữu mỹ tửu,\nTỉnh giả thường thiểu, tuý giả đồng.\nTrường sa, trường sa, nại cừ hà?\nThản lộ mang mang uý lộ đa.\nThính ngã nhất xướng cùng đồ ca.\nBắc sơn chi bắc, sơn vạn điệp,\nNam sơn chi nam, ba vạn cấp,\nQuân hồ vi hồ sa thượng lập?',
      dichNghia: 'Bãi cát dài, lại bãi cát dài,\nBước đi một bước lại như lùi một bước.\nMặt trời đã lặn mà vẫn còn phải đi,\nNgười khách đi đường nước mắt tuôn rơi.\nAnh không học được phép ngủ say của ông tiên,\nNên trèo non lội nước, oán hận biết bao giờ cho cùng.\nXưa nay những kẻ ham danh lợi,\nĐều phải tất tả trên đường đời.\nTrước gió, quán rượu có sẵn rượu ngon,\nNgười tỉnh thì ít, kẻ say thì nhiều.\nBãi cát dài, bãi cát dài, biết làm sao đây?\nĐường bằng phẳng thì mờ mịt, đường đáng sợ thì nhiều.\nHãy nghe ta hát một khúc ca "đường cùng".\nPhía bắc núi Bắc, núi muôn trùng,\nPhía nam núi Nam, sóng muôn lớp,\nAnh còn đứng trên bãi cát làm gì?',
      chuThich: '(1) Sa hành đoản ca: bài ca ngắn (đoản ca) về việc đi trên cát (sa hành) – viết theo thể ca hành, câu dài ngắn không đều, vần linh hoạt.\n(2) Trường sa: bãi cát dài; có thể là những dải cát ven biển miền Trung mà tác giả đi qua trên đường vào kinh đô Huế dự thi.\n(3) [Điển tích] Tiên gia mỹ thụy ông: ông tiên ngủ ngon; tương truyền trong sách thần tiên có người tu tiên vừa đi đường vừa ngủ, trèo núi lội suối mà không biết mệt.\n(4) Danh lợi: tiếng tăm và lợi lộc – mục đích của con đường khoa cử, làm quan.\n(5) Bôn tẩu: chạy vạy, tất tả.\n(6) [Điển cố] Cùng đồ ca: khúc ca đường cùng; gợi tích Nguyễn Tịch đời Tấn đánh xe đi đến chỗ hết đường thì khóc rồi quay về – chỉ sự bế tắc.\n(7) Bắc sơn, Nam sơn: núi phía bắc, núi phía nam – cảnh hiểm trở vây quanh người đi trên bãi cát.',
      nguon: 'Nguyên tác, phiên âm: đối chiếu Thi Viện (thivien.net); bài được dùng trong SGK Ngữ văn 11 (từ 2007). Dịch nghĩa, chú thích: nhóm biên soạn kho học liệu.',
      images: []
    },
    'so-kien-hanh': {
      han: '所見行\n有婦攜三兒，\n相將坐道旁。\n小者在懷中，\n大者持竹筐。\n筐中何所盛，\n藜藿雜枇糠。\n日晏不得食，\n衣裙何框禳。\n見人不仰視，\n淚流襟浪浪。\n群兒且喜笑，\n不知母心傷。\n母心傷如何，\n歲饑流異鄉。\n異鄉稍豐熟，\n米價不甚昂。\n不惜棄鄉土，\n苟圖救生方。\n一人竭傭力，\n不充四口糧。\n沿街日乞食，\n此計安可長。\n眼下委溝壑，\n血肉飼豺狼。\n母死不足恤，\n撫兒增斷腸。\n奇痛在心頭，\n天日皆為黃。\n陰風飄然至，\n行人亦悽惶。\n昨宵西河驛，\n供具何張黃。\n鹿筋雜魚翅，\n滿棹陳豬羊。\n長官不下箸，\n小們只略嘗。\n撥棄無顧惜，\n鄰狗厭膏粱。\n不知官道上，\n有此窮兒娘。\n誰人寫此圖，\n持以奉君王。',
      quocNgu: 'Sở kiến hành\nHữu phụ huề tam nhi,\nTương tương toạ đạo bàng.\nTiểu giả tại hoài trung,\nĐại giả trì trúc khuông.\nKhuông trung hà sở thịnh?\nLê hoắc tạp tì khang.\nNhật án bất đắc thực,\nY quần hà khuông nhương.\nKiến nhân bất ngưỡng thị,\nLệ lưu khâm lang lang.\nQuần nhi thả hỉ tiếu,\nBất tri mẫu tâm thương.\nMẫu tâm thương như hà?\nTuế cơ lưu dị hương.\nDị hương sảo phong thục,\nMễ giá bất thậm ngang.\nBất tích khí hương thổ,\nCẩu đồ cứu sinh phương.\nNhất nhân kiệt dong lực,\nBất sung tứ khẩu lương.\nDuyên nhai nhật khất thực,\nThử kế an khả trường?\nNhãn hạ uỷ câu hác,\nHuyết nhục tự sài lang.\nMẫu tử bất túc tuất,\nPhủ nhi tăng đoạn trường.\nKỳ thống tại tâm đầu,\nThiên nhật giai vị hoàng.\nÂm phong phiêu nhiên chí,\nHành nhân diệc thê hoàng.\nTạc tiêu Tây Hà dịch,\nCung cụ hà trương hoàng.\nLộc cân tạp ngư sí,\nMãn trác trần trư dương.\nTrưởng quan bất hạ trợ,\nTiểu môn chỉ lược thường.\nBát khí vô cố tích,\nLân cẩu yếm cao lương.\nBất tri quan đạo thượng,\nHữu thử cùng nhi nương.\nThuỳ nhân tả thử đồ,\nTrì dĩ phụng quân vương.',
      dichNghia: 'Có người đàn bà dắt ba đứa con,\nDìu nhau ngồi bên vệ đường.\nĐứa nhỏ còn nằm trong lòng mẹ,\nĐứa lớn cầm cái giỏ tre.\nTrong giỏ đựng những gì?\nRau lê, rau hoắc lẫn với cám tấm.\nTrời đã xế chiều mà chưa được ăn,\nÁo quần sao mà rách rưới.\nThấy người, chẳng dám ngẩng mặt nhìn,\nNước mắt ròng ròng thấm vạt áo.\nBầy con trẻ vẫn còn cười đùa,\nChẳng biết lòng mẹ đang đau đớn.\nLòng mẹ đau đớn vì sao?\nNăm mất mùa đói kém, phải lưu lạc quê người.\nQuê người được mùa hơn đôi chút,\nGiá gạo cũng không đắt lắm.\nChẳng tiếc bỏ quê hương xứ sở,\nChỉ mong tìm cách sống qua ngày.\nMột người làm thuê đến kiệt sức,\nCũng không đủ lương ăn cho bốn miệng.\nMen theo phố xá, ngày ngày đi xin ăn,\nKế ấy sao có thể kéo dài?\nRồi đây xác bỏ ngoài ngòi rãnh,\nThịt máu làm mồi cho lang sói.\nMẹ chết thì không đáng tiếc,\nVỗ về con trẻ càng thêm đứt ruột.\nNỗi đau lạ lùng dồn lên tim óc,\nTrời và mặt trời như cũng hóa vàng úa.\nGió lạnh lẽo bỗng thổi đến,\nNgười đi đường cũng thấy xót xa, rùng mình.\nĐêm qua ở trạm Tây Hà,\nĐồ cung đốn sao mà bày biện linh đình!\nGân hươu lẫn với vây cá,\nĐầy mâm toàn thịt lợn, thịt dê.\nQuan lớn chẳng buồn đụng đũa,\nBọn tùy tùng chỉ nếm qua loa.\nThừa thãi đổ đi chẳng chút tiếc,\nChó nhà bên cũng chán cả thịt ngon cơm trắng.\nNào ai biết trên đường cái quan,\nCó mẹ con nhà nghèo khổ như thế này.\nAi người vẽ lại bức tranh ấy,\nĐem dâng lên nhà vua?',
      chuThich: '(1) Sở kiến hành: bài hành về những điều trông thấy; in trong Bắc hành tạp lục, tập thơ Nguyễn Du viết trong chuyến đi sứ Trung Quốc (1813 – 1814).\n(2) Lê hoắc: rau lê, rau hoắc – thứ rau dại người nghèo dùng để ăn.\n(3) Tì khang: cám, tấm.\n(4) Khuông nhương: rách rưới, lôi thôi.\n(5) Câu hác: ngòi rãnh, hố trũng.\n(6) Sài lang: chó sói, lang sói.\n(7) Tây Hà dịch: trạm dịch Tây Hà, nơi đoàn sứ dừng nghỉ trên đường đi sứ.\n(8) Trương hoàng: bày biện linh đình.\n(9) Lộc cân, ngư sí: gân hươu, vây cá – những món ăn quý hiếm.\n(10) Cao lương: thịt béo, gạo ngon – chỉ đồ ăn sang trọng.\n(11) Quan đạo: đường cái quan, đường lớn của nhà nước.\n(12) Nghệ thuật: thể hành cho phép kể – tả dài; phép tương phản giữa cảnh mẹ con ăn xin và mâm tiệc thừa mứa làm nổi bật tư tưởng nhân đạo.',
      nguon: 'Nguyên tác, phiên âm: đối chiếu Thi Viện (thivien.net) – Bắc hành tạp lục. Dịch nghĩa, chú thích: nhóm biên soạn kho học liệu.',
      images: []
    },
    'dieu-la-thanh-ca-gia': {
      han: '吊羅城歌者\n一枝濃艷下蓬瀛，\n春色嫣然動六城。\n天下何人憐薄命，\n塚中應自悔浮生。\n胭脂不洗生前障，\n風月空留死後名。\n想是人間無識趣，\n九泉去伴柳耆卿。',
      quocNgu: 'Điếu La Thành ca giả\nNhất chi nùng diễm há Bồng Doanh,\nXuân sắc yên nhiên động lục thành.\nThiên hạ hà nhân liên bạc mệnh?\nTrủng trung ưng tự hối phù sinh.\nYên chi bất tẩy sinh tiền chướng,\nPhong nguyệt không lưu tử hậu danh.\nTưởng thị nhân gian vô thức thú,\nCửu tuyền khứ bạn Liễu Kỳ Khanh.',
      dichNghia: 'Như một cành hoa thắm tươi từ cõi tiên Bồng Doanh rơi xuống,\nSắc xuân duyên dáng làm xao động cả sáu thành.\nThiên hạ ai là người biết xót thương phận bạc?\nNằm dưới mồ, hẳn nàng cũng ân hận cho kiếp đời phù du.\nSon phấn khi sống không gột được nợ nghiệp,\nGió trăng sau khi chết chỉ để lại cái danh hão.\nCó lẽ vì cõi người chẳng ai biết thưởng thức tài sắc của nàng,\nNàng mới về nơi chín suối để bầu bạn cùng Liễu Kỳ Khanh.',
      chuThich: '(1) La Thành: thành Nghệ An; tương truyền do tướng nhà Minh là Trương Phụ đắp ở bến Phú Thạch, nơi sông La và sông Lam gặp nhau.\n(2) Ca giả: người hát, người ca nữ.\n(3) [Điển cố] Bồng Doanh: Bồng Lai và Doanh Châu – những hòn đảo tiên trong truyền thuyết; chỉ cõi tiên.\n(4) Lục thành: sáu thành; ý nói nhiều nơi, khắp chốn.\n(5) Phù sinh: kiếp sống trôi nổi, ngắn ngủi.\n(6) Chướng: nghiệp chướng (từ nhà Phật) – món nợ từ kiếp trước phải trả.\n(7) Phong nguyệt: gió trăng – chỉ chuyện ăn chơi, tình ái.\n(8) [Điển tích] Liễu Kỳ Khanh: tức Liễu Vĩnh, nhà thơ đời Tống, hay lui tới chốn ca lâu; khi ông chết trong cảnh nghèo, các ca nữ góp tiền chôn cất và cúng giỗ.\n(9) So sánh: cùng cảm hứng "tài hoa bạc mệnh" với Độc Tiểu Thanh kí.',
      nguon: 'Nguyên tác, phiên âm: Thanh Hiên thi tập (Dưới chân núi Hồng, 1796 – 1802), đối chiếu Thi Viện (thivien.net). Dịch nghĩa, chú thích: nhóm biên soạn kho học liệu.',
      images: []
    },
    'huong-son-phong-canh-ca': {
      han: '', quocNgu: '',
      vanBan: '(Mưỡu)\nĐàn thông phách suối vang lừng,\nCá khe lắng kệ, chim rừng nghe kinh.\n(Hát nói)\nBầu trời, cảnh Bụt,\nThú Hương Sơn ao ước bấy lâu nay.\nKìa non non, nước nước, mây mây,\n"Đệ nhất động" hỏi là đây có phải?\nThỏ thẻ rừng mai chim cúng trái,\nLửng lơ khe Yến cá nghe kinh.\nThoảng bên tai một tiếng chày kình,\nKhách tang hải giật mình trong giấc mộng.\nNày suối Giải Oan, này chùa Cửa Võng,\nNày am Phật Tích, này động Tuyết Quynh.\nNhác trông lên, ai khéo vẽ hình:\nĐá ngũ sắc long lanh như gấm dệt.\nThăm thẳm một hang lồng bóng nguyệt,\nChập chờn mấy lối uốn thang mây.\nChừng giang sơn còn đợi ai đây,\nHay tạo hoá khéo ra tay xếp đặt?\nLần tràng hạt niệm "Nam vô Phật",\nCửa từ bi công đức biết là bao.\nCàng trông phong cảnh càng yêu.',
      dichNghia: '',
      chuThich: '(1) Hương Sơn: quần thể chùa Hương (Mỹ Đức, Hà Nội), nổi tiếng với động Hương Tích được mệnh danh "Nam thiên đệ nhất động".\n(2) Hát nói: thể thơ của nghệ thuật ca trù; một bài chuẩn thường 11 câu, có thể thêm mưỡu (câu lục bát) ở đầu hoặc cuối; câu dài ngắn linh hoạt, giọng điệu phóng khoáng.\n(3) Cảnh Bụt: cảnh Phật (Bụt là cách gọi Phật trong tiếng Việt cổ).\n(4) "Đệ nhất động": gợi bốn chữ "Nam thiên đệ nhất động" (động đẹp nhất trời Nam) khắc ở động Hương Tích.\n(5) Kệ: những câu văn vần trong kinh Phật.\n(6) Chày kình: chày đánh chuông chạm hình cá kình.\n(7) [Điển cố] Khách tang hải: người khách từng trải cuộc "tang điền thương hải" (bãi dâu hóa biển xanh) – chỉ người đã thấm sự đổi thay của cuộc đời.\n(8) Suối Giải Oan, chùa Cửa Võng, am Phật Tích, động Tuyết Quynh: các thắng cảnh trong quần thể Hương Sơn.\n(9) Từ bi: lòng thương người, cứu khổ cứu nạn của nhà Phật.',
      nguon: 'Văn bản: đối chiếu Thi Viện (thivien.net) và các tuyển tập ca trù. Chú thích: nhóm biên soạn kho học liệu. Bản chữ Nôm đang được tìm kiếm, đối chiếu.',
      images: []
    },
    'van-te-thap-loai-chung-sinh': {
      han: '', quocNgu: '',
      vanBan: 'Tiết tháng Bảy mưa dầm sùi sụt,\nToát hơi may lạnh buốt xương khô,\nNão người thay buổi chiều thu,\nNgàn lau nhuốm bạc, lá ngô rụng vàng.\nĐường bạch dương bóng chiều man mác,\nNgọn đường lê lác đác sương sa,\nLòng nào là chẳng thiết tha,\nCõi dương còn thế nữa là cõi âm.\nTrong trường dạ tối tăm trời đất,\nCó khôn thiêng phảng phất u minh,\nThương thay thập loại chúng sinh,\nHồn đơn phách chiếc lênh đênh quê người.\nHương khói đã không nơi nương tựa,\nHồn mồ côi lần lữa đêm đen,\nCòn chi ai quý ai hèn,\nCòn chi mà nói ai hiền ai ngu?\n(…)\nCũng có kẻ mắc vào khoá lính,\nBỏ cửa nhà đi gánh việc quan,\nNước khe cơm ống gian nan,\nDãi dầu nghìn dặm lầm than một đời.\nBuổi chiến trận mạng người như rác,\nPhận đã đành đạn lạc tên rơi.\nLập loè ngọn lửa ma trơi,\nTiếng oan văng vẳng tối trời càng thương.\nCũng có kẻ nhỡ nhàng một kiếp,\nLiều tuổi xanh buôn nguyệt bán hoa,\nNgẩn ngơ khi trở về già,\nĐâu chồng con tá biết là cậy ai?\nSống đã chịu một đời phiền não,\nThác lại nhờ hớp cháo lá đa,\nĐau đớn thay phận đàn bà,\nKiếp sinh ra thế biết là tại đâu?\nCũng có kẻ nằm cầu gối đất,\nDõi tháng ngày hành khất ngược xuôi,\nThương thay cũng một kiếp người,\nSống nhờ hàng xứ, chết vùi đường quan!',
      dichNghia: '',
      chuThich: '(1) Văn tế: thể văn đọc khi cúng tế người đã khuất, bày tỏ lòng thương tiếc; bài này viết theo thể song thất lục bát (hai câu bảy chữ, một câu sáu, một câu tám).\n(2) Thập loại chúng sinh: "mười loài chúng sinh" – theo cách nói nhà Phật, chỉ mọi kiếp người; con số "mười" mang nghĩa tượng trưng cho sự đầy đủ, khắp cả.\n(3) Hơi may: gió heo may, gió lạnh đầu thu.\n(4) Bạch dương, đường lê: các loài cây hay trồng ở nghĩa địa, gợi không khí tang tóc.\n(5) Cõi dương, cõi âm: thế giới người sống và thế giới người chết.\n(6) Trường dạ: đêm dài – chỉ cõi chết.\n(7) U minh: tối tăm, mờ mịt (cõi âm).\n(8) Hồn đơn phách chiếc: hồn phách lẻ loi, không nơi nương tựa.\n(9) Cơm ống: cơm nấu trong ống tre, ống nứa – đồ ăn của người lính đi đường.\n(10) Buôn nguyệt bán hoa: chỉ người phụ nữ phải làm nghề ca kỹ, kĩ nữ.\n(11) Cháo lá đa: cháo đựng trong lá đa, cúng cô hồn ngày rằm tháng Bảy.\n(12) Văn bản: bài còn gọi là Văn chiêu hồn; tương truyền của Nguyễn Du, hiện có nhiều dị bản và một số ý kiến khác về tác giả.',
      nguon: 'Văn bản: đối chiếu Thi Viện (thivien.net), dựa trên bản hiệu đính phổ biến. Trích các câu 1 – 16 và 101 – 120. Chú thích: nhóm biên soạn kho học liệu.',
      images: []
    }
  };

  /* ======================= 2. TÁC GIẢ ======================= */
  const NEW_AUTHORS = [
    { id: 'than-nhan-trung', name: 'Thân Nhân Trung', courtesyName: 'Tự Hậu Phủ', years: '1418 – 1499', hometown: 'Làng Yên Ninh, huyện Yên Dũng (Bắc Giang)', dynasty: 'Thời Lê sơ', title: 'Phó nguyên súy Hội Tao đàn',
      bio: 'Đỗ Tiến sĩ năm 1469, làm quan đến Thượng thư, được vua Lê Thánh Tông tin dùng và giữ vai trò Phó nguyên súy Hội Tao đàn. Năm 1484 ông soạn bài kí khắc trên bia tiến sĩ khoa Nhâm Tuất (1442) ở Văn Miếu – văn bản mở đầu bằng câu "Hiền tài là nguyên khí của quốc gia".',
      style: 'Văn chính luận mực thước, lập luận chặt chẽ, đề cao đạo trị nước bằng nhân tài.', majorWorks: ['Bài kí đề danh tiến sĩ khoa Nhâm Tuất (1442)', 'Thơ trong Thiên Nam dư hạ tập'],
      quote: 'Hiền tài là nguyên khí của quốc gia.', avatar: 'fa-scroll' },
    { id: 'ngo-thi-nham', name: 'Ngô Thì Nhậm', courtesyName: 'Tự Hy Doãn, hiệu Đạt Hiên', years: '1746 – 1803', hometown: 'Làng Tả Thanh Oai, huyện Thanh Trì (Hà Nội)', dynasty: 'Cuối Lê – Tây Sơn', title: 'Danh sĩ thời Tây Sơn',
      bio: 'Đỗ Tiến sĩ năm 1775, làm quan dưới triều Lê – Trịnh. Năm 1788 ông theo Nguyễn Huệ, giữ chức Tả thị lang Bộ Lại, góp nhiều công sức trong việc giữ nước và ngoại giao với nhà Thanh. Ông là cây bút tiêu biểu của Ngô gia văn phái, thay vua Quang Trung soạn Chiếu cầu hiền.',
      style: 'Văn chính luận sắc sảo, giàu lí lẽ và hình ảnh; thơ thấm tinh thần thiền học.', majorWorks: ['Chiếu cầu hiền', 'Hải Đông chí lược', 'Trúc Lâm tông chỉ nguyên thanh', 'Hoàng Lê nhất thống chí (đồng tác giả, theo Ngô gia văn phái)'],
      quote: 'Người hiền ở đời cũng như sao sáng trên trời.', avatar: 'fa-scroll' },
    { id: 'cao-ba-quat', name: 'Cao Bá Quát', courtesyName: 'Tự Chu Thần, hiệu Cúc Đường', years: '1809? – 1855', hometown: 'Làng Phú Thị, huyện Gia Lâm (Hà Nội)', dynasty: 'Thời Nguyễn', title: 'Nhà thơ tài hoa, khí phách',
      bio: 'Nổi tiếng thông minh, ngang tàng, được người đời xếp cùng Nguyễn Văn Siêu ("Thần Siêu, Thánh Quát"). Ông đỗ Cử nhân năm 1831, làm quan nhỏ, nhiều lần bị giáng chức vì tính cương trực. Cuối đời ông tham gia lãnh đạo khởi nghĩa Mỹ Lương và hi sinh.',
      style: 'Thơ phóng khoáng, giàu cá tính, phê phán lối học khoa cử và lối sống tầm thường; mở ra cái nhìn mới về con người.', majorWorks: ['Sa hành đoản ca', 'Dương phụ hành', 'Uống rượu tiêu sầu'],
      quote: 'Trường sa phục trường sa, / Nhất bộ nhất hồi khước.', avatar: 'fa-pen-nib' },
    { id: 'nguyen-dinh-chieu', name: 'Nguyễn Đình Chiểu', courtesyName: 'Tự Mạnh Trạch, hiệu Trọng Phủ, Hối Trai', years: '1822 – 1888', hometown: 'Sinh tại Gia Định (nay là TP. Hồ Chí Minh)', dynasty: 'Thời Nguyễn', title: 'Nhà thơ yêu nước Nam Bộ',
      bio: 'Đỗ Tú tài năm 1843; khi chuẩn bị thi Hội thì nghe tin mẹ mất, trên đường về chịu tang ông bị mù. Ông dạy học, bốc thuốc, dùng ngòi bút để cổ vũ phong trào chống Pháp và kiên quyết bất hợp tác với kẻ thù.',
      style: 'Đậm tính đạo đức, trữ tình và chiến đấu; ngôn ngữ mộc mạc, giàu chất Nam Bộ.', majorWorks: ['Truyện Lục Vân Tiên', 'Văn tế nghĩa sĩ Cần Giuộc', 'Ngư Tiều y thuật vấn đáp', 'Văn tế Trương Định'],
      quote: 'Chở bao nhiêu đạo thuyền không khẳm, / Đâm mấy thằng gian bút chẳng tà.', avatar: 'fa-book-open' },
    { id: 'pham-ngu-lao', name: 'Phạm Ngũ Lão', courtesyName: '', years: '1255 – 1320', hometown: 'Làng Phù Ủng, huyện Ân Thi (Hưng Yên)', dynasty: 'Thời Trần', title: 'Danh tướng đời Trần',
      bio: 'Xuất thân bình dân, được Trần Hưng Đạo tin dùng rồi gả con gái. Ông lập nhiều chiến công trong các cuộc kháng chiến chống quân Nguyên – Mông và dẹp yên biên cõi; nổi tiếng văn võ toàn tài.',
      style: 'Thơ ít nhưng hào hùng, tiêu biểu cho hào khí Đông A.', majorWorks: ['Thuật hoài', 'Vãn Thượng tướng quốc công Hưng Đạo Đại Vương'],
      quote: 'Nam nhi vị liễu công danh trái, / Tu thính nhân gian thuyết Vũ hầu.', avatar: 'fa-shield-halved' },
    { id: 'ly-cong-uan', name: 'Lý Công Uẩn', courtesyName: 'Lý Thái Tổ', years: '974 – 1028', hometown: 'Châu Cổ Pháp (Từ Sơn, Bắc Ninh)', dynasty: 'Thời Lý', title: 'Vua sáng lập nhà Lý',
      bio: 'Lên ngôi năm 1009, mở đầu triều Lý. Năm 1010 ông ban Chiếu dời đô từ Hoa Lư ra thành Đại La và đổi tên là Thăng Long, mở ra thời kì phát triển lâu dài của kinh đô và quốc gia Đại Việt.',
      style: 'Văn chính luận ngắn gọn, lập luận chặt chẽ, kết hợp lí và tình.', majorWorks: ['Thiên đô chiếu (Chiếu dời đô)'],
      quote: 'Trẫm muốn nhân cái lợi của địa thế này mà định nơi đóng đô.', avatar: 'fa-landmark' },
    { id: 'tran-minh-tong', name: 'Trần Minh Tông', courtesyName: 'Trần Mạnh', years: '1300 – 1357', hometown: 'Kinh đô Thăng Long', dynasty: 'Thời Trần', title: 'Vua thứ năm nhà Trần',
      bio: 'Trị vì từ năm 1314 đến 1329, sau làm Thái thượng hoàng. Thời ông, nhà Trần còn giữ được sự ổn định; ông để lại nhiều bài thơ chữ Hán viết về thiên nhiên và lịch sử.',
      style: 'Thơ hoài cổ trang trọng, giàu hình ảnh.', majorWorks: ['Bạch Đằng giang', 'Minh Tông thi tập'],
      quote: 'Sơn hà kim cổ song khai nhãn.', avatar: 'fa-crown' },
    { id: 'chu-manh-trinh', name: 'Chu Mạnh Trinh', courtesyName: 'Tự Cán Thần, hiệu Trúc Vân', years: '1862 – 1905', hometown: 'Hưng Yên', dynasty: 'Cuối thời Nguyễn', title: 'Nhà thơ, nhà nho tài tử',
      bio: 'Đỗ Tiến sĩ năm 1892, từng làm Án sát. Ông giỏi thơ văn, thư họa, kiến trúc; nổi tiếng nhất với bài hát nói Hương Sơn phong cảnh ca và tập thơ vịnh Truyện Kiều.',
      style: 'Lời thơ trau chuốt, giàu nhạc điệu, phong vị tài tử.', majorWorks: ['Hương Sơn phong cảnh ca', 'Thanh Tâm tài nhân thi tập'],
      quote: 'Bầu trời, cảnh Bụt, / Thú Hương Sơn ao ước bấy lâu nay.', avatar: 'fa-music' }
  ];
  // Bổ sung hồ sơ còn thiếu của các tác giả đã có (chỉ điền ô trống trên máy chủ)
  const AUTHOR_FILL = {
    'dang-dung': { years: '? – 1414', hometown: 'Làng Tả Thiên Lộc (nay thuộc huyện Can Lộc, Hà Tĩnh)', dynasty: 'Nhà Hậu Trần', title: 'Danh tướng chống quân Minh',
      bio: 'Con Đặng Tất, cùng vua Trùng Quang (nhà Hậu Trần) kháng chiến chống quân Minh. Cuộc kháng chiến thất bại, ông bị bắt và tự tận (1414). Bài Cảm hoài là tiếng nói bi tráng của người anh hùng lỡ vận.',
      style: 'Giọng thơ bi tráng, hình ảnh lớn lao.', majorWorks: ['Cảm hoài (Thuật hoài)'], quote: 'Quốc thù vị báo đầu tiên bạch, / Kỷ độ Long Tuyền đới nguyệt ma.' },
    'doan-thi-diem': { courtesyName: 'Hiệu Hồng Hà nữ sĩ', years: '1705 – 1748', hometown: 'Làng Giai Phạm, huyện Văn Giang (Hưng Yên)', title: 'Nữ sĩ tài danh thế kỷ XVIII',
      bio: 'Bà nổi tiếng thông minh, giỏi văn chương, từng dạy học và làm thơ văn. Bà là tác giả Truyền kỳ tân phả – tập truyện truyền kỳ viết bằng chữ Hán; tương truyền bà là người dịch Chinh phụ ngâm của Đặng Trần Côn ra chữ Nôm (có ý kiến cho là Phan Huy Ích).',
      style: 'Kết hợp yếu tố kì ảo với cảm hứng nhân đạo, đề cao người phụ nữ.', majorWorks: ['Truyền kỳ tân phả', 'Chinh phụ ngâm (bản dịch Nôm, tương truyền)'], quote: '' },
    'nguyen-du-truyen-ky': { years: 'Thế kỷ XVI', hometown: 'Làng Đỗ Tùng, huyện Trường Tân (nay thuộc Thanh Miện, Hải Dương)', title: 'Tác giả Truyền kỳ mạn lục',
      bio: 'Sống vào thế kỷ XVI, thời Lê – Mạc tranh chấp. Tương truyền ông là học trò của Nguyễn Bỉnh Khiêm, chỉ làm quan một năm rồi lui về ở ẩn. Truyền kỳ mạn lục của ông được người xưa khen là "thiên cổ kỳ bút".',
      style: 'Kể chuyện kì ảo mà hướng về hiện thực, đề cao chính nghĩa, cảm thông với thân phận con người.', majorWorks: ['Truyền kỳ mạn lục (20 truyện)'], quote: '' },
    'nguyen-cong-tru': { courtesyName: 'Tự Tồn Chất, hiệu Ngộ Trai, biệt hiệu Hy Văn', years: '1778 – 1858', hometown: 'Làng Uy Viễn, huyện Nghi Xuân (Hà Tĩnh)', title: 'Nhà quân sự, kinh tế, nhà thơ',
      bio: 'Đỗ Thủ khoa thi Hương năm 1819, làm quan thăng giáng thất thường. Ông có công khẩn hoang lập ra hai huyện Kim Sơn (Ninh Bình) và Tiền Hải (Thái Bình). Năm 1848 ông về hưu và để lại nhiều bài hát nói đặc sắc.',
      style: 'Hát nói phóng khoáng, ngông nghênh, đề cao chí làm trai và cá tính.', majorWorks: ['Bài ca ngất ngưởng', 'Chí làm trai', 'Kẻ sĩ'], quote: 'Đã mang tiếng ở trong trời đất, / Phải có danh gì với núi sông.' }
  };

  /* ======================= 3. NHÓM THỂ LOẠI, CHỦ ĐỀ, ĐỀ VIẾT CHO 17 TÁC PHẨM ======================= */
  window.GENRE_GROUPS = {
    'tho-duong-luat-han': 'Thơ chữ Hán Đường luật',
    'tho-co-the-han': 'Thơ chữ Hán cổ thể (ca, hành)',
    'tho-nom-duong-luat': 'Thơ Nôm Đường luật',
    'truyen-tho-nom': 'Truyện thơ Nôm',
    'van-chinh-luan': 'Văn chính luận (cáo, chiếu, hịch, văn bia)',
    'truyen-truyen-ky': 'Truyện truyền kỳ',
    'hat-noi': 'Hát nói (ca trù)',
    'van-te': 'Văn tế',
    'phu': 'Phú',
    'ngam-khuc': 'Ngâm khúc (song thất lục bát)',
    'tieu-thuyet': 'Tiểu thuyết chương hồi'
  };
  const WORK_PATCH = {
    'hien-tai-nguyen-khi-quoc-gia': { genreGroup: 'van-chinh-luan', form: 'Văn bia (bài kí)', themes: ['Trọng dụng hiền tài'],
      writingPrompt: 'Từ ý "Hiền tài là nguyên khí của quốc gia", hãy viết đoạn văn (150 – 200 chữ) bàn về trách nhiệm của học sinh hôm nay trong việc rèn luyện để thành người có ích.' },
    'cau-hien-chieu': { genreGroup: 'van-chinh-luan', form: 'Chiếu', themes: ['Trọng dụng hiền tài'],
      writingPrompt: 'Phân tích nghệ thuật lập luận thuyết phục của Ngô Thì Nhậm trong Cầu hiền chiếu.' },
    'duong-phu-hanh': { genreGroup: 'tho-co-the-han', form: 'Thất ngôn cổ thể (thể hành)', themes: ['Người phụ nữ – tài hoa bạc mệnh', 'Thân phận con người – cảm hứng nhân đạo'],
      writingPrompt: 'Cái nhìn của Cao Bá Quát về người thiếu phụ phương Tây trong Dương phụ hành có gì mới so với quan niệm đương thời?' },
    'van-te-nghia-si-can-giuoc': { genreGroup: 'van-te', form: 'Văn tế (phú Đường luật, chữ Nôm)', themes: ['Lòng yêu nước – ý thức độc lập, chủ quyền', 'Thân phận con người – cảm hứng nhân đạo'],
      writingPrompt: 'Phân tích hình tượng người nông dân nghĩa sĩ trong Văn tế nghĩa sĩ Cần Giuộc.' },
    'trao-duyen': { genreGroup: 'truyen-tho-nom', form: 'Truyện thơ Nôm (lục bát)', themes: ['Người phụ nữ – tài hoa bạc mệnh', 'Thân phận con người – cảm hứng nhân đạo'],
      writingPrompt: 'Phân tích diễn biến tâm trạng Thúy Kiều trong đoạn trích Trao duyên.' },
    'doc-tieu-thanh-ki': { genreGroup: 'tho-duong-luat-han', form: 'Thất ngôn bát cú Đường luật', themes: ['Người phụ nữ – tài hoa bạc mệnh', 'Thân phận con người – cảm hứng nhân đạo'],
      writingPrompt: 'Nỗi lòng của Nguyễn Du trong hai câu kết "Bất tri tam bách dư niên hậu, / Thiên hạ hà nhân khấp Tố Như?".' },
    'chi-khi-anh-hung': { genreGroup: 'truyen-tho-nom', form: 'Truyện thơ Nôm (lục bát)', themes: ['Chí làm trai – lí tưởng công danh'],
      writingPrompt: 'Phân tích hình tượng người anh hùng Từ Hải trong đoạn trích Chí khí anh hùng.' },
    'mong-dac-thai-lien': { genreGroup: 'tho-duong-luat-han', form: 'Ngũ ngôn (chùm 5 bài)', themes: ['Thiên nhiên – tâm hồn thi nhân'],
      writingPrompt: 'Vẻ đẹp của thiên nhiên và con người xứ sen trong Mộng đắc thái liên.' },
    'bai-ca-ngat-nguong': { genreGroup: 'hat-noi', form: 'Hát nói (ca trù)', themes: ['Thái độ trước danh lợi', 'Chí làm trai – lí tưởng công danh'],
      writingPrompt: 'Phong cách sống "ngất ngưởng" của Nguyễn Công Trứ: phân tích và đánh giá.' },
    'cam-hoai-dang-dung': { genreGroup: 'tho-duong-luat-han', form: 'Thất ngôn bát cú Đường luật', themes: ['Chí làm trai – lí tưởng công danh', 'Lòng yêu nước – ý thức độc lập, chủ quyền'],
      writingPrompt: 'Phân tích vẻ đẹp bi tráng của hình tượng người anh hùng "mài gươm dưới trăng" trong Cảm hoài (Đặng Dung).' },
    'hai-khau-linh-tu': { genreGroup: 'truyen-truyen-ky', form: 'Truyện truyền kỳ (chữ Hán)', themes: ['Người phụ nữ – tài hoa bạc mệnh', 'Lòng yêu nước – ý thức độc lập, chủ quyền'],
      writingPrompt: 'Phân tích vẻ đẹp nhân cách của nhân vật Bích Châu trong Hải khẩu linh từ.' },
    'guong-bau-khuyen-ran-43': { genreGroup: 'tho-nom-duong-luat', form: 'Thất ngôn xen lục ngôn (thơ Nôm)', themes: ['Thiên nhiên – tâm hồn thi nhân', 'Lòng yêu nước – thương dân'],
      writingPrompt: 'Bức tranh ngày hè và tấm lòng "dân giàu đủ khắp đòi phương" của Nguyễn Trãi trong Cảnh ngày hè (Bảo kính cảnh giới, bài 43).' },
    'tan-vien-tu-phan-su-luc': { genreGroup: 'truyen-truyen-ky', form: 'Truyện truyền kỳ (chữ Hán)', themes: ['Chính nghĩa – trừ gian diệt ác'],
      writingPrompt: 'Phân tích tính cách cương trực của Ngô Tử Văn và ý nghĩa của các yếu tố kì ảo trong Chuyện chức phán sự đền Tản Viên.' },
    'duc-thuy-son': { genreGroup: 'tho-duong-luat-han', form: 'Ngũ ngôn bát cú Đường luật', themes: ['Thiên nhiên – tâm hồn thi nhân', 'Hoài cổ – suy ngẫm lịch sử'],
      writingPrompt: 'Bức tranh núi Dục Thúy và nỗi niềm hoài cổ của Nguyễn Trãi qua hai câu "Hữu hoài Trương Thiếu bảo, / Bi khắc tiển hoa ban".' },
    'ngon-chi-bai-3': { genreGroup: 'tho-nom-duong-luat', form: 'Thất ngôn xen lục ngôn (thơ Nôm)', themes: ['Thiên nhiên – tâm hồn thi nhân', 'Thái độ trước danh lợi'],
      writingPrompt: 'Vẻ đẹp tâm hồn Nguyễn Trãi qua lối sống giản dị trong Ngôn chí (bài 3).' },
    'bach-dang-hai-khau': { genreGroup: 'tho-duong-luat-han', form: 'Thất ngôn bát cú Đường luật', themes: ['Hoài cổ – suy ngẫm lịch sử', 'Lòng yêu nước – ý thức độc lập, chủ quyền'],
      writingPrompt: 'Suy ngẫm của Nguyễn Trãi về vai trò của con người trong lịch sử qua Bạch Đằng hải khẩu.' },
    'binh-ngo-dai-cao': { genreGroup: 'van-chinh-luan', form: 'Cáo (văn biền ngẫu)', themes: ['Lòng yêu nước – ý thức độc lập, chủ quyền', 'Chính nghĩa – trừ gian diệt ác'],
      writingPrompt: 'Tư tưởng nhân nghĩa và ý thức độc lập dân tộc trong Bình Ngô đại cáo (Nguyễn Trãi).' }
  };

  /* ======================= 4. DIỄN NGHĨA CÁC VĂN BẢN NÔM ======================= */
  const NOM_PARAPHRASE = {
    'guong-bau-khuyen-ran-43': 'Ngày hè dài, đang lúc rỗi rãi ta ra hóng mát.\nCây hòe xanh lục từng lớp lá xòe tán rợp, như cứ đùn lên mãi.\nNgoài hiên, hoa thạch lựu vẫn còn phun sắc đỏ thắm.\nDưới ao, sen hồng đã tỏa hết hương thơm.\nLao xao tiếng chợ cá ở làng chài.\nRộn rã tiếng ve như tiếng đàn trên lầu lúc chiều tà.\nGiá như có cây đàn của vua Thuấn để gảy khúc Nam phong,\nThì mong cho dân giàu đủ khắp mọi nơi.',
    'ngon-chi-bai-3': 'Ở am trúc, hiên mai, ngày tháng cứ thế trôi qua.\nChuyện phải trái, khen chê nào đến được chốn khói sương thanh vắng.\nBữa ăn dù chỉ có dưa muối đạm bạc,\nÁo mặc chẳng cần đến gấm vóc lụa là.\nGiữ nước ao cho trong để ngắm trăng,\nCày đất, xới luống ngoài ngõ để ươm hoa.\nTrong lúc hứng thơ dâng lên giữa đêm tuyết,\nNgâm được câu thơ hay, cất tiếng ca vang.',
    'chi-khi-anh-hung': 'Mới được nửa năm sum vầy vợ chồng đang nồng thắm,\nNgười trượng phu bỗng nao nao ý chí vẫy vùng bốn phương.\nNhìn ra trời biển bao la,\nMang thanh gươm, lên yên ngựa, thẳng đường ra đi.\nKiều thưa: "Phận gái phải theo chồng,\nChàng đi thì thiếp cũng quyết lòng xin theo."\nTừ Hải đáp: "Đôi ta đã hiểu thấu lòng nhau,\nSao nàng còn chưa vượt qua được tình cảm bịn rịn thông thường của nữ nhi?\nĐến khi nào có mười vạn quân tinh nhuệ,\nTiếng chiêng vang dậy đất, cờ xí rợp đường,\nLàm cho thiên hạ biết rõ mặt người phi thường,\nLúc ấy ta sẽ đón nàng về làm lễ thành thân.\nCòn nay ta bốn bể chưa có nhà,\nNàng theo chỉ thêm vướng bận, biết đi về đâu?\nHãy đành lòng chờ đợi ít lâu,\nChậm lắm là một năm sau, có gì phải vội!"\nNói dứt lời, dứt áo ra đi,\nNhư chim bằng cưỡi gió mây, đã đến lúc tung cánh muôn dặm.',
    'trao-duyen': 'Riêng một nỗi lòng, Kiều cứ trăn trở, bồn chồn mãi,\nĐèn dầu chong đến cạn khô đĩa, nước mắt tuôn ướt đẫm khăn.\nThúy Vân chợt tỉnh giấc ngủ say,\nGhé lại bên đèn ân cần hỏi han:\n"Cuộc đời đổi thay như dâu bể, lắm điều rắc rối,\nCả nhà để mình chị phải chịu oan khổ.\nCớ sao chị ngồi lặng đến tàn canh,\nNỗi riêng nào còn vương vấn đây?"\nKiều nói: "Lòng chị đang rối bời, thổn thức,\nMối tơ duyên còn vướng một điều chưa trọn.\nNói ra thì thẹn thùng,\nGiữ trong lòng thì phụ tấm lòng của người ấy.\nChị nhờ em, mong em nhận lời,\nEm ngồi lên để chị lạy rồi chị sẽ thưa.\nGiữa đường, gánh tình yêu đã đứt,\nEm hãy dùng keo loan nối lại mối tơ thừa giúp chị.\nTừ khi chị gặp chàng Kim,\nNgày quạt làm tin, đêm chén rượu thề nguyền.\nBỗng đâu tai họa ập đến bất ngờ,\nChữ hiếu, chữ tình khó vẹn cả đôi đường.\nTuổi xuân của em còn dài,\nThương tình máu mủ, em hãy thay chị đáp lời thề non nước.\nDù chị có thịt nát xương mòn,\nDưới chín suối chị vẫn mỉm cười, thơm lây nhờ em.\nChiếc vành với bức thư thề,\nDuyên này em giữ, còn kỉ vật là của chung hai ta.\nDù em đã nên vợ nên chồng,\nThương người bạc mệnh hẳn em sẽ không quên chị.\nNgười mất đi chỉ còn chút của làm tin:\nPhím đàn và mảnh hương thề ngày trước.\nMai sau, nếu có lúc nào,\nEm đốt lò hương ấy, so dây đàn này,\nNhìn ra ngọn cỏ lá cây,\nThấy gió hiu hiu thổi thì biết là chị về.\nHồn chị vẫn mang nặng lời thề,\nDẫu thân liễu yếu tan nát cũng xin đền đáp nghĩa trúc mai.\nỞ cõi âm cách mặt, không còn nói được nữa,\nXin em vẩy giọt nước mắt cho người chết oan.\nGiờ đây trâm đã gãy, gương đã vỡ,\nKể sao cho hết muôn vàn ân ái xưa!\nGửi lại chàng muôn nghìn lời lạy,\nTơ duyên ngắn ngủi chỉ đến thế thôi.\nSao số phận em bạc bẽo như vôi,\nĐành cam như nước chảy hoa trôi, dở dang tất cả.\nÔi Kim lang! Hỡi Kim lang!\nThôi rồi, từ nay em đã phụ chàng!"\nNói hết lời, Kiều như hồn lìa khỏi xác, máu như say,\nMột hơi lặng đi bất tỉnh, đôi tay lạnh như đồng.'
  };

  /* ======================= 5. ẢNH TƯ LIỆU CHO TÁC PHẨM TRONG THƯ VIỆN ======================= */
  const WORK_IMAGES = {
    'bach-dang-hai-khau': [
      { src: IMG.cocBachDang, ref: '', caption: 'Cọc gỗ trận Bạch Đằng (thời Trần) – chứng tích của "quan hà bách nhị". Ảnh: Bùi Thụy Đào Nguyên, Wikimedia Commons.' },
      { src: IMG.dongHoBachDang, ref: '', caption: 'Tranh Đông Hồ "Ngô Quyền đại phá quân Nam Hán trên sông Bạch Đằng" (938). Ảnh: Wikimedia Commons.' }
    ],
    'hien-tai-nguyen-khi-quoc-gia': [
      { src: IMG.biaTienSi, ref: '', caption: 'Bia tiến sĩ ở Văn Miếu – Quốc Tử Giám (Di sản tư liệu thế giới, 2011). Bài "Hiền tài là nguyên khí quốc gia" trích từ văn bia khoa Nhâm Tuất (1442). Ảnh: Daderot, Wikimedia Commons.' }
    ],
    'cau-hien-chieu': [
      { src: IMG.biaTienSi, ref: '', caption: 'Bia tiến sĩ ở Văn Miếu – Quốc Tử Giám: dấu ấn của truyền thống trọng dụng hiền tài mà Cầu hiền chiếu kế thừa. Ảnh: Daderot, Wikimedia Commons.' }
    ],
    'trao-duyen': [
      { src: IMG.kieuNom, ref: '', caption: 'Hai câu mở đầu Truyện Kiều (bản 1866) bằng chữ Nôm và chữ Quốc ngữ; màu chữ cho biết cách tạo chữ Nôm. Hình: Wikimedia Commons.' }
    ],
    'chi-khi-anh-hung': [
      { src: IMG.kieuNom, ref: '', caption: 'Hai câu mở đầu Truyện Kiều (bản 1866) bằng chữ Nôm và chữ Quốc ngữ. Hình: Wikimedia Commons.' }
    ]
  };

  /* ======================= 6. CÂU HỎI CỦNG CỐ ======================= */
  const Q = (id, workId, question, options, correctAnswer, explanation) => ({ id, workId, question, options, correctAnswer, explanation });
  const NEW_QUIZZES = [
    Q('q-hien-tai-1', 'hien-tai-nguyen-khi-quoc-gia', 'Theo Thân Nhân Trung, vì sao "hiền tài là nguyên khí của quốc gia"?', ['A. Vì hiền tài là người giàu có nhất nước', 'B. Vì nguyên khí thịnh thì thế nước mạnh, nguyên khí suy thì thế nước yếu', 'C. Vì hiền tài thường làm quan to', 'D. Vì hiền tài được khắc tên lên bia đá'], 1, 'Tác giả so sánh hiền tài với "nguyên khí" – khí chất ban đầu làm nên sự sống: nguyên khí thịnh thì thế nước mạnh và ngược lại.'),
    Q('q-hien-tai-2', 'hien-tai-nguyen-khi-quoc-gia', 'Việc khắc bia ghi tên tiến sĩ có ý nghĩa gì theo bài kí?', ['A. Chỉ để trang trí Văn Miếu', 'B. Khuyến khích nhân tài, răn đe kẻ ác, làm cho mạch nước dài lâu', 'C. Để thay thế sử sách', 'D. Để ghi lại các trận đánh'], 1, 'Bài kí khẳng định việc dựng bia nhằm khích lệ hiền tài, ngăn ngừa điều ác và vun đắp mệnh mạch quốc gia.'),
    Q('q-tan-vien-1', 'tan-vien-tu-phan-su-luc', 'Hành động nào thể hiện rõ nhất tính cách cương trực của Ngô Tử Văn?', ['A. Đi học chữ Hán', 'B. Đốt đền thờ của hồn tướng giặc bách hộ họ Thôi', 'C. Làm quan ở triều đình', 'D. Nhường chức phán sự cho người khác'], 1, 'Tử Văn "khảng khái, nóng nảy, thấy sự gian tà thì không chịu được", đã đốt đền tà để trừ hại cho dân.'),
    Q('q-tan-vien-2', 'tan-vien-tu-phan-su-luc', 'Chuyện chức phán sự đền Tản Viên thuộc thể loại nào?', ['A. Truyện thơ Nôm', 'B. Truyện truyền kỳ', 'C. Văn tế', 'D. Hát nói'], 1, 'Tác phẩm trích từ Truyền kỳ mạn lục của Nguyễn Dữ – truyện có yếu tố kì ảo, viết bằng chữ Hán.'),
    Q('q-binh-ngo-2', 'binh-ngo-dai-cao', 'Trong đoạn mở đầu Bình Ngô đại cáo, Nguyễn Trãi khẳng định nền độc lập của Đại Việt dựa trên những yếu tố nào?', ['A. Chỉ có lãnh thổ riêng', 'B. Văn hiến, lãnh thổ, phong tục, lịch sử và chủ quyền', 'C. Chỉ có quân đội mạnh', 'D. Sự công nhận của nhà Minh'], 1, 'Đoạn mở đầu nêu đủ: nền văn hiến, núi sông bờ cõi, phong tục Bắc Nam, các triều đại "mỗi bên xưng đế một phương" và hào kiệt đời nào cũng có.'),
    Q('q-binh-ngo-3', 'binh-ngo-dai-cao', '"Trúc Nam Sơn không ghi hết tội, / Nước Đông Hải không rửa sạch mùi" sử dụng biện pháp nghệ thuật chủ yếu nào?', ['A. Nhân hóa', 'B. Phóng đại kết hợp điển cố', 'C. Hoán dụ', 'D. Liệt kê'], 1, 'Nguyễn Trãi dùng hình ảnh trúc Nam Sơn, nước Đông Hải để phóng đại tội ác vô cùng của giặc Minh.'),
    Q('q-bao-kinh-1', 'guong-bau-khuyen-ran-43', 'Câu thơ cuối "Dân giàu đủ khắp đòi phương" thể hiện điều gì ở Nguyễn Trãi?', ['A. Mong muốn làm giàu cho bản thân', 'B. Tấm lòng ưu dân ái quốc, mong dân khắp nơi ấm no', 'C. Nỗi buồn khi về ở ẩn', 'D. Sự chán ghét cuộc sống'], 1, 'Dù sống nhàn, Nguyễn Trãi vẫn khao khát có "Ngu cầm" để gảy khúc Nam phong, mong dân giàu đủ.'),
    Q('q-bao-kinh-2', 'guong-bau-khuyen-ran-43', 'Bài thơ Cảnh ngày hè có điểm đặc biệt nào về thể thơ?', ['A. Lục bát', 'B. Thất ngôn xen lục ngôn (câu 6 chữ xen câu 7 chữ)', 'C. Song thất lục bát', 'D. Ngũ ngôn'], 1, 'Câu đầu và câu cuối chỉ có 6 chữ – dấu hiệu của thơ Nôm Đường luật Việt hóa thời Nguyễn Trãi.'),
    Q('q-duc-thuy-1', 'duc-thuy-son', 'Hình ảnh "Tháp ảnh trâm thanh ngọc" được hiểu là gì?', ['A. Bóng tháp như cây trâm ngọc xanh', 'B. Tháp được làm bằng ngọc', 'C. Tháp cao chọc trời', 'D. Người con gái cài trâm'], 0, 'Bóng tháp in xuống nước được ví như cây trâm ngọc xanh cài trên mái tóc biếc của ngọn núi.'),
    Q('q-duc-thuy-2', 'duc-thuy-son', 'Hai câu kết bài Dục Thúy sơn nhắc đến ai?', ['A. Trần Hưng Đạo', 'B. Trương Hán Siêu (Trương Thiếu bảo)', 'C. Lý Thường Kiệt', 'D. Lê Lợi'], 1, '"Hữu hoài Trương Thiếu bảo, / Bi khắc tiển hoa ban": nhớ Trương Hán Siêu, người đã đặt tên núi và để lại bài ký khắc trên đá.'),
    Q('q-ngon-chi-1', 'ngon-chi-bai-3', 'Lối sống của Nguyễn Trãi trong Ngôn chí (bài 3) là gì?', ['A. Xa hoa, hưởng lạc', 'B. Thanh đạm, hòa hợp với thiên nhiên, xa lánh thị phi', 'C. Bon chen danh lợi', 'D. Lánh đời hoàn toàn, không làm thơ'], 1, 'Am trúc, hiên mai, dưa muối, nước trong ngắm trăng… thể hiện lối sống giản dị, thanh cao.'),
    Q('q-ngon-chi-2', 'ngon-chi-bai-3', '"Yên hà" trong câu "Thị phi nào đến cõi yên hà" nghĩa là gì?', ['A. Khói và ráng – chỉ cảnh thiên nhiên nơi ở ẩn', 'B. Yên bình và hòa hợp', 'C. Tên một con sông', 'D. Cõi tiên'], 0, 'Yên hà (khói, ráng chiều) chỉ cảnh sắc thiên nhiên nơi người ẩn dật sinh sống.'),
    Q('q-bach-dang-1', 'bach-dang-hai-khau', 'Câu thơ "Hào kiệt công danh thử địa tằng" khẳng định điều gì?', ['A. Địa thế hiểm trở quyết định thắng lợi', 'B. Nơi đây từng là nơi hào kiệt lập công danh – con người làm nên lịch sử', 'C. Sông Bạch Đằng rất đẹp', 'D. Tác giả muốn làm quan'], 1, 'Đối với câu "Quan hà bách nhị do thiên thiết", câu thơ nhấn mạnh vai trò của con người (hào kiệt) bên cạnh địa thế.'),
    Q('q-bach-dang-2', 'bach-dang-hai-khau', '"Quan hà bách nhị" là điển cố lấy từ đâu?', ['A. Kinh Thi', 'B. Sử kí của Tư Mã Thiên', 'C. Truyện Kiều', 'D. Luận ngữ'], 1, 'Điển "bách nhị Tần quan" trong Sử kí: đất Tần hiểm yếu, hai người giữ địch nổi trăm người.'),
    Q('q-cau-hien-1', 'cau-hien-chieu', 'Ngô Thì Nhậm soạn Cầu hiền chiếu thay lời ai?', ['A. Vua Lê Chiêu Thống', 'B. Vua Quang Trung', 'C. Chúa Trịnh Sâm', 'D. Vua Gia Long'], 1, 'Bài chiếu được soạn thay lời vua Quang Trung, kêu gọi sĩ phu Bắc Hà ra giúp nước.'),
    Q('q-cau-hien-2', 'cau-hien-chieu', 'Câu mở đầu "Người hiền ở đời cũng như sao sáng trên trời" sử dụng phép tu từ nào?', ['A. So sánh', 'B. Điệp ngữ', 'C. Nói giảm', 'D. Liệt kê'], 0, 'Người hiền được so sánh với sao sáng; sao chầu về Bắc Thần như người hiền phục vụ thiên tử.'),
    Q('q-duong-phu-1', 'duong-phu-hanh', 'Điều gì làm nên cái mới trong Dương phụ hành của Cao Bá Quát?', ['A. Viết bằng chữ Nôm', 'B. Nhìn người phụ nữ phương Tây bằng con mắt cởi mở, quan sát tinh tế', 'C. Ca ngợi chiến tranh', 'D. Kể chuyện kì ảo'], 1, 'Nhà thơ quan sát vẻ tự nhiên, tình cảm vợ chồng công khai của người thiếu phụ Tây phương – cái nhìn mới so với lễ giáo đương thời.'),
    Q('q-duong-phu-2', 'duong-phu-hanh', 'Câu kết "Khởi thức Nam nhân hữu biệt li" gợi tâm trạng gì?', ['A. Vui mừng', 'B. Nỗi buồn chia li của người Nam, lời tự bộc bạch của tác giả', 'C. Sự giận dữ', 'D. Sự ngưỡng mộ'], 1, 'Câu thơ đối lập niềm vui sum họp của đôi vợ chồng Tây với nỗi biệt li của người Nam (chính tác giả).'),
    Q('q-van-te-1', 'van-te-nghia-si-can-giuoc', 'Nhân vật trung tâm của Văn tế nghĩa sĩ Cần Giuộc là ai?', ['A. Các tướng lĩnh triều đình', 'B. Những người nông dân nghĩa sĩ', 'C. Quân Pháp', 'D. Các nho sĩ'], 1, 'Lần đầu tiên người nông dân "cui cút làm ăn" trở thành hình tượng trung tâm, bi tráng trong văn học.'),
    Q('q-van-te-2', 'van-te-nghia-si-can-giuoc', 'Câu "Sống làm chi theo quân tả đạo… Thà thác mà đặng câu địch khái…" thể hiện điều gì?', ['A. Sự sợ hãi', 'B. Quan niệm sống chết cao đẹp: thà chết vinh còn hơn sống nhục', 'C. Lời khuyên đầu hàng', 'D. Nỗi nhớ quê'], 1, 'Nguyễn Đình Chiểu đề cao lựa chọn hi sinh vì nghĩa của người nghĩa sĩ.'),
    Q('q-trao-duyen-1', 'trao-duyen', 'Vì sao Kiều dùng từ "cậy" chứ không dùng "nhờ" khi nói với Thúy Vân?', ['A. Vì "cậy" là từ cổ', 'B. "Cậy" thể hiện sự tin tưởng, gửi gắm điều hệ trọng, hàm ý mong em không thể chối từ', 'C. Vì vần thơ bắt buộc', 'D. Vì Kiều giận Vân'], 1, '"Cậy" gợi niềm tin tuyệt đối và sự nhờ vả hệ trọng, đặt Vân vào thế khó từ chối.'),
    Q('q-trao-duyen-2', 'trao-duyen', 'Câu "Chiếc vành với bức tờ mây, / Duyên này thì giữ vật này của chung" cho thấy tâm trạng gì?', ['A. Kiều hoàn toàn dứt bỏ tình yêu', 'B. Mâu thuẫn giữa lí trí trao duyên và tình cảm níu giữ', 'C. Kiều vui mừng', 'D. Kiều trách móc Vân'], 1, 'Trao duyên cho em nhưng lại coi kỉ vật là "của chung" – lí trí và tình cảm giằng xé.'),
    Q('q-tieu-thanh-1', 'doc-tieu-thanh-ki', 'Nhân vật Tiểu Thanh trong bài thơ là ai?', ['A. Một nhân vật trong Truyện Kiều', 'B. Một người con gái tài sắc đời Minh, làm lẽ, bị vợ cả ghen, chết trẻ', 'C. Vợ của Nguyễn Du', 'D. Một ca nữ ở La Thành'], 1, 'Tiểu Thanh tài sắc, làm vợ lẽ, bị vợ cả ghen đày ra Cô Sơn, mất năm 18 tuổi; thơ bị đốt chỉ còn "phần dư".'),
    Q('q-tieu-thanh-2', 'doc-tieu-thanh-ki', 'Chữ "độc" trong nhan đề Độc Tiểu Thanh kí có nghĩa là gì?', ['A. Một mình', 'B. Đọc', 'C. Độc hại', 'D. Độc đáo'], 1, '"Độc" (讀) là đọc; khác với "độc" (獨) trong "độc điếu" nghĩa là một mình – phân biệt nhờ mặt chữ Hán.'),
    Q('q-chi-khi-1', 'chi-khi-anh-hung', 'Hình ảnh "Gió mây bằng đã đến kì dặm khơi" ví Từ Hải với gì?', ['A. Con chim bằng bay xa muôn dặm', 'B. Ngọn gió', 'C. Đám mây', 'D. Con thuyền'], 0, 'Chim bằng (đại bàng trong Trang Tử) tượng trưng cho chí lớn, khát vọng vẫy vùng của người anh hùng.'),
    Q('q-chi-khi-2', 'chi-khi-anh-hung', 'Từ Hải từ chối cho Kiều đi theo vì lí do gì?', ['A. Không còn yêu Kiều', 'B. Muốn Kiều vượt lên "nữ nhi thường tình" và hẹn khi thành công sẽ đón nàng', 'C. Sợ Kiều gặp nguy hiểm', 'D. Gia đình phản đối'], 1, 'Từ Hải mong Kiều hiểu chí lớn của mình, hẹn "mười vạn tinh binh" sẽ "rước nàng nghi gia".'),
    Q('q-thai-lien-1', 'mong-dac-thai-lien', 'Câu "Hoa dĩ tặng sở úy, / Thực dĩ tặng sở liên" có nghĩa là gì?', ['A. Hoa tặng người mình kính nể, gương sen tặng người mình thương', 'B. Hoa và gương đều để bán', 'C. Hoa tặng mẹ, gương tặng cha', 'D. Hoa để cúng Phật'], 0, 'Câu thơ giản dị mà tinh tế: hoa để tặng người mình nể (sở úy), quả (gương sen) để tặng người mình thương (sở liên).'),
    Q('q-thai-lien-2', 'mong-dac-thai-lien', 'Lời nhắn cuối "Thái chi vật thương ngẫu, / Minh niên bất phục sinh" thể hiện điều gì?', ['A. Lời dặn hái sen đừng làm tổn thương ngó, kẻo năm sau sen không mọc – ý thức nâng niu sự sống', 'B. Lời trách móc', 'C. Lời chúc', 'D. Lời cầu nguyện'], 0, 'Ý thơ gợi tình yêu, sự nâng niu với thiên nhiên và mạch sống bền lâu.'),
    Q('q-ngat-nguong-1', 'bai-ca-ngat-nguong', 'Từ "ngất ngưởng" được hiểu như thế nào trong bài ca?', ['A. Say rượu loạng choạng', 'B. Tư thế, phong cách sống khác người, vượt lên khuôn phép, khẳng định cá tính', 'C. Ngồi trên cao', 'D. Sự lười biếng'], 1, 'Ngất ngưởng là thái độ sống tự tin, phóng túng, thách thức lề lối thông thường.'),
    Q('q-ngat-nguong-2', 'bai-ca-ngat-nguong', 'Bài ca ngất ngưởng được viết theo thể loại nào?', ['A. Lục bát', 'B. Hát nói', 'C. Văn tế', 'D. Thất ngôn bát cú'], 1, 'Hát nói là thể loại của ca trù, câu dài ngắn linh hoạt, phù hợp giọng điệu phóng khoáng.'),
    Q('q-cam-hoai-1', 'cam-hoai-dang-dung', 'Hình ảnh "Kỷ độ Long Tuyền đới nguyệt ma" nói về điều gì?', ['A. Bao lần mài gươm dưới trăng – ý chí không nguôi dù lỡ vận', 'B. Ngắm trăng uống rượu', 'C. Rèn gươm để bán', 'D. Đi chơi đêm'], 0, 'Long Tuyền là gươm báu; hình ảnh mài gươm dưới trăng bi tráng, thể hiện ý chí trả thù nước.'),
    Q('q-cam-hoai-2', 'cam-hoai-dang-dung', 'Cảm hứng chủ đạo của bài Cảm hoài là gì?', ['A. Vui tươi, lạc quan', 'B. Bi tráng – nỗi hận lỡ vận nhưng chí khí vẫn sục sôi', 'C. Trào phúng', 'D. Lãng mạn tình yêu'], 1, 'Bài thơ vừa đau xót "đầu tiên bạch" vừa hào hùng với hình ảnh "phù địa trục", "vãn thiên hà".'),
    Q('q-hai-khau-1', 'hai-khau-linh-tu', 'Nhân vật Bích Châu trong Hải khẩu linh từ là ai?', ['A. Một vị tướng', 'B. Cung nhân của vua Trần Duệ Tông, tự nguyện hi sinh để cầu cho đoàn quân', 'C. Một nữ thần biển hung dữ', 'D. Vợ của Ngô Tử Văn'], 1, 'Bích Châu là cung nhân tài sắc, can gián vua, rồi tự nguyện gieo mình xuống biển để cầu yên cho quân đội.'),
    Q('q-hai-khau-2', 'hai-khau-linh-tu', 'Hải khẩu linh từ được trích từ tác phẩm nào?', ['A. Truyền kỳ mạn lục', 'B. Truyền kỳ tân phả', 'C. Lĩnh Nam chích quái', 'D. Thánh Tông di thảo'], 1, 'Truyện thuộc Truyền kỳ tân phả của Đoàn Thị Điểm.'),
    Q('q-ext-1', 'nam-quoc-son-ha', 'Chữ "đế" trong "Nam đế cư" có ý nghĩa gì?', ['A. Chỉ vua nước Nam ngang hàng với hoàng đế phương Bắc – khẳng định độc lập', 'B. Chỉ một vị thần', 'C. Chỉ quan lại', 'D. Chỉ người dân'], 0, 'Dùng chữ "đế" (không phải "vương") là cách khẳng định vị thế ngang hàng, độc lập.'),
    Q('q-ext-2', 'thien-do-chieu', 'Lý Công Uẩn chọn thành Đại La làm kinh đô vì những lí do nào?', ['A. Gần biên giới phía Bắc', 'B. Ở trung tâm trời đất, thế rồng cuộn hổ ngồi, đất rộng phẳng, cao ráo, muôn vật tốt tươi', 'C. Vì nhà Đinh đã chọn', 'D. Vì có nhiều núi đá'], 1, 'Bài chiếu nêu cả lí do lịch sử (Thương, Chu dời đô) và lợi thế địa lí của Đại La.'),
    Q('q-ext-3', 'so-kien-hanh', 'Nghệ thuật nổi bật nhất trong Sở kiến hành là gì?', ['A. Tương phản giữa cảnh mẹ con ăn xin và mâm cỗ thừa mứa của quan', 'B. Điệp ngữ', 'C. Nhân hóa', 'D. Nói quá'], 0, 'Phép tương phản làm nổi bật bất công xã hội và tấm lòng nhân đạo của Nguyễn Du.')
  ];

  /* ======================= ÁP DỤNG VÀO DỮ LIỆU GỐC ======================= */
  if (typeof MEDIEVAL_DATA === 'undefined' || typeof WORK_TEXTS_SEED === 'undefined') { console.error('content-extended.js phải nạp sau data.js và work-texts.js'); return; }
  // sửa lỗi nhỏ trong dữ liệu gốc
  if (ALLUSIONS_DB['nuoc-dong-hai']) ALLUSIONS_DB['nuoc-dong-hai'].term = 'Nước Đông Hải (東海)';
  if (ALLUSIONS_DB['dieu-phat']) ALLUSIONS_DB['dieu-phat'].meaning = 'Điếu dân phạt tội: thương xót (điếu) dân lành bị khổ sở, đánh dẹp (phạt) kẻ có tội, bạo ngược.';
  MEDIEVAL_DATA.authors.forEach(a => {
    if (/unsplash\.com/.test(a.avatar || '')) a.avatar = { 'nguyen-trai': 'fa-feather-pointed', 'nguyen-du': 'fa-book-open-reader', 'tran-quoc-tuan': 'fa-shield-halved', 'ly-thuong-kiet': 'fa-flag', 'ho-xuan-huong': 'fa-pen-fancy' }[a.id] || 'fa-feather-pointed';
    if (a.id === 'ho-xuan-huong') a.quote = 'Thân em vừa trắng lại vừa tròn, / Bảy nổi ba chìm với nước non.';
    const f = AUTHOR_FILL[a.id];
    if (f) Object.keys(f).forEach(k => { const v = a[k]; if (v == null || v === '' || (Array.isArray(v) && !v.length)) a[k] = f[k]; });
  });
  NEW_AUTHORS.forEach(a => { if (!MEDIEVAL_DATA.authors.some(x => x.id === a.id)) MEDIEVAL_DATA.authors.push(a); });

  MEDIEVAL_DATA.works.forEach(w => {
    const p = WORK_PATCH[w.id]; if (!p) return;
    Object.keys(p).forEach(k => { if (w[k] == null || w[k] === '' || (Array.isArray(w[k]) && !w[k].length)) w[k] = p[k]; });
  });
  EXT_WORKS.forEach(w => { if (!MEDIEVAL_DATA.works.some(x => x.id === w.id)) MEDIEVAL_DATA.works.push(w); });
  Object.keys(EXT_TEXTS).forEach(id => { if (!WORK_TEXTS_SEED[id]) WORK_TEXTS_SEED[id] = EXT_TEXTS[id]; });
  Object.keys(NOM_PARAPHRASE).forEach(id => { const t = WORK_TEXTS_SEED[id]; if (t && !(t.dichNghia || '').trim()) t.dichNghia = NOM_PARAPHRASE[id]; });
  Object.keys(WORK_IMAGES).forEach(id => {
    const t = WORK_TEXTS_SEED[id]; if (!t) return;
    t.images = (t.images || []).concat(WORK_IMAGES[id].filter(im => !(t.images || []).some(x => x.src === im.src)));
  });
  NEW_QUIZZES.forEach(q => { if (!MEDIEVAL_DATA.quizzes.some(x => x.id === q.id)) MEDIEVAL_DATA.quizzes.push(q); });

  /* ======================= MÔ TẢ BẢN CẬP NHẬT (để đưa lên máy chủ) ======================= */
  const extIds = EXT_WORKS.map(w => w.id);
  const newImages = [];
  Object.values(WORK_IMAGES).forEach(list => list.forEach(im => { if (!newImages.includes(im.src)) newImages.push(im.src); }));
  window.CONTENT_UPDATE = {
    version: 4,        // bản 3: thêm Kho sách giáo khoa; bản 4: tác phẩm liên quan ngoài SGK
    dataVersion: 2,    // các thay đổi trên mục cũ (thêm tác phẩm, điền ô trống, sửa lỗi) thuộc bản 2
    label: 'Bản cập nhật 12/2026: Kho sách giáo khoa, Kiến thức Hán Nôm, phiếu học tập, hoạt động thực hành, hệ thống từ ngữ, văn bản đọc mở rộng, ảnh tư liệu',
    add: { works: extIds, workTexts: extIds, authors: NEW_AUTHORS.map(a => a.id), quizzes: NEW_QUIZZES.map(q => q.id) },
    fill: {
      works: ['themes', 'genreGroup', 'form', 'writingPrompt'],
      authors: ['years', 'hometown', 'dynasty', 'courtesyName', 'title', 'bio', 'style', 'majorWorks', 'quote'],
      workTexts: ['dichNghia']
    },
    newImages,
    fixes: [
      { coll: 'allusions', id: 'nuoc-dong-hai', field: 'term', from: 'Nước Đông Hải (東海沲)', to: 'Nước Đông Hải (東海)' },
      { coll: 'allusions', id: 'dieu-phat', field: 'meaning', match: 'Thương xóm xóm', to: 'Điếu dân phạt tội: thương xót (điếu) dân lành bị khổ sở, đánh dẹp (phạt) kẻ có tội, bạo ngược.' },
      { coll: 'authors', id: 'ho-xuan-huong', field: 'quote', match: '7 nổi 3 chìm', to: 'Thân em vừa trắng lại vừa tròn, / Bảy nổi ba chìm với nước non.' }
    ].concat(['nguyen-trai', 'nguyen-du', 'tran-quoc-tuan', 'ly-thuong-kiet', 'ho-xuan-huong'].map(id => ({
      coll: 'authors', id, field: 'avatar', match: 'unsplash\\.com',
      to: { 'nguyen-trai': 'fa-feather-pointed', 'nguyen-du': 'fa-book-open-reader', 'tran-quoc-tuan': 'fa-shield-halved', 'ly-thuong-kiet': 'fa-flag', 'ho-xuan-huong': 'fa-pen-fancy' }[id]
    })))
  };
})();
