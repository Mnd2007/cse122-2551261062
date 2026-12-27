# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng hover zoom

Thư viện ảnh tĩnh trưng bày 6 danh thắng Việt Nam dưới dạng lưới thẻ bo góc có lớp phủ tối ở chân ảnh và hiệu ứng phóng to mượt khi rê chuột hoặc focus bàn phím.

## Giới thiệu

- **Phần mở đầu (`.intro`):** Tiêu đề `Thư viện ảnh — Hiệu ứng Hover` và dòng hướng dẫn ngắn căn giữa phía trên lưới ảnh.
- **Lưới thư viện (`#gallery`):** Gồm 6 thẻ `<a class="photo-card">` cho *Vịnh Hạ Long*, *Thác Bản Giốc*, *Đỉnh Fansipan*, *Hang Sơn Đoòng*, *Động Phong Nha* và *Đồng bằng sông Cửu Long*, mỗi ảnh có lớp phủ gradient tối (`.photo-card::after`) và tên địa danh ở góc dưới bên trái.
- **Chân trang (`<footer>`):** Hiển thị dòng gợi ý `Nhấn hoặc rê chuột để khám phá từng khung hình.` *(ghi chú: phần `.topbar`, `.photo-number`, `.photo-caption` và liên kết footer trong HTML hiện được ẩn bằng CSS ở cuối `css/style.css` để giữ bố cục gọn)*.

## Tính năng

- Khi rê chuột (`:hover`) hoặc di chuyển bàn phím tới thẻ ảnh (`:focus-visible`), ảnh tự động phóng to `scale(1.09)` và tăng độ bão hòa màu (`saturate(1.12)`), hỗ trợ người dùng giảm chuyển động qua `prefers-reduced-motion: reduce`.
- Responsive: hiển thị `3` cột trên màn hình lớn và chuyển thành `2` cột tại `<= 560px`.
- Các thẻ `<a class="photo-card">` dùng liên kết neo tĩnh minh họa (`#ha-long`, `#ban-gioc`, ...), chưa mở trang chi tiết hay hộp thoại lightbox; không dùng JavaScript.

## Kỹ thuật sử dụng

- **HTML:** Thẻ ngữ nghĩa `<main>`, `<section>`, `<footer>`, thẻ liên kết `<a>` bọc ảnh `<img>` và lớp phủ `<span>`.
- **CSS:** CSS Grid (`repeat(3, minmax(0, 1fr))`), `isolation: isolate`, pseudo-element `::after` tạo lớp phủ gradient, `transform: scale(1.09)` kết hợp `transition: transform .6s cubic-bezier(.2,.7,.2,1)`, `:focus-visible`, `@media (prefers-reduced-motion: reduce)` và `@media (max-width: 560px)`.
- **JavaScript:** Không sử dụng.
- **Thư viện ngoài:** Google Fonts (`DM Sans`, `Playfair Display` khai báo ở đầu `css/style.css`).

## Ảnh minh họa

![Kết quả bài 23](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex23/
├── index.html                   # Tiêu đề và 6 thẻ ảnh thư viện Việt Nam
├── README.md                    # Tài liệu mô tả bài tập
├── css/
│   └── style.css                # Lưới ảnh, hiệu ứng zoom hover và responsive
├── images/
│   ├── db-song-cuu-long.jpg     # Ảnh Đồng bằng sông Cửu Long
│   ├── dong-phong-nha.jpg       # Ảnh Động Phong Nha
│   ├── fan-si-pan.jpg           # Ảnh Đỉnh Fansipan
│   ├── hang-son-doong.jpg       # Ảnh Hang Sơn Đoòng
│   ├── thac-ban-gioc.jpg        # Ảnh Thác Bản Giốc
│   └── vinh-ha-long.jpg         # Ảnh Vịnh Hạ Long
└── screenshots/
    └── preview.png              # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Mở trực tiếp `ex23/index.html` bằng trình duyệt hoặc chạy qua **Live Server**.
2. Rê chuột lần lượt qua từng bức ảnh (hoặc nhấn phím `Tab` để duyệt qua các thẻ ảnh) nhằm quan sát hiệu ứng phóng to mượt mà bên trong khung bo góc.
3. Mở **DevTools** (`F12`) kiểm tra ở chiều rộng `<= 560px` để xem lưới ảnh chuyển từ 3 cột sang 2 cột.
