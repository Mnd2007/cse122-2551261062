const luoiPhim = document.querySelector("#luoi-phim");
const phepTinhElement = document.querySelector("#phep-tinh");
const ketQuaElement = document.querySelector("#ket-qua");
let bieuThuc = "";
let dangBaoLoi = false;

function hienThiBieuThuc() {
    phepTinhElement.textContent = bieuThuc
        .replaceAll("*", " × ")
        .replaceAll("/", " ÷ ")
        .replaceAll("-", " − ")
        .replaceAll("+", " + ");
    ketQuaElement.textContent = bieuThuc ? "…" : "0";
    dangBaoLoi = false;
}

function tinhBieuThuc(source) {
    const tokens = [];
    let viTri = 0;

    while (viTri < source.length) {
        const kyTu = source[viTri];
        if (/\s/.test(kyTu)) {
            viTri += 1;
            continue;
        }

        const phanConLai = source.slice(viTri);
        const so = phanConLai.match(/^(?:\d+\.?\d*|\.\d+)/);
        if (so) {
            tokens.push(Number(so[0]));
            viTri += so[0].length;
        } else if ("+-*/%()".includes(kyTu)) {
            tokens.push(kyTu);
            viTri += 1;
        } else {
            throw new Error("Biểu thức chứa ký tự không hợp lệ.");
        }
    }

    let index = 0;
    function docSoHang() {
        const token = tokens[index];
        if (token === "+" || token === "-") {
            index += 1;
            const value = docSoHang();
            return token === "-" ? -value : value;
        }
        if (token === "(") {
            index += 1;
            const value = docBieuThuc();
            if (tokens[index] !== ")") {
                throw new Error("Thiếu dấu đóng ngoặc.");
            }
            index += 1;
            return value;
        }
        if (typeof token === "number" && Number.isFinite(token)) {
            index += 1;
            return token;
        }
        throw new Error("Biểu thức chưa hoàn chỉnh.");
    }

    function docTich() {
        let value = docSoHang();
        while (["*", "/", "%"].includes(tokens[index])) {
            const operator = tokens[index];
            index += 1;
            const right = docSoHang();
            if ((operator === "/" || operator === "%") && right === 0) {
                throw new Error("Không thể chia cho 0.");
            }
            value = operator === "*"
                ? value * right
                : operator === "/"
                    ? value / right
                    : value % right;
        }
        return value;
    }

    function docBieuThuc() {
        let value = docTich();
        while (tokens[index] === "+" || tokens[index] === "-") {
            const operator = tokens[index];
            index += 1;
            const right = docTich();
            value = operator === "+" ? value + right : value - right;
        }
        return value;
    }

    if (tokens.length === 0) {
        throw new Error("Hãy nhập phép tính.");
    }

    const result = docBieuThuc();
    if (index !== tokens.length || !Number.isFinite(result)) {
        throw new Error("Biểu thức không hợp lệ.");
    }
    return Number(result.toPrecision(12)).toString();
}

function tinhVaHienThi() {
    if (!bieuThuc) {
        return;
    }
    try {
        const result = tinhBieuThuc(bieuThuc);
        phepTinhElement.textContent = bieuThuc
            .replaceAll("*", " × ")
            .replaceAll("/", " ÷ ")
            .replaceAll("-", " − ")
            .replaceAll("+", " + ");
        ketQuaElement.textContent = result;
        bieuThuc = result;
    } catch (error) {
        ketQuaElement.textContent = error.message;
        dangBaoLoi = true;
    }
}

function themKyTu(value) {
    if (dangBaoLoi) {
        bieuThuc = "";
    }
    if (bieuThuc.length < 48) {
        bieuThuc += value;
    }
    hienThiBieuThuc();
}

function xoaTrang() {
    bieuThuc = "";
    phepTinhElement.textContent = "";
    ketQuaElement.textContent = "0";
    dangBaoLoi = false;
}

luoiPhim.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) {
        return;
    }

    if (button.dataset.action === "clear") {
        xoaTrang();
    } else if (button.dataset.action === "equals") {
        tinhVaHienThi();
    } else {
        themKyTu(button.dataset.value);
    }
});

document.addEventListener("keydown", (event) => {
    if (/^[0-9.+\-*/%()]$/.test(event.key)) {
        event.preventDefault();
        themKyTu(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        tinhVaHienThi();
    } else if (event.key === "Backspace") {
        bieuThuc = bieuThuc.slice(0, -1);
        hienThiBieuThuc();
    } else if (event.key === "Escape") {
        xoaTrang();
    }
});
