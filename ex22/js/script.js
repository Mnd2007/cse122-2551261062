const themeToggle = document.querySelector("#theme-toggle");
const themeLabel = themeToggle.querySelector(".toggle-text");
const themeIcon = themeToggle.querySelector(".toggle-icon");
const themeCaption = document.querySelector("#theme-caption");

themeToggle.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("toi");
  document.body.classList.toggle("toi", isDark);
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Chuyển sang giao diện ${isDark ? "sáng" : "tối"}`);
  themeLabel.textContent = isDark ? "Giao diện sáng" : "Giao diện tối";
  themeIcon.textContent = isDark ? "☼" : "☾";
  themeCaption.textContent = `Đây là giao diện ở chế độ ${isDark ? "TỐI" : "SÁNG"} (đang ${isDark ? "bật" : "tắt"}).`;
});
