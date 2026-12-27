# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript

Biểu mẫu đăng ký tài khoản kiểm tra tính hợp lệ của họ tên, email, mật khẩu và xác nhận mật khẩu hoàn toàn bằng JavaScript kèm phản hồi trực quan từng trường.

## Giới thiệu

- **Thẻ đăng ký (`<form class="the-dk">`):** Rộng tối đa `560px`, đặt trên nền cam kem (`#fff7ed`) với phần đầu nền cam nhạt (`#ffedd5`) ghi `Đăng ký tài khoản`.
- **Bốn trường nhập liệu (`.noi-dung-form`):** Gồm `Họ và tên` (`#ho-ten`), `Email` (`#email`), `Mật khẩu` (`#mat-khau`) và `Xác nhận mật khẩu` (`#xac-nhan`), mỗi trường có vùng thông báo trạng thái riêng `.tb`.
- **Vùng kết quả & Nút gửi:** Đoạn `#ket-qua-dang-ky` (`role="status"`) và nút **Đăng ký** toàn chiều rộng màu cam đậm (`#c2410c`).

## Tính năng

- Tắt kiểm tra mặc định của trình duyệt bằng `novalidate` để dùng bộ quy tắc JS tùy chỉnh:
  - *Họ và tên:* không được trống và phải có ít nhất `2` ký tự sau khi `trim()`.
  - *Email:* phải khớp biểu thức chính quy `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`.
  - *Mật khẩu:* không được trống và tối thiểu `6` ký tự.
  - *Xác nhận mật khẩu:* không được trống và phải trùng khớp với giá trị *Mật khẩu*.
- Hiển thị viền đỏ/xanh và thông báo `✗ ...` hoặc `✓ Hợp lệ` ngay dưới mỗi ô; tự động focus vào ô lỗi đầu tiên nếu gửi thất bại.
- Sau lần bấm **Đăng ký** đầu tiên, mỗi trường đã kiểm tra được lưu trong `Set` (`daKiemTra`) để tự động kiểm tra lại theo thời gian thực khi người dùng gõ (`input`) — bao gồm tự động kiểm tra lại ô *Xác nhận mật khẩu* khi sửa *Mật khẩu*.
- **Lưu ý backend:** Khi cả 4 trường hợp lệ, trang chỉ hiện thông báo `"Thông tin hợp lệ. Biểu mẫu đã sẵn sàng để gửi."` trên trình duyệt, không gửi dữ liệu lên máy chủ.

## Kỹ thuật sử dụng

- **HTML:** `<form novalidate>`, `autocomplete` (`name`, `email`, `new-password`), liên kết vùng mô tả lỗi bằng `aria-describedby` và `aria-live="polite"`.
- **CSS:** Grid `place-items: center` căn giữa form, `width: min(560px, 100%)` tự co giãn trên màn hình hẹp, các class trạng thái `.loi` (đỏ) và `.ok` (xanh lá) cho cả `input` lẫn `.tb`.
- **JavaScript:** Mảng cấu hình `cacTruong`, `Set` theo dõi trường đã tương tác, `classList.toggle()`, `setAttribute("aria-invalid", ...)` và biểu thức chính quy kiểm tra email.
- **Thư viện ngoài:** Không sử dụng.

## Ảnh minh họa

![Kết quả bài 17](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex17/
├── index.html               # Biểu mẫu đăng ký tài khoản 4 trường
├── README.md                # Tài liệu mô tả bài tập
├── css/
│   └── style.css            # Giao diện tông cam và trạng thái .loi / .ok
├── js/
│   └── script.js            # Quy tắc validation và phản hồi real-time
└── screenshots/
    └── preview.png          # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Mở trực tiếp `ex17/index.html` bằng trình duyệt hoặc chạy qua **Live Server**.
2. Bấm ngay **Đăng ký** khi form còn trống để xem 4 thông báo lỗi màu đỏ, dấu `✗` và con trỏ tự focus vào ô `Họ và tên`.
3. Nhập dữ liệu hợp lệ vào từng ô (email có `@` và dấu `.`, mật khẩu từ `6` ký tự trở lên, xác nhận khớp mật khẩu) để quan sát thông báo tự chuyển sang `✓ Hợp lệ` ngay khi gõ.
4. Nhấn **Đăng ký** lần nữa khi tất cả đều xanh để thấy thông báo xác nhận sẵn sàng ở phía client.
