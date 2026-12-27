const gioElement = document.querySelector("#gio");
const phutElement = document.querySelector("#phut");
const giayElement = document.querySelector("#giay");
const loiChaoElement = document.querySelector("#loi-chao");
const dongHoElement = document.querySelector("#dong-ho");

function capNhatDongHo() {
    const hienTai = new Date();
    const gio = hienTai.getHours();
    const phut = hienTai.getMinutes();
    const giay = hienTai.getSeconds();

    gioElement.textContent = String(gio).padStart(2, "0");
    phutElement.textContent = String(phut).padStart(2, "0");
    giayElement.textContent = String(giay).padStart(2, "0");
    dongHoElement.dateTime = `${String(gio).padStart(2, "0")}:${String(phut).padStart(2, "0")}:${String(giay).padStart(2, "0")}`;

    loiChaoElement.textContent = gio < 12
        ? "Chào buổi sáng!"
        : gio < 18
            ? "Chào buổi chiều!"
            : "Chào buổi tối!";
}

capNhatDongHo();
setInterval(capNhatDongHo, 1000);
