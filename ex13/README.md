# Bài 13: Đồng hồ số điện tử thời gian thực

Trang web hiển thị đồng hồ điện tử chạy theo thời gian thực (`HH:MM:SS`) với hai dấu hai chấm nhấp nháy từng giây và lời chào tự thay đổi theo buổi trong ngày.

## Giới thiệu

- **Tiêu đề (`<h1>`):** Dòng chữ `Đồng hồ điện tử` nằm phía trên màn hình đồng hồ.
- **Mặt đồng hồ (`<time class="dong-ho">`):** Khung nền đen chữ xanh lá (`#4ade80`) dùng phông `Courier New`, gồm 3 cụm chữ số `#gio`, `#phut`, `#giay` cách nhau bởi hai dấu `:` nhấp nháy.
- **Khung lời chào (`.chao`):** Khối nền trắng bo góc bên dưới hiển thị chữ đỏ nghiêng (`Chào buổi sáng!`, `Chào buổi chiều!` hoặc `Chào buổi tối!`).

## Tính năng

- Tự động lấy giờ thiết bị và cập nhật liên tục mỗi `1000ms` (`1` giây), đồng thời cập nhật thuộc tính `dateTime` chuẩn `HH:MM:SS` trên thẻ `<time>`.
- Dấu `:` giữa các chữ số nhấp nháy nhịp `1s` bằng CSS animation.
- Lời chào thay đổi theo khung giờ (`< 12h`: sáng, `12h–17h`: chiều, `>= 18h`: tối).
- Co giãn kích thước chữ mượt theo màn hình nhờ hàm CSS `clamp()`; không có nút cấu hình múi giờ hay lưu dữ liệu.

## Kỹ thuật sử dụng

- **HTML:** Thẻ ngữ nghĩa `<main>`, `<time>` với `aria-label`, `<span>` và thuộc tính `aria-live="polite"` cho lời chào.
- **CSS:** `place-items: center` căn giữa toàn màn hình, `font-variant-numeric: tabular-nums` và `min-width: 2ch` giữ số không bị giật ngang khi nhảy giây, `clamp()`, và `@keyframes nhap-nhay` dùng `steps(2, start)`.
- **JavaScript:** Đối tượng `Date` (`getHours`, `getMinutes`, `getSeconds`), `String.prototype.padStart(2, "0")`, cập nhật DOM định kỳ với `setInterval(capNhatDongHo, 1000)`.
- **Thư viện ngoài:** Không sử dụng.

## Ảnh minh họa

![Kết quả bài 13](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex13/
├── index.html               # Cấu trúc đồng hồ điện tử và khung lời chào
├── README.md                # Tài liệu mô tả bài tập
├── css/
│   └── style.css            # Kiểu màn hình LED, animation và clamp()
├── js/
│   └── script.js            # Cập nhật giờ, phút, giây và lời chào mỗi giây
└── screenshots/
    └── preview.png          # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Mở trực tiếp `ex13/index.html` bằng trình duyệt hoặc chạy qua **Live Server**.
2. Quan sát đồng hồ tự động đếm từng giây trùng khớp với giờ hệ thống và dấu `:` nhấp nháy đều đặn.
3. Thu nhỏ cửa sổ trình duyệt hoặc bật **DevTools** (`F12`) ở kích thước điện thoại để kiểm tra cỡ chữ đồng hồ và lời chào co giãn tự động theo `clamp()`.
