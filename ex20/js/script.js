const effectButtons = [...document.querySelectorAll(".effect-option")];
const previewImage = document.querySelector(".rose-label img");

function setEffect(effect) {
  const selectedButton = effectButtons.find((button) => button.dataset.effect === effect);
  if (!selectedButton) return;

  previewImage.className = `effect-${effect}`;

  for (const button of effectButtons) {
    const isActive = button === selectedButton;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  }
}

for (const button of effectButtons) {
  button.setAttribute("aria-pressed", String(button.classList.contains("active")));
  button.addEventListener("click", () => setEffect(button.dataset.effect));
}

setEffect("gray");
