export interface ChapterMeta {
  id: string;
  number: string;
  index: number;
  shortTitle: string;
  title: string;
  subtitle: string;
  kicker: string;
}

export interface HistoricalMilestone {
  id: string;
  year: string;
  era: string;
  title: string;
  summary: string;
  detail: string;
  architectOrFigure: string;
  archiveRef: string;
  significance: string;
}

export interface ArchitecturalDetail {
  id: string;
  index: number;
  name: string;
  shortName: string;
  hotspotX: number; // percentage from left
  hotspotY: number; // percentage from top
  material: string;
  proportion: string;
  tropicalAdaptation: string;
  description: string;
}

export interface ConservationTopic {
  id: string;
  label: string;
  title: string;
  period: string;
  lead: string;
  paragraphs: string[];
  keyTakeaway: string;
}

export const HERITAGE_IMAGES = {
  heroFacade: '/src/assets/images/post_office_hero_facade_1796407422766.jpg',
  introAtrium: '/src/assets/images/post_office_intro_atrium_1796407423411.jpg',
  archiveClock: '/src/assets/images/post_office_archive_clock_1796407424181.jpg',
  vaultDetail: '/src/assets/images/post_office_vault_detail_1796407423930.jpg',
  heritageCraft: '/src/assets/images/post_office_heritage_craft_1796407425183.jpg',
  duskEpilogue: '/src/assets/images/post_office_dusk_epilogue_1796407425872.jpg',
} as const;

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'chuong-1',
    number: '01',
    index: 1,
    shortTitle: 'Trang chủ',
    title: 'Bưu điện Thành phố Hồ Chí Minh',
    subtitle: 'Kiệt tác kiến trúc thế kỷ XIX giữa lòng đô thị phương Nam',
    kicker: 'Hồ sơ Di sản · 1891 — Hiện tại',
  },
  {
    id: 'chuong-2',
    number: '02',
    index: 2,
    shortTitle: 'Giới thiệu',
    title: 'Nhịp cầu ký ức của Sài Gòn',
    subtitle: 'Nơi di sản kiến trúc song hành cùng đời sống bưu chính đương đại',
    kicker: 'Chương 02 · Tổng quan di sản',
  },
  {
    id: 'chuong-3',
    number: '03',
    index: 3,
    shortTitle: 'Lịch sử',
    title: 'Biên niên sử hình thành',
    subtitle: 'Từ trạm dây thép năm 1860 đến biểu tượng kiến trúc hơn một thế kỷ',
    kicker: 'Chương 03 · Dòng thời gian',
  },
  {
    id: 'chuong-4',
    number: '04',
    index: 4,
    shortTitle: 'Kiến trúc',
    title: 'Giải phẫu không gian & kết cấu',
    subtitle: 'Sự giao thoa giữa Tân Cổ điển Pháp và kỹ nghệ sắt nhiệt đới hóa',
    kicker: 'Chương 04 · Khám phá chi tiết',
  },
  {
    id: 'chuong-5',
    number: '05',
    index: 5,
    shortTitle: 'Bảo tồn',
    title: 'Gìn giữ sắc vàng nguyên bản',
    subtitle: 'Bảo tồn thích ứng công trình lịch sử trong nhịp sống thành phố mới',
    kicker: 'Chương 05 · Công tác bảo tồn',
  },
  {
    id: 'chuong-6',
    number: '06',
    index: 6,
    shortTitle: 'Kết thúc',
    title: 'Cánh thư vượt thời gian',
    subtitle: 'Lời kết và chỉ dẫn tham quan không gian di sản sống',
    kicker: 'Chương 06 · Vĩ thanh & Tham quan',
  },
];

export const HERO_METRICS = [
  {
    value: '1886 — 1891',
    label: 'Giai đoạn tái thiết công trình hiện hữu',
  },
  {
    value: '02 Công xã Paris',
    label: 'Tọa độ trung tâm Phường Bến Nghé, Quận 1',
  },
  {
    value: '3.600 m²',
    label: 'Quy mô mặt bằng tổ hợp bưu chính trung tâm',
  },
  {
    value: '135+ năm',
    label: 'Duy trì hoạt động bưu chính không gián đoạn',
  },
];

export const HISTORICAL_MILESTONES: HistoricalMilestone[] = [
  {
    id: 'ms-1860',
    year: '1860',
    era: 'Khởi thủy viễn thông',
    title: 'Trạm dây thép đầu tiên tại Sài Gòn',
    summary:
      'Sở Bưu điện Sài Gòn được thiết lập bước đầu phục vụ thông tin liên lạc hành chính và thương mại đường biển.',
    detail:
      'Vào tháng 11 năm 1860, chính quyền thuộc địa tại Gia Định cho lập trạm điện tín (Sở Dây thép) nhằm kết nối tin tức giữa Sài Gòn và các đồn trú ven sông. Cơ sở ban đầu có quy mô khiêm tốn bằng gỗ và gạch vữa đơn giản trên khu đất lân cận đại lộ Norodom và Nhà thờ Đức Bà tương lai.',
    architectOrFigure: 'Sở Dây thép Nam Kỳ',
    archiveRef: 'Tư liệu lưu trữ · Ký hiệu HS-1860/SG',
    significance: 'Đặt nền móng cho mạng lưới bưu chính và điện báo hiện đại đầu tiên tại miền Nam Việt Nam.',
  },
  {
    id: 'ms-1863',
    year: '1863',
    era: 'Phát hành tem thư',
    title: 'Khai trương trụ sở bưu điện đầu tiên & con tem Cò',
    summary:
      'Ngày 13 tháng 01 năm 1863, tòa nhà bưu điện thế hệ thứ nhất chính thức mở cửa đón công chúng gửi thư từ và bưu kiện.',
    detail:
      'Cùng với sự ra đời của trụ sở đầu tiên, những con tem thư đầu tiên mang biểu tượng chim cò (hay còn gọi là tem "Con Cò") được phát hành để phục vụ lưu thông thư tín giữa Sài Gòn, các tỉnh Nam Kỳ và tuyến hàng hải viễn dương đi Pháp.',
    architectOrFigure: 'Hệ thống Bưu chính Đông Dương sơ khai',
    archiveRef: 'Tư liệu lưu trữ · Ký hiệu BD-1863/TC',
    significance: 'Chính thức đưa Sài Gòn vào mạng lưới bưu chính hàng hải quốc tế thế kỷ XIX.',
  },
  {
    id: 'ms-1886',
    year: '1886 — 1891',
    era: 'Tái thiết kiệt tác',
    title: 'Xây dựng Bưu điện Trung tâm Sài Gòn hiện hữu',
    summary:
      'Do nhu cầu giao thương tăng vọt, công trình cũ được thay thế bằng tòa nhà đồ sộ do Marie-Alfred Foulhoux và Auguste-Henri Villedieu thiết kế.',
    detail:
      'Bản vẽ kiến trúc mang dấu ấn của Auguste-Henri Villedieu cùng sự chỉ đạo hoàn thiện của Kiến trúc sư trưởng Marie-Alfred Foulhoux. Hệ khung mái vòm thép tiền chế được gia công theo tinh thần kỹ nghệ kết cấu tiên tiến của xưởng Eiffel tại Pháp rồi vận chuyển bằng tàu thủy sang lắp dựng tại Sài Gòn trong suốt 5 năm.',
    architectOrFigure: 'KTS. Auguste-Henri Villedieu & Marie-Alfred Foulhoux',
    archiveRef: 'Tư liệu lưu trữ · Hồ sơ Công chánh 1886',
    significance: 'Định hình diện mạo Tân Cổ điển uy nghi còn nguyên vẹn cho tới ngày nay.',
  },
  {
    id: 'ms-1892',
    year: '1892 — 1936',
    era: 'Hoàn thiện mỹ thuật',
    title: 'Hai bức bích họa bản đồ & đồng hồ mặt tiền',
    summary:
      'Hoàn thiện các chi tiết biểu tượng bên trong đại sảnh gồm hai bản đồ địa lý – điện báo cỡ lớn và đồng hồ mặt tiền Thụy Sĩ.',
    detail:
      'Hai bức bản đồ vẽ tay tinh xảo đặt đối xứng hai bên tiền sảnh ghi lại mạng lưới đường dây điện báo Sài Gòn – Nam Kỳ và Campuchia năm 1892 (Saigon et ses environs 1892) cùng tuyến đường dây thép Đông Dương năm 1936. Phía trên mái vòm lối vào là chiếc đồng hồ tròn do Thụy Sĩ chế tác năm 1889.',
    architectOrFigure: 'Các họa sư bản đồ Sở Công chánh Đông Dương',
    archiveRef: 'Tư liệu lưu trữ · Hiện vật Bảo tồn Cấp Thành phố',
    significance: 'Biến không gian giao dịch công cộng thành một bảo tàng địa lý và lịch sử viễn thông sống động.',
  },
  {
    id: 'ms-1975',
    year: '1975',
    era: 'Chuyển giao lịch sử',
    title: 'Đổi tên thành Bưu điện Trung tâm Thành phố Hồ Chí Minh',
    summary:
      'Công trình tiếp tục sứ mệnh huyết mạch thông tin liên lạc trong thời kỳ thống nhất đất nước và đổi mới.',
    detail:
      'Sau năm 1975, tòa nhà mang tên Bưu điện Trung tâm Thành phố Hồ Chí Minh. Dù trải qua nhiều thế hệ công nghệ từ điện báo Morse, điện thoại quay số đường dài đến bưu chính chuyển phát nhanh, kiến trúc cốt lõi của đại sảnh vẫn được tôn trọng và giữ gìn gần như nguyên trạng.',
    architectOrFigure: 'Bưu điện Thành phố Hồ Chí Minh',
    archiveRef: 'Tư liệu lưu trữ · Biên bản Tiếp quản 1975',
    significance: 'Bảo toàn tính liên tục của một công trình di sản công cộng không bị biến đổi công năng.',
  },
  {
    id: 'ms-2015',
    year: '2014 — Nay',
    era: 'Di sản sống đương đại',
    title: 'Trùng tu sắc vàng lịch sử & biểu tượng văn hóa đô thị',
    summary:
      'Công trình trải qua đợt đại tu mặt tiền và được vinh danh trong nhóm những bưu điện đẹp nhất châu Á và thế giới.',
    detail:
      'Đợt trùng tu 2014–2015 đã khơi dậy sự quan tâm sâu sắc của giới kiến trúc sư và người dân thành phố về sắc vàng nguyên bản của di sản. Ngày nay, bên cạnh việc đón hàng triệu lượt du khách mỗi năm, nơi đây vẫn lưu giữ ký ức đặc biệt về cụ Dương Văn Ngộ — người viết thư thuê cuối cùng của Sài Gòn suốt hơn ba thập kỷ.',
    architectOrFigure: 'Trung tâm Bảo tồn Di tích & Cộng đồng yêu di sản Sài Gòn',
    archiveRef: 'Tư liệu lưu trữ · Hồ sơ Tu bổ 2015',
    significance: 'Minh chứng mẫu mực cho mô hình bảo tồn di sản sống gắn kết ký ức tập thể đô thị.',
  },
];

export const ARCHITECTURAL_DETAILS: ArchitecturalDetail[] = [
  {
    id: 'arch-vault',
    index: 1,
    name: 'Vòm sắt uốn cong & Giàn kèo thép tiền chế',
    shortName: 'Vòm thép tiền chế',
    hotspotX: 50,
    hotspotY: 24,
    material: 'Thép rèn tán đinh & gang đúc sơn xanh rêu đậm',
    proportion: 'Nhịp vòm rộng hơn 18m, cao đỉnh vòm xấp xỉ 16m',
    tropicalAdaptation: 'Tạo khối không khí đối lưu lớn phía trên, tách bức xạ nhiệt của mái lợp ra khỏi tầm sinh hoạt bên dưới.',
    description:
      'Hệ khung vòm cong mang đậm tinh thần công nghiệp cuối thế kỷ XIX gợi nhớ các nhà ga châu Âu. Từng thanh kèo được đục lỗ hoa văn tinh tế để giảm trọng lượng thị giác, đồng thời phô diễn vẻ đẹp kết cấu lộ thiên không cần trần giả che lấp.',
  },
  {
    id: 'arch-skylight',
    index: 2,
    name: 'Hệ mái kính & Cửa sổ vòm cao lấy sáng',
    shortName: 'Mái kính lấy sáng',
    hotspotX: 35,
    hotspotY: 16,
    material: 'Kính mờ tán xạ ánh sáng & khung thép mảnh',
    proportion: 'Chạy dọc suốt trục chính đại sảnh dài hơn 60m',
    tropicalAdaptation: 'Lọc tia nắng gắt miền nhiệt đới thành nguồn sáng dịu vàng ấm, giảm phụ thuộc vào chiếu sáng nhân tạo ban ngày.',
    description:
      'Bố cục mái kính trung tâm kết hợp hai dãy cửa sổ vòm cao hai bên tường tạo nên hiệu ứng "ánh sáng từ trên cao", làm nổi bật chiều sâu hun hút của đại sảnh và tôn vinh đường cong nhịp nhàng của các vòm cuốn.',
  },
  {
    id: 'arch-columns',
    index: 3,
    name: 'Hàng cột gang đầu thức Corinth & Đai liên kết',
    shortName: 'Cột gang Corinth',
    hotspotX: 16,
    hotspotY: 52,
    material: 'Gang đúc nguyên khối phủ sơn dầu truyền thống',
    proportion: 'Hai hàng cột đối xứng chia đại sảnh thành 3 gian rõ rệt',
    tropicalAdaptation: 'Tiết diện cột thanh mảnh giúp không gian mặt đất thông thoáng tối đa, đón gió tự nhiên từ cửa chính và hai hành lang bên.',
    description:
      'Mỗi trụ cột gang vươn lên với phần đầu cột chạm khắc lá ô rô cách điệu theo thức Corinth cổ điển, đỡ lấy hệ vòm sườn ngang và lan can trang trí hoa văn rèn tinh xảo.',
  },
  {
    id: 'arch-lamps',
    index: 4,
    name: 'Hệ đèn cầu đồng treo & Quầy giao dịch đối xứng',
    shortName: 'Đèn cầu & Quầy gỗ',
    hotspotX: 79,
    hotspotY: 66,
    material: 'Đồng thau, thủy tinh mờ và gỗ tếch đánh vecni',
    proportion: 'Nhịp treo đều đặn theo bước cột 5,2m dọc hai hành lang',
    tropicalAdaptation: 'Tỏa ánh sáng vàng ấm hài hòa với tông tường sơn vôi vàng đất son và nền gạch bông mát lạnh dưới chân.',
    description:
      'Các dãy quầy gỗ dài chạy dọc hai cánh đại sảnh vẫn giữ được nét trang nghiêm của một công sở thế kỷ XIX. Ánh sáng ấm từ những quả cầu thủy tinh treo cao tạo cảm giác gần gũi, tĩnh tại giữa lòng thành phố náo nhiệt.',
  },
  {
    id: 'arch-floor',
    index: 5,
    name: 'Nền gạch bông cổ & Trục bản đồ cuối sảnh',
    shortName: 'Gạch bông & Trục sảnh',
    hotspotX: 50,
    hotspotY: 85,
    material: 'Gạch xi măng ép thủ công họa tiết hình học & gỗ sẫm',
    proportion: 'Trục đối xứng hướng tâm dẫn thẳng tới đồng hồ và bản đồ cổ',
    tropicalAdaptation: 'Bề mặt gạch bông dày có khả năng giữ mát tự nhiên, chống ẩm và chịu mật độ bước chân hàng triệu lượt khách qua hơn một thế kỷ.',
    description:
      'Mặt sàn lát gạch bông với hoa văn hình học viền nâu đất – vàng kem chia thành các ô thảm lớn, dẫn ánh nhìn dọc theo trục trung tâm tới bức chân dung trang trọng và hai tấm bản đồ địa lý cổ hai bên.',
  },
];

export const FACADE_ORNAMENTS = [
  {
    code: 'MT-01',
    title: 'Đồng hồ mặt tiền 1889',
    description:
      'Đặt chính giữa vòm cửa ra vào với số La Mã thanh mảnh, bao quanh bởi vòng hoa điêu khắc nổi và dòng chữ ghi dấu năm hoàn thiện.',
  },
  {
    code: 'MT-02',
    title: 'Phù điêu danh nhân viễn thông',
    description:
      'Trên phần tường ngoại thất dọc các khung cửa vòm là bảng tên tôn vinh các nhà khoa học đặt nền móng cho điện học và điện tín như Benjamin Franklin, Michael Faraday, Alessandro Volta, André-Marie Ampère.',
  },
  {
    code: 'NT-03',
    title: 'Hai bức bản đồ vẽ tay 1892 & 1936',
    description:
      'Treo đối xứng ở hai vách tường tiền sảnh, tái hiện bản đồ Sài Gòn và vùng phụ cận năm 1892 cùng mạng lưới đường dây điện báo Nam Kỳ và Campuchia năm 1936.',
  },
];

export const CONSERVATION_TOPICS: ConservationTopic[] = [
  {
    id: 'color-restoration',
    label: 'Sắc vàng nguyên bản',
    title: 'Bài học từ cuộc trùng tu sắc vàng đất son (2014 — 2015)',
    period: 'Giai đoạn 2014 — 2015',
    lead: 'Đợt sơn sửa mặt tiền đầu năm 2015 từng tạo nên cuộc đối thoại sôi nổi giữa các nhà bảo tồn, kiến trúc sư và công chúng yêu Sài Gòn.',
    paragraphs: [
      'Khi lớp sơn mới có phần tươi gắt được phủ lên trong giai đoạn đầu thi công, cộng đồng chuyên môn đã nhanh chóng lên tiếng về việc màu sắc ấy làm mất đi vẻ trầm mặc cổ kính vốn thuộc về ký ức đô thị. Tiếp thu ý kiến đóng góp, đơn vị quản lý và các chuyên gia bảo tồn đã dừng thi công để đối chiếu mẫu vật liệu cũ.',
      'Qua quá trình cạo bóc khảo sát các lớp vữa lịch sử và điều chỉnh công thức pha màu sơn vôi khoáng chất, tông vàng đất son (ochre) pha chút nâu ấm dịu mắt đã được phục hồi, giúp công trình lấy lại sự hòa quyện tinh tế với gạch đỏ Nhà thờ Đức Bà bên cạnh.',
    ],
    keyTakeaway: 'Bảo tồn màu sắc kiến trúc đòi hỏi sự thấu hiểu lớp patina thời gian chứ không đơn thuần là làm mới bề mặt.',
  },
  {
    id: 'craft-preservation',
    label: 'Nội thất & Hiện vật',
    title: 'Gìn giữ vật liệu thủ công và đồ nội thất nguyên bản',
    period: 'Bảo trì định kỳ hàng năm',
    lead: 'Giá trị của Bưu điện Thành phố không chỉ nằm ở lớp vỏ mặt tiền mà còn trú ngụ trong từng thớ gỗ tếch, lưới đồng và viên gạch bông dưới chân.',
    paragraphs: [
      'Hàng loạt buồng điện thoại gỗ dọc hai bên tường tiền sảnh — nơi từng kết nối hàng vạn cuộc gọi đường dài xuyên lục địa — được bảo dưỡng định kỳ bằng phương pháp đánh dầu và giữ nguyên phần kính mài, tay nắm đồng và ghế đẩu gỗ tròn.',
      'Hai bức bản đồ cổ 1892 và 1936 cùng hệ nền gạch bông xi măng thế kỷ XIX được kiểm soát độ ẩm và bảo vệ khỏi tác động cơ học trực tiếp, đảm bảo tuổi thọ lâu dài giữa điều kiện khí hậu nóng ẩm của miền Nam.',
    ],
    keyTakeaway: 'Mỗi chi tiết nội thất nhỏ đều là chứng nhân vật chất cho tiến trình hiện đại hóa ngành bưu chính Việt Nam.',
  },
  {
    id: 'living-heritage',
    label: 'Di sản sống đương đại',
    title: 'Cân bằng giữa công năng bưu cục và không gian văn hóa mở',
    period: 'Hiện tại & Tương lai',
    lead: 'Khác với nhiều công trình di sản bị đóng khung thành bảo tàng tĩnh, Bưu điện Thành phố Hồ Chí Minh vẫn vận hành đúng sứ mệnh khai sinh từ năm 1891.',
    paragraphs: [
      'Du khách bước qua cánh cổng vòm có thể vừa chiêm ngưỡng kết cấu vòm thép trăm năm tuổi, vừa trực tiếp mua tem, viết bưu thiếp và gửi đi khắp năm châu tại chính những quầy giao dịch gỗ cổ kính.',
      'Di sản còn được nuôi dưỡng bởi ký ức con người — đặc biệt là hình ảnh cụ Dương Văn Ngộ (1930–2023), người viết thư thuê cuối cùng ngồi bên chiếc bàn gỗ góc sảnh suốt hơn 30 năm, truyền cảm hứng về giá trị của chữ viết tay trong kỷ nguyên số.',
    ],
    keyTakeaway: 'Công năng nguyên bản được tiếp nối chính là phương thức bảo tồn bền vững nhất cho một công trình kiến trúc công cộng.',
  },
];

export const CONSERVATION_METRICS = [
  { value: '100%', label: 'Không gian đại sảnh mở cửa tự do cho công chúng' },
  { value: '02', label: 'Bức bản đồ địa lý – viễn thông cổ được bảo quản' },
  { value: '14', label: 'Buồng điện thoại gỗ cổ nguyên bản còn lưu giữ' },
  { value: '2015', label: 'Năm hoàn tất phục hồi sắc vàng ochre lịch sử' },
];

export const VISITOR_INFO = [
  {
    label: 'Địa chỉ di sản',
    value: 'Số 02 Công xã Paris, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh',
    note: 'Nằm đối diện Nhà thờ Đức Bà Sài Gòn và cạnh Đường sách Thành phố.',
  },
  {
    label: 'Thời gian mở cửa',
    value: 'Thứ Hai – Thứ Bảy: 07:30 – 18:00 · Chủ Nhật: 08:00 – 17:00',
    note: 'Miễn phí tham quan đại sảnh; các quầy bưu chính hoạt động theo giờ hành chính.',
  },
  {
    label: 'Nghi thức tham quan',
    value: 'Giữ trật tự · Không cản trở khu vực giao dịch bưu chính',
    note: 'Khuyến khích gửi một tấm bưu thiếp viết tay để trải nghiệm trọn vẹn di sản sống.',
  },
];
