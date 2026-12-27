const signupForm = document.querySelector("#signup-form");
const formResult = document.querySelector("#form-result");

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formResult.textContent = "";
  formResult.classList.remove("error");

  if (!signupForm.checkValidity()) {
    signupForm.classList.add("was-validated");
    const firstInvalidField = signupForm.querySelector(":invalid");
    firstInvalidField?.focus();
    formResult.textContent = "Vui lòng kiểm tra lại các thông tin được đánh dấu.";
    formResult.classList.add("error");
    return;
  }

  const fullName = new FormData(signupForm).get("fullName").toString().trim();
  formResult.textContent = `Cảm ơn ${fullName}! Đăng ký của bạn đã được ghi nhận.`;
  signupForm.reset();
  signupForm.classList.remove("was-validated");
});

signupForm.addEventListener("input", () => {
  if (formResult.classList.contains("error")) {
    formResult.textContent = "";
    formResult.classList.remove("error");
  }
});
