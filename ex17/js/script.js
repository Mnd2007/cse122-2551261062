const formDangKy = document.querySelector("#form-dang-ky");
const hoTenInput = document.querySelector("#ho-ten");
const emailInput = document.querySelector("#email");
const matKhauInput = document.querySelector("#mat-khau");
const xacNhanInput = document.querySelector("#xac-nhan");
const ketQuaDangKy = document.querySelector("#ket-qua-dang-ky");
const daKiemTra = new Set();

const cacTruong = [
    { input: hoTenInput, message: document.querySelector("#tb-ho-ten"), validate: kiemTraHoTen },
    { input: emailInput, message: document.querySelector("#tb-email"), validate: kiemTraEmail },
    { input: matKhauInput, message: document.querySelector("#tb-mat-khau"), validate: kiemTraMatKhau },
    { input: xacNhanInput, message: document.querySelector("#tb-xac-nhan"), validate: kiemTraXacNhan }
];

function kiemTraHoTen() {
    const ten = hoTenInput.value.trim();
    if (!ten) {
        return "Vui lòng nhập họ và tên.";
    }
    if (ten.length < 2) {
        return "Họ và tên cần có ít nhất 2 ký tự.";
    }
    return "";
}

function kiemTraEmail() {
    const email = emailInput.value.trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? ""
        : "Vui lòng nhập email hợp lệ, ví dụ ten@mien.vn.";
}

function kiemTraMatKhau() {
    if (!matKhauInput.value) {
        return "Vui lòng nhập mật khẩu.";
    }
    return matKhauInput.value.length >= 6
        ? ""
        : "Mật khẩu cần có ít nhất 6 ký tự.";
}

function kiemTraXacNhan() {
    if (!xacNhanInput.value) {
        return "Vui lòng xác nhận mật khẩu.";
    }
    return xacNhanInput.value === matKhauInput.value
        ? ""
        : "Mật khẩu xác nhận chưa khớp.";
}

function capNhatTrangThai(truong) {
    const loi = truong.validate();
    truong.input.classList.toggle("loi", Boolean(loi));
    truong.input.classList.toggle("ok", !loi);
    truong.input.setAttribute("aria-invalid", String(Boolean(loi)));
    truong.message.classList.toggle("loi", Boolean(loi));
    truong.message.classList.toggle("ok", !loi);
    truong.message.textContent = loi ? `✗ ${loi}` : "✓ Hợp lệ";
    return !loi;
}

cacTruong.forEach((truong) => {
    truong.input.addEventListener("input", () => {
        ketQuaDangKy.textContent = "";
        if (daKiemTra.has(truong.input)) {
            capNhatTrangThai(truong);
        }
        if (truong.input === matKhauInput && daKiemTra.has(xacNhanInput)) {
            capNhatTrangThai(cacTruong[3]);
        }
    });
});

formDangKy.addEventListener("submit", (event) => {
    event.preventDefault();
    let hopLe = true;

    cacTruong.forEach((truong) => {
        daKiemTra.add(truong.input);
        if (!capNhatTrangThai(truong)) {
            hopLe = false;
        }
    });

    if (hopLe) {
        ketQuaDangKy.textContent = "Thông tin hợp lệ. Biểu mẫu đã sẵn sàng để gửi.";
    } else {
        ketQuaDangKy.textContent = "";
        cacTruong.find((truong) => truong.input.getAttribute("aria-invalid") === "true")
            ?.input.focus();
    }
});
