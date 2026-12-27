# Bài 24: Bảng giá dịch vụ ba gói

Trang bảng giá dịch vụ tĩnh so sánh ba gói học tập **Starter**, **Pro** và **Team**, trong đó gói **Pro** được làm nổi bật là lựa chọn phổ biến nhất.

## Giới thiệu

- **Phần đầu (`.hero`):** Tiêu đề `Bảng giá khóa học` và dòng mô tả ngắn về việc chọn gói phù hợp và làm nổi bật gói phổ biến.
- **Lưới ba gói dịch vụ (`.plans`):**
  - **Starter** (nhãn `CƠ BẢN`, giá `0 đ`): nút `Bắt đầu` và 3 quyền lợi (*12 bài HTML/CSS*, *Video hướng dẫn*, *Hỗ trợ qua email*).
  - **Pro** (`.plan-featured`, nhãn `PHỔ BIẾN NHẤT`, viền tím `#6655f3` nhô cao `-3px`, giá `499 k/tháng`): nút `Đăng ký ngay` màu tím nổi bật và 4 quyền lợi (*30 bài HTML/CSS/JS*, *Bootstrap 6*, *Chấm bài + phản hồi*, *Hỗ trợ 1-1*).
  - **Team** (nhãn `NÂNG CAO`, giá `1.2 tr/tháng`): nút `Liên hệ` và 3 quyền lợi (*Mọi quyền lợi gói Pro*, *Dự án nhóm*, *Mentor riêng*).

## Tính năng

- Trình bày 3 thẻ bảng giá cân đối chiều cao theo hàng và làm nổi bật gói **Pro** bằng viền đậm, đổ bóng và vị trí nhô cao hơn nhẹ.
- Responsive ở `<= 620px`: lưới 3 cột tự chuyển sang 1 cột dọc và bỏ hiệu ứng dịch chuyển `translateY(-3px)` của gói nổi bật.
- Các nút hành động (`Bắt đầu`, `Đăng ký ngay`, `Liên hệ`) dùng liên kết mẫu `mailto:hello@example.com?subject=...` minh họa, chưa có luồng thanh toán hay đăng ký backend; trang không dùng JavaScript *(ghi chú: phần `.site-header`, `.faq`, `footer` và mô tả phụ trong HTML được ẩn ở nửa cuối `css/style.css` để hiển thị khung bảng giá gọn gàng)*.

## Kỹ thuật sử dụng

- **HTML:** Thẻ ngữ nghĩa `<main>`, `<section>`, `<article>`, danh sách `<ul>`/`<li>` và liên kết `mailto:` có mã hóa query `subject`.
- **CSS:** CSS Grid (`repeat(3, 1fr)`), Flexbox căn nội dung trong thẻ `.plan`, `transform: translateY(-3px)` cho gói `.plan-featured`, `box-shadow` và `@media (max-width: 620px)`.
- **JavaScript:** Không sử dụng.
- **Thư viện ngoài:** Google Fonts (`DM Sans`, `Manrope` khai báo ở đầu `css/style.css`; phần hiển thị cuối dùng `Arial, sans-serif`).

## Ảnh minh họa

![Kết quả bài 24](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex24/
├── index.html               # Cấu trúc ba gói Starter, Pro và Team
├── README.md                # Tài liệu mô tả bài tập
├── css/
│   └── style.css            # Bố cục bảng giá, điểm nhấn gói Pro và responsive
└── screenshots/
    └── preview.png          # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Mở trực tiếp `ex24/index.html` bằng trình duyệt hoặc chạy qua **Live Server**.
2. Quan sát sự khác biệt về viền, nút bấm và nhãn của gói **Pro** so với hai gói **Starter** và **Team** (rê chuột lên các nút để xem liên kết `mailto:` ở góc trình duyệt).
3. Mở **DevTools** (`F12`) kiểm tra ở chiều rộng `<= 620px` để thấy 3 thẻ bảng giá xếp thành 1 cột dọc.
