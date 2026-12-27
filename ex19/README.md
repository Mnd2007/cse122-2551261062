# Bài 19: Trang địa danh Mũi Né

Trang giới thiệu tĩnh về biển và đồi cát Mũi Né theo bố cục hai cột, đặt ảnh bên trái và phần nội dung đặt trong khung viền nét đứt màu cam bên phải.

## Giới thiệu

- **Khung trang (`<main class="page">`):** Rộng tối đa `680px`, căn giữa ngang với lề thoáng.
- **Cột ảnh (`<figure class="destination-photo">`):** Hiển thị ảnh `images/muine.jpg` bo góc `7px`, đổ bóng nhẹ.
- **Cột nội dung (`<article class="destination-copy">`):** Tiêu đề `<h1>` màu vàng đất (`#d2a32c`) có đổ bóng nhẹ ghi `Mũi Né – Huyền bí và quyến rũ`, bên dưới là khung `.dashed-copy` viền nét đứt màu cam (`2px dashed #f29a3d`) chứa 2 đoạn văn làm nổi bật **Phan Thiết** và **Hòn Rơm** bằng chữ đỏ đậm (`<strong>`).

## Tính năng

- Hiển thị bố cục 2 cột tỷ lệ `1fr 1.75fr` trên màn hình lớn.
- Responsive tại `<= 560px`: tự động chuyển thành 1 cột dọc (ảnh ở trên, phần chữ và khung nét đứt ở dưới) đồng thời tăng chiều cao tối thiểu của ảnh lên `180px`.
- Trang hoàn toàn tĩnh, không có tương tác JavaScript hay chức năng backend.

## Kỹ thuật sử dụng

- **HTML:** Thẻ ngữ nghĩa `<main>`, `<section>`, `<figure>`, `<article>`, `<h1>`, `<p>` và `<strong>`.
- **CSS:** CSS Grid (`grid-template-columns: 1fr 1.75fr`), `border: 2px dashed #f29a3d`, `border-radius`, `text-shadow`, `object-fit: cover` và `@media (max-width: 560px)` *(lưu ý: đầu file `css/style.css` có `@import` Google Fonts và bộ style nền, phần cuối file ghi đè dùng phông `Georgia, "Times New Roman", serif`)*.
- **JavaScript:** Không sử dụng.
- **Thư viện ngoài:** Google Fonts (`DM Sans`, `Playfair Display` được khai báo ở đầu `css/style.css`, phông hiển thị cuối cùng dùng `Georgia, "Times New Roman", serif`).

## Ảnh minh họa

![Kết quả bài 19](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex19/
├── index.html               # Nội dung giới thiệu địa danh Mũi Né
├── README.md                # Tài liệu mô tả bài tập
├── css/
│   └── style.css            # Bố cục 2 cột, khung viền nét đứt và responsive
├── images/
│   └── muine.jpg            # Ảnh bờ biển và đồi cát Mũi Né
└── screenshots/
    └── preview.png          # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Mở trực tiếp `ex19/index.html` bằng trình duyệt hoặc chạy qua **Live Server**.
2. Quan sát tỷ lệ cột ảnh và cột chữ cùng cách làm nổi bật địa danh trong khung viền nét đứt.
3. Thu nhỏ cửa sổ trình duyệt xuống `<= 560px` (hoặc dùng **DevTools** `F12`) để kiểm tra bố cục tự xếp thành 1 cột dọc.
