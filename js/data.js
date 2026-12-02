/* =========================================================
   ULIS HEALTHY BITES – DỮ LIỆU CỦA WEB
   ---------------------------------------------------------
   👉 Nhóm chỉ cần sửa file NÀY để đổi thực đơn, giá, calo,
      đối tác, combo, đánh giá... không cần đụng tới code khác.

   Ảnh món ăn: bỏ ảnh vào thư mục images/mon/ và ghi đúng tên
   file ở trường "img". Nếu chưa có ảnh, web tự hiện ảnh minh
   họa bằng biểu tượng (emoji) nên không bị lỗi.
   ========================================================= */

/* ---------- ĐỐI TÁC BẾP EAT-CLEAN ----------
   Thay "name", "specialty", "address"... bằng thông tin thật
   của nhãn hàng đã ký hợp đồng. Logo: bỏ file vào images/doi-tac/
   và ghi tên file ở "logo" (để trống thì hiện chữ cái đầu). */
const PARTNERS = [
  {
    id: "p1",
    name: "Đối tác 1 – Bếp Eat-clean",
    short: "Đối tác 1",
    logo: "images/doi-tac/doi-tac-1.png",
    color: "#7FB548",
    specialty: "Cơm gạo lứt, ức gà, cá – các món nhiều đạm",
    address: "Cầu Giấy, Hà Nội",
    since: "Hợp tác từ 11/2026",
    certs: ["Giấy chứng nhận ATTP", "Nguyên liệu có nguồn gốc rõ ràng"],
  },
  {
    id: "p2",
    name: "Đối tác 2 – Bếp Chay & Salad",
    short: "Đối tác 2",
    logo: "images/doi-tac/doi-tac-2.png",
    color: "#E7A33E",
    specialty: "Salad, poke bowl, món chay theo mùa",
    address: "Cầu Giấy, Hà Nội",
    since: "Hợp tác từ 11/2026",
    certs: ["Giấy chứng nhận ATTP", "Rau củ VietGAP"],
  },
  {
    id: "p3",
    name: "Đối tác 3 – Tiệm Bữa Sáng & Ăn Vặt Lành Mạnh",
    short: "Đối tác 3",
    logo: "images/doi-tac/doi-tac-3.png",
    color: "#D9706B",
    specialty: "Bánh mì nguyên cám, bún – mì sợi nưa, trái cây, sữa chua",
    address: "Bắc Từ Liêm, Hà Nội",
    since: "Hợp tác từ 12/2026",
    certs: ["Giấy chứng nhận ATTP", "Bao bì thân thiện môi trường"],
  },
];

/* ---------- THỰC ĐƠN ----------
   meal: "sang" (bữa sáng) | "chinh" (trưa/tối) | "phu" (bữa phụ)
   price: giá (đồng)  •  kcal: calo  •  protein/carb/fat: gam
   tags: "ban-chay" | "it-calo" | "giau-dam" | "chay" | "moi"
   partner: id của đối tác ở trên (p1, p2, p3)                   */
const MENU = [
  /* ===== BỮA SÁNG ===== */
  {
    id: "m1", meal: "sang", partner: "p3",
    name: "Bánh mì nguyên cám kẹp gà & trứng",
    desc: "Bánh mì nguyên cám giòn, ức gà xé, trứng ốp, xà lách và dưa leo.",
    ingredients: ["Bánh mì nguyên cám", "Ức gà xé", "Trứng gà", "Xà lách", "Dưa leo", "Sốt sữa chua"],
    price: 35000, kcal: 380, protein: 26, carb: 40, fat: 11,
    tags: ["ban-chay", "giau-dam"], emoji: "🥪", img: "images/mon/banh-mi-ga.jpg",
  },
  {
    id: "m2", meal: "sang", partner: "p3",
    name: "Bún sợi nưa bò & rau củ",
    desc: "Sợi nưa ít calo, thịt bò thăn, cà rốt, giá đỗ và nước dùng thanh nhẹ.",
    ingredients: ["Bún sợi nưa", "Thịt bò thăn", "Cà rốt", "Giá đỗ", "Hành lá", "Rau thơm"],
    price: 39000, kcal: 320, protein: 24, carb: 28, fat: 9,
    tags: ["it-calo"], emoji: "🍜", img: "images/mon/bun-nua-bo.jpg",
  },
  {
    id: "m3", meal: "sang", partner: "p3",
    name: "Mì sợi nưa xào nấm (chay)",
    desc: "Mì nưa xào nấm đùi gà, cải thìa và đậu hũ non – nhẹ bụng cho tiết sáng.",
    ingredients: ["Mì sợi nưa", "Nấm đùi gà", "Cải thìa", "Đậu hũ non", "Dầu mè"],
    price: 30000, kcal: 290, protein: 14, carb: 32, fat: 10,
    tags: ["chay", "it-calo"], emoji: "🍝", img: "images/mon/mi-nua-nam.jpg",
  },

  /* ===== BỮA TRƯA / TỐI – TIẾT KIỆM (30.000 – 40.000đ) ===== */
  {
    id: "m4", meal: "chinh", partner: "p1",
    name: "Cơm gạo lứt ức gà áp chảo",
    desc: "Ức gà áp chảo mềm, cơm gạo lứt, bông cải luộc và trứng lòng đào.",
    ingredients: ["Cơm gạo lứt", "Ức gà áp chảo", "Bông cải xanh", "Cà rốt", "Trứng lòng đào"],
    price: 35000, kcal: 480, protein: 38, carb: 52, fat: 12,
    tags: ["ban-chay", "giau-dam"], emoji: "🍱", img: "images/mon/com-uc-ga.jpg",
  },
  {
    id: "m5", meal: "chinh", partner: "p2",
    name: "Cơm gạo lứt đậu hũ sốt cà (chay)",
    desc: "Đậu hũ chiên không dầu sốt cà chua, rau muống xào tỏi và cơm gạo lứt.",
    ingredients: ["Cơm gạo lứt", "Đậu hũ", "Sốt cà chua", "Rau muống", "Tỏi"],
    price: 32000, kcal: 420, protein: 18, carb: 58, fat: 12,
    tags: ["chay"], emoji: "🍛", img: "images/mon/com-dau-hu.jpg",
  },
  {
    id: "m6", meal: "chinh", partner: "p1",
    name: "Cơm gạo lứt trứng cuộn rau củ",
    desc: "Trứng cuộn cà rốt – hành lá, đậu que luộc và cơm gạo lứt. Rẻ mà đủ chất.",
    ingredients: ["Cơm gạo lứt", "Trứng gà", "Cà rốt", "Hành lá", "Đậu que"],
    price: 30000, kcal: 430, protein: 20, carb: 55, fat: 14,
    tags: ["it-calo"], emoji: "🍳", img: "images/mon/com-trung-cuon.jpg",
  },

  /* ===== BỮA TRƯA / TỐI – TIÊU CHUẨN (41.000 – 50.000đ) ===== */
  {
    id: "m7", meal: "chinh", partner: "p1",
    name: "Cá basa sốt chanh dây & khoai lang",
    desc: "Phi lê cá basa nướng sốt chanh dây, khoai lang mật và salad dưa leo.",
    ingredients: ["Cá basa phi lê", "Sốt chanh dây", "Khoai lang mật", "Dưa leo", "Xà lách"],
    price: 45000, kcal: 460, protein: 32, carb: 48, fat: 14,
    tags: ["moi"], emoji: "🐟", img: "images/mon/ca-basa.jpg",
  },
  {
    id: "m8", meal: "chinh", partner: "p1",
    name: "Bò xào bông cải & cơm gạo lứt",
    desc: "Thăn bò xào bông cải, ớt chuông, cơm gạo lứt – nhiều sắt cho ngày học dài.",
    ingredients: ["Thăn bò", "Bông cải xanh", "Ớt chuông", "Cơm gạo lứt", "Tỏi"],
    price: 49000, kcal: 520, protein: 36, carb: 50, fat: 18,
    tags: ["giau-dam"], emoji: "🥩", img: "images/mon/bo-xao.jpg",
  },
  {
    id: "m9", meal: "chinh", partner: "p2",
    name: "Salad ức gà sốt mè rang",
    desc: "Xà lách, cà chua bi, bắp, ức gà nướng và sốt mè rang ít đường.",
    ingredients: ["Xà lách romaine", "Ức gà nướng", "Cà chua bi", "Bắp ngọt", "Sốt mè rang ít đường"],
    price: 42000, kcal: 350, protein: 30, carb: 22, fat: 15,
    tags: ["it-calo", "ban-chay"], emoji: "🥗", img: "images/mon/salad-uc-ga.jpg",
  },

  /* ===== BỮA TRƯA / TỐI – CAO CẤP (trên 50.000đ) ===== */
  {
    id: "m10", meal: "chinh", partner: "p2",
    name: "Cá hồi áp chảo & hạt diêm mạch",
    desc: "Cá hồi Na Uy áp chảo, hạt diêm mạch (quinoa), măng tây và sốt chanh.",
    ingredients: ["Cá hồi", "Hạt diêm mạch", "Măng tây", "Cà chua bi", "Sốt chanh"],
    price: 69000, kcal: 540, protein: 38, carb: 40, fat: 24,
    tags: ["giau-dam"], emoji: "🍣", img: "images/mon/ca-hoi.jpg",
  },
  {
    id: "m11", meal: "chinh", partner: "p2",
    name: "Poke bowl tôm & bơ",
    desc: "Tôm luộc, bơ sáp, đậu nành Nhật, rong biển và cơm gạo lứt trộn mè.",
    ingredients: ["Tôm", "Bơ sáp", "Đậu nành Nhật", "Rong biển", "Cơm gạo lứt", "Mè rang"],
    price: 59000, kcal: 480, protein: 28, carb: 46, fat: 19,
    tags: ["moi"], emoji: "🥑", img: "images/mon/poke-tom.jpg",
  },

  /* ===== BỮA PHỤ ===== */
  {
    id: "m12", meal: "phu", partner: "p3",
    name: "Hộp trái cây tươi theo mùa",
    desc: "Ổi, dưa hấu, thanh long, táo… thay đổi theo mùa, cắt sẵn tiện mang theo.",
    ingredients: ["Trái cây theo mùa (4 loại)"],
    price: 20000, kcal: 150, protein: 2, carb: 35, fat: 1,
    tags: ["it-calo", "chay"], emoji: "🍉", img: "images/mon/trai-cay.jpg",
  },
  {
    id: "m13", meal: "phu", partner: "p3",
    name: "Sữa chua Hy Lạp, granola & hạt",
    desc: "Sữa chua Hy Lạp không đường, granola yến mạch, hạt điều và mật ong.",
    ingredients: ["Sữa chua Hy Lạp", "Granola yến mạch", "Hạt điều", "Mật ong"],
    price: 25000, kcal: 220, protein: 14, carb: 26, fat: 7,
    tags: ["ban-chay"], emoji: "🥣", img: "images/mon/sua-chua.jpg",
  },
  {
    id: "m14", meal: "phu", partner: "p2",
    name: "Sinh tố xanh cải bó xôi – chuối",
    desc: "Cải bó xôi, chuối, táo xanh và sữa hạt – không thêm đường.",
    ingredients: ["Cải bó xôi", "Chuối", "Táo xanh", "Sữa hạt"],
    price: 25000, kcal: 180, protein: 5, carb: 36, fat: 3,
    tags: ["chay", "moi"], emoji: "🥤", img: "images/mon/sinh-to-xanh.jpg",
  },
];

/* ---------- COMBO ----------
   items: danh sách id món trong combo  •  price: giá combo */
const COMBOS = [
  {
    id: "c1", name: "Combo Tiết kiệm 1 ngày", emoji: "💚",
    desc: "Bữa sáng + bữa trưa + bữa phụ cho ngày học kín lịch.",
    items: ["m3", "m6", "m12"], price: 72000, badge: "Rẻ nhất",
  },
  {
    id: "c2", name: "Combo Giàu đạm", emoji: "💪",
    desc: "Cho bạn tập gym hoặc chạy bộ – nhiều đạm, no lâu.",
    items: ["m1", "m4", "m13"], price: 88000, badge: "Bán chạy",
  },
  {
    id: "c3", name: "Combo Tuần 5 bữa trưa", emoji: "📅",
    desc: "5 bữa trưa Thứ 2 – Thứ 6, thực đơn luân phiên, giao đúng giờ nghỉ.",
    items: ["m4", "m5", "m7", "m9", "m6"], price: 169000, badge: "Tiết kiệm 15%",
  },
];

/* ---------- ĐÁNH GIÁ ----------
   ⚠️ Đây là đánh giá MINH HỌA. Sau buổi ăn thử (pilot 01/2027),
   thay bằng phản hồi thật của khách (có sự đồng ý của họ) và
   đổi sample: false. */
const REVIEWS = [
  { name: "Sinh viên K59 – Khoa Anh", stars: 5, dish: "Cơm gạo lứt ức gà áp chảo",
    text: "Gà mềm, không bị khô, phần ăn vừa đủ no cho buổi chiều có 2 ca học.", sample: true },
  { name: "Sinh viên K60 – Khoa Hàn", stars: 4, dish: "Salad ức gà sốt mè rang",
    text: "Sốt mè rang ít ngọt, rau tươi. Mong có thêm lựa chọn sốt cay.", sample: true },
  { name: "Sinh viên K58 – Khoa Pháp", stars: 5, dish: "Combo Tiết kiệm 1 ngày",
    text: "Đặt từ tối hôm trước, sáng ra cổng trường lấy luôn, rất tiện.", sample: true },
];

/* ---------- ĐIỂM NHẬN & KHUNG GIỜ ---------- */
const PICKUP_POINTS = [
  "Cổng chính ULIS (Phạm Văn Đồng)",
  "Ký túc xá ULIS",
  "Sảnh nhà A1",
  "Thư viện trường",
];
const TIME_SLOTS = [
  "06:45 – 07:00 (trước tiết 1)",
  "09:25 – 09:40 (giải lao sáng)",
  "11:30 – 11:50 (nghỉ trưa)",
  "12:15 – 12:30 (nghỉ trưa muộn)",
  "15:20 – 15:35 (giải lao chiều)",
  "17:30 – 17:50 (bữa tối)",
];

/* ---------- MÃ GIẢM GIÁ (demo) ---------- */
const COUPONS = {
  ULIS10: { type: "percent", value: 10, label: "Giảm 10% cho đơn đầu tiên" },
  HEALTHY5: { type: "fixed", value: 5000, label: "Giảm 5.000đ" },
};
