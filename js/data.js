/* =========================================================
   ULIS HEALTHY BITES – DỮ LIỆU CỦA WEB
   ---------------------------------------------------------
   👉 Nhóm chỉ cần sửa file NÀY để đổi thực đơn, giá, calo,
      đối tác, combo, đánh giá, phí ship, mã giảm giá...
      không cần đụng tới code khác.

   Ảnh món ăn: images/mon/mon-01.jpg … mon-15.jpg (đánh số
   theo đúng số thứ tự món trong menu). Nếu thiếu ảnh, web tự
   hiện hình minh họa bằng emoji nên không bị lỗi.
   ========================================================= */

/* ---------- ĐỐI TÁC BẾP ---------- */
const PARTNERS = [
  {
    id: "p1",
    name: "Bếp E.dep",
    short: "Bếp E.dep",
    tagline: "Chuyên Bữa Sáng & Món Sợi Eat-Clean",
    logo: "images/doi-tac/doi-tac-1.jpg",
    color: "#2f6b1f",
    info: "Khu vực: Xuân Đỉnh, Hà Nội (giao nhanh 15–20 phút tới khu vực Cầu Giấy)",
    infoIcon: "fa-location-dot",
    intro: "Chuyên gia bữa sáng dinh dưỡng và các dòng bún, mì sợi ít calo giúp sinh viên nạp năng lượng nhanh gọn, nhẹ bụng trước giờ lên lớp.",
    commitments: [
      { title: "Nguyên liệu chuẩn sạch", text: "Bánh mì nguyên cám 100%, sợi nưa kiểm soát đường huyết, sốt mè rang & sữa chua tự pha ít béo." },
      { title: "Chế biến mới mỗi sáng", text: "Làm nóng theo đơn đặt trước, tách riêng nước sốt để giữ trọn độ giòn tươi của rau củ và vỏ bánh." },
    ],
    role: "Nhóm bữa sáng & món sợi",
  },
  {
    id: "p2",
    name: "Bếp nhà Min",
    short: "Bếp nhà Min",
    tagline: "Chuyên Cơm Healthy Cân Bằng Dinh Dưỡng",
    logo: "images/doi-tac/doi-tac-2.jpg",
    color: "#76a828",
    info: "Tiêu chuẩn: Bếp trung tâm chuyên dụng, vận hành khép kín một chiều",
    infoIcon: "fa-shield-halved",
    intro: "Đơn vị chuyên sâu về cơm gạo lứt và khẩu phần giàu đạm, mang đến bữa trưa – tối ngon miệng, chuẩn khoa học như cơm nhà nấu.",
    commitments: [
      { title: "Bếp khép kín chuẩn VSATTP", text: "Tách biệt hoàn toàn khu sơ chế sống và khu nấu chín; thực phẩm tươi nhập mới mỗi ngày, không dùng đồ đông lạnh lưu kho." },
      { title: "Chuẩn xác từng Macro", text: "Cân định lượng điện tử từng phần tinh bột – đạm – rau, chế biến ít dầu ô liu và gia vị giảm muối." },
    ],
    role: "Toàn bộ thực đơn cơm chính",
  },
  {
    id: "p3",
    name: "Bếp nhà Gừng",
    short: "Bếp nhà Gừng",
    tagline: "Chuyên Nước Ép & Bữa Phụ Lành Mạnh",
    logo: "images/doi-tac/doi-tac-3.jpg",
    color: "#b9b25a",
    info: "Tiêu chuẩn: Xưởng sơ chế lạnh & pha chế đồ uống tươi nguyên chất",
    infoIcon: "fa-snowflake",
    intro: "Cung cấp vitamin, chất xơ và lợi khuẩn tự nhiên từ trái cây tươi theo mùa cùng sữa chua yến mạch giúp duy trì sự tỉnh táo suốt ngày dài.",
    commitments: [
      { title: "Cam kết 3 Không", text: "Không đường tinh luyện, không pha loãng nước, không chất bảo quản." },
      { title: "Công nghệ ép chậm & ủ lạnh", text: "Giữ trọn enzyme tự nhiên từ cam, cà rốt; trái cây gọt cắt trong phòng lạnh và bảo quản chuẩn 2–4°C." },
    ],
    role: "Nhóm trái cây, sữa chua & nước ép",
  },
];

/* ---------- THỰC ĐƠN ----------
   meal: "sang" (bữa sáng) | "chinh" (trưa/tối) | "phu" (bữa phụ)
   price: giá (đồng) • kcal: calo • protein/carb/fat/fiber: gam
   label: nhãn hiển thị trên ảnh món (VD "Bán chạy", "Mới")
   tags (dùng cho bộ lọc): "ban-chay" | "it-calo" | "giau-dam" | "chay" | "moi"
   partner: id của đối tác ở trên (p1, p2, p3)                   */
const MENU = [
  /* ===== BỮA SÁNG (Healthy Breakfast) ===== */
  {
    id: "m1", no: 1, meal: "sang", partner: "p1",
    name: "Bánh mì nguyên cám kẹp trứng và rau xanh",
    ingredients: ["Bánh mì nguyên cám", "Trứng ốp la", "Dưa leo", "Xà lách", "Sốt mè rang ít béo"],
    price: 30000, kcal: 350, protein: 18, carb: 42, fat: 12, fiber: 6,
    label: "Bán chạy", tags: ["ban-chay"], emoji: "🥪", img: "images/mon/mon-01.jpg",
  },
  {
    id: "m2", no: 2, meal: "sang", partner: "p1",
    name: "Bánh mì nguyên cám kẹp ức gà và rau củ",
    ingredients: ["Bánh mì nguyên cám", "Ức gà áp chảo", "Cà chua", "Xà lách", "Dưa leo", "Sốt sữa chua"],
    price: 35000, kcal: 380, protein: 28, carb: 43, fat: 10, fiber: 7,
    label: "Giàu protein", tags: ["giau-dam"], emoji: "🥪", img: "images/mon/mon-02.jpg",
  },
  {
    id: "m3", no: 3, meal: "sang", partner: "p1",
    name: "Bún sợi nưa trộn ức gà và rau củ",
    ingredients: ["Bún sợi nưa", "Ức gà xé", "Cà rốt", "Dưa leo", "Rau thơm", "Nước trộn chua ngọt"],
    price: 35000, kcal: 280, protein: 25, carb: 25, fat: 7, fiber: 8,
    label: "Ít năng lượng", tags: ["it-calo"], emoji: "🍜", img: "images/mon/mon-03.jpg",
  },

  /* ===== BỮA TRƯA VÀ BỮA TỐI (Healthy Meals) ===== */
  {
    id: "m4", no: 4, meal: "chinh", partner: "p1",
    name: "Mì sợi nưa xào trứng và tôm",
    ingredients: ["Mì sợi nưa", "Tôm tươi", "Trứng", "Cải thìa", "Cà rốt", "Tỏi", "Dầu ô liu"],
    price: 39000, kcal: 290, protein: 24, carb: 18, fat: 12, fiber: 5,
    label: "Mới", tags: ["moi", "it-calo"], emoji: "🍝", img: "images/mon/mon-04.jpg",
  },
  {
    id: "m5", no: 5, meal: "chinh", partner: "p2",
    name: "Cơm gạo lứt ức gà áp chảo và rau củ",
    ingredients: ["Gạo lứt", "Ức gà áp chảo", "Bông cải xanh", "Cà rốt", "Đậu que", "Dầu ô liu"],
    price: 39000, kcal: 450, protein: 35, carb: 48, fat: 12, fiber: 8,
    label: "Bán chạy", tags: ["ban-chay", "giau-dam"], emoji: "🍱", img: "images/mon/mon-05.jpg",
  },
  {
    id: "m6", no: 6, meal: "chinh", partner: "p2",
    name: "Cơm gạo lứt cá hồi áp chảo và bông cải",
    ingredients: ["Gạo lứt", "Cá hồi áp chảo", "Bông cải xanh", "Bí đỏ", "Mè rang"],
    price: 59000, kcal: 520, protein: 32, carb: 48, fat: 20, fiber: 7,
    label: "Cao cấp", tags: ["giau-dam"], emoji: "🍣", img: "images/mon/mon-06.jpg",
  },
  {
    id: "m7", no: 7, meal: "chinh", partner: "p2",
    name: "Cơm gạo lứt thịt heo nạc xào nấm và rau",
    ingredients: ["Gạo lứt", "Thịt heo nạc", "Nấm hương", "Cải ngọt", "Cà rốt", "Dầu thực vật"],
    price: 39000, kcal: 460, protein: 30, carb: 49, fat: 13, fiber: 7,
    label: "", tags: [], emoji: "🍛", img: "images/mon/mon-07.jpg",
  },
  {
    id: "m8", no: 8, meal: "chinh", partner: "p2",
    name: "Cơm gạo lứt đậu phụ sốt nấm và rau củ",
    ingredients: ["Gạo lứt", "Đậu phụ", "Nấm đùi gà", "Bông cải", "Cà rốt", "Mè rang"],
    price: 35000, kcal: 420, protein: 20, carb: 52, fat: 12, fiber: 9,
    label: "Thuần thực vật", tags: ["chay"], emoji: "🌱", img: "images/mon/mon-08.jpg",
  },
  {
    id: "m9", no: 9, meal: "chinh", partner: "p2",
    name: "Cơm trắng gà sả áp chảo và rau luộc",
    ingredients: ["Cơm trắng", "Đùi gà lọc da", "Sả", "Cải thìa", "Bí xanh", "Nước mắm ít muối"],
    price: 32000, kcal: 470, protein: 32, carb: 52, fat: 13, fiber: 5,
    label: "Tiết kiệm", tags: [], emoji: "🍗", img: "images/mon/mon-09.jpg",
  },
  {
    id: "m10", no: 10, meal: "chinh", partner: "p2",
    name: "Cơm gạo lứt tôm xào rau củ và bí đỏ",
    ingredients: ["Gạo lứt", "Tôm tươi", "Bí đỏ", "Đậu Hà Lan", "Cà rốt", "Bông cải xanh"],
    price: 45000, kcal: 430, protein: 28, carb: 50, fat: 9, fiber: 8,
    label: "Mới", tags: ["moi"], emoji: "🍤", img: "images/mon/mon-10.jpg",
  },
  {
    id: "m11", no: 11, meal: "chinh", partner: "p2",
    name: "Cơm gạo lứt bò xào bông cải và nấm",
    ingredients: ["Gạo lứt", "Thịt bò nạc", "Bông cải xanh", "Nấm", "Hành tây", "Dầu ô liu"],
    price: 49000, kcal: 490, protein: 34, carb: 49, fat: 15, fiber: 7,
    label: "Giàu sắt", tags: ["giau-dam"], emoji: "🥩", img: "images/mon/mon-11.jpg",
  },

  /* ===== BỮA PHỤ (Healthy Snacks & Drinks) ===== */
  {
    id: "m12", no: 12, meal: "phu", partner: "p3",
    name: "Hộp trái cây tươi theo mùa",
    ingredients: ["Ổi", "Dưa hấu", "Thanh long", "Dứa", "Trái cây theo mùa"],
    price: 19000, kcal: 120, protein: 2, carb: 28, fat: 0.5, fiber: 4,
    label: "Bán chạy", tags: ["ban-chay", "it-calo", "chay"], emoji: "🍉", img: "images/mon/mon-12.jpg",
  },
  {
    id: "m13", no: 13, meal: "phu", partner: "p3",
    name: "Sữa chua Hy Lạp trái cây và yến mạch",
    ingredients: ["Sữa chua Hy Lạp không đường", "Chuối", "Dâu tây", "Yến mạch", "Hạt chia"],
    price: 29000, kcal: 210, protein: 12, carb: 29, fat: 6, fiber: 5,
    label: "Giàu protein", tags: ["giau-dam"], emoji: "🥣", img: "images/mon/mon-13.jpg",
  },
  {
    id: "m14", no: 14, meal: "phu", partner: "p3",
    name: "Nước ép cam cà rốt nguyên chất",
    ingredients: ["Cam tươi", "Cà rốt", "Nước lọc", "Không thêm đường"],
    price: 25000, kcal: 110, protein: 2, carb: 25, fat: 0.3, fiber: 1,
    label: "Không thêm đường", tags: ["it-calo", "chay"], emoji: "🥕", img: "images/mon/mon-14.jpg",
  },
  {
    id: "m15", no: 15, meal: "phu", partner: "p3",
    name: "Yến mạch ngâm sữa chua và hạt chia",
    ingredients: ["Yến mạch", "Sữa chua không đường", "Sữa tươi ít béo", "Hạt chia", "Chuối"],
    price: 25000, kcal: 230, protein: 10, carb: 34, fat: 7, fiber: 6,
    label: "No lâu", tags: [], emoji: "🥛", img: "images/mon/mon-15.jpg",
  },
];

/* ---------- COMBO ----------
   items: danh sách { role (bữa/ngày), id món }  •  price: giá combo
   unit: đơn vị hiển thị sau giá  •  labels: các nhãn                 */
const COMBOS = [
  {
    id: "c1", name: "Combo Tiết kiệm 1 ngày", sub: "Healthy Student Combo", emoji: "💚",
    price: 89000, unit: "/ngày",
    labels: ["Bán chạy", "Tiết kiệm", "Phù hợp sinh viên"],
    desc: "Combo cung cấp đầy đủ năng lượng cho một ngày học tập với mức giá hợp lý, bao gồm bữa sáng nhanh gọn, bữa trưa no lâu và bữa phụ lành mạnh.",
    items: [
      { role: "Bữa sáng", id: "m1" },
      { role: "Bữa trưa", id: "m9" },
      { role: "Bữa phụ", id: "m12" },
    ],
  },
  {
    id: "c2", name: "Combo Giàu đạm", sub: "High Protein Power Combo", emoji: "💪",
    price: 119000, unit: "/ngày",
    labels: ["Giàu protein", "Healthy Choice", "Được yêu thích"],
    desc: "Dành cho sinh viên có lịch học bận rộn, người tập luyện hoặc muốn duy trì chế độ ăn giàu đạm, cân bằng.",
    items: [
      { role: "Bữa sáng", id: "m2" },
      { role: "Bữa trưa", id: "m11" },
      { role: "Bữa phụ", id: "m13" },
    ],
  },
  {
    id: "c3", name: "Combo Tuần 5 bữa trưa", sub: "Weekly Healthy Lunch Box", emoji: "📅",
    price: 225000, unit: "/5 hộp", note: "~45.000đ/hộp",
    labels: ["Đặt trước", "Tiết kiệm", "Khách hàng yêu thích"],
    desc: "Combo giúp sinh viên tiết kiệm thời gian chuẩn bị bữa trưa trong tuần, mỗi ngày một món khác nhau để đảm bảo sự đa dạng dinh dưỡng.",
    items: [
      { role: "Thứ 2", id: "m5" },
      { role: "Thứ 3", id: "m9" },
      { role: "Thứ 4", id: "m6" },
      { role: "Thứ 5", id: "m11" },
      { role: "Thứ 6", id: "m10" },
    ],
  },
];

/* ---------- ĐÁNH GIÁ ----------
   ⚠️ Đây là đánh giá MINH HỌA (sample: true). Sau buổi ăn thử,
   thay bằng phản hồi thật của khách (có sự đồng ý của họ) và
   đổi sample: false. Muốn có ảnh: thêm photo: "images/danh-gia/ten-file.jpg" */
const REVIEWS = [
  {
    name: "Trần Minh Anh", info: "QH2025.E5 – Khoa Tiếng Anh", stars: 5,
    dish: "Cơm gạo lứt ức gà áp chảo và rau củ (39.000đ)",
    text: "Hôm nào học thông 2 ca ở nhà A2 mình đều đặt trước lúc 9h30, tan lớp xuống sảnh lấy cơm vẫn ấm nóng. Ức gà mềm không bị khô, ghi rõ 450 kcal nên ăn giữ dáng rất yên tâm.",
    sample: true,
  },
  {
    name: "Lê Hoàng Nam", info: "QH2024.C2 – Khoa Tiếng Trung", stars: 5,
    dish: "Combo Giàu đạm (119.000đ/ngày)",
    text: "Mình tập gym nên ngại ăn cơm quán ngoài cổng vì nhiều dầu mỡ. Đặt Combo Giàu đạm tính ra kinh tế hơn mua lẻ ở quán eat-clean mà đủ cả 3 bữa sáng - trưa - phụ.",
    sample: true,
  },
  {
    name: "Phạm Khánh Linh", info: "QH2025.J1 – Khoa Tiếng Nhật", stars: 4,
    dish: "Bánh mì nguyên cám kẹp trứng và rau xanh (30.000đ)",
    text: "Sáng vội vào ca 1 không kịp nấu, lấy hộp ngay cổng trường lúc 6h50 rất tiện. Mình note để sốt mè rang riêng và bếp làm đúng yêu cầu, chỉ mong nhóm sớm thêm nhiều vị sốt hơn.",
    sample: true,
  },
  {
    name: "Nguyễn Thu Hà", info: "QH2023.K4 – Khoa Tiếng Hàn", stars: 5,
    dish: "Combo Tuần 5 bữa trưa (225.000đ)",
    text: "Ở KTX không nấu ăn được nên mình đặt luôn gói 5 bữa trưa cho đỡ phải nghĩ hôm nay ăn gì. Thứ 4 có cơm cá hồi áp chảo rất xứng đáng, chia trung bình chỉ 45.000đ/bữa.",
    sample: true,
  },
];

/* ---------- GIAO HÀNG ---------- */
const MIN_ORDER = 30000; // đơn tối thiểu (≈ 1 suất ăn sáng hoặc 1 phần ăn lẻ)

/* Khu vực giao & phí ship
   freeFrom: miễn phí khi đơn từ số tiền này • freeBoxes: miễn phí khi đặt từ N hộp
   freeCombo: miễn phí khi trong đơn có combo                              */
const SHIP_ZONES = {
  cong:   { name: "Điểm nhận cố định", place: "Cổng chính ULIS (Số 2 Phạm Văn Đồng, Cầu Giấy, Hà Nội)", fee: 0, rule: "Áp dụng cho mọi đơn hàng", icon: "fa-school" },
  noikhu: { name: "Nội khu giảng đường ULIS", place: "Sảnh các tòa A1, A2, B1, B2, C, Khoa Pháp", fee: 5000, freeFrom: 89000, freeBoxes: 2, rule: "Miễn phí cho đơn từ 89.000đ hoặc nhóm đặt từ 2 hộp", icon: "fa-building-columns" },
  ktx:    { name: "Ký túc xá", place: "Cổng / Sảnh Ký túc xá Ngoại ngữ (ULIS)", fee: 5000, freeFrom: 89000, freeCombo: true, rule: "Miễn phí cho đơn từ 89.000đ hoặc khi đặt Combo", icon: "fa-bed" },
  lancan: { name: "Khu vực lân cận", place: "Nhà trọ trong bán kính dưới 2 km quanh số 2 Phạm Văn Đồng", fee: 10000, freeFrom: 150000, rule: "Miễn phí cho đơn từ 150.000đ", icon: "fa-house-chimney" },
};

/* Điểm nhận hàng trong form đặt món (zone: khu vực tính phí ở trên) */
const PICKUP_POINTS = [
  { name: "Cổng chính ULIS", zone: "cong" },
  { name: "Tòa A1 – A2", zone: "noikhu" },
  { name: "Tòa B1 – B2", zone: "noikhu" },
  { name: "Tòa C", zone: "noikhu" },
  { name: "Khoa Pháp", zone: "noikhu" },
  { name: "KTX Ngoại ngữ", zone: "ktx" },
  { name: "Địa chỉ khác (dưới 2 km)", zone: "lancan" },
];

/* Khung giờ giao (bám sát lịch ca học tại ULIS) */
const TIME_SLOTS = [
  { meal: "Bữa sáng", short: "Sáng", time: "06h45 – 07h30", deadline: "Trước 21h00 tối hôm trước (hoặc trước 06h15 cùng ngày)", note: "Kịp giờ vào Ca 1 (07h00)", icon: "fa-mug-hot" },
  { meal: "Bữa trưa", short: "Trưa", time: "11h00 – 12h30", deadline: "Trước 10h00 cùng ngày", note: "Khung giờ cao điểm sau Ca 2 / học thông ca", icon: "fa-sun" },
  { meal: "Bữa phụ / Ăn vặt", short: "Chiều", time: "15h00 – 17h00", deadline: "Trước 14h00 cùng ngày", note: "Giờ nghỉ giữa Ca 3 và Ca 4", icon: "fa-apple-whole" },
  { meal: "Bữa tối", short: "Tối", time: "17h30 – 19h00", deadline: "Trước 16h30 cùng ngày", note: "Ưu tiên giao KTX và khu trọ gần trường", icon: "fa-moon" },
];

/* Tùy chỉnh khẩu vị (ô tích chọn) */
const TASTE_OPTIONS = ["Ít gia vị", "Không cay", "Không hành/rau mùi", "Để sốt riêng"];

/* ---------- THANH TOÁN ---------- */
const COD_LIMIT = 150000; // tiền mặt chỉ áp dụng cho đơn dưới mức này
const PAYMENTS = [
  { value: "VietQR", icon: "fa-qrcode", title: "Chuyển khoản qua VietQR", tag: "Khuyên dùng",
    text: "Hệ thống hiển thị mã QR kèm nội dung tự động (Mã đơn + SĐT) ngay sau khi đặt. Xác nhận tức thì, sinh viên nhận cơm nóng nhanh chóng không cần chờ tiền thừa." },
  { value: "MoMo", icon: "fa-wallet", title: "Ví điện tử MoMo", tag: "",
    text: "Quét mã thanh toán nhanh, không mất phí giao dịch." },
  { value: "Tiền mặt", icon: "fa-money-bill-wave", title: "Tiền mặt khi nhận hàng (COD)", tag: "",
    text: "Áp dụng cho đơn lẻ dưới 150.000 VNĐ." },
];

/* ---------- MÃ GIẢM GIÁ & ƯU ĐÃI ----------
   type: "percent" (giảm %) | "freeship" | "perbox" (giảm mỗi hộp + freeship) | "gift" (tặng món) */
const COUPONS = {
  ULISNEW20: {
    type: "percent", value: 20, cap: 15000, minOrder: 35000,
    who: "Sinh viên đặt đơn đầu tiên", perk: "Giảm 20% (tối đa 15.000đ)",
    cond: "Áp dụng cho đơn từ 35.000đ; xác thực bằng email @vnu.edu.vn hoặc thẻ sinh viên",
  },
  FREESHIPULIS: {
    type: "freeship", minOrder: 60000, zones: ["noikhu", "ktx"],
    who: "Mọi sinh viên ULIS", perk: "Miễn phí giao hàng (0đ)",
    cond: "Áp dụng cho đơn từ 60.000đ giao tới sảnh tòa học hoặc KTX",
  },
  ANCHUNG3: {
    type: "perbox", value: 5000, minBoxes: 3,
    who: "Nhóm bạn đặt chung ca học", perk: "Giảm 5.000đ/hộp + Freeship",
    cond: "Áp dụng cho đơn từ 3 hộp trở lên, giao cùng 1 điểm và 1 khung giờ",
  },
  COMBOWEEK: {
    type: "gift", combo: "c3", gift: "m14",
    who: "Khách đặt Combo Tuần 5 bữa trưa (225.000đ)", perk: "Tặng 01 Nước ép cam cà rốt nguyên chất (25.000đ)",
    cond: "Đặt trước từ Chủ nhật cho lịch ăn từ Thứ 2 đến Thứ 6",
  },
};
