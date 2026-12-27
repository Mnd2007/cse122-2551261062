# Bài 21: Cổng thông tin bố cục bốn vùng bằng CSS Grid

Trang web tĩnh mô phỏng cổng thông tin học tập Lập trình Web chia thành 4 vùng bằng `grid-template-areas`: đầu trang, thanh danh mục bên trái, vùng nội dung ở giữa và cột quảng cáo bên phải.

## Giới thiệu

- **Đầu trang (`<header class="portal-header">`):** Thanh nền đỏ (`#c91f2a`) cao `45px`, gồm ảnh `images/logo.gif` và dòng tiêu đề `Hệ thống bài tập Lập trình Web`.
- **Thanh danh mục trái (`<nav class="portal-sidebar">`, `120px`):** Nền đỏ chuyển sắc chứa 4 liên kết môn học (*Ngôn ngữ HTML*, *Ngôn ngữ JavaScript*, *Các đối tượng trong JavaScript*, *CSS và bố cục hiện đại*).
- **Nội dung chính (`<section class="portal-content" id="content">`):** Tiêu đề `Bài tập HTML cơ bản`, dải liên kết nhanh màu vàng `.quick-links` (*Đảo chuỗi • Phân tích chuỗi • Tìm và thay thế*) và thẻ `.welcome-card` chứa nội dung mẫu “Trung Tâm Tin học – ĐH KHTN”.
- **Cột quảng cáo phải (`<aside class="portal-ads">`, `110px`):** Hiển thị 2 ảnh quảng cáo `images/quangcao1.gif` và `images/quangcao2.gif`.

## Tính năng

- Tổ chức giao diện cổng thông tin 4 vùng rõ ràng bằng `grid-template-areas`.
- Responsive ở `<= 600px`: tự động sắp xếp lại lưới thành 3 hàng (`header` / `sidebar` + `content` / `ads` nằm ngang bên dưới).
- Các liên kết ở thanh danh mục và `.quick-links` đều gắn neo tĩnh `href="#content"` minh họa điều hướng trong trang, chưa có trang con hay nội dung động từ JavaScript/backend.

## Kỹ thuật sử dụng

- **HTML:** Thẻ ngữ nghĩa `<main>`, `<header>`, `<nav>`, `<section>`, `<aside>` kèm `aria-label` và `<img>`.
- **CSS:** CSS Grid với `grid-template-areas` (`"header header header" "sidebar content ads"`), `grid-template-columns: 120px minmax(0, 1fr) 110px`, pseudo-element `.quick-links a:not(:last-child)::after` chèn dấu `•`, và `@media (max-width: 600px)`.
- **JavaScript:** Không sử dụng.
- **Thư viện ngoài:** Google Fonts (`DM Sans`, `Playfair Display` được khai báo ở đầu `css/style.css`; bố cục chính dùng `Arial, sans-serif`).

## Ảnh minh họa

![Kết quả bài 21](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex21/
├── index.html               # Cấu trúc 4 vùng header, sidebar, content và ads
├── README.md                # Tài liệu mô tả bài tập
├── css/
│   └── style.css            # Bố cục grid-template-areas và responsive
├── images/
│   ├── logo.gif             # Logo cổng thông tin
│   ├── quangcao1.gif        # Ảnh quảng cáo 1
│   └── quangcao2.gif        # Ảnh quảng cáo 2
└── screenshots/
    └── preview.png          # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Mở trực tiếp `ex21/index.html` bằng trình duyệt hoặc chạy qua **Live Server**.
2. Quan sát bố cục 4 vùng chuẩn trên màn hình rộng (header ở trên cùng, sidebar trái, nội dung giữa và cột quảng cáo phải).
3. Kéo hẹp cửa sổ trình duyệt xuống `<= 600px` (hoặc dùng **DevTools** `F12`) để kiểm tra 2 ảnh quảng cáo chuyển xuống hàng đáy nằm ngang.
