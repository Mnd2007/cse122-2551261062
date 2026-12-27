# Bài 26: Form đăng ký Câu lạc bộ Lập trình Web

Biểu mẫu đăng ký thành viên Câu lạc bộ Lập trình Web dùng hệ thống lưới và điều khiển form của Bootstrap, kết hợp JavaScript kiểm tra hợp lệ phía trình duyệt.

## Giới thiệu

- **Thẻ biểu mẫu (`.signup-card`):** Đặt trong khung `.signup-reference`, phần tiêu đề nền xanh lá (`#08aa5e`) ghi `Đăng ký Câu lạc bộ Lập trình Web`.
- **Các trường trong lưới `.row.g-2`:**
  - Hàng 1–2 (`.col-6`): `Họ và tên` (`minlength="2"`, `required`), `Mã sinh viên` (`pattern="[0-9]{10}"`, `required`), `Email` (`type="email"`, `required`) và `Lớp` (`<select>` gồm `64KTPM1`, `64KTPM2`, `64CNTT1`).
  - Hàng tiếp theo (`.col-12`): nhóm radio `<fieldset class="skill-group">` chọn *Kỹ năng yêu thích* (`HTML5 / CSS3` chọn sẵn, `JavaScript`, `Bootstrap 6`), `<textarea>` *Mục tiêu tham gia* và checkbox cam kết tham gia (`required`).
- **Hành động & Kết quả:** Hai nút **Nhập lại** (`reset`) và **Đăng ký ngay** (`submit`), cùng dòng thông báo `#form-result` (`role="status"`).

## Tính năng

- Kiểm tra dữ liệu bằng API `checkValidity()` kết hợp class `.was-validated` và `.invalid-feedback` của Bootstrap khi bấm **Đăng ký ngay**: tự focus vào trường lỗi đầu tiên và hiện cảnh báo đỏ nếu thiếu hoặc sai định dạng (như mã sinh viên không đủ 10 chữ số, email sai hoặc chưa tích cam kết).
- Khi người dùng sửa lại dữ liệu (`input`), thông báo lỗi chung sẽ tự động xóa.
- Khi dữ liệu hợp lệ, hiển thị lời cảm ơn kèm họ tên trên `#form-result` và reset biểu mẫu; dữ liệu không gửi đi hay lưu trên backend.
- Chia cặp ô 2 cột trên mọi chiều rộng bằng `.col-6` và tinh chỉnh padding ở `<= 480px`.

## Kỹ thuật sử dụng

- **HTML:** `<form class="needs-validation" novalidate>`, `<fieldset>`/`<legend>`, các thuộc tính kiểm tra `required`, `minlength="2"`, `pattern="[0-9]{10}"`, và các lớp Bootstrap (`form-control`, `form-select`, `form-check-inline`, `invalid-feedback`, `btn`).
- **CSS:** Bootstrap 5.3.3 CDN tùy biến thêm trong `css/style.css` (thu nhỏ mật độ form, gutter `--bs-gutter-x`, `--bs-gutter-y`, màu kết quả `.form-result` và `@media (max-width: 480px)`).
- **JavaScript:** Chặn `submit` bằng `event.preventDefault()`, gọi `signupForm.checkValidity()`, dùng `FormData` lấy `fullName`, thêm/xóa `.was-validated` và `signupForm.reset()`.
- **Thư viện ngoài:** Bootstrap **5.3.3** CSS (`cdn.jsdelivr.net`), Bootstrap **5.3.3** JS (`esm.sh`) và Google Fonts (`DM Mono`, `DM Sans`, `Manrope`).

> **Lưu ý:** Trang tải **Bootstrap 5.3.3** từ CDN để dùng các lớp form và validation ổn định, trong khi nhãn radio trong bài ghi **Bootstrap 6** theo đề.

## Ảnh minh họa

![Kết quả bài 26](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex26/
├── index.html               # Biểu mẫu đăng ký CLB với Bootstrap và validation
├── README.md                # Tài liệu mô tả bài tập
├── css/
│   └── style.css            # Tùy chỉnh bố cục thẻ form và kích thước Bootstrap
├── js/
│   └── script.js            # Kiểm tra hợp lệ bằng checkValidity và hiển thị kết quả
└── screenshots/
    └── preview.png          # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Đảm bảo thiết bị **có kết nối Internet** để tải Bootstrap 5.3.3 từ CDN.
2. Mở `ex26/index.html` qua **Live Server** (khuyến nghị) hoặc trực tiếp bằng trình duyệt.
3. Nhấn ngay **Đăng ký ngay** khi chưa nhập đủ thông tin để kiểm tra viền báo lỗi và thông báo `.invalid-feedback` dưới từng trường.
4. Nhập họ tên (`>= 2` ký tự), mã sinh viên đúng `10` chữ số (ví dụ `2251172001`), email hợp lệ, chọn kỹ năng, tích cam kết rồi nhấn **Đăng ký ngay** để xem thông báo xác nhận; thử nút **Nhập lại** để xóa nhanh biểu mẫu.
