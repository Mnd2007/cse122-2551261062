# Bài 22: Chuyển đổi giao diện sáng và tối

Trang minh họa cơ chế chuyển đổi qua lại giữa chế độ giao diện Tối (Dark mode) và Sáng (Light mode) bằng cách bật/tắt class `.toi` trên `<body>` kết hợp hiệu ứng chuyển màu mượt.

## Giới thiệu

- **Thanh tiêu đề (`.theme-heading`):** Hiển thị tiêu đề `Chế độ Tối / Sáng` và nút công tắc gạt `#theme-toggle` (mặc định `<body class="toi">` đang bật chế độ Tối).
- **Ba thẻ giải thích (`.theme-cards`):** Liệt kê 3 ý chính của kỹ thuật áp dụng: *Biến CSS (CSS Variables)*, *Chuyển đổi bằng JavaScript* và *Chuyển màu mượt*.
- **Dòng trạng thái chân trang (`#theme-caption`):** Thông báo trực tiếp chế độ hiện hành (`Đây là giao diện ở chế độ TỐI (đang bật).` hoặc `SÁNG (đang tắt).`).

## Tính năng

- Chuyển đổi tức thì màu nền khung demo, màu thẻ, viền, tiêu đề và dòng chú thích giữa hai chế độ Tối (`body.toi`) và Sáng (`body:not(.toi)`) kèm hiệu ứng chuyển mượt `0.3s ease`.
- Đồng bộ đầy đủ trạng thái trợ năng khi bấm nút gạt: cập nhật `aria-pressed`, `aria-label`, chữ ẩn `.toggle-text`, biểu tượng `.toggle-icon` (`☼`/`☾`) và nội dung `#theme-caption`.
- Trạng thái giao diện không lưu vào `localStorage`, nên khi tải lại trang sẽ trở về mặc định là chế độ Tối; có `@media (max-width: 480px)` thu gọn padding trên màn hình nhỏ.

## Kỹ thuật sử dụng

- **HTML:** Thẻ ngữ nghĩa `<main>`, `<header>`, `<section>`, `<article>`, `<footer>`, nút công tắc `type="button"` và các thuộc tính `aria-pressed`, `aria-label`, `aria-hidden`.
- **CSS:** CSS Custom Properties trong `:root`, selector phủ định `body:not(.toi)` cho bảng màu sáng, `transition: background-color .3s ease, color .3s ease` và `@media (max-width: 480px)`.
- **JavaScript:** Lắng nghe `click` trên `#theme-toggle`, dùng `document.body.classList.toggle("toi", isDark)` và cập nhật DOM / ARIA.
- **Thư viện ngoài:** Google Fonts (`DM Sans`, `Manrope` khai báo ở đầu `css/style.css`; phần demo dùng `Arial, sans-serif`).

## Ảnh minh họa

![Kết quả bài 22](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex22/
├── index.html               # Khung demo Dark/Light mode và 3 thẻ nội dung
├── README.md                # Tài liệu mô tả bài tập
├── css/
│   └── style.css            # Bảng màu chế độ tối/sáng và nút gạt switch
├── js/
│   └── script.js            # Bật/tắt class .toi và cập nhật chú thích
└── screenshots/
    └── preview.png          # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Mở trực tiếp `ex22/index.html` bằng trình duyệt hoặc chạy qua **Live Server**.
2. Quan sát trạng thái mặc định ban đầu là chế độ **TỐI** (nền xanh đen `#061126`).
3. Nhấn vào nút công tắc gạt màu xanh ở góc phải tiêu đề để chuyển sang chế độ **SÁNG** và nhấn lần nữa để quay lại chế độ **TỐI**, đồng thời để ý dòng chữ ở đáy cập nhật theo.
4. Thu nhỏ màn hình xuống `<= 480px` để kiểm tra giao diện vẫn căn chỉnh gọn gàng.
