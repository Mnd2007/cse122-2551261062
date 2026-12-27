# Bài 29: Bảng dữ liệu sinh viên có phân trang

Trang hiển thị bảng kết quả học tập của 15 sinh viên bằng Bootstrap Table kèm bộ điều khiển phân trang phía trình duyệt, hiển thị cố định 5 dòng mỗi trang.

## Giới thiệu

- **Thẻ bảng (`.grade-card`):** Tiêu đề `Bảng kết quả học tập` bên trái và huy hiệu xanh `Học kỳ 2 - 2026` bên phải.
- **Bảng điểm (`<table class="table grade-table">`):** Bọc trong `.table-responsive`, gồm 6 cột (`#`, `Mã SV`, `Họ và tên`, `Lớp`, `Điểm TB`, `Trạng thái`) với 15 dòng dữ liệu sinh viên mẫu có nhãn trạng thái màu xanh (`Đạt`) hoặc màu vàng (`Thi lại`).
- **Thanh phân trang (`<nav id="pagination">`):** Được JavaScript tự động sinh các nút `‹`, `1`, `2`, `3` và `›` ở dưới bảng.

## Tính năng

- Tự động chia 15 hàng `<tr>` trong HTML thành `3` trang (`pageSize = 5`), ẩn/hiện các dòng tương ứng theo trang hiện tại (`row.hidden`).
- Đánh dấu trang đang xem bằng thuộc tính `aria-current="page"` (tô nền xanh dương) và tự vô hiệu hóa (`disabled`) nút `‹` ở trang đầu hoặc nút `›` ở trang cuối.
- Hỗ trợ cuộn ngang bảng trên màn hình nhỏ nhờ lớp `.table-responsive` của Bootstrap và thu gọn padding ở `@media (max-width: 600px)`.
- Dữ liệu 15 sinh viên được viết tĩnh trong HTML; trang chưa có tìm kiếm, lọc lớp, sắp xếp cột hay kết nối backend.

## Kỹ thuật sử dụng

- **HTML:** Thẻ ngữ nghĩa `<main>`, `<section>`, `<header>`, `<nav>`, bảng chuẩn `<table>` với `<th scope="col">` và các lớp Bootstrap (`container`, `table-responsive`, `table`, `pagination`).
- **CSS:** Bootstrap 5.3.3 CDN tùy chỉnh qua `css/style.css` (`nth-child(odd)` tạo sọc nền nhạt, huy hiệu `.grade-status.passed` / `.retry`, nút phân trang `[aria-current="page"]` / `:disabled` và `@media (max-width: 600px)`).
- **JavaScript:** Tính số trang `Math.ceil(allRows.length / pageSize)`, lọc dòng hiển thị qua `Set`, sinh nút phân trang động bằng `document.createElement("button")` và `replaceChildren()`.
- **Thư viện ngoài:** Bootstrap **5.3.3** CSS (`cdn.jsdelivr.net`), Bootstrap **5.3.3** JS (`esm.sh`) và Google Fonts (`DM Sans`, `Manrope`).

> **Lưu ý:** Trang tải **Bootstrap 5.3.3** từ CDN để đảm bảo hiển thị ổn định (thuộc nhóm bài **Bootstrap 6** theo đề).

## Ảnh minh họa

![Kết quả bài 29](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex29/
├── index.html               # Bảng điểm 15 sinh viên và vùng phân trang
├── README.md                # Tài liệu mô tả bài tập
├── css/
│   └── style.css            # Kiểu bảng kết quả, badge trạng thái và nút trang
├── js/
│   └── script.js            # Logic cắt trang 5 dòng/trang và render nút phân trang
└── screenshots/
    └── preview.png          # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Đảm bảo thiết bị **có kết nối Internet** để tải Bootstrap 5.3.3 từ CDN.
2. Mở `ex29/index.html` qua **Live Server** (khuyến nghị) hoặc trực tiếp bằng trình duyệt.
3. Mặc định trang `1` hiển thị sinh viên từ `#1` đến `#5` (nút `‹` bị mờ). Hãy bấm vào các nút `2`, `3` hoặc nút `›` để chuyển trang và kiểm tra danh sách dòng hiển thị cập nhật theo.
4. Mở **DevTools** (`F12`), thu hẹp khung nhìn xuống `< 600px` để kiểm tra khả năng cuộn ngang của `.table-responsive` khi `min-width: 590px`.
