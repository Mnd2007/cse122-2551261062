# Bài 15: Ứng dụng máy tính bỏ túi

Ứng dụng máy tính bỏ túi chạy trực tiếp trên trình duyệt, hỗ trợ cả chuột và bàn phím với bộ phân tích biểu thức tự viết (không dùng `eval`) đảm bảo đúng thứ tự ưu tiên phép toán và dấu ngoặc.

## Giới thiệu

- **Thân máy tính (`<main class="may-tinh">`):** Khung tối màu (`#111827`) bo góc rộng tối đa `320px`, căn giữa màn hình nền tối chuyển sắc.
- **Màn hình hiển thị (`.man-hinh`):** Gồm 2 dòng phông `Courier New` màu xanh lá trên nền xanh đậm (`#022c22`): dòng trên (`#phep-tinh`) hiện biểu thức với ký hiệu `×`, `÷`, `−`, `+` và dòng dưới (`<output id="ket-qua">`) hiện kết quả hoặc thông báo lỗi.
- **Lưới bàn phím (`.luoi-phim`):** Lưới 4 cột gồm 19 nút: `C` (đỏ), `(`, `)`, `÷`, các số `0`–`9` (phím `0` rộng 2 cột), `.`, `%` (chia lấy dư), `×`, `−`, `+` và `=` (xanh lá), kèm dòng hướng dẫn nhập bằng bàn phím ở đáy.

## Tính năng

- Hỗ trợ các phép `+`, `−`, `×`, `÷`, chia lấy dư `%`, số thập phân, dấu âm/dương một ngôi và dấu ngoặc lồng nhau `( )` theo đúng thứ tự ưu tiên toán học (tối đa `48` ký tự biểu thức, làm tròn độ chính xác `toPrecision(12)`).
- Cho phép nhập trực tiếp bằng bàn phím vật lý (`0–9`, `.`, `+`, `-`, `*`, `/`, `%`, `(`, `)`, `Enter`/`=` để tính, `Backspace` xóa 1 ký tự, `Escape` xóa toàn bộ).
- Tự bắt và thông báo lỗi rõ ràng khi chia/chia lấy dư cho `0`, thiếu dấu đóng ngoặc, ký tự không hợp lệ hoặc biểu thức chưa hoàn chỉnh.
- Không lưu lịch sử phép tính sau khi tải lại trang; kích thước `min(320px, 100%)` tự vừa trên mọi màn hình.

## Kỹ thuật sử dụng

- **HTML:** Thẻ ngữ nghĩa `<main>`, `<output>`, thuộc tính `data-action` / `data-value` trên `<button>` và `aria-live="polite"`.
- **CSS:** CSS Grid 4 cột (`grid-column: span 2` cho phím `0`), `radial-gradient`, `overflow-wrap: anywhere`, `transition` và hiệu ứng nhấn `:active` (`transform: scale(0.96)`).
- **JavaScript:** Event delegation trên `#luoi-phim`, sự kiện `keydown` toàn cục, và bộ phân tích biểu thức đệ quy (`tinhBieuThuc`: tách token rồi phân tích theo tầng `docSoHang` → `docTich` → `docBieuThuc`).
- **Thư viện ngoài:** Không sử dụng.

## Ảnh minh họa

![Kết quả bài 15](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex15/
├── index.html               # Màn hình và lưới 19 phím bấm máy tính
├── README.md                # Tài liệu mô tả bài tập
├── css/
│   └── style.css            # Giao diện máy tính tối màu và lưới phím
├── js/
│   └── script.js            # Bộ tách token, phân tích biểu thức và phím tắt
└── screenshots/
    └── preview.png          # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Mở trực tiếp `ex15/index.html` bằng trình duyệt hoặc chạy qua **Live Server**.
2. Thử bấm chuột hoặc gõ bàn phím một biểu thức có ngoặc và nhiều phép tính (ví dụ `(12.5 + 7.5) * 3 - 4 / 2`) rồi nhấn `=` hoặc `Enter` để kiểm tra thứ tự ưu tiên phép toán.
3. Thử nhập `5 / 0`, `5 % 0` hoặc `(3 + 2` rồi nhấn `=` để kiểm tra thông báo lỗi, dùng `Backspace` xóa từng ký tự và `C` hoặc `Escape` để xóa trắng màn hình.
