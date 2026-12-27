const carousel = document.querySelector("#destination-carousel");
const carouselTrack = carousel.querySelector(".carousel-inner");
const slides = [...carousel.querySelectorAll(".carousel-item")];
const tabs = [...document.querySelectorAll(".tab-demo [role='tab']")];
const tabPanel = document.querySelector("#tab-panel");
const tabDescriptions = [
  "Hành trình khám phá các danh thắng nổi tiếng Việt Nam với dịch vụ tiêu chuẩn 4 sao.",
  "Lịch trình gợi ý: tham quan, trải nghiệm ẩm thực địa phương và nghỉ ngơi theo từng điểm đến.",
  "Chi phí thay đổi theo điểm đến và thời gian khởi hành; vui lòng liên hệ để nhận tư vấn."
];
let currentSlide = 0;
let currentTab = 0;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
  slides.forEach((slide, slideIndex) => {
    const isActive = slideIndex === currentSlide;
    slide.classList.toggle("active", isActive);
    slide.setAttribute("aria-hidden", String(!isActive));
  });
}

function selectTab(index, moveFocus = false) {
  currentTab = (index + tabs.length) % tabs.length;
  tabs.forEach((tab, tabIndex) => {
    const isActive = tabIndex === currentTab;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  });
  tabPanel.setAttribute("aria-labelledby", tabs[currentTab].id);
  tabPanel.textContent = tabDescriptions[currentTab];
  if (moveFocus) tabs[currentTab].focus();
}

carousel.querySelector(".carousel-control-prev").addEventListener("click", () => showSlide(currentSlide - 1));
carousel.querySelector(".carousel-control-next").addEventListener("click", () => showSlide(currentSlide + 1));
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(index));
  tab.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      selectTab(currentTab + (event.key === "ArrowRight" ? 1 : -1), true);
    }
  });
});

showSlide(0);
selectTab(0);
