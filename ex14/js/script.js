const kyQuan = [
    {
        ten: "Vịnh Hạ Long",
        anh: "images/vinh-ha-long.jpg",
        moTa: "Gần 2.000 đảo đá vôi, là Di sản thiên nhiên thế giới thuộc tỉnh Quảng Ninh."
    },
    {
        ten: "Hang Sơn Đoòng",
        anh: "images/hang-son-doong.jpg",
        moTa: "Hang động tự nhiên lớn nhất thế giới, nằm tại tỉnh Quảng Bình."
    },
    {
        ten: "Thác Bản Giốc",
        anh: "images/thac-ban-gioc.jpg",
        moTa: "Thác nước hùng vĩ giữa núi rừng Cao Bằng, một cảnh đẹp nổi bật của Việt Nam."
    },
    {
        ten: "Fansipan",
        anh: "images/fan-si-pan.jpg",
        moTa: "Được mệnh danh là Mái nhà Đông Dương, cao 3.147 m, thuộc tỉnh Lào Cai."
    },
    {
        ten: "Đồng bằng sông Cửu Long",
        anh: "images/db-song-cuu-long.jpg",
        moTa: "Vựa lúa và miền miệt vườn sông nước trù phú ở khu vực phía Nam."
    },
    {
        ten: "Động Phong Nha",
        anh: "images/dong-phong-nha.jpg",
        moTa: "Hệ thống hang động kỳ vĩ, thuộc Di sản thiên nhiên thế giới Phong Nha - Kẻ Bàng."
    }
];

const luoiKyQuan = document.querySelector("#luoi-ky-quan");

kyQuan.forEach((kyQuanItem, index) => {
    const the = document.createElement("article");
    the.className = "the";

    const anh = document.createElement("img");
    anh.src = kyQuanItem.anh;
    anh.alt = kyQuanItem.ten;
    anh.loading = "lazy";

    const noiDung = document.createElement("div");
    noiDung.className = "the-noi-dung";

    const tieuDe = document.createElement("h2");
    tieuDe.textContent = `${index + 1}. ${kyQuanItem.ten}`;

    const moTa = document.createElement("p");
    moTa.textContent = kyQuanItem.moTa;

    noiDung.append(tieuDe, moTa);
    the.append(anh, noiDung);
    luoiKyQuan.append(the);
});
