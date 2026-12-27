# Bài 28: Trình chiếu ảnh Carousel và Tabs

Trang giới thiệu điểm đến Việt Nam kết hợp trình chiếu ảnh trượt ngang (Carousel) qua ba danh thắng và cụm chuyển đổi thông tin dạng Tabs (Giới thiệu, Lịch trình, Chi phí).

## Giới thiệu

- **Khung trình chiếu (`#destination-carousel`):** Tiêu đề `Khám phá điểm đến`, vùng `.carousel-inner` chứa 3 slide (*Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc* kèm chú thích nổi trên ảnh) và hai nút điều hướng `‹` / `›` ở hai góc dưới.
- **Khu vực Tabs (`.tab-demo`):** Gồm 3 nút `.nav-link` dạng `.nav-pills` (*Giới thiệu*, *Lịch trình*, *Chi phí*) và vùng nội dung `#tab-panel` (`role="tabpanel"`) bên dưới.

## Tính năng

- Chuyển qua lại vòng tròn giữa 3 slide ảnh khi nhấn nút mũi tên trái `‹` hoặc phải `›` bằng dịch chuyển `translateX(-currentSlide * 100%)` *(ghi chú CSS: do Bootstrap CSS đặt `margin-right: -100%` lên `.carousel-item` còn `css/style.css` dùng `display: flex`, cả 3 slide có xu hướng chồng tại vị trí đầu tiên khi mở trang nên slide cuối là Thác Bản Giốc hiện lên trước, sau đó dịch chuyển theo bước `-100%` khi bấm điều hướng)*.
- Nhấn chọn từng tab (*Giới thiệu*, *Lịch trình*, *Chi phí*) để đổi nội dung mô tả trong `#tab-panel` từ mảng dữ liệu tĩnh `tabDescriptions`, đồng thời hỗ trợ chuyển tab bằng phím mũi tên trái/phải (`ArrowLeft`, `ArrowRight`) khi đang focus vào tab.
- Đồng bộ đầy đủ trạng thái ARIA (`aria-selected`, `aria-hidden`, `aria-labelledby`, `tabIndex`); hỗ trợ thu gọn khung ở `@media (max-width: 520px)`.

## Kỹ thuật sử dụng

- **HTML:** Thẻ ngữ nghĩa `<main>`, `<section>`, `<article>`, các lớp Bootstrap (`container`, `carousel`, `carousel-inner`, `carousel-item`, `nav`, `nav-pills`, `nav-link`) và thuộc tính ARIA cho carousel/tablist/tabpanel.
- **CSS:** Bootstrap 5.3.3 CDN kết hợp `css/style.css` (`display: flex`, `transition: transform .35s ease`, `object-fit: cover`, kiểu pill tab và `@media (max-width: 520px)`).
- **JavaScript:** Hàm `showSlide()` dịch trục ngang `carouselTrack` và hàm `selectTab()` cập nhật mô tả, `aria-selected`, roving `tabIndex` và điều hướng bàn phím `ArrowLeft`/`ArrowRight`.
- **Thư viện ngoài:** Bootstrap **5.3.3** CSS (`cdn.jsdelivr.net`), Bootstrap **5.3.3** JS (`esm.sh`) và Google Fonts (`DM Sans`, `Playfair Display`).

> **Lưu ý:** Trang tải **Bootstrap 5.3.3** từ CDN (thuộc nhóm bài **Bootstrap 6** theo đề).

## Ảnh minh họa

![Kết quả bài 28](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex28/
├── index.html                   # Carousel 3 ảnh và khu vực 3 tab thông tin
├── README.md                    # Tài liệu mô tả bài tập
├── css/
│   └── style.css                # Giao diện trình chiếu, tab pills và responsive
├── js/
│   └── script.js                # Điều khiển chuyển slide, chọn tab và phím mũi tên
├── images/
│   ├── hang-son-doong.jpg       # Ảnh Hang Sơn Đoòng
│   ├── thac-ban-gioc.jpg        # Ảnh Thác Bản Giốc
│   └── vinh-ha-long.jpg         # Ảnh Vịnh Hạ Long
└── screenshots/
    └── preview.png              # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Đảm bảo thiết bị **có kết nối Internet** để tải Bootstrap 5.3.3 từ CDN.
2. Mở `ex28/index.html` qua **Live Server** (khuyến nghị) hoặc trực tiếp bằng trình duyệt.
3. Nhấn hai nút `‹` và `›` ở góc dưới ảnh để thử chuyển đổi qua lại giữa các slide.
4. Nhấn chọn từng tab **Giới thiệu**, **Lịch trình**, **Chi phí** (hoặc nhấn `Tab` để focus vào thanh tab rồi bấm phím mũi tên `←` / `→`) để kiểm tra phần nội dung và trợ năng cập nhật theo.
