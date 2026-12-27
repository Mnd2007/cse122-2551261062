# Bài 14: Chuyên đề 6 kỳ quan thiên nhiên Việt Nam

Trang chuyên đề hiển thị 6 kỳ quan thiên nhiên Việt Nam dưới dạng các thẻ bài viết trong lưới responsive, trong đó toàn bộ danh sách thẻ được JavaScript tạo tự động từ mảng dữ liệu.

## Giới thiệu

- **Khung chuyên đề (`<main class="chuyen-de">`):** Rộng tối đa `1060px`, viền xanh nhạt và đổ bóng nhẹ.
- **Phần đầu & Dẫn nhập:** `<header>` nền xanh lá (`#2e7d32`) chữ vàng (`#ffeb3b`) với tiêu đề `6 Kỳ quan thiên nhiên Việt Nam`, tiếp theo là đoạn dẫn nhập `.dan-nhap` in nghiêng.
- **Lưới kỳ quan (`#luoi-ky-quan`):** Khi tải trang, JavaScript đọc mảng `kyQuan` gồm 6 địa danh (*1. Vịnh Hạ Long*, *2. Hang Sơn Đoòng*, *3. Thác Bản Giốc*, *4. Fansipan*, *5. Đồng bằng sông Cửu Long*, *6. Động Phong Nha*) để sinh 6 thẻ `<article class="the">` kèm ảnh và mô tả.

## Tính năng

- Render tự động 6 thẻ nội dung vào DOM từ mảng dữ liệu JS, tự động đánh số thứ tự `1.`–`6.` và gắn thuộc tính `loading="lazy"` cho ảnh.
- Responsive 3 cấp độ: `3` cột trên màn hình lớn, `2` cột tại `<= 760px` và `1` cột tại `<= 520px`.
- Nguồn dữ liệu `kyQuan` là mảng tĩnh khai báo sẵn trong `js/script.js`; trang chưa có tính năng tìm kiếm, lọc vùng miền hay xem chi tiết khi nhấn vào thẻ.

## Kỹ thuật sử dụng

- **HTML:** Khung cấu trúc tối giản với `<main>`, `<header>`, `<p class="dan-nhap">` và vùng `<section id="luoi-ky-quan">` rỗng để JS điền nội dung.
- **CSS:** CSS Grid `repeat(3, minmax(0, 1fr))`, `object-fit: cover` cho ảnh cao `150px`, `clamp()` cho tiêu đề và `@media` tại `760px`, `520px`.
- **JavaScript:** Duyệt mảng đối tượng với `Array.prototype.forEach()`, tạo phần tử bằng `document.createElement()`, gắn thuộc tính `loading = "lazy"` và chèn vào DOM bằng `.append()`.
- **Thư viện ngoài:** Không sử dụng.

## Ảnh minh họa

![Kết quả bài 14](screenshots/preview.png)

## Cấu trúc thư mục

```text
ex14/
├── index.html                   # Khung trang và vùng chứa lưới kỳ quan
├── README.md                    # Tài liệu mô tả bài tập
├── css/
│   └── style.css                # Giao diện chuyên đề và lưới responsive 3/2/1 cột
├── js/
│   └── script.js                # Mảng dữ liệu 6 kỳ quan và hàm render DOM
├── images/
│   ├── db-song-cuu-long.jpg     # Ảnh Đồng bằng sông Cửu Long
│   ├── dong-phong-nha.jpg       # Ảnh Động Phong Nha
│   ├── fan-si-pan.jpg           # Ảnh đỉnh Fansipan
│   ├── hang-son-doong.jpg       # Ảnh Hang Sơn Đoòng
│   ├── thac-ban-gioc.jpg        # Ảnh Thác Bản Giốc
│   └── vinh-ha-long.jpg         # Ảnh Vịnh Hạ Long
└── screenshots/
    └── preview.png              # Ảnh chụp kết quả giao diện
```

## Cách thao tác & sử dụng

1. Mở trực tiếp `ex14/index.html` bằng trình duyệt hoặc chạy qua **Live Server** (nếu tắt JavaScript, lưới thẻ sẽ trống).
2. Cuộn qua 6 thẻ kỳ quan và kiểm tra ảnh, tiêu đề đánh số `1.`–`6.` cùng mô tả hiển thị đầy đủ.
3. Mở **DevTools** (`F12`), thử thay đổi độ rộng khung nhìn qua các mốc `> 760px`, `<= 760px` và `<= 520px` để kiểm tra lưới tự chuyển 3 → 2 → 1 cột.
