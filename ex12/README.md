# Bài 12: Ứng dụng in lịch theo ngày, tháng, năm

Ứng dụng web cho phép nhập ngày, tháng, năm bất kỳ, kiểm tra tính hợp lệ (bao gồm số ngày theo tháng và năm nhuận) rồi hiển thị lên tờ lịch cùng thứ trong tuần bằng tiếng Việt.

## Giới thiệu

- **Tờ lịch hiển thị (`<section class="to-lich">`):** Gồm 4 phần tử cập nhật động là năm (`#nam`), tháng (`#thang`), ngày cỡ lớn (`#ngay` `52px`) và thứ trong tuần (`#thu`).
- **Lời chào theo giờ (`#loi-chao`):** Hiển thị `Chào buổi sáng!`, `Chào buổi chiều!` hoặc `Chào buổi tối!` theo đồng hồ thiết bị.
- **Biểu mẫu chọn ngày (`#form-lich`):** Gồm 3 ô nhập số `Ngày` (1–31), `Tháng` (1–12), `Năm` (1–9999), nút **In lịch** và vùng thông báo lỗi `#loi-ngay` (`role="alert"`).

## Tính năng

- Tự động điền và hiển thị ngày hiện tại của thiết bị ngay khi mở trang, đồng thời cập nhật lời chào mỗi 60 giây.
- Kiểm tra tính hợp lệ chặt chẽ bằng JavaScript (`novalidate` trên form): từ chối số thập phân, năm ngoài khoảng `1–9999`, hoặc ngày không tồn tại (ví dụ `30/02/2026`, `31/04/2026`, `29/02/2025`) và giữ nguyên tờ lịch cũ kèm thông báo lỗi rõ ràng.
- Tự tính chính xác thứ trong tuần bằng tiếng Việt (`Thứ Hai`, `Chủ Nhật`, ...).
- Toàn bộ xử lý chạy trên trình duyệt, không lưu lịch sử tra cứu khi tải lại trang; khung thẻ dùng `width: min(420px, 100%)` nên hiển thị gọn trên cả di động.

## Kỹ thuật sử dụng

- **HTML:** Thẻ ngữ nghĩa `<main>`, `<section>`, `<form>` với `novalidate`, `<input type="number">` và thuộc tính trợ năng `aria-live="polite"`, `role="alert"`.
- **CSS:** Grid `place-items: center` căn giữa trang trên nền `linear-gradient` 3 màu, Flexbox `flex-wrap: wrap` cho biểu mẫu và ẩn thông báo lỗi rỗng bằng `.loi:empty`.
- **JavaScript:** Đối tượng `Date` kiểm tra ngày hợp lệ qua phép so khớp năm/tháng/ngày, `Intl.DateTimeFormat("vi-VN", { weekday: "long" })`, `Number.isInteger()`, xử lý sự kiện `submit` và `setInterval(..., 60_000)`.
- **Thư viện ngoài:** Không sử dụng.

## Ảnh minh họa

![Kết quả bài 12](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex12/
├── index.html               # Tờ lịch, lời chào và biểu mẫu nhập ngày
├── README.md                # Tài liệu mô tả bài tập
├── css/
│   └── style.css            # Giao diện tờ lịch và biểu mẫu responsive
├── js/
│   └── script.js            # Kiểm tra ngày hợp lệ, tính thứ và lời chào
└── screenshots/
    └── preview.png          # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Mở trực tiếp `ex12/index.html` bằng trình duyệt hoặc chạy qua **Live Server**.
2. Kiểm tra tờ lịch mặc định đang hiển thị đúng ngày hôm nay và lời chào theo buổi hiện tại.
3. Nhập thử một ngày hợp lệ (ví dụ `29/02/2024` — năm nhuận, hoặc `02/09/1945`) rồi nhấn **In lịch** để xem thứ trong tuần cập nhật.
4. Nhập thử ngày sai (ví dụ `29/02/2025` hoặc `31/04/2026`) và nhấn **In lịch** để kiểm tra thông báo lỗi `#loi-ngay`.
