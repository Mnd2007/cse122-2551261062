# Bài 30: Bảng điều khiển quản trị Admin Dashboard

Trang giao diện tĩnh mô phỏng bảng điều khiển quản trị học phần Web gồm thanh điều hướng bên trái, 4 thẻ chỉ số tổng quan kèm thanh tiến độ và danh sách tiến độ theo chương.

## Giới thiệu

- **Thanh bên tối màu (`<aside class="admin-sidebar">`, `126px`):** Thương hiệu `CSE.TLU Admin` và 4 liên kết điều hướng (*Tổng quan*, *Sinh viên*, *Bài tập*, *Báo cáo* — trong đó mục *Tổng quan* được tô xanh `.active`).
- **Phần đầu nội dung (`.admin-heading`):** Tiêu đề `Bảng điều khiển học phần Web` và nút `+ Thêm bài tập`.
- **Lưới 4 thẻ thống kê (`.admin-stats`):** Hiển thị 4 chỉ số kèm thanh tiến độ màu tương ứng: *Sinh viên* (`128` — `80%`), *Đã nộp* (`96` — `80%`), *Chưa nộp* (`32` — `32%`) và *Điểm TB* (`7.8` — `78%`).
- **Bảng tiến độ theo chương (`.chapter-panel`):** Liệt kê 4 dòng chương học kèm huy hiệu trạng thái: *Chương 1: HTML5 Cơ bản* (`Hoàn thành 100%`), *Chương 2: JavaScript DOM* (`Đang học 85%`), *Chương 3: CSS3 Hiện đại* (`Đang học 70%`) và *Chương 4: Bootstrap 6* (`Mới học 50%`).

## Tính năng

- Trình bày bố cục Admin Dashboard rõ ràng bằng CSS Grid kết hợp thanh tiến độ inline và badge màu phân biệt trạng thái học tập.
- Responsive ở `<= 560px`: thu gọn sidebar từ `126px` xuống `96px`, chuyển lưới 4 thẻ chỉ số thành lưới `2×2` và xếp dọc tiêu đề / từng dòng chương để tránh tràn chữ.
- Toàn bộ số liệu và tiến độ đều là **dữ liệu minh họa tĩnh**; nút `+ Thêm bài tập` và liên kết `#reports` chỉ mang tính giao diện minh họa, chưa có JavaScript hay backend xử lý.

## Kỹ thuật sử dụng

- **HTML:** Thẻ ngữ nghĩa `<main>`, `<aside>`, `<nav>`, `<section>`, `<header>`, `<article>`, thanh tiến độ dùng `<i>` có độ rộng inline `style="width: ...%"`.
- **CSS:** Bootstrap 5.3.3 CDN kết hợp bố cục chính trong `css/style.css` (`grid-template-columns: 126px minmax(0, 1fr)`, lưới 4 cột `repeat(4, minmax(0, 1fr))`, `.chapter-badge` và `@media (max-width: 560px)`).
- **JavaScript:** Nạp bundle Bootstrap 5.3.3 từ `esm.sh`; chưa viết mã JS tùy chỉnh.
- **Thư viện ngoài:** Bootstrap **5.3.3** CSS (`cdn.jsdelivr.net`), Bootstrap **5.3.3** JS (`esm.sh`) và Google Fonts (`DM Sans`, `Manrope`).

> **Lưu ý:** Trang tải **Bootstrap 5.3.3** từ CDN để dùng nền tảng CSS chuẩn hóa ổn định, trong khi nội dung *Chương 4* trên giao diện hiển thị nhãn **Bootstrap 6** theo đề bài.

## Ảnh minh họa

![Kết quả bài 30](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex30/
├── index.html               # Sidebar, 4 thẻ chỉ số và bảng tiến độ theo chương
├── README.md                # Tài liệu mô tả bài tập
├── css/
│   └── style.css            # Bố cục dashboard, thanh tiến độ và responsive
└── screenshots/
    └── preview.png          # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Đảm bảo thiết bị **có kết nối Internet** để tải Bootstrap 5.3.3 từ CDN.
2. Mở `ex30/index.html` qua **Live Server** (khuyến nghị) hoặc trực tiếp bằng trình duyệt.
3. Nhấn các liên kết trên sidebar (`Tổng quan`, `Sinh viên`, `Bài tập`) để kiểm tra cuộn neo trong trang (riêng `#reports` và nút `+ Thêm bài tập` là thành phần minh họa tĩnh).
4. Mở **DevTools** (`F12`), thu hẹp khung nhìn xuống `<= 560px` để kiểm tra lưới 4 chỉ số chuyển thành `2×2` và các dòng tiến độ xếp dọc gọn gàng.
