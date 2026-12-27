# Bài 11: Thư viện ảnh danh thắng Việt Nam

Trang thư viện ảnh tĩnh nền tối trưng bày 6 danh thắng Việt Nam dưới dạng lưới ảnh đồng kích thước kèm chú thích ngữ nghĩa `<figure>` / `<figcaption>`.

## Giới thiệu

- **Phần đầu (`<header class="dau-trang">`):** Tiêu đề `Thư viện ảnh Việt Nam` và dòng mô tả ngắn về bộ sưu tập 6 danh thắng minh họa cặp thẻ `<figure>` / `<figcaption>`.
- **Lưới ảnh (`.luoi-anh`):** Gồm 6 thẻ `<figure>` trên nền xanh than đậm (`#0f172a` / `#1e293b`), mỗi thẻ gồm một ảnh cao `170px` và dòng `<figcaption>` đánh số từ `Hình 1` đến `Hình 6`: Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long và Động Phong Nha.

## Tính năng

- Trình bày bộ sưu tập 6 ảnh danh thắng đồng đều kích thước khung nhờ `object-fit: cover`.
- Responsive 3 mức màn hình: `3` cột trên màn hình lớn, `2` cột ở `<= 720px` và `1` cột ở `<= 480px`.
- Trang hiển thị tĩnh hoàn toàn; chưa có chức năng phóng to ảnh (lightbox), lọc ảnh hay JavaScript.

## Kỹ thuật sử dụng

- **HTML:** Thẻ ngữ nghĩa `<main>`, `<header>`, `<figure>`, `<img>` (đầy đủ `alt`) và `<figcaption>`.
- **CSS:** CSS Grid (`repeat(3, 1fr)`), `object-fit: cover`, `overflow: hidden` kết hợp `border-radius: 10px` bo góc thẻ ảnh, và hai `@media` breakpoint (`720px`, `480px`).
- **JavaScript:** Không sử dụng.
- **Thư viện ngoài:** Không sử dụng.

## Ảnh minh họa

![Kết quả bài 11](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex11/
├── index.html                   # Tiêu đề và 6 thẻ figure danh thắng Việt Nam
├── README.md                    # Tài liệu mô tả bài tập
├── css/
│   └── style.css                # Giao diện nền tối và lưới ảnh responsive
├── images/
│   ├── db-song-cuu-long.jpg     # Ảnh Đồng bằng sông Cửu Long
│   ├── dong-phong-nha.jpg       # Ảnh Động Phong Nha
│   ├── fan-si-pan.jpg           # Ảnh đỉnh Fansipan
│   ├── hang-son-doong.jpg       # Ảnh Hang Sơn Đoòng
│   ├── thac-ban-gioc.jpg        # Ảnh Thác Bản Giốc
│   └── vinh-ha-long.jpg         # Ảnh Vịnh Hạ Long
└── screenshots/
    └── preview.png              # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Mở trực tiếp `ex11/index.html` bằng trình duyệt hoặc chạy qua **Live Server**.
2. Quan sát 6 thẻ ảnh hiển thị thành 2 hàng × 3 cột trên màn hình máy tính.
3. Mở **DevTools** (`F12`) hoặc kéo hẹp cửa sổ trình duyệt xuống `<= 720px` và `<= 480px` để kiểm tra lưới ảnh tự chuyển từ 3 cột xuống 2 cột và 1 cột.
