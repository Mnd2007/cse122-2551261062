# Bài 16: Ứng dụng quản lý danh sách việc cần làm

Ứng dụng To-do list chạy phía trình duyệt cho phép thêm công việc mới, đánh dấu hoàn thành hoặc bỏ đánh dấu, xóa từng mục và theo dõi số việc chưa hoàn thành.

## Giới thiệu

- **Thẻ ứng dụng (`<main class="ung-dung">`):** Rộng tối đa `600px`, bo góc `12px` trên nền tím nhạt (`#f5f3ff`).
- **Phần đầu (`<header>`):** Nền tím đậm (`#6d28d9`) gồm tiêu đề `Danh sách việc cần làm` và dòng mô tả ngắn.
- **Thanh nhập liệu (`#form-viec`):** Ô nhập tên công việc (`placeholder="Bạn cần làm gì?"`, nhãn ẩn hỗ trợ trình đọc màn hình `.an-vi-sinh`), nút **Thêm** và dòng báo lỗi `#loi-nhap`.
- **Danh sách & Thống kê:** Danh sách `<ul>` (`#danh-sach`) hiển thị từng việc gồm ô đánh dấu `.o-kiem`, tên công việc `.ten-viec` và nút **Xoá**, kèm chân trang `#thong-ke` hiển thị `Còn X việc chưa hoàn thành`.

## Tính năng

- Thêm công việc mới khi nhập chữ và nhấn **Thêm** (hoặc phím `Enter`), tự động kiểm tra nếu ô nhập rỗng hoặc chỉ toàn khoảng trắng sẽ báo lỗi và focus lại ô nhập.
- Bấm vào ô kiểm `.o-kiem` hoặc tên công việc `.ten-viec` (hỗ trợ cả phím `Enter` và `Space` khi đang focus vào `.ten-viec`) để chuyển trạng thái hoàn thành (gạch ngang chữ + đổi màu xám + hiện dấu `✓`).
- Bấm nút **Xoá** để loại bỏ công việc khỏi danh sách; bộ đếm `#thong-ke` tự động cập nhật sau mỗi thao tác.
- Dữ liệu lưu tạm trong mảng `congViec` trên RAM của trình duyệt (không dùng `localStorage` hay backend), nên tải lại trang sẽ đưa danh sách về trống (`0` việc); giao diện có `@media (max-width: 480px)` điều chỉnh khoảng đệm cho di động.

## Kỹ thuật sử dụng

- **HTML:** Thẻ ngữ nghĩa `<main>`, `<header>`, `<form>`, `<ul>`, `<footer>` và các thuộc tính trợ năng `aria-live="polite"`, `aria-pressed`, `aria-label`, `role="status"`.
- **CSS:** Flexbox căn chỉnh thanh nhập và từng hàng công việc, lớp `.an-vi-sinh` ẩn nhãn trực quan nhưng vẫn giữ cho trình đọc màn hình, selector thuộc tính `.o-kiem[aria-pressed="true"]::after`, `overflow-wrap: anywhere` và `@media (max-width: 480px)`.
- **JavaScript:** Quản lý mảng trạng thái `congViec`, render hàng loạt bằng `document.createDocumentFragment()` + `replaceChildren()`, event delegation cho sự kiện `click` và `keydown` trên `#danh-sach`.
- **Thư viện ngoài:** Không sử dụng.

## Ảnh minh họa

![Kết quả bài 16](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex16/
├── index.html               # Biểu mẫu nhập, danh sách và vùng thống kê
├── README.md                # Tài liệu mô tả bài tập
├── css/
│   └── style.css            # Giao diện tông tím, trạng thái .done và responsive
├── js/
│   └── script.js            # Thêm, đánh dấu, xóa và đếm việc chưa xong
└── screenshots/
    └── preview.png          # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Mở trực tiếp `ex16/index.html` bằng trình duyệt hoặc chạy qua **Live Server**.
2. Thử nhấn **Thêm** khi ô nhập đang trống để kiểm tra thông báo nhắc nhập liệu `#loi-nhap`.
3. Nhập 2–3 công việc bất kỳ rồi nhấn **Thêm**, sau đó bấm vào ô kiểm hoặc tên việc (hoặc dùng `Tab` rồi nhấn `Enter`/`Space`) để đánh dấu hoàn thành và quan sát dòng thống kê ở chân trang.
4. Nhấn **Xoá** ở một mục để kiểm tra việc xóa phần tử và cập nhật bộ đếm; tải lại trang (`F5`) để xác nhận trạng thái không lưu bền vững.
