# ULIS Healthy Bites – Landing page

Landing page dự án **ULIS Healthy Bites** – nền tảng đặt hộp thức ăn healthy cho sinh viên ULIS.
Nhóm HEMEA · Học phần Công nghệ Thông tin và Truyền thông (FLF1007) · ĐH Ngoại ngữ – ĐHQGHN.

## Cấu trúc thư mục

```
index.html        → khung trang (các phần: hero, câu chuyện, thực đơn, combo, đối tác, đánh giá, cẩm nang, hỏi đáp, liên hệ)
css/style.css     → giao diện (màu sắc ở đầu file, trong :root)
js/data.js        → DỮ LIỆU: thực đơn, giá, calo, đối tác, combo, đánh giá, điểm nhận, khung giờ, mã giảm giá
js/app.js         → xử lý tương tác (lọc, giỏ hàng, đặt món demo…), thường không cần sửa
js/gacha.js       → hòm Gacha món ăn (vòng quay ngân sách, nhạc nền tự tạo)
images/mon/       → ảnh món ăn (mon-01.jpg … mon-15.jpg, theo số thứ tự món)
images/doi-tac/   → logo đối tác bếp
images/meo/       → ảnh 6 mẹo ăn khỏe
images/trang-chu/ → banner, logo, favicon, ảnh bát salad trang chủ
images/danh-gia/  → ảnh những người thử đầu tiên
videos/           → video giới thiệu (đặt tên gioi-thieu.mp4)
```

## Sửa nội dung nhanh

| Muốn đổi | Sửa ở đâu |
|---|---|
| Tên món, giá, calo, thành phần | `js/data.js` → `MENU` |
| Tên nhãn hàng eat-clean, logo, chứng nhận | `js/data.js` → `PARTNERS` |
| Combo | `js/data.js` → `COMBOS` |
| Đánh giá khách ăn thử | `js/data.js` → `REVIEWS` (đổi `sample: false` khi là phản hồi thật) |
| Điểm nhận, khung giờ, phí ship | `js/data.js` → `PICKUP_POINTS`, `TIME_SLOTS`, `SHIP_ZONES` |
| Mã giảm giá, thanh toán | `js/data.js` → `COUPONS`, `PAYMENTS` |
| Cẩm nang, mức ngân sách Gacha | `js/data.js` → `TIPS`, `GACHA_BUDGETS` |
| Màu chủ đạo | `css/style.css` → `:root` |
| Chữ ở các phần giới thiệu, hỏi đáp, liên hệ, link Facebook/TikTok | `index.html` |

## Thêm ảnh món ăn

1. Chụp ảnh ngang (tỉ lệ 4:3), nén dưới ~300KB (dùng squoosh.app hoặc tinypng.com).
2. Đặt tên đúng như trường `img` trong `data.js`, ví dụ `images/mon/com-uc-ga.jpg`.
3. Bỏ vào thư mục `images/mon/`. Chưa có ảnh thì web tự hiện hình minh họa.

## Đưa lên GitHub Pages

1. Vào repo trên github.com → **Add file → Upload files** → kéo thả toàn bộ nội dung thư mục này (giữ nguyên các thư mục con) → **Commit changes**.
2. **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, thư mục `/ (root)` → **Save**.
3. Sau 1–2 phút, web chạy tại `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

> Giỏ hàng và đặt món là bản demo chạy trên trình duyệt (lưu bằng localStorage), không gửi đơn đi đâu.
