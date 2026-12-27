const formLich = document.querySelector("#form-lich");
const inputNgay = document.querySelector("#input-ngay");
const inputThang = document.querySelector("#input-thang");
const inputNam = document.querySelector("#input-nam");
const loiNgay = document.querySelector("#loi-ngay");

const ngayHienTai = new Date();

function capNhatLich(ngay, thang, nam) {
    const ngayDuocChon = new Date(0);
    ngayDuocChon.setFullYear(nam, thang - 1, ngay);
    ngayDuocChon.setHours(0, 0, 0, 0);
    const ngayHopLe =
        ngayDuocChon.getFullYear() === nam &&
        ngayDuocChon.getMonth() === thang - 1 &&
        ngayDuocChon.getDate() === ngay;

    if (!ngayHopLe) {
        loiNgay.textContent = "Ngày tháng năm không hợp lệ.";
        return false;
    }

    document.querySelector("#nam").textContent = nam;
    document.querySelector("#thang").textContent = `Tháng ${thang}`;
    document.querySelector("#ngay").textContent = ngay;
    const thu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" })
        .format(ngayDuocChon);
    document.querySelector("#thu").textContent =
        thu.charAt(0).toLocaleUpperCase("vi-VN") + thu.slice(1);
    loiNgay.textContent = "";
    return true;
}

function capNhatLoiChao() {
    const gio = new Date().getHours();
    const loiChao = gio < 12
        ? "Chào buổi sáng!"
        : gio < 18
            ? "Chào buổi chiều!"
            : "Chào buổi tối!";

    document.querySelector("#loi-chao").textContent = loiChao;
}

formLich.addEventListener("submit", (event) => {
    event.preventDefault();

    const ngay = Number(inputNgay.value);
    const thang = Number(inputThang.value);
    const nam = Number(inputNam.value);

    if (
        !inputNgay.value ||
        !inputThang.value ||
        !inputNam.value ||
        !Number.isInteger(ngay) ||
        !Number.isInteger(thang) ||
        !Number.isInteger(nam) ||
        nam < 1 ||
        nam > 9999
    ) {
        loiNgay.textContent = "Vui lòng nhập ngày, tháng và năm hợp lệ.";
        return;
    }

    capNhatLich(ngay, thang, nam);
});

inputNgay.value = ngayHienTai.getDate();
inputThang.value = ngayHienTai.getMonth() + 1;
inputNam.value = ngayHienTai.getFullYear();
capNhatLich(ngayHienTai.getDate(), ngayHienTai.getMonth() + 1, ngayHienTai.getFullYear());
capNhatLoiChao();
setInterval(capNhatLoiChao, 60_000);
