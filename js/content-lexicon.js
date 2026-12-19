/**
 * HỆ THỐNG TỪ NGỮ – dữ liệu gốc (giáo viên sửa được trên web).
 * Mỗi mục: term (từ ngữ), han (chữ Hán/Nôm), loai (Điển tích | Điển cố | Thuật ngữ | Từ Hán Việt | Từ thuần Việt | Tên riêng),
 * tuLoai (từ loại), nguonGoc (nguồn gốc), nghia (giải thích), tich (câu chuyện gốc / xuất xứ),
 * works (id tác phẩm có từ ngữ này), vidu (mỗi câu dạng "Ngữ cảnh | Câu ví dụ"), alias (cách viết khác để tìm trong văn bản).
 * Trang "Hệ thống từ ngữ" tự sắp xếp theo thứ tự chữ cái tiếng Việt và tự bổ sung các từ ngữ có chú giải
 * trong từng tác phẩm (chưa có câu ví dụ riêng).
 */
(function () {
  const RAW = [];
  const E = (term, han, loai, tuLoai, nghia, tich, works, vidu, extra) =>
    RAW.push(Object.assign({ term, han, loai, tuLoai, nghia, tich: tich || '', works: works || [], vidu: vidu || [] }, extra || {}));
  const DT = 'Điển tích', DC = 'Điển cố', TN = 'Thuật ngữ', HV = 'Từ Hán Việt', TC = 'Từ thuần Việt', TR = 'Tên riêng';

  /* ============================ ĐIỂN TÍCH ============================ */
  E('Ngu cầm', '虞琴', DT, 'Danh từ', 'Cây đàn của vua Ngu Thuấn; tượng trưng cho cảnh thái bình, vua hiền, dân no đủ.',
    'Tương truyền vua Thuấn (nhà Ngu) thường gảy đàn năm dây, hát khúc Nam phong, cầu cho gió nam mát mẻ giải nỗi oi bức của dân và làm giàu thêm của cải cho dân. Người đời sau mượn "đàn vua Thuấn", "khúc Nam phong" để nói ước mong thiên hạ thái bình.',
    ['guong-bau-khuyen-ran-43'],
    ['Văn chương | "Lẽ có Ngu cầm đàn một tiếng, / Dân giàu đủ khắp đòi phương": Nguyễn Trãi mong có cây đàn vua Thuấn để ca khúc thái bình.',
     'Nghị luận | Khát vọng "Ngu cầm" của Nguyễn Trãi vẫn còn nguyên giá trị: mọi chính sách tốt đều phải hướng tới đời sống ấm no của nhân dân.',
     'Trang trọng | Trong lời chúc Tết, cụ đồ mong năm mới "tiếng đàn Ngu cầm" vang khắp xóm làng, nhà nhà no đủ.'],
    { alias: ['Nam phong'], nguonGoc: 'Gốc Hán (điển tích)' });

  E('Vũ hầu', '武侯', DT, 'Danh từ riêng', 'Tức Gia Cát Lượng (181 – 234), thừa tướng nước Thục thời Tam Quốc, được phong tước Vũ Hương hầu; biểu tượng của bậc tài trí lập nên công danh lớn.',
    'Gia Cát Lượng ở ẩn ở Long Trung, được Lưu Bị ba lần tìm đến mời ("tam cố thảo lư"), ra giúp Lưu Bị dựng nước Thục và tận tụy đến cuối đời.',
    ['thuat-hoai-pham-ngu-lao'],
    ['Văn chương | "Tu thính nhân gian thuyết Vũ hầu": Phạm Ngũ Lão thấy thẹn khi nghe chuyện Gia Cát Lượng vì mình chưa lập được công lớn như thế.',
     'Học tập | Thầy kể chuyện Vũ hầu được "ba lần mời ra giúp nước" để học trò hiểu người tài thật sự luôn được trân trọng.']);

  E('Long Tuyền', '龍泉', DT, 'Danh từ riêng', 'Tên một thanh gươm báu; trong thơ văn tượng trưng cho chí khí, hoài bão lập công của người anh hùng.',
    'Theo Tấn thư, Trương Hoa thấy khí tía xông lên giữa sao Đẩu và sao Ngưu, sai Lôi Hoán đến Phong Thành đào được hai thanh gươm báu Long Tuyền và Thái A. (Có thuyết cho rằng gươm do Âu Dã Tử và Can Tương rèn thời Xuân Thu.)',
    ['cam-hoai-dang-dung'],
    ['Văn chương | "Kỷ độ Long Tuyền đới nguyệt ma": hình ảnh người anh hùng mài gươm dưới trăng vừa bi thương vừa hào hùng.',
     'Nghị luận | Tri thức là "thanh Long Tuyền" của người trẻ hôm nay: phải được mài giũa mỗi ngày để sẵn sàng cống hiến.']);

  E('Đồ điếu', '屠釣', DT, 'Danh từ', 'Người làm nghề mổ thịt và người đi câu cá; chỉ những người xuất thân bình thường, hèn kém nhưng gặp thời thì lập nên công lớn.',
    'Đời Hán, Phàn Khoái vốn làm nghề mổ chó, Hàn Tín lúc hàn vi phải câu cá kiếm ăn; gặp thời theo Lưu Bang, cả hai đều lập công lớn. Đời Chu, Khương Tử Nha câu cá ở sông Vị rồi được Chu Văn Vương trọng dụng.',
    ['cam-hoai-dang-dung'],
    ['Văn chương | "Thời lai đồ điếu thành công dị": gặp thời thì người hàng thịt, kẻ đi câu cũng dễ thành công – đối lập với người anh hùng lỡ vận.',
     'Nghị luận | Những câu chuyện "đồ điếu" cho thấy xuất thân không quyết định tất cả; năng lực và thời cơ mới là điều quan trọng.']);

  E('Bắc Thần', '北辰', DC, 'Danh từ riêng', 'Sao Bắc Thần (sao Bắc Cực; có sách giải là sao Bắc Đẩu), đứng yên ở phương bắc, các sao khác đều hướng về; tượng trưng cho ngôi vua.',
    'Sách Luận ngữ chép lời Khổng Tử: "Vi chính dĩ đức, thí như Bắc Thần, cư kỳ sở nhi chúng tinh củng chi" (Làm chính sự bằng đức thì như sao Bắc Thần ở yên một chỗ mà các sao khác đều chầu về).',
    ['cau-hien-chieu'],
    ['Văn chương | "Sao sáng ắt chầu về ngôi Bắc Thần, người hiền ắt làm sứ giả cho thiên tử": Ngô Thì Nhậm mở đầu bài chiếu bằng một so sánh đầy sức thuyết phục.',
     'Nghị luận | Một tập thể đoàn kết cần có "sao Bắc Thần" của mình: người dẫn dắt có đức, có tầm để mọi người cùng hướng về.']);

  E('Gõ mõ canh cửa', '抱關擊柝', DC, 'Thành ngữ', 'Làm việc canh cửa, gõ mõ cầm canh; chỉ người có tài phải ẩn mình trong chức phận thấp kém.',
    'Sách Mạnh Tử (thiên Vạn Chương) nói người ra làm quan vì nghèo thì nên nhận chức thấp như giữ cửa, đánh mõ canh đêm ("bão quan kích thác").',
    ['cau-hien-chieu'],
    ['Văn chương | "Cũng có kẻ gõ mõ canh cửa": nhiều người tài lánh mình trong chức phận nhỏ, không chịu ra giúp triều đình mới.',
     'Nghị luận | Một xã hội để người tài phải "gõ mõ canh cửa" là một xã hội đang lãng phí nguồn lực quý giá nhất.']);

  E('Ra biển vào sông', '', DC, 'Thành ngữ', 'Bỏ đi ở ẩn, lánh đời, không ra làm quan.',
    'Sách Luận ngữ (thiên Vi Tử) chép: thời Lỗ Ai công, lễ nhạc băng hoại, các nhạc quan bỏ đi, người vào vùng sông Hà, người ra biển. Từ đó "ra biển vào sông" chỉ việc lánh đời của kẻ sĩ.',
    ['cau-hien-chieu'],
    ['Văn chương | "Cũng có kẻ ra biển vào sông": Ngô Thì Nhậm nói đến những nho sĩ trốn tránh, không chịu giúp nước.',
     'Lịch sử | Sau biến cố cuối thế kỷ XVIII, nhiều nho sĩ Bắc Hà chọn cách "ra biển vào sông", sống ẩn dật nơi thôn dã.']);

  E('Chết đuối trên cạn', '陸沉', DC, 'Thành ngữ', 'Người có tài mà ở ẩn giữa đời, tự để mình chìm khuất ngay trên đất liền.',
    'Sách Trang Tử gọi người ẩn dật giữa chốn đông người là "lục trầm" (chìm trên cạn).',
    ['cau-hien-chieu'],
    ['Văn chương | "Chết đuối trên cạn mà không biết": Ngô Thì Nhậm phê phán những người để tài năng bị chôn vùi.',
     'Nghị luận | Người có năng lực mà không dám dấn thân, cứ đứng ngoài mọi việc thì chẳng khác gì "chết đuối trên cạn".']);

  E('Ghé chiếu', '側席', DC, 'Cụm động từ', 'Ngồi ghé sang một bên chiếu, để trống chỗ chờ người hiền; tỏ ý khiêm nhường, mong đợi hiền tài.',
    'Người xưa ngồi trên chiếu; vua "trắc tịch" (ngồi nghiêng chiếu) là tư thế nhường chỗ, thể hiện lòng khao khát đón bậc hiền tài.',
    ['cau-hien-chieu'],
    ['Văn chương | "Nay trẫm đang ghé chiếu lắng nghe, ngày đêm mong mỏi": vua Quang Trung khiêm tốn, thật lòng cầu người hiền.',
     'Trang trọng | Ban giám hiệu luôn "ghé chiếu" lắng nghe sáng kiến của các thầy cô trẻ.']);

  E('Gặp hội gió mây', '風雲際會', DC, 'Thành ngữ', 'Người tài gặp được thời cơ, gặp được minh chủ để thi thố tài năng.',
    'Kinh Dịch có câu "Vân tòng long, phong tòng hổ" (mây theo rồng, gió theo hổ): rồng gặp mây, hổ gặp gió thì phát huy sức mạnh. Từ đó "phong vân tế hội" chỉ người tài gặp thời.',
    ['cau-hien-chieu'],
    ['Văn chương | "Nay trời trong sáng, đất thanh bình, chính là lúc người hiền gặp hội gió mây": vua Quang Trung khẳng định thời cơ đã đến.',
     'Đời sống | Được vào làm ở một công ty trẻ đang phát triển mạnh, anh ấy như "gặp hội gió mây".'],
    { alias: ['hội gió mây'] });

  E('Tháp Nhạn', '雁塔', DT, 'Danh từ riêng', 'Tháp ở chùa Từ Ân (Tràng An) đời Đường, nơi đề tên các tiến sĩ; chỉ vinh dự đỗ đạt được ghi danh.',
    'Đời Đường, người đỗ tiến sĩ được đề tên ở tháp Nhạn chùa Từ Ân; "đề danh tháp Nhạn" trở thành cách nói về vinh dự khoa bảng.',
    ['hien-tai-nguyen-khi-quoc-gia'],
    ['Văn chương | "Lại nêu tên ở tháp Nhạn, ban danh hiệu Long hổ, bày tiệc Văn hỉ": triều đình trọng đãi người đỗ đạt hết mực.',
     'Lịch sử | Những tấm bia tiến sĩ ở Văn Miếu có ý nghĩa như "tháp Nhạn" của người Việt, ghi danh người tài cho muôn đời.']);

  E('Long hổ', '龍虎榜', DC, 'Danh từ', 'Bảng rồng hổ – bảng ghi tên những người đỗ tiến sĩ; chỉ người đỗ đạt cao.',
    'Đời Đường, khoa thi năm 792 có nhiều người tài cùng đỗ (Hàn Dũ, Âu Dương Chiêm…), người đương thời gọi là "Long hổ bảng". Về sau, "danh hiệu Long hổ" chỉ danh hiệu tiến sĩ.',
    ['hien-tai-nguyen-khi-quoc-gia'],
    ['Văn chương | Được "ban danh hiệu Long hổ" là vinh dự lớn nhất của nho sĩ xưa.',
     'Báo chí | Năm nay, nhiều học sinh của tỉnh có tên trên "bảng rồng hổ" của kỳ thi học sinh giỏi quốc gia.']);

  E('Tiệc Văn hỉ', '聞喜宴', DC, 'Danh từ', 'Tiệc vua ban để mừng các tân tiến sĩ.',
    'Các triều Đường, Tống có lệ ban "Văn hỉ yến" (tiệc nghe tin mừng) cho những người mới thi đỗ.',
    ['hien-tai-nguyen-khi-quoc-gia'],
    ['Văn chương | Thân Nhân Trung kể các vinh dự dành cho người đỗ đạt: được nêu tên, ban danh hiệu, bày tiệc Văn hỉ.',
     'Đời sống | Gia đình mở một "tiệc Văn hỉ" nho nhỏ mừng con thi đỗ vào trường đại học mơ ước.']);

  E('Phong Đô', '酆都', DT, 'Danh từ riêng', 'Theo tín ngưỡng dân gian Trung Hoa, nơi có cung điện của Diêm Vương, xét xử linh hồn người chết.',
    'Tương truyền ở Phong Đô (Tứ Xuyên) có "quỷ thành"; trong truyện cổ, ngục Phong Đô là nơi giam giữ hồn kẻ có tội.',
    ['tan-vien-tu-phan-su-luc'],
    ['Văn chương | Bị bắt xuống Phong Đô, Ngô Tử Văn vẫn cứng cỏi đối chất, không hề run sợ.',
     'Học tập | Muốn hiểu truyện truyền kỳ, cần biết các địa danh của cõi âm trong quan niệm dân gian như Phong Đô, Cửu U.']);

  E('Cố Thiệu', '顧邵', DT, 'Danh từ riêng', 'Người nước Ngô thời Tam Quốc, làm Thái thú quận Dự Chương, nổi tiếng vì phá bỏ các đền thờ dâm tà.',
    'Cố Thiệu dẹp các đền thờ không chính đáng, kể cả đền thờ Lư Sơn; tương truyền thần Lư Sơn hiện lên đòi lại đền, ông vẫn không chịu.',
    ['tan-vien-tu-phan-su-luc'],
    ['Văn chương | Hành động đốt đền tà của Ngô Tử Văn khiến người đọc liên tưởng đến Cố Thiệu thời Tam Quốc.',
     'Nghị luận | Cần có những người dám dẹp bỏ hủ tục mê tín như Cố Thiệu, nhưng phải dựa trên lẽ phải và pháp luật.']);

  E('Tinh Vệ', '精衛', DT, 'Danh từ riêng', 'Loài chim thần thoại ngày ngày ngậm đá lấp biển; tượng trưng cho ý chí bền bỉ và mối hận khôn nguôi.',
    'Theo Sơn hải kinh, con gái nhỏ của Viêm Đế đi chơi biển Đông bị chết đuối, hóa thành chim Tinh Vệ, ngày ngày ngậm đá, cành cây ở núi Tây đem lấp biển Đông.',
    ['hai-khau-linh-tu'],
    ['Văn chương | Đoàn Thị Điểm gợi "hồn Tinh Vệ" để nói nỗi oan và tấm lòng không nguôi của Bích Châu.',
     'Nghị luận | Tinh thần "Tinh Vệ lấp biển" nhắc ta rằng việc lớn đến đâu cũng làm được nếu bền bỉ từng ngày.']);

  E('Khuất Nguyên', '屈原', DT, 'Danh từ riêng', 'Nhà thơ, đại thần trung nghĩa nước Sở thời Chiến Quốc, tác giả Li tao; biểu tượng của người trung thần bị ruồng bỏ.',
    'Khuất Nguyên hết lòng can gián vua Sở nhưng bị gièm pha, bị đày; ông viết Li tao bày tỏ nỗi u uất rồi ôm đá gieo mình xuống sông Mịch La.',
    ['hai-khau-linh-tu'],
    ['Văn chương | Như Khuất Nguyên, Bích Châu dâng lời can gián mà không được vua nghe theo.',
     'Văn hóa | Tết Đoan ngọ ở Trung Quốc gắn với tích tưởng nhớ Khuất Nguyên, người trung thần gieo mình xuống sông Mịch La.'],
    { alias: ['Li tao', 'Ly tao'] });

  E('Tào Nga', '曹娥', DT, 'Danh từ riêng', 'Người con gái hiếu thảo đời Đông Hán; tượng trưng cho lòng hiếu và sự hi sinh.',
    'Cha Tào Nga chết đuối, không tìm được xác; nàng mới mười bốn tuổi, khóc dọc bờ sông nhiều ngày rồi gieo mình xuống nước. Tương truyền mấy ngày sau xác nàng ôm xác cha nổi lên.',
    ['hai-khau-linh-tu'],
    ['Văn chương | Truyện nhắc đến Tào Nga để ca ngợi những người phụ nữ dám hi sinh vì nghĩa lớn.',
     'Học tập | Tích Tào Nga thường được kể trong các bài học về đạo hiếu của người xưa.']);

  E('Ngu Cơ', '虞姬', DT, 'Danh từ riêng', 'Người thiếp yêu của Hạng Vũ, đã tự vẫn ở Cai Hạ; tượng trưng cho người phụ nữ chung tình, chết theo nghĩa.',
    'Hạng Vũ bị quân Hán vây ở Cai Hạ, đêm nghe bốn bề hát giọng Sở ("tứ diện Sở ca"), biết thế đã cùng; Ngu Cơ múa kiếm rồi tự vẫn để Hạng Vũ không còn vướng bận.',
    ['hai-khau-linh-tu'],
    ['Văn chương | Hình ảnh "Cai trướng ngậm oan" gợi lại cái chết của Ngu Cơ dưới trướng Hạng Vũ.',
     'Nghệ thuật | Vở kinh kịch "Bá vương biệt Cơ" dựng lại cảnh Ngu Cơ từ biệt Hạng Vũ ở Cai Hạ.'],
    { alias: ['Cai Hạ', 'Cai trướng'] });

  E('Mã Ngôi', '馬嵬', DT, 'Danh từ riêng', 'Dốc Mã Ngôi, nơi Dương Quý Phi bị buộc phải chết; chỉ bi kịch người đẹp bị đổ lỗi cho vận nước.',
    'Năm 756, loạn An Lộc Sơn, Đường Minh Hoàng chạy vào đất Thục; đến Mã Ngôi, quân lính đòi giết anh em họ Dương, vua đành ban cho Dương Quý Phi thắt cổ.',
    ['hai-khau-linh-tu'],
    ['Văn chương | Nhắc tích Mã Ngôi, Đoàn Thị Điểm nói đến những người đẹp phải chết oan vì thời thế.',
     'Lịch sử | Biến cố Mã Ngôi năm 756 là một bước ngoặt bi thảm của nhà Đường.']);

  E('Kê minh thập sách', '雞鳴十策', DT, 'Cụm danh từ', 'Mười điều can gián mà Bích Châu dâng vua Trần Duệ Tông trong truyện Hải khẩu linh từ.',
    'Tên bài biểu gợi bài "Kê minh" (Gà gáy) trong Kinh Thi: người vợ hiền nhắc chồng dậy sớm lo việc nước. Bích Châu dùng tên ấy để tỏ tấm lòng can gián của mình.',
    ['hai-khau-linh-tu'],
    ['Văn chương | Qua "Kê minh thập sách", Bích Châu hiện lên là người phụ nữ có tầm nhìn và lòng trung nghĩa.',
     'Học tập | So sánh "Kê minh thập sách" với lời can gián của Khuất Nguyên để thấy hình mẫu bề tôi trung trực trong văn học xưa.'],
    { alias: ['Kê minh'] });

  E('Keo loan', '鸞膠', DT, 'Danh từ', 'Thứ keo quý nối được dây đàn, dây cung đã đứt; chỉ việc nối lại tình duyên.',
    'Tương truyền keo nấu từ máu (hoặc mỏ) chim loan, nối dây cung, dây đàn đứt rất bền. Người xưa gọi việc lấy vợ kế là "tục huyền" (nối dây đàn), nên keo loan gắn với chuyện nối duyên.',
    ['trao-duyen'],
    ['Văn chương | "Keo loan chắp mối tơ thừa mặc em": Kiều nhờ Thúy Vân nối lại mối tình dang dở với Kim Trọng.',
     'Đời sống | Bà ngoại bảo: "Con cháu hòa thuận chính là thứ keo loan gắn kết cả gia đình."']);

  E('Chim bằng', '鵬', DT, 'Danh từ', 'Loài chim khổng lồ trong sách Trang Tử; tượng trưng cho chí lớn, khát vọng vẫy vùng.',
    'Sách Trang Tử (thiên Tiêu dao du) kể: cá Côn ở biển Bắc hóa thành chim Bằng, lưng dài không biết mấy nghìn dặm, cánh như mây rủ ngang trời, cưỡi gió bay chín vạn dặm về biển Nam.',
    ['chi-khi-anh-hung'],
    ['Văn chương | "Gió mây bằng đã đến kì dặm khơi": Từ Hải như chim bằng cất cánh bay xa muôn dặm.',
     'Trang trọng | Lời chúc tốt nghiệp: "Chúc em như cánh chim bằng, vững vàng bay tới những chân trời mới."'],
    { alias: ['mây bằng', 'Bằng'] });

  E('Nếm mật nằm gai', '臥薪嘗膽', DT, 'Thành ngữ', 'Chịu đựng gian khổ, tự rèn luyện để chờ thời báo thù, làm việc lớn.',
    'Vua Câu Tiễn nước Việt thời Xuân Thu thua nước Ngô, phải sang làm tôi Ngô Phù Sai. Được về nước, ông nằm trên củi gai, nếm mật đắng để không quên nhục, cuối cùng diệt được nước Ngô.',
    ['binh-ngo-dai-cao'],
    ['Văn chương | "Nếm mật nằm gai, há phải một hai sớm tối": Lê Lợi chịu bao gian khổ trong những năm đầu khởi nghĩa.',
     'Đời sống | Anh ấy "nếm mật nằm gai" suốt ba năm, vừa đi làm vừa ôn thi, cuối cùng đã đỗ đại học.',
     'Nghị luận | Tinh thần "nếm mật nằm gai" là sức mạnh giúp một dân tộc nhỏ chiến thắng những kẻ thù lớn.'],
    { nguonGoc: 'Việt hóa từ thành ngữ Hán "ngọa tân thường đảm"' });

  E('Dựng cần trúc', '揭竿為旗', DT, 'Cụm động từ', 'Giơ gậy tre làm cờ; chỉ cuộc khởi nghĩa của dân nghèo khi lực lượng ban đầu còn ít ỏi.',
    'Bài Quá Tần luận của Giả Nghị (đời Hán) tả cuộc khởi nghĩa của Trần Thắng chống nhà Tần: "chặt cây làm binh khí, giơ gậy làm cờ" (trảm mộc vi binh, yết can vi kì).',
    ['binh-ngo-dai-cao'],
    ['Văn chương | "Nhân dân bốn cõi một nhà, dựng cần trúc ngọn cờ phấp phới": nghĩa quân Lam Sơn vốn xuất thân từ dân nghèo.',
     'Lịch sử | Từ những ngày "dựng cần trúc" ở núi rừng Lam Sơn, nghĩa quân đã lớn mạnh thành đội quân đánh đuổi giặc Minh.']);

  E('Hòa nước sông chén rượu ngọt ngào', '投醪饗士', DT, 'Thành ngữ', 'Đổ rượu xuống sông cho cả quân cùng uống; chỉ tướng soái đồng cam cộng khổ với binh sĩ.',
    'Binh thư Tam lược kể: một vị tướng giỏi được dâng một bầu rượu, liền sai đổ xuống sông để cùng quân sĩ uống chung dòng nước; rượu chẳng thấm vào đâu nhưng quân sĩ cảm động, sẵn sàng liều chết.',
    ['binh-ngo-dai-cao'],
    ['Văn chương | "Tướng sĩ một lòng phụ tử, hòa nước sông chén rượu ngọt ngào": tướng và quân Lam Sơn gắn bó như cha con.',
     'Nghị luận | Người lãnh đạo biết "hòa nước sông chén rượu" với cấp dưới sẽ có được sự gắn bó thật lòng của tập thể.']);

  E('Dành phía tả', '虛左', DT, 'Cụm động từ', 'Để trống chỗ bên trái – chỗ tôn quý – để đón người hiền; chỉ lòng trọng dụng hiền tài.',
    'Thời Chiến Quốc, Tín Lăng Quân nước Ngụy nghe tiếng ẩn sĩ Hầu Doanh, tự đánh xe đi đón và để trống chỗ bên trái trên xe dành cho ông.',
    ['binh-ngo-dai-cao'],
    ['Văn chương | "Cỗ xe cầu hiền, thường chăm chăm còn dành phía tả": Lê Lợi luôn khao khát tìm người tài.',
     'Trang trọng | Công ty luôn "dành phía tả" cho những người trẻ có năng lực và hoài bão.']);

  E('Hồng nhan bạc mệnh', '紅顏薄命', DC, 'Thành ngữ', 'Người con gái đẹp thường gặp số phận bất hạnh.',
    'Quan niệm "hồng nhan bạc mệnh", "tài hoa bạc mệnh" phổ biến trong văn chương trung đại phương Đông, thể hiện nỗi xót thương với người phụ nữ tài sắc.',
    ['hai-khau-linh-tu', 'doc-tieu-thanh-ki', 'trao-duyen', 'dieu-la-thanh-ca-gia'],
    ['Văn chương | Từ Tiểu Thanh đến Thúy Kiều, Nguyễn Du luôn day dứt về kiếp "hồng nhan bạc mệnh".',
     'Nghị luận | Quan niệm "hồng nhan bạc mệnh" phản ánh một xã hội đã không bảo vệ được người phụ nữ tài sắc.']);

  E('Ngậm vành kết cỏ', '銜環結草', DT, 'Thành ngữ', 'Báo đáp ân nghĩa, dù chết cũng không quên.',
    '"Kết cỏ": theo Tả truyện, Ngụy Khỏa không để người thiếp của cha bị chôn theo; về sau hồn cha người thiếp kết cỏ làm vướng chân ngựa tướng địch, giúp Ngụy Khỏa thắng trận. "Ngậm vành": Dương Bảo đời Hán cứu một con chim sẻ vàng, đêm ấy có đồng tử áo vàng ngậm vòng ngọc đến tạ ơn.',
    ['hai-khau-linh-tu'],
    ['Văn chương | Bích Châu nguyện "ngậm vành" đền đáp ơn vua dù đã ở cõi khác.',
     'Giao tiếp | Ơn cứu mạng của bác sĩ, gia đình tôi xin "ngậm vành kết cỏ", ghi nhớ suốt đời.'],
    { alias: ['Ngậm vành', 'Kết cỏ', 'Ngậm vành đáp tạ'] });

  E('Da ngựa bọc thây', '馬革裹屍', DT, 'Thành ngữ', 'Chết nơi chiến trường, lấy da ngựa bọc xác; chỉ chí khí sẵn sàng hi sinh vì nước.',
    'Hậu Hán thư chép lời một viên tướng đời Hán: làm trai nên chết ở nơi biên ải, lấy da ngựa bọc thây đem về chôn.',
    ['van-te-nghia-si-can-giuoc'],
    ['Văn chương | "Một chắc sa trường rằng chữ hạnh, nào hay da ngựa bọc thây": người nghĩa sĩ ra trận đã sẵn sàng hi sinh.',
     'Lịch sử | Biết bao chiến sĩ đã "da ngựa bọc thây" nơi biên cương để giữ từng tấc đất của Tổ quốc.']);

  E('Tiếng phong hạc', '風聲鶴唳', DT, 'Thành ngữ', 'Tiếng gió thổi, tiếng hạc kêu; chỉ tin tức chiến tranh và tâm trạng hoảng hốt, phập phồng lo sợ.',
    'Theo Tấn thư, quân Tiền Tần thua trận Phì Thủy, tàn quân chạy trốn, nghe tiếng gió thổi, tiếng hạc kêu cũng tưởng quân Tấn đuổi tới.',
    ['van-te-nghia-si-can-giuoc'],
    ['Văn chương | "Tiếng phong hạc phập phồng hơn mươi tháng": người nông dân Cần Giuộc sống trong lo âu khi nghe tin giặc đến.',
     'Báo chí | Thị trường chao đảo chỉ vì vài "tiếng phong hạc" về khủng hoảng, chưa hề có căn cứ.']);

  E('Chém rắn đuổi hươu', '斬蛇逐鹿', DT, 'Thành ngữ', 'Dấy binh tranh giành thiên hạ; trong Văn tế nghĩa sĩ Cần Giuộc chỉ kẻ xâm lược đến cướp nước.',
    '"Chém rắn": theo Sử kí, Lưu Bang lúc khởi nghĩa chém con rắn trắng chắn đường. "Đuổi hươu": nhà Tần mất "con hươu" (ngôi báu), thiên hạ tranh nhau đuổi bắt.',
    ['van-te-nghia-si-can-giuoc'],
    ['Văn chương | "Một mối xa thư đồ sộ, há để ai chém rắn đuổi hươu": đất nước thống nhất, không thể để giặc ngoài đến tranh cướp.',
     'Lịch sử | Cuối đời Tần, các thế lực "chém rắn đuổi hươu", tranh nhau giành thiên hạ.']);

  E('Tái ông thất mã', '塞翁失馬', DT, 'Thành ngữ', 'Ông già ở biên ải mất ngựa; chỉ chuyện được – mất, họa – phúc khó lường, nên bình thản trước mọi biến cố.',
    'Sách Hoài Nam Tử kể: ông già ở cửa ải mất ngựa, ít lâu sau ngựa quay về dẫn theo một con ngựa tốt; con trai cưỡi ngựa ngã què chân, nhờ đó không phải đi lính, giữ được mạng sống.',
    ['bai-ca-ngat-nguong'],
    ['Văn chương | "Được mất dương dương người tái thượng": Nguyễn Công Trứ coi chuyện được mất bình thản như ông già ở biên ải.',
     'Đời sống | Trượt học bổng năm nay chưa chắc đã là chuyện xấu – "tái ông thất mã", biết đâu lại là cơ hội khác.'],
    { alias: ['người tái thượng', 'tái thượng'] });

  E('Trái, Nhạc, Hàn, Phú', '', DT, 'Danh từ riêng', 'Trái Tuân (danh tướng đời Đông Hán), Nhạc Phi (danh tướng đời Tống), Hàn Kỳ và Phú Bật (danh thần đời Tống) – những bậc công thần nổi tiếng.',
    'Nguyễn Công Trứ tự xếp mình: nếu chưa bằng các danh tướng Trái, Nhạc thì cũng vào hàng danh thần Hàn, Phú – ý khẳng định tài năng và công trạng.',
    ['bai-ca-ngat-nguong'],
    ['Văn chương | "Chẳng Trái, Nhạc cũng vào phường Hàn, Phú": Nguyễn Công Trứ tự tin vào tài năng và công trạng của mình.',
     'Học tập | Biết Trái, Nhạc, Hàn, Phú là ai mới hiểu hết vẻ tự hào, ngông nghênh trong câu thơ.'],
    { alias: ['Trái', 'Nhạc', 'Hàn', 'Phú'] });

  E('Đông lân', '東鄰', DT, 'Danh từ', 'Nhà láng giềng phía đông – nơi có người con gái đẹp; chỉ cô gái đẹp nhà bên.',
    'Tống Ngọc (thời Chiến Quốc) trong bài Đăng Đồ Tử hiếu sắc phú tả cô gái nhà phía đông đẹp nhất đời, trèo tường nhìn ông suốt ba năm.',
    ['mong-dac-thai-lien'],
    ['Văn chương | "Nãi ước đông lân nữ": người hái sen hẹn cô gái láng giềng phía đông cùng đi.',
     'Học tập | Hiểu điển "đông lân", ta thấy cô gái trong thơ Nguyễn Du được ngầm khen là người đẹp.'],
    { alias: ['đông lân nữ', 'Cô hàng xóm'] });

  E('Liễu Kỳ Khanh', '柳耆卿', DT, 'Danh từ riêng', 'Tức Liễu Vĩnh (987? – 1053?), nhà thơ đời Tống, hay lui tới chốn ca lâu, được các ca nữ yêu mến.',
    'Tương truyền khi Liễu Vĩnh chết trong cảnh nghèo, các ca nữ góp tiền chôn cất và hằng năm đến viếng mộ.',
    ['dieu-la-thanh-ca-gia'],
    ['Văn chương | Nguyễn Du tưởng tượng người ca nữ về chín suối làm bạn với Liễu Kỳ Khanh – người cũng chỉ được ca nữ thấu hiểu.',
     'Học tập | Biết tích Liễu Kỳ Khanh mới hiểu hết nỗi xót xa trong câu kết bài Điếu La Thành ca giả.']);

  E('Cùng đồ', '窮途', DT, 'Danh từ', 'Đường cùng; chỉ tình cảnh bế tắc, không lối thoát.',
    'Tấn thư chép: Nguyễn Tịch thường một mình đánh xe đi, đến chỗ hết đường thì khóc rồi quay về.',
    ['sa-hanh-doan-ca'],
    ['Văn chương | "Thính ngã nhất xướng cùng đồ ca": Cao Bá Quát hát khúc ca đường cùng về con đường danh lợi.',
     'Đời sống | Đừng vội nghĩ mình đã đến "cùng đồ"; luôn có lối ra nếu ta bình tĩnh tìm kiếm.'],
    { alias: ['cùng đồ ca'] });

  /* ============================ ĐIỂN CỐ ============================ */
  E('Bĩ cực thái lai', '否極泰來', DC, 'Thành ngữ', 'Vận xấu đến tột cùng thì vận tốt sẽ đến.',
    'Bĩ và Thái là hai quẻ trong Kinh Dịch: quẻ Bĩ chỉ sự bế tắc, quẻ Thái chỉ sự hanh thông. Theo lẽ biến đổi của trời đất, hết Bĩ thì đến Thái.',
    ['binh-ngo-dai-cao', 'hai-khau-linh-tu'],
    ['Văn chương | "Kiền khôn bĩ rồi lại thái": Nguyễn Trãi khẳng định vận nước đã chuyển sang thời thịnh trị.',
     'Đời sống | Sau mấy năm làm ăn thua lỗ, năm nay cửa hàng của bác tôi đông khách trở lại, đúng là bĩ cực thái lai.',
     'Nghị luận | Lẽ "bĩ cực thái lai" không có nghĩa là ngồi chờ may mắn mà là tin tưởng và nỗ lực vượt qua khó khăn.'],
    { alias: ['bĩ rồi lại thái'] });

  E('Kiền khôn', '乾坤', DC, 'Danh từ', 'Trời đất (Kiền, còn đọc là Càn: trời; Khôn: đất).',
    'Trong Kinh Dịch, quẻ Càn (Kiền) tượng trưng cho trời, khí dương; quẻ Khôn tượng trưng cho đất, khí âm. "Càn khôn" chỉ trời đất, vũ trụ.',
    ['binh-ngo-dai-cao'],
    ['Văn chương | "Kiền khôn bĩ rồi lại thái, nhật nguyệt hối rồi lại minh": trời đất đã chuyển vận, đất nước bước vào thời sáng sủa.',
     'Giao tiếp | Cậu ấy tự tin đến mức nghĩ mình có thể "xoay chuyển càn khôn".'],
    { alias: ['càn khôn'] });

  E('Điếu phạt', '弔伐', DC, 'Động từ', 'Thương dân (điếu) và đánh kẻ có tội (phạt); chỉ cuộc chiến tranh chính nghĩa vì dân.',
    'Sách Mạnh Tử khen vua Thang, vua Vũ "giết kẻ bạo chúa mà thương xót dân" (tru kỳ quân nhi điếu kỳ dân); từ đó có thành ngữ "điếu dân phạt tội".',
    ['binh-ngo-dai-cao'],
    ['Văn chương | "Quân điếu phạt trước lo trừ bạo": cuộc khởi nghĩa Lam Sơn là cuộc chiến vì dân, diệt kẻ tàn bạo.',
     'Nghị luận | Một cuộc chiến chỉ thật sự chính nghĩa khi mang tinh thần "điếu phạt": bảo vệ người dân, trừng trị kẻ gây tội ác.']);

  E('Trúc Nam Sơn, nước Đông Hải', '罄南山之竹，決東海之波', DC, 'Thành ngữ', 'Hết trúc núi Nam Sơn cũng không ghi hết tội, tháo nước biển Đông cũng không rửa sạch nhơ; chỉ tội ác chồng chất không kể xiết.',
    'Cựu Đường thư chép bài hịch của Lý Mật kể tội Tùy Dạng Đế: "Khánh Nam Sơn chi trúc, thư tội vô cùng; quyết Đông Hải chi ba, lưu ác nan tận". Người xưa viết chữ trên thẻ tre nên mới nói "hết trúc".',
    ['binh-ngo-dai-cao'],
    ['Văn chương | "Độc ác thay, trúc Nam Sơn không ghi hết tội; Dơ bẩn thay, nước Đông Hải không rửa sạch mùi."',
     'Báo chí | Tội ác của phát xít trong các trại tập trung thật như "trúc Nam Sơn không ghi hết tội".'],
    { alias: ['trúc Nam Sơn', 'nước Đông Hải', 'Nam Sơn', 'Đông Hải'] });

  E('Con đỏ', '赤子', DC, 'Danh từ', 'Đứa trẻ mới sinh còn đỏ hỏn; chỉ người dân lương thiện, được ví như con mà người cầm quyền phải nâng niu.',
    'Sách Thượng thư (Kinh Thư) dạy người trị dân phải "như bảo xích tử" (giữ dân như giữ con đỏ).',
    ['binh-ngo-dai-cao'],
    ['Văn chương | "Vùi con đỏ xuống dưới hầm tai vạ": giặc Minh tàn sát cả những người dân vô tội.',
     'Trang trọng | Người làm quan xưa được dạy phải thương dân "như giữ con đỏ".'],
    { nguonGoc: 'Việt hóa từ Hán ("xích tử")' });

  E('Hiếu sinh', '好生', DC, 'Danh từ', 'Đức yêu quý sự sống, không muốn giết hại.',
    'Kinh Thư có câu: "Hiếu sinh chi đức, hiệp vu dân tâm" (đức hiếu sinh hợp với lòng dân).',
    ['binh-ngo-dai-cao'],
    ['Văn chương | "Thần vũ chẳng giết hại, thể lòng trời ta mở đường hiếu sinh": nghĩa quân tha cho quân giặc đầu hàng được về nước.',
     'Nghị luận | Tinh thần hiếu sinh của Lê Lợi, Nguyễn Trãi thể hiện truyền thống nhân đạo của dân tộc Việt Nam.']);

  E('Nhung y', '戎衣', DC, 'Danh từ', 'Áo trận; "một cỗ nhung y chiến thắng" là chỉ một lần mặc áo trận mà dẹp yên thiên hạ.',
    'Kinh Thư (thiên Vũ Thành) chép: vua Vũ nhà Chu "nhất nhung y, thiên hạ đại định" (một lần mặc áo trận mà thiên hạ yên).',
    ['binh-ngo-dai-cao'],
    ['Văn chương | "Một cỗ nhung y chiến thắng, nên công oanh liệt ngàn năm."',
     'Lịch sử | Chỉ "một cỗ nhung y", vua Quang Trung đã quét sạch quân Thanh trong mấy ngày Tết Kỷ Dậu (1789).']);

  E('Duy tân', '維新', DC, 'Động từ', 'Đổi mới.',
    'Kinh Thi (bài Văn Vương): "Chu tuy cựu bang, kỳ mệnh duy tân" (nhà Chu tuy là nước cũ nhưng mệnh trời thì mới).',
    ['binh-ngo-dai-cao'],
    ['Văn chương | "Bốn phương biển cả thanh bình, ban chiếu duy tân khắp chốn": đất nước bước vào thời kì đổi mới.',
     'Lịch sử | Phong trào Duy tân đầu thế kỷ XX kêu gọi học chữ Quốc ngữ, mở mang dân trí.']);

  E('Mưu phạt tâm công', '謀伐心攻', DC, 'Thành ngữ', 'Đánh bằng mưu lược và đánh vào lòng người, không cần giao chiến mà địch vẫn khuất phục.',
    'Binh pháp Tôn Tử đề cao "phạt mưu" (đánh bằng mưu); người đời sau có câu "công tâm vi thượng" (đánh vào lòng người là hơn cả).',
    ['binh-ngo-dai-cao'],
    ['Văn chương | "Chẳng đánh mà người chịu khuất, ta đây mưu phạt, tâm công": nghĩa quân thắng bằng mưu và bằng lòng người.',
     'Nghị luận | Trong đàm phán, "mưu phạt tâm công" – hiểu và thuyết phục đối phương – thường hiệu quả hơn ép buộc.'],
    { alias: ['mưu phạt'] });

  E('Lược thao', '略韜', DC, 'Danh từ', 'Mưu lược dùng binh; gọi theo tên hai bộ binh thư Tam lược và Lục thao.',
    'Lục thao (tương truyền của Khương Tử Nha) và Tam lược (tương truyền của Hoàng Thạch Công) là hai bộ binh thư cổ nổi tiếng. Đảo lại thành "thao lược".',
    ['binh-ngo-dai-cao', 'bai-ca-ngat-nguong'],
    ['Văn chương | "Quên ăn vì giận, sách lược thao suy xét đã tinh": Lê Lợi miệt mài nghiên cứu binh pháp.',
     'Văn chương | "Gồm thao lược đã nên tay ngất ngưởng": Nguyễn Công Trứ tự hào mình có tài quân sự.',
     'Học tập | Muốn thành tướng giỏi, người xưa phải thông thạo thao lược; nay binh pháp cổ vẫn được nghiên cứu.'],
    { alias: ['thao lược'] });

  E('Quên ăn vì giận', '發憤忘食', DC, 'Thành ngữ', 'Vì căm giận (hoặc vì dốc lòng) mà quên cả ăn.',
    'Luận ngữ chép Khổng Tử tự nhận mình "phát phẫn vong thực" (dốc lòng đến quên ăn).',
    ['binh-ngo-dai-cao'],
    ['Văn chương | "Quên ăn vì giận": Lê Lợi căm thù giặc đến quên cả ăn uống.',
     'Đời sống | Mùa ôn thi, cậu ấy học "quên ăn quên ngủ" để đạt mục tiêu.'],
    { alias: ['Quên ăn'] });

  E('Thế chẻ tre', '勢如破竹', DC, 'Thành ngữ', 'Thế tiến công mạnh mẽ, đánh đâu thắng đó, như chẻ tre (trúc chẻ tro bay; lưỡi dao tung phá).',
    'Tấn thư (truyện Đỗ Dự): "Binh uy đã mạnh, ví như chẻ tre, chẻ vài đốt đầu thì các đốt sau cứ theo lưỡi dao mà tự tách ra" (nghênh nhận nhi giải).',
    ['binh-ngo-dai-cao'],
    ['Văn chương | "Miền Trà Lân trúc chẻ tro bay": quân Lam Sơn tiến như chẻ tre, giặc tan như tro bay.',
     'Văn chương | "Thuận đà ta đưa lưỡi dao tung phá": chỉ cần thuận thế, quân giặc tự tan vỡ.',
     'Báo chí | Đội tuyển thắng như chẻ tre ở vòng bảng, ghi liền mười bàn sau ba trận.'],
    { alias: ['trúc chẻ tro bay', 'lưỡi dao tung phá'] });

  E('Thông tổ kiến phá toang đê vỡ', '', DC, 'Thành ngữ', 'Một chỗ hổng nhỏ như tổ kiến cũng làm vỡ con đê lớn; ở đây chỉ thế tiến công khiến phòng tuyến địch sụp đổ.',
    'Sách Hàn Phi Tử: "Đê nghìn trượng vỡ vì tổ kiến" (thiên trượng chi đê, dĩ lâu nghĩ chi huyệt hội).',
    ['binh-ngo-dai-cao'],
    ['Văn chương | "Thông tổ kiến phá toang đê vỡ": chỗ yếu của giặc bị đánh thủng, cả phòng tuyến sụp đổ.',
     'Nghị luận | Một sai phạm nhỏ không được sửa có thể như "tổ kiến làm vỡ đê", gây hậu quả khôn lường.']);

  E('Kình ngạc', '鯨鰐', DC, 'Danh từ', 'Cá kình (cá voi) và cá sấu – loài thủy quái hung dữ; chỉ giặc xâm lược tàn bạo.',
    'Trong văn chương trung đại, "kình ngạc" thường dùng để chỉ kẻ thù hung bạo; "chém kình", "đoạn kình" là diệt giặc.',
    ['binh-ngo-dai-cao', 'bach-dang-hai-khau', 'van-te-nghia-si-can-giuoc'],
    ['Văn chương | "Đánh một trận, sạch không kình ngạc": quân giặc hung dữ như cá kình, cá sấu bị quét sạch.',
     'Văn chương | "Phen này xin ra sức đoạn kình": người nghĩa sĩ Cần Giuộc quyết diệt giặc.',
     'Lịch sử | Ông cha ta đã nhiều lần "chém kình diệt ngạc" trên sông Bạch Đằng, đánh tan giặc phương Bắc.'],
    { alias: ['ngạc đoạn kình khoa', 'đoạn kình'] });

  E('Quan hà bách nhị', '關河百二', DC, 'Thành ngữ', 'Núi sông hiểm yếu, hai người giữ có thể địch được trăm người.',
    'Sử kí chép: đất Tần có núi sông hiểm trở, hai vạn quân giữ được trăm vạn quân ("bách nhị Tần quan").',
    ['bach-dang-hai-khau'],
    ['Văn chương | "Quan hà bách nhị do thiên thiết, / Hào kiệt công danh thử địa tằng": địa thế hiểm do trời đặt, nhưng làm nên chiến thắng là con người.',
     'Lịch sử | Ải Chi Lăng được người xưa ví là nơi "quan hà bách nhị", một người giữ ải, trăm người khó qua.'],
    { alias: ['Núi sông hiểm yếu'] });

  E('Thiên nan vấn', '天難問', DC, 'Thành ngữ', 'Khó mà hỏi trời; chỉ nỗi bất công, oan trái không có lời giải đáp.',
    'Lấy ý từ bài Thiên vấn (Hỏi trời) của Khuất Nguyên, đặt hàng loạt câu hỏi về lẽ trời đất mà không ai trả lời được.',
    ['doc-tieu-thanh-ki'],
    ['Văn chương | "Cổ kim hận sự thiên nan vấn": những mối hận xưa nay của người tài hoa, khó mà hỏi trời được.',
     'Đời sống | Có những nỗi đau "thiên nan vấn", ta chỉ có thể sẻ chia và đứng bên cạnh người trong cuộc.']);

  E('Trúc mai', '竹梅', DC, 'Danh từ', 'Cây trúc và cây mai thường trồng bên nhau; chỉ tình nghĩa gắn bó thủy chung (tình bạn, tình lứa đôi).',
    'Trúc và mai tượng trưng cho người quân tử thanh cao, cho tình bạn bền chặt; thành ngữ "thanh mai trúc mã" (từ thơ Lý Bạch) chỉ đôi trẻ thân thiết từ nhỏ, sau thành tình vợ chồng.',
    ['trao-duyen'],
    ['Văn chương | "Nát thân bồ liễu, đền nghì trúc mai": dù tan nát thân mình, Kiều vẫn nguyện đền đáp tình nghĩa với Kim Trọng.',
     'Đời sống | Hai cụ đã sống với nhau hơn năm mươi năm, tình nghĩa trúc mai vẫn vẹn nguyên.'],
    { alias: ['nghì trúc mai'] });

  E('Bồ liễu', '蒲柳', DC, 'Danh từ', 'Cây bồ, cây liễu mềm yếu, rụng lá sớm; chỉ thân phận người phụ nữ yếu đuối.',
    'Sách Thế thuyết tân ngữ chép: Cố Duyệt tóc bạc sớm, tự ví dáng mình như cây bồ liễu, mới sang thu đã rụng lá. Về sau "bồ liễu" chỉ thân thể yếu ớt, thường dùng cho người phụ nữ.',
    ['trao-duyen', 'hai-khau-linh-tu'],
    ['Văn chương | "Nát thân bồ liễu": Kiều nói thân phận mong manh của mình trước sóng gió cuộc đời.',
     'Nghị luận | Người phụ nữ hôm nay không còn là "thân bồ liễu" yếu đuối mà là chủ nhân của cuộc đời mình.'],
    { alias: ['thân bồ liễu', 'Tiếc thân bồ liễu'] });

  E('Dạ đài', '夜臺', DC, 'Danh từ', 'Nơi tối tăm như đêm dài, tức cõi âm, mồ mả.',
    'Người xưa gọi mộ phần là "dạ đài" vì người chết nằm trong bóng tối của một đêm dài không có sáng.',
    ['trao-duyen'],
    ['Văn chương | "Dạ đài cách mặt khuất lời": Kiều nghĩ mình như người đã chết, không còn được gặp Kim Trọng.',
     'Học tập | Chữ "dạ đài" (đài đêm) cho thấy người xưa hình dung cõi chết như một đêm tối không có ngày mai.']);

  E('Chín suối', '九泉', DC, 'Danh từ', 'Cõi âm, nơi người chết về.',
    'Người xưa cho rằng dưới đất có chín tầng suối vàng (cửu tuyền, hoàng tuyền), là nơi linh hồn người chết trú ngụ.',
    ['trao-duyen', 'hai-khau-linh-tu', 'dieu-la-thanh-ca-gia'],
    ['Văn chương | "Ngậm cười chín suối hãy còn thơm lây": dù chết, Kiều vẫn được yên lòng nhờ em thay mình trả nghĩa.',
     'Đời sống | Ông nội dặn con cháu sống tử tế để ông bà nơi chín suối được yên lòng.'],
    { alias: ['cửu tuyền', 'Ngậm cười nơi chín suối'], nguonGoc: 'Việt hóa từ Hán ("cửu tuyền")' });

  E('Trâm gãy gương tan', '', DC, 'Thành ngữ', 'Trâm gãy, gương vỡ; chỉ tình duyên tan vỡ.',
    'Trâm cài tóc và gương soi là kỉ vật của đôi lứa. Tích "gương vỡ lại lành": vợ chồng Từ Đức Ngôn bẻ đôi chiếc gương làm tin khi loạn lạc, về sau nhờ nửa gương mà tìm lại được nhau. Có bản chép "trâm gãy hương tàn", "trâm gãy bình tan".',
    ['trao-duyen'],
    ['Văn chương | "Bây giờ trâm gãy gương tan": mối tình Kim – Kiều đã tan vỡ, không thể hàn gắn.',
     'Đời sống | Sau bao năm "trâm gãy gương tan", hai người lại tìm về với nhau, đúng là gương vỡ lại lành.'],
    { alias: ['trâm gãy hương tàn', 'Trâm gãy hương tan'] });

  E('Nước chảy hoa trôi', '', DC, 'Thành ngữ', 'Hoa trôi theo dòng nước; chỉ thân phận người phụ nữ trôi dạt, lỡ làng.',
    'Hình ảnh ước lệ quen thuộc trong thơ cổ ("lưu thủy lạc hoa" – nước chảy, hoa rơi).',
    ['trao-duyen'],
    ['Văn chương | "Đã đành nước chảy hoa trôi lỡ làng": Kiều đành chấp nhận số phận trôi dạt của mình.',
     'Nghị luận | Không ai muốn cuộc đời mình "nước chảy hoa trôi"; mỗi người cần tự làm chủ số phận.']);

  E('Bể dâu', '桑海', DC, 'Danh từ', 'Bãi dâu biến thành biển xanh (thương hải tang điền); chỉ những đổi thay lớn lao, dữ dội của cuộc đời.',
    'Sách Thần tiên truyện (Cát Hồng) kể: tiên nữ Ma Cô nói mình đã ba lần thấy biển Đông biến thành ruộng dâu.',
    ['trao-duyen', 'huong-son-phong-canh-ca'],
    ['Văn chương | "Cơ trời dâu bể đa đoan": Thúy Vân thương chị gặp cơn biến cố bất ngờ.',
     'Văn chương | "Khách tang hải giật mình trong giấc mộng": người khách từng trải bao cuộc bể dâu bừng tỉnh trước cảnh chùa Hương.',
     'Đời sống | Ông bà đã đi qua bao cuộc bể dâu mà vẫn giữ được nếp nhà hiền hòa.'],
    { alias: ['dâu bể', 'tang hải', 'khách tang hải'] });

  E('Nghi gia', '宜家', DC, 'Động từ', 'Thành vợ thành chồng, êm ấm trong gia đình.',
    'Kinh Thi, bài Đào yêu: "Chi tử vu quy, nghi kỳ gia thất" (cô ấy về nhà chồng, hợp với cửa nhà).',
    ['chi-khi-anh-hung'],
    ['Văn chương | "Bao giờ mười vạn tinh binh… Làm cho rõ mặt phi thường, Bấy giờ ta sẽ rước nàng nghi gia."',
     'Trang trọng | Thiệp cưới ghi lời chúc đôi bạn trẻ "nghi gia nghi thất", trăm năm hạnh phúc.']);

  E('Chữ tòng', '從', DC, 'Danh từ', '"Tòng" là theo; chỉ lễ giáo "tam tòng" buộc người phụ nữ phải theo cha, theo chồng, theo con.',
    'Lễ giáo phong kiến quy định "tam tòng": tại gia tòng phụ (ở nhà theo cha), xuất giá tòng phu (lấy chồng theo chồng), phu tử tòng tử (chồng chết theo con).',
    ['chi-khi-anh-hung'],
    ['Văn chương | "Nàng rằng: Phận gái chữ tòng, / Chàng đi thiếp cũng một lòng xin đi."',
     'Nghị luận | Quan niệm "tam tòng" đã lỗi thời; người phụ nữ hôm nay bình đẳng với nam giới trong gia đình và xã hội.'],
    { alias: ['tam tòng'] });

  E('Vào lồng', '', DC, 'Cụm động từ', 'Ra làm quan, bị ràng buộc như chim vào lồng.',
    'Hình ảnh quen thuộc trong thơ văn nhà Nho, đối lập cảnh tự do của người ở ẩn với sự gò bó chốn quan trường.',
    ['bai-ca-ngat-nguong'],
    ['Văn chương | "Ông Hy Văn tài bộ đã vào lồng": Nguyễn Công Trứ tự nhận việc làm quan là tự trói buộc mình.',
     'Đời sống | Nhiều bạn trẻ thấy công việc văn phòng như "vào lồng" nên chọn làm nghề tự do.']);

  E('Ngọn đông phong', '東風', DC, 'Danh từ', 'Gió xuân thoảng qua; chỉ thái độ dửng dưng, không bận lòng trước lời khen chê.',
    'Thơ Lý Bạch có ý "như gió đông thổi qua tai ngựa" (mã nhĩ đông phong) – nghe mà không để vào lòng.',
    ['bai-ca-ngat-nguong'],
    ['Văn chương | "Khen chê phơi phới ngọn đông phong": lời khen chê của người đời chỉ như gió xuân thoảng qua tai.',
     'Đời sống | Trước những bình luận ác ý trên mạng, cô ấy coi như "ngọn đông phong" thổi qua, chẳng bận lòng.'],
    { alias: ['đông phong'] });

  E('Xa thư', '車書', DC, 'Danh từ', 'Xe cùng cỡ trục, sách cùng một chữ; chỉ một quốc gia thống nhất.',
    'Sách Trung dung: "Kim thiên hạ xa đồng quỹ, thư đồng văn" (nay xe trong thiên hạ cùng cỡ trục, sách cùng một thứ chữ).',
    ['van-te-nghia-si-can-giuoc'],
    ['Văn chương | "Một mối xa thư đồ sộ": đất nước thống nhất, rộng lớn, không thể để giặc giày xéo.',
     'Học tập | Cụm "xa thư" gợi hình ảnh một quốc gia thống nhất về luật lệ, chữ viết.']);

  E('Treo dê bán chó', '懸羊頭賣狗肉', DC, 'Thành ngữ', 'Treo đầu dê bán thịt chó; bề ngoài tốt đẹp, bên trong gian dối.',
    'Thành ngữ Trung Hoa "huyền dương đầu, mại cẩu nhục". Trong Văn tế nghĩa sĩ Cần Giuộc, chỉ kẻ mượn danh nghĩa tốt đẹp để làm điều xấu (giặc xâm lược và kẻ theo giặc).',
    ['van-te-nghia-si-can-giuoc'],
    ['Văn chương | "Hai vầng nhật nguyệt chói lòa, đâu dung lũ treo dê bán chó": không thể dung tha kẻ gian dối, bán nước.',
     'Đời sống | Mua hàng qua mạng phải cẩn thận, kẻo gặp cảnh "treo đầu dê bán thịt chó": ảnh một đằng, hàng một nẻo.']);

  E('Thái Sơn đè trứng', '泰山壓卵', DC, 'Thành ngữ', 'Núi Thái Sơn đè lên quả trứng; chỉ sức mạnh chênh lệch tuyệt đối.',
    'Thành ngữ cổ "Thái Sơn áp noãn": lấy sức mạnh lớn như núi Thái Sơn đè lên quả trứng, ắt thắng.',
    ['hai-khau-linh-tu'],
    ['Văn chương | Truyện ví thế mạnh của quân triều đình như "núi Thái Sơn đè quả trứng".',
     'Đời sống | Trận đấu giữa đội vô địch và đội hạng dưới tưởng như "Thái Sơn đè trứng", ai ngờ lại hòa.'],
    { alias: ['Núi Thái Sơn đè quả trứng'] });

  E('Long bàn hổ cứ', '龍蟠虎踞', DC, 'Thành ngữ', 'Thế rồng cuộn hổ ngồi; địa thế hiểm yếu, hùng vĩ, xứng làm kinh đô.',
    'Tương truyền Gia Cát Lượng khen đất Kim Lăng: "Chung Sơn long bàn, Thạch Đầu hổ cứ" (núi Chung Sơn như rồng cuộn, thành Thạch Đầu như hổ ngồi).',
    ['thien-do-chieu'],
    ['Văn chương | Lý Công Uẩn khen thành Đại La "có được thế rồng cuộn hổ ngồi".',
     'Du lịch | Đứng trên đỉnh núi nhìn xuống, ta thấy rõ thế "long bàn hổ cứ" của vùng đất cố đô.'],
    { alias: ['rồng cuộn hổ ngồi'] });

  E('Thiên thư', '天書', DC, 'Danh từ', 'Sách trời; theo quan niệm xưa, cương vực mỗi nước do trời định và ghi trong sách trời.',
    'Bài Nam quốc sơn hà dùng "thiên thư" để khẳng định chủ quyền nước Nam là lẽ tự nhiên, không ai được xâm phạm.',
    ['nam-quoc-son-ha'],
    ['Văn chương | "Tiệt nhiên định phận tại thiên thư": chủ quyền nước Nam đã được định rõ trong sách trời.',
     'Nghị luận | Ngày nay, chủ quyền quốc gia được bảo vệ bằng luật pháp quốc tế và chứng cứ lịch sử – những "thiên thư" của thời đại mới.']);

  E('Vãn thiên hà', '挽天河', DC, 'Cụm động từ', 'Kéo sông Ngân (dải Ngân Hà) xuống để rửa giáp binh; chỉ khát vọng dẹp yên chiến tranh.',
    'Thơ Đỗ Phủ (bài Tẩy binh mã): "An đắc tráng sĩ vãn thiên hà, tịnh tẩy giáp binh trường bất dụng" (Ước gì có tráng sĩ kéo sông Ngân, rửa sạch giáp binh để không bao giờ phải dùng đến).',
    ['cam-hoai-dang-dung'],
    ['Văn chương | "Tẩy binh vô lộ vãn thiên hà": Đặng Dung muốn kéo sông Ngân rửa giáp binh mà không có lối.',
     'Nghị luận | Khát vọng "vãn thiên hà" – chấm dứt chiến tranh – vẫn là mơ ước chung của nhân loại hôm nay.'],
    { alias: ['sông Ngân', 'Tẩy binh'] });

  E('Phù địa trục', '扶地軸', DC, 'Cụm động từ', 'Nâng trục đất; chỉ việc xoay chuyển thời thế, cứu nước.',
    'Người xưa hình dung trái đất có trục; "phù địa trục" là chống đỡ, xoay chuyển cả trời đất.',
    ['cam-hoai-dang-dung'],
    ['Văn chương | "Trí chủ hữu hoài phù địa trục": Đặng Dung giúp vua với hoài bão xoay chuyển trời đất.',
     'Nghị luận | Những người dám mơ "phù địa trục" là những người làm nên bước ngoặt lịch sử.']);

  E('Nợ công danh', '功名債', DC, 'Cụm danh từ', 'Món nợ công danh mà người làm trai phải trả: lập công, để lại tiếng thơm.',
    'Quan niệm Nho giáo về chí làm trai. Nguyễn Công Trứ cũng viết: "Đã mang tiếng ở trong trời đất, / Phải có danh gì với núi sông."',
    ['thuat-hoai-pham-ngu-lao'],
    ['Văn chương | "Nam nhi vị liễu công danh trái": làm trai chưa trả xong nợ công danh thì còn thấy thẹn.',
     'Nghị luận | "Nợ công danh" hôm nay có thể hiểu là trách nhiệm cống hiến cho cộng đồng bằng chính năng lực của mình.'],
    { alias: ['công danh trái'] });

  E('Khí thôn ngưu', '氣吞牛', DC, 'Thành ngữ', 'Khí thế nuốt trôi trâu (có cách hiểu: khí thế át cả sao Ngưu trên trời).',
    'Cách nói phóng đại để ca ngợi sức mạnh, khí thế áp đảo của quân đội.',
    ['thuat-hoai-pham-ngu-lao'],
    ['Văn chương | "Tam quân tỳ hổ khí thôn ngưu": quân đội nhà Trần mạnh như hổ báo, khí thế nuốt trôi trâu.',
     'Báo chí | Ra sân với khí thế "nuốt trôi trâu", đội tuyển trẻ đã đánh bại đối thủ mạnh hơn.']);

  E('Bồng Doanh', '蓬瀛', DC, 'Danh từ riêng', 'Bồng Lai và Doanh Châu – các hòn đảo tiên trong truyền thuyết; chỉ cõi tiên.',
    'Theo truyền thuyết Trung Hoa, ngoài biển Đông có các núi tiên Bồng Lai, Phương Trượng, Doanh Châu.',
    ['dieu-la-thanh-ca-gia'],
    ['Văn chương | "Nhất chi nùng diễm há Bồng Doanh": người ca nữ như một cành hoa thắm từ cõi tiên rơi xuống.',
     'Du lịch | Cảnh hồ sáng sớm mờ sương đẹp như chốn Bồng Lai.'],
    { alias: ['Bồng Lai'] });

  E('Chí bốn phương', '四方之志', DC, 'Cụm danh từ', 'Chí lớn của người làm trai muốn vẫy vùng khắp bốn phương trời.',
    'Sách Lễ kí chép tục xưa: khi sinh con trai, người ta lấy cung bằng gỗ dâu, tên bằng cỏ bồng bắn ra bốn phương, ngụ ý mong con lớn lên có chí tung hoành ("tang bồng hồ thỉ").',
    ['chi-khi-anh-hung'],
    ['Văn chương | "Trượng phu thoắt đã động lòng bốn phương": Từ Hải không thể yên phận trong cảnh gia đình êm ấm.',
     'Đời sống | Mang "chí bốn phương", nhiều bạn trẻ xa quê lập nghiệp với mong muốn làm nên điều có ích.'],
    { alias: ['lòng bốn phương'] });

  /* ============================ THUẬT NGỮ ============================ */
  E('Chữ Hán', '漢字', TN, 'Danh từ', 'Chữ viết của người Hán (Trung Quốc), được người Việt dùng làm văn tự chính thức suốt hơn một nghìn năm và đọc theo âm Hán Việt.',
    'Chữ Hán theo chân thời Bắc thuộc vào nước ta; sau khi giành độc lập, các triều đại vẫn dùng chữ Hán trong hành chính, khoa cử, sử sách đến đầu thế kỷ XX.',
    [], ['Học tập | Bình Ngô đại cáo, Chiếu dời đô, Độc Tiểu Thanh kí đều được viết bằng chữ Hán.',
         'Văn hóa | Nhiều hoành phi, câu đối ở đình làng vẫn được viết bằng chữ Hán.']);
  E('Chữ Nôm', '𡨸喃', TN, 'Danh từ', 'Chữ viết do người Việt tạo ra trên cơ sở chữ Hán để ghi lại tiếng Việt.',
    'Văn bản có chữ Nôm sớm nhất còn lại là bia chùa Báo Ân (1209). Chữ Nôm đạt đỉnh cao trong văn chương thế kỷ XV – XIX với Quốc âm thi tập, Truyện Kiều, thơ Hồ Xuân Hương.',
    ['guong-bau-khuyen-ran-43', 'ngon-chi-bai-3', 'trao-duyen', 'chi-khi-anh-hung'],
    ['Học tập | Truyện Kiều của Nguyễn Du được viết bằng chữ Nôm.',
     'Nghị luận | Chữ Nôm cho thấy ý thức tự chủ của người Việt trong việc ghi lại tiếng nói của chính mình.']);
  E('Chữ Quốc ngữ', '', TN, 'Danh từ', 'Chữ viết tiếng Việt dùng chữ cái La-tinh, có thêm các dấu ghi thanh điệu; chữ viết chính thức của Việt Nam hiện nay.',
    'Hình thành từ thế kỷ XVII qua công việc của các giáo sĩ phương Tây và người Việt; Từ điển Việt – Bồ – La (1651) đánh dấu bước định hình; phổ cập từ đầu thế kỷ XX, nhất là sau năm 1945.',
    [], ['Lịch sử | Năm 1945, phong trào Bình dân học vụ dạy chữ Quốc ngữ cho hàng triệu người dân.',
         'Đời sống | Nhờ chữ Quốc ngữ dễ học, trẻ em có thể đọc thông viết thạo chỉ sau một năm học.']);
  E('Âm Hán Việt', '', TN, 'Cụm danh từ', 'Cách người Việt đọc chữ Hán theo hệ thống âm riêng (khác với cách đọc của người Trung Quốc).',
    'Hệ thống âm Hán Việt hình thành khoảng thế kỷ VIII – X, trên cơ sở cách đọc chữ Hán đời Đường.',
    [], ['Học tập | Chữ 國 có âm Hán Việt là "quốc", chữ 家 là "gia"; ghép lại thành "quốc gia".',
         'Đời sống | Tên "Minh Anh" gồm hai yếu tố Hán Việt: minh (sáng) và anh (tinh hoa, tài giỏi).']);
  E('Từ Hán Việt', '', TN, 'Cụm danh từ', 'Từ tiếng Việt có gốc tiếng Hán, đọc theo âm Hán Việt.',
    'Nhiều nhà ngôn ngữ học ước tính từ Hán Việt chiếm khoảng 60 – 70% vốn từ tiếng Việt (các ước tính khác nhau tùy cách tính).',
    [], ['Học tập | "Giang sơn", "độc lập", "hiền tài" đều là từ Hán Việt.',
         'Nghị luận | Dùng từ Hán Việt đúng chỗ giúp lời văn trang trọng; lạm dụng sẽ khiến câu văn nặng nề, khó hiểu.']);
  E('Phiên âm', '', TN, 'Danh từ', 'Ghi lại cách đọc văn bản chữ Hán, chữ Nôm bằng chữ Quốc ngữ.',
    'Bản phiên âm chỉ cho biết cách đọc, chưa cho biết nghĩa; muốn hiểu phải xem dịch nghĩa và tra từng chữ.',
    [], ['Học tập | Câu phiên âm "Nam quốc sơn hà Nam đế cư" cần được dịch nghĩa thì học sinh mới hiểu đầy đủ.',
         'Nghị luận | Thuộc lòng bản phiên âm mà không hiểu nghĩa từng chữ thì chưa thể nói là hiểu bài thơ.']);
  E('Dịch nghĩa', '', TN, 'Danh từ', 'Bản dịch bám sát nghĩa từng câu, từng chữ của nguyên tác, chưa chú trọng vần nhịp.',
    'Trong sách học, bản dịch nghĩa thường đặt giữa phiên âm và dịch thơ, là cầu nối để hiểu chính xác nguyên tác.',
    [], ['Học tập | Đọc dịch nghĩa giúp ta thấy "hoa uyển" là "vườn hoa", không chỉ là "cảnh đẹp" như bản dịch thơ.',
         'Học tập | Khi viết bài phân tích thơ chữ Hán, nên dẫn cả phiên âm và dịch nghĩa để lập luận chính xác.']);
  E('Dịch thơ', '', TN, 'Danh từ', 'Bản dịch chuyển nguyên tác thành thơ tiếng Việt có vần, có nhịp; thường phải thêm bớt ý, đổi hình ảnh.',
    'Bản dịch thơ giúp tác phẩm dễ thuộc, dễ cảm, nhưng có thể làm mất một số lớp nghĩa; vì vậy cần đối chiếu với nguyên tác.',
    [], ['Học tập | Bản dịch thơ "Hóng tháp hình trâm ngọc" chưa giữ được trọn hình ảnh "trâm ngọc xanh" của nguyên tác.',
         'Văn chương | Có những bản dịch thơ hay đến mức được nhiều thế hệ thuộc lòng như một tác phẩm tiếng Việt.']);
  E('Nguyên tác', '原作', TN, 'Danh từ', 'Văn bản gốc của tác phẩm, viết bằng chính ngôn ngữ và chữ viết mà tác giả dùng.',
    'Với văn học trung đại, nguyên tác là văn bản chữ Hán hoặc chữ Nôm; đối chiếu nguyên tác là cách để hiểu đúng và sâu văn bản.',
    [], ['Học tập | Đối chiếu nguyên tác giúp phát hiện những lớp nghĩa mà bản dịch thơ chưa chuyển tải hết.',
         'Nghị luận | Giữ gìn nguyên tác Hán Nôm là giữ gìn tiếng nói thật của cha ông.']);
  E('Dị bản', '異本', TN, 'Danh từ', 'Những bản khác nhau của cùng một tác phẩm, có chỗ chữ nghĩa không giống nhau do sao chép, khắc in qua nhiều đời.',
    'Truyện Kiều có nhiều dị bản Nôm; vì vậy trong đoạn Trao duyên có chỗ chép "trâm gãy gương tan", có chỗ chép "trâm gãy hương tàn".',
    ['trao-duyen'],
    ['Học tập | So sánh cột Phiên âm với văn bản sách giáo khoa, ta phát hiện nhiều dị bản thú vị của đoạn Trao duyên.',
     'Nghiên cứu | Nhà văn bản học phải đối chiếu nhiều dị bản để tìm ra văn bản gần với nguyên tác nhất.']);
  E('Mộc bản', '木版', TN, 'Danh từ', 'Ván gỗ khắc chữ ngược để in sách.',
    'Mộc bản triều Nguyễn (khắc chữ Hán – Nôm để in sách của Quốc sử quán) là di sản tư liệu thế giới đầu tiên của Việt Nam (2009).',
    ['bach-dang-hai-khau', 'binh-ngo-dai-cao'],
    ['Lịch sử | Mộc bản triều Nguyễn được UNESCO ghi danh là di sản tư liệu thế giới năm 2009.',
     'Học tập | Ảnh trong cột "Bản khắc mộc bản" là trang sách được in từ những ván gỗ khắc chữ như thế.']);
  E('Văn bia', '碑文', TN, 'Danh từ', 'Bài văn được khắc trên bia đá để ghi công, ghi việc, lưu truyền lâu dài.',
    'Bài "Hiền tài là nguyên khí của quốc gia" trích từ văn bia tiến sĩ khoa Nhâm Tuất (1442) do Thân Nhân Trung soạn năm 1484.',
    ['hien-tai-nguyen-khi-quoc-gia'],
    ['Lịch sử | 82 bia tiến sĩ ở Văn Miếu – Quốc Tử Giám là di sản tư liệu thế giới.',
     'Văn hóa | Văn bia ở đình làng ghi lại công đức của những người đã góp sức xây dựng quê hương.']);
  E('Ma nhai', '磨崖', TN, 'Danh từ', 'Chữ, bài văn khắc trực tiếp trên vách núi đá.',
    'Các quần thể ma nhai ở Ngũ Hành Sơn (Đà Nẵng, ghi danh 2022) và núi Non Nước (Ninh Bình, ghi danh 2026) đều là di sản tư liệu khu vực châu Á – Thái Bình Dương.',
    ['duc-thuy-son'],
    ['Lịch sử | Bài ký của Trương Hán Siêu khắc trên núi Non Nước năm 1343 là một bản ma nhai quý.',
     'Du lịch | Đến Ngũ Hành Sơn, du khách có thể ngắm những bia ma nhai khắc chữ Hán, chữ Nôm trên vách đá.']);
  E('Châu bản', '硃本', TN, 'Danh từ', 'Văn bản hành chính triều Nguyễn có bút phê của nhà vua bằng mực son (châu: son).',
    'Châu bản triều Nguyễn được UNESCO ghi danh (khu vực 2014, thế giới 2017); trong đó có nhiều tư liệu về việc thực thi chủ quyền ở Hoàng Sa, Trường Sa.',
    [], ['Lịch sử | Châu bản triều Nguyễn là bằng chứng có giá trị về chủ quyền của Việt Nam ở Hoàng Sa, Trường Sa.',
         'Học tập | Chữ "châu" trong "châu bản" nghĩa là màu son, chỉ màu mực của lời phê.']);
  E('Hoành phi', '橫披', TN, 'Danh từ', 'Tấm biển gỗ treo ngang, khắc chữ Hán (thường ba, bốn chữ) mang ý nghĩa răn dạy hoặc ca ngợi.',
    'Hoành phi thường treo ở gian giữa đình, chùa, nhà thờ họ, đi đôi với câu đối.',
    [], ['Văn hóa | Trên hoành phi ở nhà thờ họ thường khắc những chữ như 積善 (Tích thiện – tích chứa điều lành).',
         'Học tập | Trong hoạt động điền dã, học sinh chụp ảnh hoành phi rồi cùng thầy cô phiên âm, dịch nghĩa.']);
  E('Câu đối', '對聯', TN, 'Danh từ', 'Hai câu văn sóng đôi, đối nhau về ý, về từ loại và thanh điệu, thường treo ở cột, ở cửa.',
    'Câu đối là thú chơi chữ tao nhã của người xưa; ngày Tết có tục treo câu đối đỏ.',
    [], ['Văn hóa | "Thịt mỡ dưa hành câu đối đỏ" – câu đối là một phần không thể thiếu của ngày Tết xưa.',
         'Học tập | Phép đối trong thơ Đường luật có nhiều nét giống với câu đối.']);
  E('Đường luật', '唐律', TN, 'Danh từ', 'Thể thơ định hình từ đời Đường (Trung Quốc), có quy định chặt chẽ về số câu, số chữ, vần, luật bằng trắc, niêm và đối.',
    'Thơ Đường luật được người Việt dùng phổ biến suốt thời trung đại, cả bằng chữ Hán và chữ Nôm.',
    ['bach-dang-hai-khau', 'cam-hoai-dang-dung', 'doc-tieu-thanh-ki'],
    ['Học tập | Bạch Đằng hải khẩu viết theo thể thất ngôn bát cú Đường luật.',
     'Nghị luận | Khuôn khổ chặt chẽ của thơ Đường luật vừa là thử thách vừa là nơi tài năng thi nhân tỏa sáng.']);
  E('Thất ngôn bát cú', '七言八句', TN, 'Cụm danh từ', 'Thể thơ Đường luật gồm tám câu, mỗi câu bảy chữ; bố cục thường chia đề – thực – luận – kết.',
    'Hai cặp câu 3 – 4 (thực) và 5 – 6 (luận) bắt buộc phải đối nhau.',
    ['bach-dang-hai-khau', 'cam-hoai-dang-dung', 'doc-tieu-thanh-ki', 'bach-dang-giang-tran-minh-tong', 'dieu-la-thanh-ca-gia'],
    ['Học tập | Cảm hoài và Độc Tiểu Thanh kí đều là thơ thất ngôn bát cú Đường luật.',
     'Học tập | Khi phân tích thơ thất ngôn bát cú, hãy chú ý phép đối ở hai câu thực và hai câu luận.']);
  E('Thất ngôn tứ tuyệt', '七言四絕', TN, 'Cụm danh từ', 'Thể thơ Đường luật gồm bốn câu, mỗi câu bảy chữ.',
    'Thơ tứ tuyệt ngắn gọn, hàm súc, ý ở ngoài lời; câu thứ ba thường chuyển ý, câu thứ tư kết.',
    ['thuat-hoai-pham-ngu-lao', 'nam-quoc-son-ha'],
    ['Học tập | Thuật hoài và Nam quốc sơn hà đều viết theo thể thất ngôn tứ tuyệt.',
     'Văn chương | Chỉ bốn câu tứ tuyệt, Phạm Ngũ Lão đã dựng được tượng đài người tráng sĩ đời Trần.']);
  E('Ngũ ngôn', '五言', TN, 'Danh từ', 'Thể thơ mỗi câu năm chữ.',
    'Có ngũ ngôn Đường luật (như Dục Thúy sơn) và ngũ ngôn cổ thể (như Sở kiến hành, Mộng đắc thái liên).',
    ['duc-thuy-son', 'mong-dac-thai-lien', 'so-kien-hanh'],
    ['Học tập | Dục Thúy sơn là bài thơ ngũ ngôn bát cú, mỗi câu chỉ năm chữ mà vẽ nên cả một bức tranh.',
     'Văn chương | Câu thơ ngũ ngôn ngắn gọn, nhịp nhanh, phù hợp với lối kể việc trong Sở kiến hành.']);
  E('Niêm', '粘', TN, 'Danh từ', 'Quy định về sự "dính" thanh điệu giữa các câu thơ Đường luật: chữ thứ hai của hai câu niêm với nhau phải cùng thanh (cùng bằng hoặc cùng trắc).',
    'Trong bài bát cú: câu 1 niêm với câu 8, câu 2 với câu 3, câu 4 với câu 5, câu 6 với câu 7.',
    [], ['Học tập | Kiểm tra chữ thứ hai của câu 2 và câu 3 trong bài Cảm hoài để xem hai câu có niêm với nhau không.',
         'Nghị luận | Nhờ luật niêm, bài thơ Đường luật có sự cân đối, nhịp nhàng về âm thanh.']);
  E('Luật bằng trắc', '平仄', TN, 'Cụm danh từ', 'Quy định về sự phân bố thanh bằng (không dấu, dấu huyền) và thanh trắc (sắc, hỏi, ngã, nặng) trong câu thơ.',
    'Câu nói quen thuộc: "Nhất tam ngũ bất luận, nhị tứ lục phân minh" – chữ thứ 1, 3, 5 không bắt buộc; chữ thứ 2, 4, 6 phải đúng luật.',
    [], ['Học tập | Đánh dấu B/T cho chữ thứ 2, 4, 6 là cách nhanh nhất để nhận ra luật bằng trắc của bài thơ.',
         'Văn chương | Sự luân phiên bằng – trắc tạo nên nhạc điệu trầm bổng cho câu thơ.']);
  E('Phép đối', '對', TN, 'Danh từ', 'Cách đặt hai câu (hoặc hai vế) sóng đôi, tương ứng về ý, từ loại và đối lập về thanh điệu.',
    'Trong thơ bát cú, câu 3 – 4 và 5 – 6 phải đối; văn biền ngẫu, câu đối cũng dùng phép đối.',
    ['cam-hoai-dang-dung', 'bach-dang-hai-khau'],
    ['Văn chương | "Thời lai đồ điếu thành công dị / Vận khứ anh hùng ẩm hận đa" là cặp đối chỉnh: thời lai – vận khứ, đồ điếu – anh hùng.',
     'Học tập | Tìm các cặp từ đối nhau giúp ta hiểu ý tương phản mà nhà thơ muốn nhấn mạnh.']);
  E('Thất ngôn xen lục ngôn', '', TN, 'Cụm danh từ', 'Hình thức thơ Nôm Đường luật có câu sáu chữ xen giữa các câu bảy chữ – dấu hiệu Việt hóa thể thơ Đường.',
    'Phổ biến trong Quốc âm thi tập của Nguyễn Trãi.',
    ['guong-bau-khuyen-ran-43', 'ngon-chi-bai-3'],
    ['Học tập | Câu "Dân giàu đủ khắp đòi phương" chỉ có sáu chữ – đặc trưng thất ngôn xen lục ngôn của thơ Nguyễn Trãi.',
     'Nghị luận | Câu lục ngôn trong thơ Nôm cho thấy cha ông không rập khuôn mà sáng tạo trên thể thơ vay mượn.']);
  E('Lục bát', '六八', TN, 'Danh từ', 'Thể thơ dân tộc: câu sáu chữ (lục) và câu tám chữ (bát) nối tiếp nhau; chữ thứ sáu câu lục vần với chữ thứ sáu câu bát.',
    'Truyện Kiều gồm 3.254 câu thơ lục bát.',
    ['trao-duyen', 'chi-khi-anh-hung'],
    ['Học tập | Trao duyên và Chí khí anh hùng đều viết bằng thể lục bát.',
     'Văn hóa | Ca dao, hát ru của người Việt phần lớn được viết theo thể lục bát.']);
  E('Song thất lục bát', '雙七六八', TN, 'Cụm danh từ', 'Thể thơ dân tộc: hai câu bảy chữ tiếp đến một câu sáu chữ và một câu tám chữ.',
    'Thể thơ của Chinh phụ ngâm (bản dịch Nôm), Cung oán ngâm khúc, Văn tế thập loại chúng sinh.',
    ['van-te-thap-loai-chung-sinh'],
    ['Học tập | Văn tế thập loại chúng sinh viết theo thể song thất lục bát, giọng điệu da diết, buồn thương.',
     'Văn chương | Song thất lục bát rất hợp để diễn tả tâm trạng triền miên, khắc khoải.']);
  E('Hát nói', '', TN, 'Danh từ', 'Thể thơ của nghệ thuật ca trù; bài chuẩn có 11 câu chia ba khổ, có thể có mưỡu ở đầu hoặc cuối; câu dài ngắn linh hoạt, giọng điệu phóng khoáng.',
    'Nguyễn Công Trứ, Cao Bá Quát, Chu Mạnh Trinh, Dương Khuê… là những tác giả hát nói nổi tiếng.',
    ['bai-ca-ngat-nguong', 'huong-son-phong-canh-ca'],
    ['Học tập | Bài ca ngất ngưởng là bài hát nói "dôi khổ", dài hơn 11 câu của bài chuẩn.',
     'Văn hóa | Nghe đào nương hát một bài hát nói, ta cảm được cái thú tao nhã của nhà nho xưa.']);
  E('Mưỡu', '', TN, 'Danh từ', 'Hai hoặc bốn câu thơ lục bát (hoặc song thất lục bát) đặt ở đầu (mưỡu đầu) hay cuối (mưỡu hậu) bài hát nói.',
    'Mưỡu giúp dẫn dắt vào bài hoặc khép lại bài hát nói.',
    ['huong-son-phong-canh-ca'],
    ['Học tập | Hương Sơn phong cảnh ca mở đầu bằng hai câu mưỡu: "Đàn thông phách suối vang lừng…"',
     'Văn hóa | Trong một chầu hát ca trù, mưỡu thường được hát chậm, ngân nga.']);
  E('Ca trù', '歌籌', TN, 'Danh từ', 'Loại hình nghệ thuật hát thơ (còn gọi là hát ả đào, hát cô đầu) kết hợp giọng hát, đàn đáy, phách và trống chầu.',
    'Ca trù được UNESCO ghi danh là di sản văn hóa phi vật thể cần được bảo vệ khẩn cấp (2009).',
    ['bai-ca-ngat-nguong', 'huong-son-phong-canh-ca'],
    ['Văn hóa | Ca trù được UNESCO ghi danh là di sản văn hóa phi vật thể cần được bảo vệ khẩn cấp năm 2009.',
     'Đời sống | Cuối tuần, cả lớp đi xem một chiếu ca trù ở phố cổ và được nghe tiếng phách, tiếng đàn đáy.']);
  E('Cáo', '誥', TN, 'Danh từ', 'Thể văn nghị luận cổ, thường do vua chúa hoặc thủ lĩnh dùng để trình bày một chủ trương hay công bố kết quả một sự nghiệp; thường viết bằng văn biền ngẫu.',
    'Bình Ngô đại cáo (1428) – "đại cáo" là bài cáo lớn, có ý nghĩa trọng đại.',
    ['binh-ngo-dai-cao'],
    ['Học tập | Bình Ngô đại cáo là bài cáo tuyên bố kết thúc chiến tranh, mở ra thời kì độc lập.',
     'Nghị luận | Bài cáo có giọng văn hùng hồn, lập luận chặt chẽ vì nó được viết cho cả thiên hạ cùng nghe.']);
  E('Chiếu', '詔', TN, 'Danh từ', 'Văn bản do vua ban bố mệnh lệnh, chủ trương cho bề tôi và muôn dân.',
    'Thiên đô chiếu (1010) của Lý Công Uẩn và Cầu hiền chiếu của Ngô Thì Nhậm (soạn thay vua Quang Trung) là hai bài chiếu tiêu biểu.',
    ['cau-hien-chieu', 'thien-do-chieu'],
    ['Học tập | Bài chiếu thường kết bằng lời ban bố như "Vậy bố cáo gần xa để mọi người đều biết".',
     'Lịch sử | Chiếu dời đô năm 1010 mở ra một thời kì phát triển mới của kinh thành Thăng Long.']);
  E('Hịch', '檄', TN, 'Danh từ', 'Thể văn nghị luận dùng để kêu gọi, cổ vũ chiến đấu hoặc lên án kẻ thù.',
    'Hịch tướng sĩ của Trần Quốc Tuấn là bài hịch nổi tiếng nhất trong văn học trung đại Việt Nam.',
    ['hai-khau-linh-tu'],
    ['Học tập | Hịch tướng sĩ kêu gọi tướng sĩ học binh thư, luyện tập để chống quân Mông – Nguyên.',
     'Nghị luận | Giọng văn hịch hùng hồn, đanh thép vì mục đích của nó là khích lệ lòng người.'],
    { alias: ['Hịch văn'] });
  E('Văn tế', '祭文', TN, 'Danh từ', 'Thể văn đọc khi cúng tế người đã khuất, kể công đức và bày tỏ lòng thương tiếc.',
    'Bố cục thường có bốn phần: lung khởi, thích thực, ai vãn, kết. Văn tế nghĩa sĩ Cần Giuộc là bài văn tế hay nhất của văn học trung đại.',
    ['van-te-nghia-si-can-giuoc', 'van-te-thap-loai-chung-sinh'],
    ['Học tập | Văn tế nghĩa sĩ Cần Giuộc có bốn phần: lung khởi, thích thực, ai vãn và kết.',
     'Văn hóa | Ở nhiều làng quê, văn tế vẫn được đọc trong lễ giỗ tổ, lễ hội đình.']);
  E('Phú', '賦', TN, 'Danh từ', 'Thể văn có vần (hoặc xen vần với văn xuôi), trải ra để tả cảnh, kể việc, bày tỏ suy nghĩ.',
    'Bạch Đằng giang phú của Trương Hán Siêu là bài phú tiêu biểu; Văn tế nghĩa sĩ Cần Giuộc cũng viết theo lối phú Đường luật.',
    ['van-te-nghia-si-can-giuoc'],
    ['Học tập | Bạch Đằng giang phú là bài phú nổi tiếng viết về chiến thắng trên sông Bạch Đằng.',
     'Văn chương | Lối phú cho phép tác giả trải dài cảm xúc, kể việc mà vẫn giữ được nhịp điệu.']);
  E('Văn biền ngẫu', '駢偶', TN, 'Cụm danh từ', 'Lối văn có các câu, các vế sóng đôi, cân xứng với nhau như đôi ngựa đi song song (biền: hai ngựa; ngẫu: đôi).',
    'Thường dùng trong cáo, chiếu, hịch, phú, văn tế.',
    ['binh-ngo-dai-cao', 'van-te-nghia-si-can-giuoc'],
    ['Văn chương | "Đem đại nghĩa để thắng hung tàn, / Lấy chí nhân để thay cường bạo" là hai vế biền ngẫu cân đối.',
     'Học tập | Đọc văn biền ngẫu, hãy chú ý từng cặp vế để nhận ra ý đối lập hoặc tăng tiến.']);
  E('Truyền kỳ', '傳奇', TN, 'Danh từ', 'Thể loại truyện viết bằng chữ Hán, có yếu tố kì ảo (thần, tiên, ma quỷ) đan xen với hiện thực.',
    'Truyền kỳ mạn lục (Nguyễn Dữ, thế kỷ XVI) và Truyền kỳ tân phả (Đoàn Thị Điểm, thế kỷ XVIII) là hai tác phẩm tiêu biểu.',
    ['tan-vien-tu-phan-su-luc', 'hai-khau-linh-tu'],
    ['Học tập | Chuyện chức phán sự đền Tản Viên là truyện truyền kỳ: Ngô Tử Văn xuống âm phủ đối chất với hồn tướng giặc.',
     'Nghị luận | Yếu tố kì ảo trong truyện truyền kỳ không làm câu chuyện xa rời hiện thực mà giúp nó nói được điều hiện thực khó nói.']);
  E('Truyện thơ Nôm', '', TN, 'Cụm danh từ', 'Truyện kể bằng thơ (chủ yếu là thể lục bát), viết bằng chữ Nôm.',
    'Có truyện thơ Nôm bác học (Truyện Kiều) và truyện thơ Nôm bình dân (Tống Trân Cúc Hoa, Phạm Công Cúc Hoa…).',
    ['trao-duyen', 'chi-khi-anh-hung'],
    ['Học tập | Truyện Kiều là đỉnh cao của truyện thơ Nôm.',
     'Văn hóa | Ngày trước, nhiều người không biết chữ vẫn thuộc truyện thơ Nôm nhờ nghe đọc, nghe ngâm.']);
  E('Ca hành', '歌行', TN, 'Danh từ', 'Thể thơ cổ thể (không theo luật Đường), câu dài ngắn tự do, vần linh hoạt, thiên về kể việc, tả cảnh, bộc lộ cảm xúc dạt dào.',
    'Nhan đề thường có chữ "ca" hoặc "hành": Dương phụ hành, Sở kiến hành, Sa hành đoản ca.',
    ['duong-phu-hanh', 'so-kien-hanh', 'sa-hanh-doan-ca'],
    ['Học tập | Chữ "hành" trong Sở kiến hành chỉ thể thơ, còn chữ "hành" trong Sa hành đoản ca nghĩa là "đi".',
     'Văn chương | Thể ca hành phóng khoáng giúp Cao Bá Quát bộc lộ trọn vẹn tâm trạng bế tắc mà phẫn uất.'],
    { alias: ['thể hành'] });
  E('Ước lệ', '約例', TN, 'Danh từ', 'Cách biểu hiện bằng những hình ảnh, quy ước có sẵn, được nhiều người cùng chấp nhận (tùng, cúc, trúc, mai; liễu, bồ…).',
    'Ước lệ là đặc trưng nổi bật của thi pháp văn học trung đại.',
    ['trao-duyen'],
    ['Văn chương | "Mai cốt cách, tuyết tinh thần": Nguyễn Du dùng bút pháp ước lệ để tả vẻ đẹp chị em Thúy Kiều.',
     'Học tập | Hiểu các hình ảnh ước lệ như "bồ liễu", "trúc mai" giúp ta đọc đúng thơ văn xưa.']);
  E('Tả cảnh ngụ tình', '', TN, 'Cụm danh từ', 'Bút pháp mượn cảnh vật để gửi gắm, bày tỏ tâm trạng.',
    'Bút pháp quen thuộc của thơ cổ: cảnh là cái cớ để nói tình.',
    [], ['Văn chương | "Buồn trông cửa bể chiều hôm…": cảnh trước lầu Ngưng Bích chính là tâm trạng cô đơn của Thúy Kiều.',
         'Học tập | Khi phân tích bài thơ tả cảnh, hãy tìm xem cảnh vật ấy gợi tâm trạng gì của nhân vật trữ tình.']);
  E('Nhãn tự', '眼字', TN, 'Danh từ', '"Chữ mắt" của câu thơ – chữ đắt nhất, làm sáng cả câu.',
    'Người xưa rất coi trọng việc "luyện chữ", tìm nhãn tự cho câu thơ.',
    ['guong-bau-khuyen-ran-43'],
    ['Văn chương | Trong câu "Hòe lục đùn đùn tán rợp trương", nhiều người xem "đùn đùn" là nhãn tự gợi sức sống trào dâng.',
     'Học tập | Tìm nhãn tự là một cách hay để bước vào phân tích một câu thơ.']);
  E('Khoa cử', '科舉', TN, 'Danh từ', 'Chế độ thi cử để tuyển chọn quan lại thời phong kiến, gồm các kì thi Hương, thi Hội, thi Đình.',
    'Ở nước ta, khoa thi Nho học đầu tiên mở năm 1075, kì thi Hội cuối cùng tổ chức năm 1919.',
    ['hien-tai-nguyen-khi-quoc-gia', 'bai-ca-ngat-nguong', 'sa-hanh-doan-ca'],
    ['Lịch sử | Khoa cử chữ Hán tồn tại ở nước ta hơn tám trăm năm, từ năm 1075 đến năm 1919.',
     'Văn chương | Sa hành đoản ca bày tỏ nỗi chán ghét con đường khoa cử, danh lợi của Cao Bá Quát.']);
  E('Tiến sĩ', '進士', TN, 'Danh từ', 'Học vị của người đỗ kì thi Hội và thi Đình thời phong kiến.',
    'Tên các tiến sĩ (khoa 1442 – 1779) được khắc trên 82 tấm bia ở Văn Miếu – Quốc Tử Giám.',
    ['hien-tai-nguyen-khi-quoc-gia'],
    ['Lịch sử | Bia tiến sĩ ở Văn Miếu ghi danh những người đỗ đạt cao để khuyến khích việc học.',
     'Đời sống | Ngày nay, "tiến sĩ" là học vị sau đại học, khác với tiến sĩ khoa cử thời xưa.']);
  E('Thủ khoa', '首科', TN, 'Danh từ', 'Người đỗ đầu một kì thi.',
    'Nguyễn Công Trứ đỗ thủ khoa (giải nguyên) kì thi Hương năm 1819.',
    ['bai-ca-ngat-nguong'],
    ['Văn chương | "Khi Thủ khoa, khi Tham tán, khi Tổng đốc Đông": Nguyễn Công Trứ kể lại con đường làm quan của mình.',
     'Báo chí | Em đã trở thành thủ khoa đầu vào của trường đại học năm nay.']);
  E('Thập loại chúng sinh', '十類眾生', TN, 'Cụm danh từ', '"Mười loài chúng sinh" – theo cách nói nhà Phật, chỉ mọi kiếp người; con số mười mang nghĩa tượng trưng cho sự đầy đủ, khắp cả.',
    'Trong Văn tế thập loại chúng sinh, đó là những kiếp người bất hạnh: kẻ đi lính, người buôn bán, người phụ nữ lỡ làng, kẻ hành khất…',
    ['van-te-thap-loai-chung-sinh'],
    ['Văn chương | "Thương thay thập loại chúng sinh, / Hồn đơn phách chiếc lênh đênh quê người."',
     'Văn hóa | Rằm tháng Bảy, nhiều chùa đọc Văn tế thập loại chúng sinh trong lễ cúng cô hồn.']);
  E('Cháo lá đa', '', TN, 'Cụm danh từ', 'Cháo đựng trong lá đa cuộn lại, dùng cúng cô hồn ngày rằm tháng Bảy; chỉ sự hiu hắt, tội nghiệp của những vong hồn không nơi nương tựa.',
    'Tục cúng cô hồn rằm tháng Bảy thể hiện lòng thương người của người Việt.',
    ['van-te-thap-loai-chung-sinh'],
    ['Văn chương | "Sống đã chịu một đời phiền não, / Thác lại nhờ hớp cháo lá đa": nỗi thương xót cho người phụ nữ lỡ làng.',
     'Văn hóa | Ở một số làng quê, người ta vẫn giữ tục cúng cháo lá đa ngày rằm tháng Bảy.']);

  /* ============================ TỪ HÁN VIỆT ============================ */
  E('Hiền tài', '賢才', HV, 'Danh từ', 'Người vừa có đức (hiền) vừa có tài.',
    '', ['hien-tai-nguyen-khi-quoc-gia', 'cau-hien-chieu'],
    ['Văn chương | "Hiền tài là nguyên khí của quốc gia."',
     'Báo chí | Nhiều địa phương có chính sách thu hút hiền tài về xây dựng quê hương.']);
  E('Nguyên khí', '元氣', HV, 'Danh từ', 'Khí chất ban đầu làm nên sự sống; nghĩa rộng: nguồn sinh lực của đất nước.',
    'Nguyên: đầu, gốc; khí: hơi, sinh lực.',
    ['hien-tai-nguyen-khi-quoc-gia'],
    ['Văn chương | "Nguyên khí thịnh thì thế nước mạnh, rồi lên cao; nguyên khí suy thì thế nước yếu, rồi xuống thấp."',
     'Nghị luận | Đầu tư cho giáo dục là vun trồng nguyên khí cho tương lai đất nước.']);
  E('Văn hiến', '文獻', HV, 'Danh từ', 'Truyền thống văn hóa lâu đời, tốt đẹp; nghĩa gốc: sách vở (văn) và người hiền tài (hiến).',
    'Sách Luận ngữ chép Khổng Tử nói không đủ "văn hiến" để khảo lễ nhà Hạ, nhà Ân; người chú giải giảng "văn" là sách vở điển chương, "hiến" là người hiền.',
    ['binh-ngo-dai-cao', 'cau-hien-chieu'],
    ['Văn chương | "Như nước Đại Việt ta từ trước, / Vốn xưng nền văn hiến đã lâu."',
     'Báo chí | Hà Nội – Thăng Long nghìn năm văn hiến là niềm tự hào của cả dân tộc.']);
  E('Nhân nghĩa', '仁義', HV, 'Danh từ', 'Lòng thương người (nhân) và lẽ phải (nghĩa); trong Bình Ngô đại cáo, nhân nghĩa là yên dân, trừ bạo.',
    'Khái niệm cốt lõi của Nho giáo; Nguyễn Trãi gắn nhân nghĩa với việc yên dân và chống xâm lược.',
    ['binh-ngo-dai-cao'],
    ['Văn chương | "Việc nhân nghĩa cốt ở yên dân, / Quân điếu phạt trước lo trừ bạo."',
     'Đời sống | Ông bà dạy con cháu sống có nhân nghĩa, biết thương người và giữ lẽ phải.']);
  E('Xã tắc', '社稷', HV, 'Danh từ', 'Thần đất (xã) và thần lúa (tắc); nghĩa rộng: quốc gia, đất nước.',
    'Vua chúa xưa lập đàn tế thần đất, thần lúa – nền tảng của nước nông nghiệp – nên "xã tắc" được dùng để chỉ quốc gia.',
    ['binh-ngo-dai-cao'],
    ['Văn chương | "Xã tắc từ đây vững bền, / Giang sơn từ đây đổi mới."',
     'Lịch sử | Đàn Xã Tắc ở Huế là nơi các vua Nguyễn tế thần đất, thần lúa cầu cho quốc thái dân an.']);
  E('Đại nghĩa', '大義', HV, 'Danh từ', 'Lẽ phải lớn, chính nghĩa.',
    '', ['binh-ngo-dai-cao'],
    ['Văn chương | "Đem đại nghĩa để thắng hung tàn, / Lấy chí nhân để thay cường bạo."',
     'Nghị luận | Vì đại nghĩa, bao thế hệ thanh niên đã gác lại hạnh phúc riêng để lên đường bảo vệ Tổ quốc.']);
  E('Chí nhân', '至仁', HV, 'Danh từ', 'Lòng nhân ái ở mức cao nhất.',
    '', ['binh-ngo-dai-cao'],
    ['Văn chương | "Lấy chí nhân để thay cường bạo": Nguyễn Trãi đề cao sức mạnh của lòng nhân.',
     'Nghị luận | Cách đối xử với tù binh sau chiến thắng là thước đo của tấm lòng chí nhân.']);
  E('Giang sơn', '江山', HV, 'Danh từ', 'Sông núi; nghĩa rộng: đất nước (đồng nghĩa: sơn hà).',
    '', ['thuat-hoai-pham-ngu-lao', 'nam-quoc-son-ha', 'binh-ngo-dai-cao', 'bach-dang-giang-tran-minh-tong'],
    ['Văn chương | "Hoành sóc giang sơn cáp kỷ thu": người tráng sĩ cầm ngang ngọn giáo giữ gìn non sông.',
     'Báo chí | Giữ vững giang sơn bờ cõi là trách nhiệm thiêng liêng của mỗi người dân.'],
    { alias: ['sơn hà'] });
  E('Hào kiệt', '豪傑', HV, 'Danh từ', 'Người có tài năng, chí khí vượt trội.',
    '', ['bach-dang-hai-khau', 'binh-ngo-dai-cao'],
    ['Văn chương | "Hào kiệt công danh thử địa tằng": nơi đây từng là nơi các bậc hào kiệt lập nên công danh.',
     'Lịch sử | Đời nào nước ta cũng có những bậc hào kiệt đứng lên bảo vệ đất nước.']);
  E('Khảng khái', '慷慨', HV, 'Tính từ', 'Hăng hái, cương trực, không chịu khuất phục trước điều sai trái.',
    '', ['tan-vien-tu-phan-su-luc'],
    ['Văn chương | Ngô Tử Văn là người "khảng khái, nóng nảy, thấy sự gian tà thì không thể chịu được".',
     'Đời sống | Ông ấy khảng khái từ chối món quà biếu vì biết người tặng muốn nhờ việc sai trái.']);
  E('Kẻ sĩ', '士', HV, 'Danh từ', 'Người có học thức (nho sĩ) trong xã hội phong kiến.',
    'Kẻ sĩ đứng đầu "tứ dân" (sĩ, nông, công, thương).',
    ['tan-vien-tu-phan-su-luc', 'hien-tai-nguyen-khi-quoc-gia', 'cau-hien-chieu'],
    ['Văn chương | "Kẻ sĩ quan hệ với quốc gia trọng đại như thế, cho nên quý chuộng kẻ sĩ không biết thế nào là cùng."',
     'Nghị luận | Trí thức hôm nay cũng mang trách nhiệm của "kẻ sĩ" xưa: dùng hiểu biết để phục vụ cộng đồng.']);
  E('Sĩ phu', '士夫', HV, 'Danh từ', 'Tầng lớp trí thức nho học thời phong kiến.',
    '', ['hien-tai-nguyen-khi-quoc-gia'],
    ['Văn chương | Việc dựng bia "vừa để rèn giũa danh tiếng cho sĩ phu, vừa để củng cố mệnh mạch cho nhà nước".',
     'Lịch sử | Đầu thế kỷ XX, nhiều sĩ phu yêu nước đã cổ động học chữ Quốc ngữ và tư tưởng mới.']);
  E('Khoa danh', '科名', HV, 'Danh từ', 'Danh vị có được nhờ đỗ đạt trong thi cử.',
    '', ['hien-tai-nguyen-khi-quoc-gia'],
    ['Văn chương | "Đã yêu mến cho khoa danh, lại đề cao bằng tước trật."',
     'Đời sống | Dòng họ ấy nổi tiếng khoa danh, đời nào cũng có người đỗ đạt.']);
  E('Mệnh mạch', '命脈', HV, 'Danh từ', 'Mạch sống; nghĩa rộng: sự sống còn, bền vững của quốc gia.',
    '', ['hien-tai-nguyen-khi-quoc-gia'],
    ['Văn chương | Dựng bia tiến sĩ là "để củng cố mệnh mạch cho nhà nước".',
     'Nghị luận | Giáo dục là mệnh mạch của một dân tộc muốn phát triển bền vững.']);
  E('Vu khoát', '迂闊', HV, 'Tính từ', 'Viển vông, xa rời thực tế.',
    '', ['cau-hien-chieu'],
    ['Văn chương | Vua Quang Trung hứa không bắt tội những lời "sơ suất vu khoát", để mọi người dám nói thẳng.',
     'Đời sống | Kế hoạch ấy nghe hay nhưng vu khoát, không thể thực hiện với điều kiện hiện có.']);
  E('Tùy tài lục dụng', '隨才錄用', HV, 'Thành ngữ', 'Căn cứ vào tài năng của từng người mà ghi tên, sử dụng.',
    '', ['cau-hien-chieu'],
    ['Văn chương | Người được tiến cử sẽ được "dẫn vào đợi ra mắt, tùy tài lục dụng".',
     'Nghị luận | Một tổ chức mạnh là tổ chức biết "tùy tài lục dụng", đặt đúng người vào đúng việc.'],
    { alias: ['lục dụng'] });
  E('Thiên tử', '天子', HV, 'Danh từ', 'Con trời – cách gọi nhà vua theo quan niệm vua nhận mệnh trời để trị dân.',
    '', ['cau-hien-chieu', 'thien-do-chieu'],
    ['Văn chương | "Người hiền ắt làm sứ giả cho thiên tử."',
     'Học tập | Quan niệm "thiên tử" giải thích vì sao lời vua được gọi là "mệnh trời".']);
  E('Phán sự', '判事', HV, 'Danh từ', 'Chức quan coi việc xét xử kiện tụng.',
    '', ['tan-vien-tu-phan-su-luc'],
    ['Văn chương | Cuối truyện, Ngô Tử Văn được giữ chức phán sự ở đền Tản Viên.',
     'Học tập | Nhan đề "Tản Viên từ phán sự lục" nghĩa là ghi chép về viên phán sự ở đền Tản Viên.']);
  E('Minh ti', '冥司', HV, 'Danh từ', 'Cơ quan xét xử ở cõi âm.',
    '', ['tan-vien-tu-phan-su-luc'],
    ['Văn chương | Ở minh ti, Ngô Tử Văn vẫn cứng cỏi trình bày sự thật để vạch tội hồn tướng giặc.',
     'Học tập | Hình ảnh minh ti trong truyện truyền kỳ phản chiếu bộ máy quan lại ở cõi trần.']);
  E('Cửu U', '九幽', HV, 'Danh từ', 'Chín tầng địa ngục tối tăm (cõi âm).',
    '', ['tan-vien-tu-phan-su-luc'],
    ['Văn chương | Kẻ gian tà cuối cùng bị đày xuống ngục Cửu U.',
     'Học tập | "Cửu U" và "chín suối" đều là cách người xưa gọi cõi âm.']);
  E('Thị phi', '是非', HV, 'Danh từ', 'Phải và trái; nghĩa rộng: điều tiếng, khen chê của người đời.',
    '', ['ngon-chi-bai-3'],
    ['Văn chương | "Thị phi nào đến cõi yên hà": nơi ở ẩn thanh vắng, điều tiếng thế gian không thể chạm tới.',
     'Đời sống | Cô ấy chọn tránh xa thị phi, chỉ tập trung vào công việc của mình.']);
  E('Yên hà', '煙霞', HV, 'Danh từ', 'Khói và ráng chiều; chỉ cảnh thiên nhiên nơi người ẩn dật sinh sống.',
    '', ['ngon-chi-bai-3'],
    ['Văn chương | "Thị phi nào đến cõi yên hà."',
     'Văn chương | Người xưa gọi thú ở ẩn giữa thiên nhiên là "nợ yên hà".']);
  E('Tịch dương', '夕陽', HV, 'Danh từ', 'Mặt trời lúc chiều tà.',
    '', ['guong-bau-khuyen-ran-43'],
    ['Văn chương | "Dắng dỏi cầm ve lầu tịch dương": tiếng ve rộn rã như tiếng đàn lúc chiều tà.',
     'Đời sống | Bức ảnh chụp cánh đồng trong ánh tịch dương đẹp như tranh.']);
  E('Ngư phủ', '漁父', HV, 'Danh từ', 'Người đánh cá.',
    '', ['guong-bau-khuyen-ran-43'],
    ['Văn chương | "Lao xao chợ cá làng ngư phủ": âm thanh cuộc sống bình yên, no đủ của làng chài.',
     'Văn hóa | Hình tượng ngư phủ trong thơ xưa thường gắn với cuộc sống thanh nhàn, tự do.']);
  E('Hoa uyển', '花苑', HV, 'Danh từ', 'Vườn hoa.',
    'Bản dịch thơ chuyển "hoa uyển" thành "cảnh đẹp" nên phần nào làm mờ hình ảnh vườn hoa đã thành gò hoang.',
    ['doc-tieu-thanh-ki'],
    ['Văn chương | "Tây Hồ hoa uyển tận thành khư": vườn hoa bên Tây Hồ nay đã thành gò hoang.',
     'Học tập | So sánh "hoa uyển" (nguyên tác) với "cảnh đẹp" (dịch thơ) để thấy giá trị của việc đối chiếu nguyên tác.']);
  E('Độc điếu', '獨吊', HV, 'Cụm động từ', 'Một mình viếng (độc: một mình; điếu: viếng).',
    'Phân biệt "độc" 獨 (một mình) với "độc" 讀 (đọc) trong nhan đề; "điếu" 吊 – cũng viết 弔 (viếng) với "điếu" 釣 (câu cá).',
    ['doc-tieu-thanh-ki'],
    ['Văn chương | "Độc điếu song tiền nhất chỉ thư": một mình bên cửa sổ, nhà thơ viếng nàng Tiểu Thanh qua một tập sách.',
     'Học tập | Một chữ "độc" mà có hai nghĩa: phải xem mặt chữ Hán mới phân biệt được.']);
  E('Chi phấn', '脂粉', HV, 'Danh từ', 'Son và phấn; chỉ sắc đẹp của người phụ nữ.',
    '', ['doc-tieu-thanh-ki'],
    ['Văn chương | "Chi phấn hữu thần liên tử hậu": son phấn có thần chắc cũng xót thương người đã khuất.',
     'Học tập | "Chi phấn" và "văn chương" trong cặp câu thực tượng trưng cho sắc đẹp và tài năng của Tiểu Thanh.']);
  E('Phần dư', '焚餘', HV, 'Danh từ', 'Phần còn lại sau khi bị đốt.',
    'Tương truyền thơ từ của Tiểu Thanh bị vợ cả đốt, chỉ còn sót lại một ít, người đời chép thành tập "Phần dư".',
    ['doc-tieu-thanh-ki'],
    ['Văn chương | "Văn chương vô mệnh lụy phần dư": văn chương không có số mệnh mà cũng bị đốt dở.',
     'Học tập | Phân biệt "phần" 焚 (đốt) với "phần" 墳 (mộ) để hiểu đúng câu thơ.']);
  E('Phong vận', '風韻', HV, 'Danh từ', 'Phong nhã, tài hoa.',
    '', ['doc-tieu-thanh-ki'],
    ['Văn chương | "Phong vận kì oan ngã tự cư": nỗi oan lạ lùng vì nết phong nhã, ta tự coi là người cùng hội cùng thuyền.',
     'Đời sống | Bà cụ dù đã ngoài tám mươi vẫn giữ nét phong vận của một người con gái Hà thành xưa.']);
  E('Bạc mệnh', '薄命', HV, 'Tính từ', 'Mệnh mỏng; số phận không may.',
    '', ['trao-duyen', 'dieu-la-thanh-ca-gia', 'doc-tieu-thanh-ki'],
    ['Văn chương | "Dù em nên vợ nên chồng, / Xót người mệnh bạc ắt lòng chẳng quên."',
     'Nghị luận | Văn học trung đại có nhiều trang viết xót thương những người phụ nữ bạc mệnh.'],
    { alias: ['mệnh bạc', 'phận bạc'] });
  E('Phù sinh', '浮生', HV, 'Danh từ', 'Kiếp sống trôi nổi, ngắn ngủi như bọt nước.',
    '', ['dieu-la-thanh-ca-gia'],
    ['Văn chương | "Trủng trung ưng tự hối phù sinh": nằm dưới mồ, nàng hẳn cũng ân hận cho kiếp sống phù du.',
     'Đời sống | Biết đời người là phù sinh, ông sống thanh thản, không tranh giành hơn thua.']);
  E('Trượng phu', '丈夫', HV, 'Danh từ', 'Người đàn ông có chí khí lớn, đáng mặt nam nhi.',
    '', ['chi-khi-anh-hung'],
    ['Văn chương | "Trượng phu thoắt đã động lòng bốn phương."',
     'Đời sống | Làm bậc trượng phu thì phải dám nhận trách nhiệm về việc mình làm.']);
  E('Tâm phúc tương tri', '心腹相知', HV, 'Thành ngữ', 'Hiểu thấu ruột gan, lòng dạ của nhau; tri kỉ.',
    '', ['chi-khi-anh-hung'],
    ['Văn chương | "Từ rằng: Tâm phúc tương tri, / Sao chưa thoát khỏi nữ nhi thường tình?"',
     'Đời sống | Hai người bạn tâm phúc tương tri, chỉ cần một ánh mắt là hiểu nhau.']);
  E('Nữ nhi thường tình', '女兒常情', HV, 'Thành ngữ', 'Tình cảm thông thường, bịn rịn, quyến luyến của người phụ nữ.',
    '', ['chi-khi-anh-hung'],
    ['Văn chương | Từ Hải mong Kiều vượt lên "nữ nhi thường tình" để hiểu chí lớn của chàng.',
     'Nghị luận | Cách nói "nữ nhi thường tình" mang định kiến xưa; tình cảm sâu sắc không phải là điểm yếu của riêng ai.']);
  E('Phi thường', '非常', HV, 'Tính từ', 'Khác thường, vượt lên trên mức bình thường.',
    '', ['chi-khi-anh-hung'],
    ['Văn chương | "Làm cho rõ mặt phi thường": Từ Hải muốn thiên hạ thấy rõ tầm vóc người anh hùng.',
     'Báo chí | Vận động viên khuyết tật ấy đã có một hành trình phi thường để đến với huy chương vàng.']);
  E('Ẩm hận', '飲恨', HV, 'Động từ', 'Nuốt hận, ôm mối hận không nói ra được.',
    '', ['cam-hoai-dang-dung'],
    ['Văn chương | "Vận khứ anh hùng ẩm hận đa": lỡ vận, người anh hùng phải nuốt bao mối hận.',
     'Báo chí | Đội bóng đành ẩm hận rời giải sau loạt sút luân lưu.']);
  E('Thế sự', '世事', HV, 'Danh từ', 'Việc đời.',
    '', ['cam-hoai-dang-dung'],
    ['Văn chương | "Thế sự du du nại lão hà": việc đời còn dằng dặc mà mình đã già, biết làm sao!',
     'Đời sống | Ông cụ ngồi bên ấm trà, chậm rãi bàn chuyện thế sự với bạn già.']);
  E('Quốc thù', '國讎', HV, 'Danh từ', 'Mối thù của đất nước, kẻ thù của dân tộc.',
    '', ['cam-hoai-dang-dung'],
    ['Văn chương | "Quốc thù vị báo đầu tiên bạch": thù nước chưa trả mà mái đầu đã bạc.',
     'Lịch sử | Gác thù nhà, lo quốc thù là tấm gương của nhiều anh hùng dân tộc.']);
  E('Hoành sóc', '橫槊', HV, 'Cụm động từ', 'Cầm ngang ngọn giáo (sóc: giáo dài) – tư thế người lính trấn giữ non sông.',
    '', ['thuat-hoai-pham-ngu-lao'],
    ['Văn chương | "Hoành sóc giang sơn cáp kỷ thu": hình ảnh người tráng sĩ cầm ngang ngọn giáo giữ non sông.',
     'Học tập | Tư thế "hoành sóc" là một hình ảnh kì vĩ, tượng trưng cho hào khí Đông A thời Trần.']);
  E('Tỳ hổ', '貔虎', HV, 'Danh từ', 'Tỳ (loài thú dữ họ báo) và hổ; chỉ đội quân dũng mãnh.',
    '', ['thuat-hoai-pham-ngu-lao'],
    ['Văn chương | "Tam quân tỳ hổ khí thôn ngưu": ba quân mạnh như hổ báo.',
     'Lịch sử | Đội quân tỳ hổ nhà Trần ba lần đánh bại quân Mông – Nguyên.'],
    { alias: ['tì hổ'] });
  E('Tam quân', '三軍', HV, 'Danh từ', 'Ba quân (tiền quân, trung quân, hậu quân); chỉ toàn thể quân đội.',
    '', ['thuat-hoai-pham-ngu-lao', 'hai-khau-linh-tu'],
    ['Văn chương | "Tam quân tỳ hổ khí thôn ngưu."',
     'Báo chí | Cả "ba quân" của đội tuyển đều quyết tâm giành chiến thắng.'],
    { alias: ['ba quân'] });
  E('Danh lợi', '名利', HV, 'Danh từ', 'Tiếng tăm và lợi lộc.',
    '', ['sa-hanh-doan-ca', 'bai-ca-ngat-nguong'],
    ['Văn chương | "Cổ lai danh lợi nhân, / Bôn tẩu lộ đồ trung": xưa nay kẻ ham danh lợi đều tất tả trên đường đời.',
     'Nghị luận | Chạy theo danh lợi mà quên giá trị thật của bản thân là con đường dễ đánh mất mình.']);
  E('Cương thường', '綱常', HV, 'Danh từ', 'Tam cương (vua – tôi, cha – con, chồng – vợ) và ngũ thường (nhân, nghĩa, lễ, trí, tín): đạo lí nền tảng của Nho giáo.',
    '', ['hai-khau-linh-tu'],
    ['Văn chương | "Muôn thuở cương thường không hổ thẹn": Bích Châu giữ trọn đạo nghĩa với vua và nước.',
     'Học tập | Nho giáo dùng cương thường làm chuẩn mực để xây dựng gia đình và xã hội phong kiến.']);
  E('Can gián', '干諫', HV, 'Động từ', 'Dùng lời ngay thẳng để khuyên ngăn vua (hoặc người trên) đừng làm điều sai.',
    '', ['hai-khau-linh-tu'],
    ['Văn chương | Bích Châu dâng "Kê minh thập sách" để can gián vua Trần Duệ Tông.',
     'Nghị luận | Một tập thể lành mạnh cần những người dám can gián thẳng thắn với người lãnh đạo.']);
  E('Nghĩa sĩ', '義士', HV, 'Danh từ', 'Người đứng lên vì việc nghĩa.',
    '', ['van-te-nghia-si-can-giuoc'],
    ['Văn chương | Văn tế nghĩa sĩ Cần Giuộc ca ngợi những người nông dân đứng lên đánh giặc vì nghĩa.',
     'Lịch sử | Nhiều làng Nam Bộ còn đình thờ các nghĩa sĩ hi sinh trong buổi đầu chống Pháp.']);
  E('Địch khái', '敵愾', HV, 'Danh từ', 'Lòng căm thù giặc, chung sức chống kẻ thù.',
    '', ['van-te-nghia-si-can-giuoc'],
    ['Văn chương | "Thà thác mà đặng câu địch khái, về theo tổ phụ cũng vinh."',
     'Lịch sử | Tinh thần địch khái đã giúp quân dân ta đoàn kết đánh bại kẻ thù mạnh hơn mình.']);
  E('Tinh chiên', '腥羶', HV, 'Danh từ', 'Mùi tanh hôi của thịt dê, cừu; dùng để chỉ kẻ ngoại xâm.',
    '', ['van-te-nghia-si-can-giuoc'],
    ['Văn chương | "Mùi tinh chiên vấy vá đã ba năm, ghét thói mọi như nhà nông ghét cỏ."',
     'Học tập | Cách gọi "tinh chiên" cho thấy thái độ khinh ghét của người nông dân đối với kẻ xâm lược.']);
  E('Sở úy, sở liên', '所畏・所憐', HV, 'Cụm danh từ', 'Người mình kính nể (sở úy) và người mình thương yêu (sở liên).',
    '', ['mong-dac-thai-lien'],
    ['Văn chương | "Hoa dĩ tặng sở úy, / Thực dĩ tặng sở liên": hoa tặng người mình nể, gương sen tặng người mình thương.',
     'Đời sống | Món quà tặng người mình kính trọng và người mình thương có khi khác nhau, nhưng đều xuất phát từ tấm lòng.'],
    { alias: ['sở úy', 'sở liên'] });
  E('Liên (sen) – liên (thương)', '蓮・憐', HV, 'Danh từ / Động từ', 'Hai chữ đồng âm: 蓮 (liên: sen) và 憐 (liên: thương); Nguyễn Du dùng để chơi chữ.',
    '', ['mong-dac-thai-lien'],
    ['Văn chương | "Cộng tri liên liên hoa, / Thùy giả liên liên cán?": ai cũng biết thương hoa sen, ai người thương cuống sen?',
     'Học tập | Chỉ khi nhìn mặt chữ Hán, ta mới thấy lối chơi chữ "liên – liên" tinh tế trong bài thơ.']);
  E('Giáp điệp quần', '蛺蝶裙', HV, 'Cụm danh từ', 'Váy (quần) có màu sắc, hình dáng như cánh bướm.',
    '', ['mong-dac-thai-lien'],
    ['Văn chương | "Khẩn thúc giáp điệp quần": cô gái thắt chặt váy cánh bướm để chèo thuyền hái sen.',
     'Học tập | Hình ảnh "giáp điệp quần" cho thấy vẻ trẻ trung, duyên dáng của cô gái hái sen.']);
  E('Ngẫu', '藕', HV, 'Danh từ', 'Ngó sen.',
    '', ['mong-dac-thai-lien'],
    ['Văn chương | "Thái chi vật thương ngẫu, / Minh niên bất phục sinh": hái sen đừng làm tổn thương ngó, kẻo năm sau sen không mọc.',
     'Đời sống | Ngó sen non xào tỏi là món ăn quen thuộc của người miền Bắc.']);
  E('Tiên san', '仙山', HV, 'Danh từ', 'Núi tiên.',
    'Theo trật tự từ Hán ngữ cổ, yếu tố phụ (tiên) đứng trước yếu tố chính (san), nên dịch là "núi tiên".',
    ['duc-thuy-son'],
    ['Văn chương | "Hải khẩu hữu tiên san": nơi cửa biển có ngọn núi tiên.',
     'Học tập | "Tiên san" dịch là "núi tiên", giống như "Nam quốc" là "nước Nam".']);
  E('Thúy hoàn', '翠鬟', HV, 'Danh từ', 'Mái tóc biếc (búi tóc màu xanh biếc).',
    '', ['duc-thuy-son'],
    ['Văn chương | "Ba quang kính thúy hoàn": ánh sóng như tấm gương soi mái tóc biếc của ngọn núi.',
     'Học tập | Hình ảnh "thúy hoàn" cho thấy Nguyễn Trãi nhìn ngọn núi như một người con gái đẹp.']);
  E('Tiển hoa ban', '蘚花斑', HV, 'Cụm danh từ', 'Rêu lốm đốm như hoa (tiển: rêu; ban: lốm đốm).',
    '', ['duc-thuy-son'],
    ['Văn chương | "Bi khắc tiển hoa ban": tấm bia khắc đã loang lổ rêu phong.',
     'Du lịch | Những tấm bia cổ lốm đốm rêu phong nhắc ta về dấu vết của thời gian.']);
  E('Sóc phong', '朔風', HV, 'Danh từ', 'Gió bấc (gió từ phương bắc).',
    '', ['bach-dang-hai-khau'],
    ['Văn chương | "Sóc phong xuy hải khí lăng lăng": gió bấc thổi trên biển, hơi lạnh căm căm.',
     'Đời sống | Những ngày gió bấc tràn về, người miền Bắc lại quây quần bên bếp lửa.']);
  E('Đề hồ', '醍醐', HV, 'Danh từ', 'Chất sữa đặc tinh khiết, món ăn quý làm từ sữa.',
    '', ['duong-phu-hanh'],
    ['Văn chương | "Nhất uyển đề hồ thủ lãn trì": một chén sữa ngon, tay lười chẳng buồn cầm.',
     'Văn hóa | Nhà Phật dùng hình ảnh "đề hồ quán đỉnh" (sữa tinh rưới lên đầu) để chỉ sự giác ngộ bừng sáng.']);
  E('Biệt li', '別離', HV, 'Danh từ', 'Sự chia lìa, xa cách.',
    '', ['duong-phu-hanh'],
    ['Văn chương | "Khởi thức Nam nhân hữu biệt li": đâu biết người Nam đang phải chịu cảnh biệt li.',
     'Đời sống | Sân ga, bến cảng luôn là nơi chứng kiến nhiều cuộc biệt li.']);
  E('Thắng địa', '勝地', HV, 'Danh từ', 'Vùng đất có phong cảnh và địa thế đẹp.',
    '', ['thien-do-chieu'],
    ['Văn chương | "Xem khắp nước Việt, đây là nơi thắng địa": Lý Công Uẩn khẳng định Đại La là đất đẹp nhất.',
     'Du lịch | Tràng An là một thắng địa nổi tiếng của Ninh Bình.']);
  E('Cao lương', '膏粱', HV, 'Danh từ', 'Thịt béo, gạo ngon; chỉ đồ ăn sang trọng của nhà giàu.',
    '', ['so-kien-hanh'],
    ['Văn chương | "Lân cẩu yếm cao lương": chó nhà bên cũng chán thịt béo cơm ngon – đối lập gay gắt với cảnh mẹ con ăn xin.',
     'Đời sống | Sống giữa cao lương mĩ vị cũng không bằng bữa cơm đạm bạc mà đầm ấm.']);
  E('Quan đạo', '官道', HV, 'Danh từ', 'Đường cái quan, đường lớn do nhà nước quản lí.',
    '', ['so-kien-hanh'],
    ['Văn chương | "Bất tri quan đạo thượng, / Hữu thử cùng nhi nương": nào ai biết trên đường cái quan có mẹ con nhà nghèo như thế.',
     'Lịch sử | Đường thiên lí Bắc – Nam thời Nguyễn là một quan đạo nối kinh đô với các trấn.']);
  E('Từ bi', '慈悲', HV, 'Danh từ', 'Lòng thương người, cứu khổ cứu nạn của nhà Phật.',
    '', ['huong-son-phong-canh-ca', 'bai-ca-ngat-nguong'],
    ['Văn chương | "Tay kiếm cung mà nên dạng từ bi": người từng cầm quân nay lại hiền hòa như người tu hành.',
     'Đời sống | Bà ngoại sống từ bi, ai khó khăn bà cũng sẵn lòng giúp đỡ.']);
  E('U minh', '幽冥', HV, 'Danh từ', 'Tối tăm, mờ mịt; chỉ cõi âm.',
    '', ['van-te-thap-loai-chung-sinh'],
    ['Văn chương | "Có khôn thiêng phảng phất u minh": hồn người chết vẫn vất vưởng nơi cõi tối tăm.',
     'Học tập | "U minh", "dạ đài", "chín suối" là những cách gọi cõi chết trong văn chương xưa.']);
  E('Giải tổ', '解組', HV, 'Cụm động từ', 'Cởi dây đeo ấn; chỉ việc từ quan, về hưu.',
    '', ['bai-ca-ngat-nguong'],
    ['Văn chương | "Đô môn giải tổ chi niên": năm treo ấn từ quan ở cửa kinh đô.',
     'Học tập | Hình ảnh "cởi dây ấn" là cách nói trang trọng của người xưa về việc thôi làm quan.']);
  E('Sơ chung', '初終', HV, 'Danh từ', 'Trước sau, từ đầu đến cuối; ý nói trước sau như một.',
    '', ['bai-ca-ngat-nguong'],
    ['Văn chương | "Nghĩa vua tôi cho vẹn đạo sơ chung": dù ngất ngưởng, Nguyễn Công Trứ vẫn trọn đạo trung quân.',
     'Đời sống | Tình bạn sơ chung như một của hai ông đã kéo dài hơn sáu mươi năm.']);
  E('Bàn hoàn', '盤桓', HV, 'Động từ', 'Quanh quẩn, trăn trở mãi không dứt.',
    '', ['trao-duyen'],
    ['Văn chương | "Nỗi riêng riêng những bàn hoàn": Kiều trăn trở suốt đêm vì mối tình dang dở.',
     'Đời sống | Cả đêm anh bàn hoàn suy nghĩ có nên nhận công việc ở xa nhà hay không.']);
  E('Đa đoan', '多端', HV, 'Tính từ', 'Nhiều mối, lắm chuyện rắc rối.',
    '', ['trao-duyen'],
    ['Văn chương | "Cơ trời dâu bể đa đoan": số trời và cuộc đời đổi thay lắm điều rối ren.',
     'Đời sống | Cuộc sống đa đoan, ai cũng có những nỗi niềm riêng.']);

  /* ============================ TỪ THUẦN VIỆT (CỔ, ĐỊA PHƯƠNG) ============================ */
  E('Rồi', '', TC, 'Tính từ', 'Rỗi, rảnh rỗi (từ cổ).',
    '', ['guong-bau-khuyen-ran-43'],
    ['Văn chương | "Rồi hóng mát thuở ngày trường": lúc rảnh rỗi, nhà thơ ra hóng mát vào một ngày dài.',
     'Học tập | Từ "rồi" trong thơ Nguyễn Trãi khác nghĩa với "rồi" (đã xong) ngày nay.'], { nguonGoc: 'Từ cổ' });
  E('Ngày trường', '', TC, 'Danh từ', 'Ngày dài (trường: dài).',
    '', ['guong-bau-khuyen-ran-43'],
    ['Văn chương | "Rồi hóng mát thuở ngày trường": ngày hè dài, nhà thơ có thời gian ngắm cảnh.',
     'Đời sống | Những ngày trường mùa hạ là dịp để học sinh đọc thêm sách.'], { nguonGoc: 'Từ cổ (kết hợp Việt – Hán)' });
  E('Thức', '', TC, 'Danh từ', 'Vẻ, dáng, màu sắc (từ cổ).',
    '', ['guong-bau-khuyen-ran-43'],
    ['Văn chương | "Thạch lựu hiên còn phun thức đỏ": cây lựu bên hiên còn phun màu đỏ thắm.',
     'Học tập | "Phun thức đỏ" là phun ra màu đỏ – từ "thức" ở đây khác hẳn nghĩa "thức dậy" ngày nay.'], { nguonGoc: 'Từ cổ' });
  E('Tịn', '', TC, 'Tính từ', 'Hết, đến tận cùng (từ cổ). "Đã tịn mùi hương" có hai cách hiểu: hương sen đã ngát đến độ tột cùng, hoặc đã hết mùi hương.',
    '', ['guong-bau-khuyen-ran-43'],
    ['Văn chương | "Hồng liên trì đã tịn mùi hương": ao sen hồng đã tỏa hương đến độ tột cùng.',
     'Học tập | Hiểu đúng từ cổ "tịn" giúp ta cảm nhận nhịp chuyển mùa trong bài Cảnh ngày hè.'], { nguonGoc: 'Từ cổ' });
  E('Dắng dỏi', '', TC, 'Tính từ', 'Âm thanh vang lên inh ỏi, rộn rã, liên tiếp.',
    '', ['guong-bau-khuyen-ran-43'],
    ['Văn chương | "Dắng dỏi cầm ve lầu tịch dương": tiếng ve rộn rã như tiếng đàn.',
     'Đời sống | Trưa hè, tiếng ve dắng dỏi trên những tán phượng sân trường.'], { nguonGoc: 'Từ cổ' });
  E('Đòi phương', '', TC, 'Danh từ', 'Mọi nơi, khắp nơi (đòi: nhiều, các).',
    '', ['guong-bau-khuyen-ran-43'],
    ['Văn chương | "Dân giàu đủ khắp đòi phương": mong cho dân khắp mọi nơi đều giàu đủ.',
     'Học tập | "Đòi" (nhiều) là từ cổ, nay còn gặp trong cách nói "đòi phen" (nhiều lần).'], { nguonGoc: 'Từ cổ' });
  E('Lẽ có', '', TC, 'Cụm từ', 'Giá như có, lẽ ra nên có.',
    '', ['guong-bau-khuyen-ran-43'],
    ['Văn chương | "Lẽ có Ngu cầm đàn một tiếng": giá như có cây đàn vua Thuấn để gảy một khúc.',
     'Học tập | "Lẽ có" mở ra một điều ước – cho thấy tấm lòng ưu dân của Nguyễn Trãi.'], { nguonGoc: 'Từ cổ' });
  E('Nài chi', '', TC, 'Cụm từ', 'Cần gì, nề hà gì.',
    '', ['ngon-chi-bai-3'],
    ['Văn chương | "Áo mặc nài chi gấm là": áo mặc chẳng cần gì gấm vóc lụa là.',
     'Học tập | "Nài chi" thể hiện thái độ coi nhẹ vật chất của nhà thơ.'], { nguonGoc: 'Từ cổ' });
  E('Đìa', '', TC, 'Danh từ', 'Ao nhỏ, chỗ trũng có nước.',
    '', ['ngon-chi-bai-3'],
    ['Văn chương | "Nước dưỡng cho thanh đìa thưởng nguyệt": giữ nước ao cho trong để ngắm trăng.',
     'Đời sống | Ở nông thôn Nam Bộ, người ta vẫn gọi ao nhỏ là "đìa".'], { nguonGoc: 'Từ cổ, nay còn dùng ở một số địa phương' });
  E('Ngõ ải', '', TC, 'Danh từ', 'Khoảnh đất trước ngõ được cày lật lên phơi cho khô, tơi (ải).',
    '', ['ngon-chi-bai-3'],
    ['Văn chương | "Đất cày ngõ ải rãnh ương hoa": cày đất trước ngõ, khơi rãnh để ươm hoa.',
     'Đời sống | Sau mùa gặt, bà con cày ải để đất tơi xốp chuẩn bị vụ sau.'], { nguonGoc: 'Từ thuần Việt' });
  E('Câu thần', '', TC, 'Danh từ', 'Câu thơ hay như có thần.',
    '', ['ngon-chi-bai-3'],
    ['Văn chương | "Ngâm được câu thần dắng dắng ca": làm được câu thơ hay, nhà thơ cất tiếng ngâm vang.',
     'Học tập | Có những "câu thần" khiến người đọc nhớ mãi cả một bài thơ.'], { nguonGoc: 'Kết hợp Việt – Hán' });
  E('Cậy', '', TC, 'Động từ', 'Nhờ với niềm tin tưởng, gửi gắm điều hệ trọng.',
    'So với "nhờ", "cậy" có sắc thái tin tưởng tuyệt đối, khiến người được nhờ khó chối từ.',
    ['trao-duyen'],
    ['Văn chương | "Cậy em, em có chịu lời": Kiều gửi gắm Thúy Vân điều hệ trọng nhất đời mình.',
     'Đời sống | "Cậy anh chị trông nom giúp cháu mấy hôm", bà nói khi phải đi viện.'], { nguonGoc: 'Từ thuần Việt' });
  E('Chịu lời', '', TC, 'Cụm động từ', 'Nhận lời (có phần nài ép, thuận theo vì tình thế).',
    '', ['trao-duyen'],
    ['Văn chương | "Cậy em, em có chịu lời": Kiều mong em nhận lời dù biết là điều khó.',
     'Học tập | So sánh "chịu lời" với "nhận lời" để thấy sắc thái ép buộc, hi sinh của Thúy Vân.'], { nguonGoc: 'Từ thuần Việt' });
  E('Nghì', '', TC, 'Danh từ', 'Âm cổ của "nghĩa" (tình nghĩa).',
    '', ['trao-duyen'],
    ['Văn chương | "Nát thân bồ liễu, đền nghì trúc mai": dù tan nát thân mình, Kiều vẫn nguyện đền đáp tình nghĩa.',
     'Học tập | "Nghì" là dấu vết của một cách đọc cổ, cho thấy tiếng Việt biến đổi qua thời gian.'], { nguonGoc: 'Âm cổ (gốc Hán "nghĩa")' });
  E('Tờ mây', '', TC, 'Danh từ', 'Tờ giấy có in hình mây (giấy hoa tiên), dùng để viết lời thề.',
    '', ['trao-duyen'],
    ['Văn chương | "Chiếc vành với bức tờ mây, / Duyên này thì giữ, vật này của chung."',
     'Học tập | Tờ mây và chiếc vành là hai kỉ vật minh chứng cho mối tình Kim – Kiều.'], { nguonGoc: 'Từ thuần Việt (dịch "vân tiên")' });
  E('Của tin', '', TC, 'Danh từ', 'Vật làm tin, vật kỉ niệm để ghi nhớ một lời hẹn ước.',
    '', ['trao-duyen'],
    ['Văn chương | "Mất người còn chút của tin, / Phím đàn với mảnh hương nguyền ngày xưa."',
     'Đời sống | Chiếc nhẫn bà tặng là của tin bà dặn cháu giữ gìn suốt đời.'], { nguonGoc: 'Từ thuần Việt' });
  E('Cui cút', '', TC, 'Tính từ', 'Lủi thủi, đơn độc, lam lũ.',
    '', ['van-te-nghia-si-can-giuoc'],
    ['Văn chương | "Cui cút làm ăn; toan lo nghèo khó": người nông dân vốn chỉ quen lam lũ ruộng đồng.',
     'Đời sống | Bà cụ cui cút một mình nơi xóm nhỏ, con cháu đều đi làm ăn xa.'], { nguonGoc: 'Phương ngữ Nam Bộ' });
  E('Tầm vông', '', TC, 'Danh từ', 'Loại tre đặc ruột ở Nam Bộ; vót nhọn một đầu làm vũ khí.',
    '', ['van-te-nghia-si-can-giuoc'],
    ['Văn chương | "Trong tay cầm một ngọn tầm vông": vũ khí thô sơ mà lòng yêu nước lớn lao.',
     'Lịch sử | Hình ảnh "tầm vông vạt nhọn" gắn liền với những năm đầu kháng chiến ở Nam Bộ.'], { nguonGoc: 'Phương ngữ Nam Bộ' });
  E('Rơm con cúi', '', TC, 'Cụm danh từ', 'Rơm bện chặt thành con cúi để giữ lửa lâu; nghĩa quân dùng thay cho súng hỏa mai.',
    '', ['van-te-nghia-si-can-giuoc'],
    ['Văn chương | "Hỏa mai đánh bằng rơm con cúi, cũng đốt xong nhà dạy đạo kia."',
     'Học tập | Chi tiết "rơm con cúi" cho thấy vũ khí của nghĩa quân thô sơ đến mức nào.'], { nguonGoc: 'Phương ngữ Nam Bộ' });
  E('Mã tà, ma ní', '', TC, 'Danh từ', 'Mã tà: lính cảnh sát; ma ní: lính thủy – những người do thực dân Pháp tuyển mộ.',
    '', ['van-te-nghia-si-can-giuoc'],
    ['Văn chương | "Kẻ đâm ngang, người chém dọc, làm cho mã tà ma ní hồn kinh."',
     'Học tập | "Mã tà", "ma ní" là những từ vay mượn xuất hiện ở Nam Bộ thời Pháp thuộc.'], { alias: ['mã tà'], nguonGoc: 'Từ vay mượn (Nam Bộ thế kỷ XIX)' });
  E('Ống khói', '', TC, 'Danh từ', 'Ở bài văn tế: tàu chạy bằng máy hơi nước của giặc Pháp.',
    '', ['van-te-nghia-si-can-giuoc'],
    ['Văn chương | "Ngày xem ống khói chạy đen sì, muốn ra cắn cổ": căm thù giặc đến tột độ.',
     'Học tập | Gọi tàu giặc là "ống khói" là cách nói hoán dụ quen thuộc của người nông dân.'], { nguonGoc: 'Từ thuần Việt (hoán dụ)' });
  E('Ngất ngưởng', '', TC, 'Tính từ', 'Nghĩa gốc: ở trên cao, chênh vênh, không vững; trong bài: phong cách sống khác người, tự tin, ngông nghênh, vượt ra ngoài khuôn phép.',
    '', ['bai-ca-ngat-nguong'],
    ['Văn chương | "Đời ai ngất ngưởng như ông!": Nguyễn Công Trứ tự hào về lối sống khác đời của mình.',
     'Đời sống | Ông cụ ngồi ngất ngưởng trên lưng trâu, vừa đi vừa thổi sáo.'], { nguonGoc: 'Từ láy thuần Việt' });
  E('Đạc ngựa bò vàng', '', TC, 'Cụm danh từ', 'Đạc ngựa: cái nhạc (chuông) đeo cổ ngựa. Khi về hưu, Nguyễn Công Trứ cưỡi bò vàng đeo đạc ngựa – một hành vi "ngất ngưởng", thách thức thói thường.',
    '', ['bai-ca-ngat-nguong'],
    ['Văn chương | "Đạc ngựa bò vàng đeo ngất ngưởng": ông cưỡi bò đeo nhạc ngựa, mặc cho thiên hạ cười chê.',
     'Học tập | Chi tiết "đạc ngựa bò vàng" cho thấy cái ngông của một ông quan về hưu.'], { nguonGoc: 'Kết hợp Việt – Hán' });
  E('Một đôi dì', '', TC, 'Cụm danh từ', 'Các cô gái trẻ (người hát, cô đầu) theo hầu.',
    '', ['bai-ca-ngat-nguong'],
    ['Văn chương | "Gót tiên theo đủng đỉnh một đôi dì": ông quan về hưu lên chùa mà có các cô gái trẻ theo sau.',
     'Học tập | Hình ảnh "một đôi dì" góp phần tạo nên vẻ ngông nghênh, phóng túng của nhân vật trữ tình.'], { nguonGoc: 'Từ thuần Việt' });
  E('Bụt', '', TC, 'Danh từ', 'Phật (cách gọi cổ của người Việt, gốc từ "Buddha").',
    '', ['bai-ca-ngat-nguong', 'huong-son-phong-canh-ca'],
    ['Văn chương | "Bụt cũng nực cười ông ngất ngưởng."',
     'Văn hóa | Trong truyện cổ tích Việt Nam, ông Bụt thường hiện lên giúp đỡ người hiền lành.'], { nguonGoc: 'Từ cổ (gốc Phạn)' });

  /* ============================ TÊN RIÊNG ============================ */
  E('Tố Như', '素如', TR, 'Danh từ riêng', 'Tên chữ (tự) của Nguyễn Du (1766 – 1820); hiệu là Thanh Hiên.',
    '', ['doc-tieu-thanh-ki'],
    ['Văn chương | "Thiên hạ hà nhân khấp Tố Như?": hơn ba trăm năm sau, ai người khóc Tố Như?',
     'Văn hóa | Năm 2015, Việt Nam và UNESCO cùng kỉ niệm 250 năm năm sinh Nguyễn Du (Tố Như).']);
  E('Hy Văn', '希文', TR, 'Danh từ riêng', 'Biệt hiệu của Nguyễn Công Trứ (1778 – 1858).',
    '', ['bai-ca-ngat-nguong'],
    ['Văn chương | "Ông Hy Văn tài bộ đã vào lồng": Nguyễn Công Trứ tự gọi mình bằng biệt hiệu.',
     'Học tập | Biết "Hy Văn" là biệt hiệu của tác giả, ta thấy cách tự xưng đầy tự tin, tự hào.']);
  E('Trương Thiếu bảo', '張少保', TR, 'Danh từ riêng', 'Tức Trương Hán Siêu (? – 1354), danh thần đời Trần, tác giả Bạch Đằng giang phú; Nguyễn Trãi gọi theo chức Thiếu bảo của ông.',
    'Tương truyền ông đặt tên núi Dục Thúy và viết bài "Dục Thúy sơn Linh Tế tháp ký" (1343) khắc trên vách núi – nay thuộc quần thể ma nhai núi Non Nước, di sản tư liệu khu vực (2026).',
    ['duc-thuy-son'],
    ['Văn chương | "Hữu hoài Trương Thiếu bảo": Nguyễn Trãi bày tỏ niềm kính nhớ bậc tiền bối tài đức đời Trần.',
     'Lịch sử | Bài ký của Trương Thiếu bảo trên núi Non Nước nay đã được UNESCO ghi danh.']);
  E('Tiểu Thanh', '小青', TR, 'Danh từ riêng', 'Người con gái tài sắc đời Minh (Trung Quốc), làm lẽ, bị vợ cả ghen, mất năm mười tám tuổi; tượng trưng cho kiếp "tài hoa bạc mệnh".',
    'Tiểu Thanh giỏi thơ văn, âm nhạc; bị vợ cả bắt ra ở riêng trên núi Cô Sơn bên Tây Hồ (Hàng Châu), buồn khổ sinh bệnh mà mất. Thơ từ bị đốt, chỉ còn một phần được chép lại.',
    ['doc-tieu-thanh-ki'],
    ['Văn chương | Đọc "phần dư" thơ của Tiểu Thanh, Nguyễn Du thương người mà cũng tự thương mình.',
     'Nghị luận | Số phận nàng Tiểu Thanh là lời tố cáo những định kiến đã vùi dập tài năng của người phụ nữ xưa.']);
  E('Bạch Đằng', '白藤', TR, 'Danh từ riêng', 'Sông Bạch Đằng (Quảng Ninh – Hải Phòng), nơi diễn ra các chiến thắng năm 938 (Ngô Quyền), 981 (Lê Hoàn) và 1288 (Trần Hưng Đạo).',
    '', ['bach-dang-hai-khau', 'bach-dang-giang-tran-minh-tong'],
    ['Văn chương | "Khinh khởi ngâm phàm quá Bạch Đằng": Nguyễn Trãi giương buồm thơ qua cửa biển lịch sử.',
     'Lịch sử | Bãi cọc Bạch Đằng là chứng tích của nghệ thuật quân sự tài tình của cha ông.']);
  E('Thăng Long', '昇龍', TR, 'Danh từ riêng', 'Tên kinh đô do Lý Công Uẩn đặt năm 1010 khi dời đô ra thành Đại La (nay là Hà Nội).',
    'Tương truyền khi thuyền vua đến Đại La, thấy rồng vàng bay lên, nên đặt tên là Thăng Long (rồng bay lên).',
    ['thien-do-chieu'],
    ['Lịch sử | Năm 1010, Lý Công Uẩn dời đô từ Hoa Lư ra Đại La và đổi tên thành Thăng Long.',
     'Báo chí | Năm 2010, Hà Nội long trọng kỉ niệm 1000 năm Thăng Long.'],
    { alias: ['Đại La'] });
  E('Lam Sơn', '藍山', TR, 'Danh từ riêng', 'Vùng đất ở Thanh Hóa, quê hương Lê Lợi, nơi khởi phát cuộc khởi nghĩa chống quân Minh (1418 – 1427).',
    '', ['binh-ngo-dai-cao'],
    ['Văn chương | "Ta đây: Núi Lam Sơn dấy nghĩa, chốn hoang dã nương mình."',
     'Lịch sử | Khởi nghĩa Lam Sơn kéo dài mười năm và kết thúc thắng lợi năm 1427.']);
  E('Văn Miếu – Quốc Tử Giám', '文廟・國子監', TR, 'Danh từ riêng', 'Văn Miếu (dựng năm 1070) thờ Khổng Tử và các bậc hiền triết; Quốc Tử Giám (lập năm 1076) là trường đại học đầu tiên của nước ta.',
    'Nơi đây có 82 tấm bia tiến sĩ – di sản tư liệu thế giới (2011).',
    ['hien-tai-nguyen-khi-quoc-gia'],
    ['Lịch sử | Văn Miếu – Quốc Tử Giám được xem là trường đại học đầu tiên của Việt Nam.',
     'Đời sống | Trước mỗi kì thi, nhiều học sinh đến Văn Miếu xin chữ, cầu may.'],
    { alias: ['Văn Miếu', 'Quốc Tử Giám'] });
  E('Dục Thúy', '浴翠', TR, 'Danh từ riêng', 'Núi Dục Thúy (núi Non Nước) ở cửa sông Đáy, thành phố Ninh Bình; tên núi nghĩa là "chim trả tắm".',
    '', ['duc-thuy-son'],
    ['Văn chương | Nguyễn Trãi ví núi Dục Thúy như đóa sen nổi trên mặt nước.',
     'Du lịch | Núi Non Nước (Dục Thúy) nay là điểm đến của những ai muốn tìm dấu thơ văn xưa.'],
    { alias: ['Non Nước'] });
  E('Cần Giuộc', '', TR, 'Danh từ riêng', 'Địa danh thuộc tỉnh Long An; nơi nghĩa quân tập kích đồn giặc Pháp cuối năm 1861.',
    '', ['van-te-nghia-si-can-giuoc'],
    ['Văn chương | "Đoái sông Cần Giuộc, cỏ cây mấy dặm sầu giăng."',
     'Lịch sử | Trận tập kích đồn Cần Giuộc là một trong những trận đánh đầu tiên của nhân dân Nam Bộ chống thực dân Pháp.']);
  E('Hương Sơn', '香山', TR, 'Danh từ riêng', 'Quần thể danh thắng chùa Hương (Mỹ Đức, Hà Nội), có động Hương Tích được mệnh danh "Nam thiên đệ nhất động".',
    '', ['huong-son-phong-canh-ca'],
    ['Văn chương | "Bầu trời, cảnh Bụt, / Thú Hương Sơn ao ước bấy lâu nay."',
     'Du lịch | Mùa xuân, hàng vạn du khách đi thuyền trên suối Yến để vào chùa Hương.'],
    { alias: ['Hương Tích', 'chùa Hương'] });

  /* ======================= CHUẨN HÓA ======================= */
  const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const seen = new Set();
  window.HN_LEXICON = RAW.map((e, i) => {
    let id = 'lx-' + slug(e.term); while (seen.has(id)) id += '-2'; seen.add(id);
    return Object.assign({ id, order: i + 1 }, e);
  });
})();
