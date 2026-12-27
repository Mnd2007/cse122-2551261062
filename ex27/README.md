# Bài 27: Trang danh lam thắng cảnh với Card, Modal và Accordion

Trang giới thiệu ba danh lam thắng cảnh Việt Nam kết hợp lưới thẻ Bootstrap, hộp thoại chi tiết dùng thẻ HTML `<dialog>` và mục thông tin mở rộng dạng accordion.

## Giới thiệu

- **Tiêu đề & Lưới thẻ (`.landmark-reference`):** Tiêu đề đỏ `Danh lam thắng cảnh` và 3 thẻ `.col-md-4` (`.landmark-card`) giới thiệu *Hang Sơn Đoòng*, *Đồng bằng sông Cửu Long* và *Động Phong Nha*, mỗi thẻ có ảnh, mô tả ngắn và nút **Chi tiết** (`.btn-danger`).
- **Mục thông tin du lịch (`.landmark-accordion`):** Gồm 2 khối `<details class="faq-item">`: *Kinh nghiệm du lịch* (mở sẵn với thuộc tính `open`) và *Chi phí dự kiến* (thu gọn sẵn).
- **Ba hộp thoại chi tiết (`<dialog class="place-dialog">`):** Chứa đoạn mô tả chi tiết cho từng địa danh, nút đóng `×` (`<form method="dialog">`) và liên kết `Đọc lưu ý du lịch ↓` (`href="#hoi-dap"`).

## Tính năng

- Nhấn nút **Chi tiết** trên bất kỳ thẻ nào để mở hộp thoại `<dialog>` tương ứng ở chế độ modal (`showModal()`) kèm lớp nền mờ `::backdrop`; có thể đóng bằng nút `×`, phím `Esc` hoặc nhấn ra vùng nền ngoài hộp thoại.
- Nhấn vào tiêu đề từng mục trong accordion `<details>` / `<summary>` để đóng/mở nội dung hướng dẫn.
- Responsive với `.col-md-4` (3 cột từ `>= 768px`, xếp 1 cột dưới `768px`) và `@media (max-width: 600px)` tăng chiều cao ảnh lên `150px`.
- Nội dung địa danh là dữ liệu tĩnh viết sẵn trong HTML; liên kết `#hoi-dap` trong `<dialog>` là neo minh họa (chưa gắn `id="hoi-dap"` trên `.landmark-accordion`, và `body > footer` đang được ẩn bởi CSS).

## Kỹ thuật sử dụng

- **HTML:** Thẻ ngữ nghĩa `<main>`, `<article>`, `<section>`, phần tử `<dialog>` + `<form method="dialog">`, cặp `<details>` / `<summary>`, thuộc tính `data-dialog`, và lưới Bootstrap (`container`, `row`, `g-3`, `col-md-4`, `btn`).
- **CSS:** Bootstrap 5.3.3 CDN tùy biến trong `css/style.css`, pseudo-element `::backdrop`, selector trạng thái `details:not([open]) summary::after` đổi biểu tượng `⌃` / `⌄`, và `@media (max-width: 600px)`.
- **JavaScript:** Gắn sự kiện mở `dialog.showModal()` qua `[data-dialog]` và kiểm tra `event.target === dialog` để đóng khi bấm vùng nền ngoài.
- **Thư viện ngoài:** Bootstrap **5.3.3** CSS (`cdn.jsdelivr.net`), Bootstrap **5.3.3** JS (`esm.sh`) và Google Fonts (`DM Sans`, `Playfair Display`).

> **Lưu ý:** Trang tải **Bootstrap 5.3.3** từ CDN (trong chuỗi bài tập **Bootstrap 6** của học phần).

## Ảnh minh họa

![Kết quả bài 27](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex27/
├── index.html                   # Ba thẻ địa danh, accordion và 3 hộp thoại dialog
├── README.md                    # Tài liệu mô tả bài tập
├── css/
│   └── style.css                # Giao diện thẻ, accordion, modal dialog và responsive
├── js/
│   └── script.js                # Xử lý mở và đóng hộp thoại HTMLDialogElement
├── images/
│   ├── db-song-cuu-long.jpg     # Ảnh Đồng bằng sông Cửu Long
│   ├── dong-phong-nha.jpg       # Ảnh Động Phong Nha
│   └── hang-son-doong.jpg       # Ảnh Hang Sơn Đoòng
└── screenshots/
    └── preview.png              # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Đảm bảo thiết bị **có kết nối Internet** để tải Bootstrap 5.3.3 từ CDN.
2. Mở `ex27/index.html` qua **Live Server** (khuyến nghị) hoặc trực tiếp bằng trình duyệt.
3. Nhấn nút **Chi tiết** ở từng thẻ địa danh để mở hộp thoại `<dialog>`, thử đóng bằng nút **×**, phím `Esc` hoặc bấm ra vùng nền mờ bên ngoài.
4. Nhấn vào hai thanh **Kinh nghiệm du lịch** và **Chi phí dự kiến** để đóng/mở nội dung accordion, sau đó thu hẹp màn hình xuống `< 768px` để kiểm tra lưới thẻ xếp dọc.
