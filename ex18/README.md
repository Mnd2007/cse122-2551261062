# Bài 18: Bài viết Bông điên điển và danh sách ẩm thực

Trang bài viết tĩnh giới thiệu hoa điên điển mùa nước nổi ở Đồng bằng sông Cửu Long, kết hợp ảnh minh họa cạnh bài viết và khung danh sách 7 món đặc sản miền Nam chia hai cột.

## Giới thiệu

- **Khung bài viết (`<article class="story">`):** Khối nội dung rộng tối đa `650px` trên nền trắng ngà (`#fffdfa`).
- **Phần bài viết (`.article-copy`):** Tiêu đề `<h1>` `Bông điên điển`, dòng phụ `.subtitle` `Món ngon mùa nước nổi` màu cam đỏ, cùng 2 đoạn văn giới thiệu mùa nước nổi và món dưa chua bông điên điển (đoạn thứ hai có chữ cái đầu `M` phóng lớn màu cam `#ef4d1f`).
- **Ảnh minh họa (`<figure class="hero">`):** Ảnh `images/bongdiendien.jpg` đặt ở cột bên phải ngang hàng với phần chữ.
- **Khung ẩm thực (`<aside class="food-card">`):** Khối viền xanh lá (`#4b9a58`), nền xanh nhạt (`#f3faf5`) có tiêu đề nghiêng `Hương vị miền Nam` và danh sách 7 món ăn trình bày thành 2 cột.

## Tính năng

- Dàn trang theo 3 vùng bằng `grid-template-areas` (`"copy photo"` ở hàng trên và `"food food"` trải ngang hàng dưới).
- Tự động chia 7 món ăn trong `.food-list` thành 2 cột cân đối bằng CSS multi-column (`columns: 2`, chống gãy mục giữa cột bằng `break-inside: avoid`).
- Có media query `@media (max-width: 560px)` thu gọn lề và giảm cỡ chữ xuống `12px` trong khi vẫn giữ bố cục gọn; trang hoàn toàn tĩnh, không có JavaScript hay backend.

## Kỹ thuật sử dụng

- **HTML:** Thẻ ngữ nghĩa `<main>`, `<article>`, `<figure>`, `<aside>`, `<h1>`/`<h2>` và `<ul>`/`<li>` kèm `aria-labelledby`.
- **CSS:** CSS Grid với `grid-template-areas`, pseudo-element `.article-copy p:nth-of-type(2)::first-letter` tạo drop cap, CSS Columns (`columns: 2`, `column-gap: 20px`, `break-inside: avoid`) và `object-fit: cover` cho ảnh *(ghi chú: phần đầu `css/style.css` có `@import` Google Fonts `DM Sans` / `Playfair Display` và bộ quy tắc nền trước khi được ghi đè ở nửa dưới sang kiểu bài `Georgia` gọn hơn)*.
- **JavaScript:** Không sử dụng.
- **Thư viện ngoài:** Google Fonts (`DM Sans`, `Playfair Display` được khai báo ở đầu `css/style.css`, phông hiển thị cuối cùng dùng `Georgia, "Times New Roman", serif`).

## Ảnh minh họa

![Kết quả bài 18](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex18/
├── index.html               # Bài viết bông điên điển và khung Hương vị miền Nam
├── README.md                # Tài liệu mô tả bài tập
├── css/
│   └── style.css            # Bố cục grid-template-areas và CSS Columns
├── images/
│   └── bongdiendien.jpg     # Ảnh hoa điên điển vàng
└── screenshots/
    └── preview.png          # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Mở trực tiếp `ex18/index.html` bằng trình duyệt hoặc chạy qua **Live Server**.
2. Quan sát chữ cái đầu phóng lớn ở đoạn thứ hai, vị trí ảnh đặt song song với cột chữ và danh sách 7 món ăn tự chia làm 2 cột trong khung xanh.
3. Mở **DevTools** (`F12`) kiểm tra ở kích thước `<= 560px` để quan sát lề và kích thước chữ tự điều chỉnh gọn theo media query.
