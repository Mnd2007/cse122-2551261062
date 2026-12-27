# Bài 20: Phòng thí nghiệm hiệu ứng ảnh CSS3 và SVG

Trang tương tác thử nghiệm 13 hiệu ứng xử lý ảnh bằng CSS3 (`filter`, `transform`, `clip-path`, `opacity`) kết hợp bộ lọc SVG, áp dụng trực tiếp lên hình hoa hồng khi chọn nút tương ứng.

## Giới thiệu

- **Thẻ hiển thị (`.photo-card`):** Khung nền xám than bo góc (`#171f23`), đặt dòng chữ nghiêng màu vàng `Special For You` ở giữa và nhãn `.rose-label` ở góc trên bên trái gồm ảnh `images/Rose.gif` (`16×16px`) kèm chữ `Hoa hồng`.
- **Cụm 13 nút hiệu ứng (`.filter-buttons`):** Bố trí hàng ngang tự xuống dòng gồm `Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask` và `Alpha`.
- **Bộ lọc SVG ẩn (`.svg-defs`):** Khai báo `<filter id="wave-filter">` dùng `<feTurbulence>` và `<feDisplacementMap>` phục vụ hiệu ứng `Wave`.

## Tính năng

- Khi tải trang, hiệu ứng `Gray` được kích hoạt mặc định (`setEffect("gray")`).
- Nhấn vào bất kỳ nút nào trong 13 nút hiệu ứng để áp dụng ngay class `.effect-<tên>` lên ảnh `Rose.gif` trong `.rose-label`, đồng thời tô xanh nút đang chọn (`.active`) và đồng bộ `aria-pressed="true/false"`.
- Hỗ trợ hiển thị gọn trên màn hình nhỏ (`<= 520px`) bằng cách thu gọn kích thước nút; toàn bộ xử lý diễn ra ở phía trình duyệt, không lưu cấu hình khi tải lại trang.

## Kỹ thuật sử dụng

- **HTML:** Thẻ ngữ nghĩa `<main>`, `<section>`, nhóm nút `role="group"`, `data-effect`, và phần tử `<svg>` định nghĩa bộ lọc `#wave-filter` (`feTurbulence`, `feDisplacementMap`).
- **CSS:** `filter` (`grayscale`, `invert`, `contrast`, `drop-shadow`, `blur`, `url("#wave-filter")`), `transform` (`scaleX(-1)`, `scaleY(-1)`), `clip-path: circle(42% at 50% 50%)`, `opacity: .45`, Flexbox `flex-wrap: wrap` và `@media (max-width: 520px)`.
- **JavaScript:** Duyệt nút với `querySelectorAll(".effect-option")`, cập nhật `previewImage.className`, bật/tắt class `.active` và thuộc tính `aria-pressed`.
- **Thư viện ngoài:** Google Fonts (`DM Mono`, `DM Sans` khai báo ở đầu `css/style.css`; phần khung thử nghiệm dùng `Arial, sans-serif`).

## Ảnh minh họa

![Kết quả bài 20](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex20/
├── index.html               # Thẻ ảnh mẫu, 13 nút chọn hiệu ứng và filter SVG
├── README.md                # Tài liệu mô tả bài tập
├── css/
│   └── style.css            # Giao diện lab nền tối và 13 lớp hiệu ứng ảnh
├── js/
│   └── script.js            # Xử lý chuyển hiệu ứng và cập nhật aria-pressed
├── images/
│   └── Rose.gif             # Hình hoa hồng dùng để thử nghiệm hiệu ứng
└── screenshots/
    └── preview.png          # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Mở trực tiếp `ex20/index.html` bằng trình duyệt hoặc chạy qua **Live Server**.
2. Quan sát hình hoa hồng nhỏ ở góc trên bên trái khung `Special For You` (mặc định đang bật hiệu ứng `Gray` đen trắng).
3. Lần lượt bấm các nút `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Blur`, `Wave`, `Mask`, `Alpha`... để so sánh hiệu ứng thay đổi trực tiếp trên hình hoa hồng và trạng thái nổi bật của nút đang chọn.
4. Thu nhỏ cửa sổ xuống `<= 520px` để kiểm tra hàng nút tự xuống dòng gọn gàng.
