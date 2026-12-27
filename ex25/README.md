# Bài 25: Trang du lịch Việt Nam với Navbar và Grid

Trang giới thiệu du lịch Việt Nam xây dựng bằng Bootstrap Navbar và hệ thống lưới 12 cột (`.row` / `.col-md-4`), trưng bày ba điểm đến tiêu biểu kèm chân trang.

## Giới thiệu

- **Thanh điều hướng (`<nav class="navbar ...">`):** Thanh màu xanh dương (`#087ef5`) với thương hiệu `CSE.TLU Travel` bên trái và 3 liên kết `Trang chủ`, `Điểm đến`, `Liên hệ` bên phải (`ms-auto`).
- **Khối tiêu đề (`.travel-heading`):** Thẻ trắng chứa tiêu đề `Khám phá Việt Nam` và dòng mô tả `Giao diện sử dụng Bootstrap Navbar và Grid 12 cột`.
- **Lưới 3 thẻ điểm đến (`#destinations`):** Dùng 3 cột `.col-md-4` cho *Vịnh Hạ Long*, *Thác Bản Giốc* và *Đỉnh Fansipan*, mỗi thẻ gồm ảnh, tiêu đề, mô tả ngắn và nút `Xem thêm` (`.btn-outline-primary`).
- **Chân trang (`.reference-footer`):** Thanh nền đen ở đáy ghi `© 2026 CSE.TLU · Bootstrap 6`.

## Tính năng

- Điều hướng cuộn mượt tới các vùng neo trong cùng trang (`#home`, `#destinations`, `#footer`).
- Responsive bằng Bootstrap Grid: hiển thị 3 thẻ nằm ngang từ kích thước `md` (`>= 768px`) trở lên và tự động xếp thành 1 cột dọc dưới `768px`, kèm `@media (max-width: 576px)` thu gọn lề.
- Nút **Xem thêm** trên các thẻ chỉ cuộn xuống phần chân trang `#footer` minh họa; dữ liệu điểm đến là tĩnh, không có trang chi tiết hay backend.

## Kỹ thuật sử dụng

- **HTML:** Thẻ ngữ nghĩa `<nav>`, `<main>`, `<section>`, `<header>`, `<article>`, `<footer>` và các class Bootstrap (`navbar`, `container`, `row`, `g-3`, `col-md-4`, `btn`).
- **CSS:** Kế thừa style từ Bootstrap 5.3.3 CDN và tùy chỉnh trong `css/style.css` (`.travel-frame`, `.travel-card`, `object-fit: cover` cao `99px`, `@media (max-width: 576px)`).
- **JavaScript:** Nạp bundle Bootstrap 5.3.3 dạng ES module từ `esm.sh`; chưa viết mã JS tùy chỉnh riêng.
- **Thư viện ngoài:** Bootstrap **5.3.3** CSS (`cdn.jsdelivr.net`), Bootstrap **5.3.3** JS (`esm.sh`) và Google Fonts (`DM Sans`, `Playfair Display`).

> **Lưu ý:** Trang tải **Bootstrap 5.3.3** từ CDN để sử dụng các lớp và tiện ích Bootstrap ổn định, trong khi nhãn ở chân trang ghi **Bootstrap 6** theo yêu cầu đề bài.

## Ảnh minh họa

![Kết quả bài 25](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex25/
├── index.html               # Navbar, lưới 3 thẻ điểm đến và chân trang
├── README.md                # Tài liệu mô tả bài tập
├── css/
│   └── style.css            # Tùy chỉnh giao diện trang du lịch và Bootstrap
├── images/
│   ├── fan-si-pan.jpg       # Ảnh Đỉnh Fansipan
│   ├── thac-ban-gioc.jpg    # Ảnh Thác Bản Giốc
│   └── vinh-ha-long.jpg     # Ảnh Vịnh Hạ Long
└── screenshots/
    └── preview.png          # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Đảm bảo thiết bị **có kết nối Internet** để tải Bootstrap 5.3.3 từ CDN.
2. Mở `ex25/index.html` bằng trình duyệt (khuyến nghị chạy qua **Live Server** để `<script type="module">` hoạt động không bị chặn CORS trên `file://`).
3. Nhấn các liên kết trên Navbar hoặc nút **Xem thêm** trên thẻ để kiểm tra điều hướng trong trang, sau đó thu hẹp cửa sổ xuống `< 768px` (hoặc dùng **DevTools** `F12`) để kiểm tra 3 thẻ chuyển từ hàng ngang sang xếp dọc.
