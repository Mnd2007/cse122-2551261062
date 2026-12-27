# Bài 07: Chương trình khuyến mãi Double Rich

Trang web tĩnh mô phỏng tờ rơi khuyến mãi dầu gội Double Rich với hai dải tiêu đề màu đỏ nổi bật, bố cục chia hai cột ngăn cách bởi đường kẻ dọc và tự xếp chồng trên màn hình nhỏ.

## Giới thiệu

- **Khung khuyến mãi (`<article class="khung-km">`):** Thẻ nền trắng rộng `860px`, đổ bóng nổi trên nền xám nhạt (`#eeeeee`).
- **Phần đầu trang:** Gồm `<header>` nền đỏ (`#c8102e`) chứa tiêu đề `Công nghệ dầu gội dưỡng tóc mới` và dải phụ (`.dai-phu`) nền hồng nhạt chữ đỏ `TỎA SÁNG CÙNG DOUBLE RICH`.
- **Cột trái (`.cot-trai`):** Ảnh sản phẩm `images/doublerich.jpg` đặt nổi bên phải, mục `Sản phẩm khuyến mãi` (200ml, 400ml) và mục `Đối tượng tham gia` dùng danh sách đánh số `<ol>`.
- **Cột phải (`.cot-phai`):** Mục `Cách thức nhận giải` chia 2 phần `Giải khuyến khích` và `Giải đặc biệt, nhất, nhì` (dữ liệu thể lệ năm 2005 minh họa).

## Tính năng

- Hiển thị nội dung quảng bá tĩnh với dấu ô vuông trang trí trước mỗi tiêu đề `<h2>` bằng CSS (`content: "□"`).
- Responsive ở ngưỡng `<= 640px`: hai cột tự chuyển thành 1 cột dọc và đường kẻ phân cách (`.than-bai::before`) tự xoay từ vạch dọc `1px` giữa hai cột thành đường kẻ ngang ở giữa phần trên và phần dưới *(lưu ý: `.khung-km` vẫn giữ `width: 860px` trong CSS gốc nên có thể xuất hiện thanh cuộn ngang khi cửa sổ hẹp hơn 860px)*.
- Không có tương tác JavaScript hay chức năng đăng ký/gửi mã trúng thưởng.

## Kỹ thuật sử dụng

- **HTML:** Thẻ ngữ nghĩa `<article>`, `<header>`, `<section>`, tiêu đề `<h1>`–`<h3>`, `<ol>`, `<p>` và `<img>`.
- **CSS:** CSS Grid `grid-template-columns: 1fr 1px 1fr`, pseudo-element `.than-bai::before` tạo vạch ngăn, `h2::before` chèn ký hiệu `□`, `float: right` cho ảnh sản phẩm và `@media (max-width: 640px)` đổi vị trí lưới (`grid-column`, `grid-row`).
- **JavaScript:** Không sử dụng.
- **Thư viện ngoài:** Không sử dụng.

## Ảnh minh họa

![Kết quả bài 07](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex07/
├── index.html               # Nội dung thể lệ chương trình khuyến mãi
├── README.md                # Tài liệu mô tả bài tập
├── css/
│   └── style.css            # Hai dải tiêu đề, lưới phân cách và media query
├── images/
│   └── doublerich.jpg       # Ảnh sản phẩm dầu gội Double Rich
└── screenshots/
    └── preview.png          # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Mở trực tiếp `ex07/index.html` bằng trình duyệt hoặc chạy qua **Live Server**.
2. Quan sát cấu trúc 2 cột với vạch kẻ ngăn cách ở giữa và ảnh sản phẩm nổi góc phải cột trái.
3. Mở **DevTools** (`F12`), chuyển sang chế độ thiết bị (`<= 640px`) để kiểm tra sự chuyển đổi vị trí của `.cot-trai`, `.than-bai::before` và `.cot-phai`.
