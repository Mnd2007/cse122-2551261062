# Bài 10: Liên hệ với chúng tôi

Trang biểu mẫu liên hệ tĩnh xây dựng bằng HTML5 và CSS3, cho phép nhập thông tin cá nhân, chọn chủ đề, viết nội dung và kiểm tra bắt buộc bằng trình duyệt.

## Giới thiệu

- **Thẻ biểu mẫu (`<article class="the-form">`):** Rộng tối đa `660px`, bo góc `12px`, đổ bóng nhẹ trên nền xanh xám nhạt (`#edf2f8`).
- **Phần đầu (`.form-header`):** Nền xanh ngọc đậm (`#0f766e`) chứa tiêu đề `Liên hệ với chúng tôi` và lời nhắn phản hồi trong 24 giờ.
- **Các trường nhập liệu (`.form-noi-dung`):**
  - Hàng 1: `Họ và tên` (`type="text"`, `required`) và `Email` (`type="email"`, `required`).
  - Hàng 2: `Số điện thoại` (`type="tel"`) và `Chủ đề` (`<select>` gồm 3 lựa chọn: *Hỏi về khóa học*, *Hỗ trợ kỹ thuật*, *Khác*).
  - Phần dưới: `<textarea>` `Nội dung`, checkbox `Tôi đồng ý nhận email phản hồi.` và hai nút `Gửi liên hệ` (`type="submit"`) cùng `Nhập lại` (`type="reset"`).

## Tính năng

- Kiểm tra dữ liệu cơ bản bằng cơ chế HTML5 gốc của trình duyệt (bắt buộc nhập *Họ và tên*, đúng định dạng *Email* khi bấm gửi).
- Nút **Nhập lại** xóa nhanh toàn bộ dữ liệu vừa điền trong biểu mẫu.
- Responsive ở `<= 560px`: các hàng 2 cột (`.dong-2-cot`) tự động xếp thành 1 cột dọc.
- **Lưu ý dữ liệu/backend:** Thẻ `<form>` không gắn `action` hay JavaScript chặn submit, nên đây là giao diện minh họa chưa có backend; khi gửi hợp lệ, trình duyệt chỉ tải lại trang với tham số trên URL.

## Kỹ thuật sử dụng

- **HTML:** `<form>`, `<label for="...">` liên kết với `id` của `<input>` (`text`, `email`, `tel`, `checkbox`), `<select>`, `<textarea>`, thuộc tính `required` và `placeholder`.
- **CSS:** CSS Grid (`.dong-2-cot`, `.truong-form`), Flexbox cho checkbox và cụm nút, trạng thái `:focus`, `:hover`, `accent-color: #0f766e` cho checkbox và `@media (max-width: 560px)`.
- **JavaScript:** Không sử dụng.
- **Thư viện ngoài:** Không sử dụng.

## Ảnh minh họa

![Kết quả bài 10](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex10/
├── index.html               # Biểu mẫu liên hệ với các trường HTML5
├── README.md                # Tài liệu mô tả bài tập
├── css/
│   └── style.css            # Kiểu thẻ form, focus, checkbox và responsive
└── screenshots/
    └── preview.png          # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Mở trực tiếp `ex10/index.html` bằng trình duyệt hoặc chạy qua **Live Server**.
2. Thử bấm **Gửi liên hệ** khi để trống *Họ và tên* hoặc nhập sai *Email* để xem thông báo kiểm tra mặc định của trình duyệt.
3. Điền thử dữ liệu và bấm **Nhập lại** để kiểm tra nút `reset`, sau đó thu hẹp cửa sổ xuống `<= 560px` (hoặc dùng **DevTools** `F12`) để kiểm tra biểu mẫu chuyển về 1 cột.
