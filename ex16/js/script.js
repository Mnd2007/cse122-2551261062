const formViec = document.querySelector("#form-viec");
const inputViec = document.querySelector("#ten-viec-moi");
const danhSach = document.querySelector("#danh-sach");
const thongKe = document.querySelector("#thong-ke");
const loiNhap = document.querySelector("#loi-nhap");
let congViec = [];

function capNhatThongKe() {
    const chuaHoanThanh = congViec.filter((viec) => !viec.hoanThanh).length;
    thongKe.textContent = `Còn ${chuaHoanThanh} việc chưa hoàn thành`;
}

function taoCongViec(viec) {
    const muc = document.createElement("li");
    if (viec.hoanThanh) {
        muc.classList.add("done");
    }

    const nutDanhDau = document.createElement("button");
    nutDanhDau.className = "o-kiem";
    nutDanhDau.type = "button";
    nutDanhDau.setAttribute("aria-pressed", String(viec.hoanThanh));
    nutDanhDau.setAttribute(
        "aria-label",
        viec.hoanThanh ? `Đánh dấu "${viec.ten}" chưa hoàn thành` : `Đánh dấu "${viec.ten}" hoàn thành`
    );

    const ten = document.createElement("span");
    ten.className = "ten-viec";
    ten.textContent = viec.ten;
    ten.tabIndex = 0;
    ten.setAttribute("role", "button");
    ten.setAttribute("aria-pressed", String(viec.hoanThanh));

    const nutXoa = document.createElement("button");
    nutXoa.className = "nut-xoa";
    nutXoa.type = "button";
    nutXoa.textContent = "Xoá";
    nutXoa.setAttribute("aria-label", `Xoá "${viec.ten}"`);

    muc.append(nutDanhDau, ten, nutXoa);
    return muc;
}

function veDanhSach() {
    const fragment = document.createDocumentFragment();
    congViec.forEach((viec) => fragment.append(taoCongViec(viec)));
    danhSach.replaceChildren(fragment);
    capNhatThongKe();
}

formViec.addEventListener("submit", (event) => {
    event.preventDefault();
    const ten = inputViec.value.trim();

    if (!ten) {
        loiNhap.textContent = "Nhập tên công việc trước khi thêm.";
        inputViec.focus();
        return;
    }

    congViec.push({ ten, hoanThanh: false });
    inputViec.value = "";
    loiNhap.textContent = "";
    veDanhSach();
    inputViec.focus();
});

inputViec.addEventListener("input", () => {
    loiNhap.textContent = "";
});

danhSach.addEventListener("click", (event) => {
    const muc = event.target.closest("li");
    if (!muc) {
        return;
    }
    const index = Array.from(danhSach.children).indexOf(muc);
    const target = event.target;

    if (target.closest(".nut-xoa")) {
        congViec.splice(index, 1);
    } else {
        congViec[index].hoanThanh = !congViec[index].hoanThanh;
    }
    veDanhSach();
});

danhSach.addEventListener("keydown", (event) => {
    if (
        (event.key === "Enter" || event.key === " ") &&
        event.target.matches(".ten-viec")
    ) {
        event.preventDefault();
        event.target.closest("li").querySelector(".o-kiem").click();
    }
});

capNhatThongKe();
