const dialogButtons = document.querySelectorAll("[data-dialog]");

for (const button of dialogButtons) {
  button.addEventListener("click", () => {
    const dialog = document.getElementById(button.dataset.dialog);
    if (dialog instanceof HTMLDialogElement) dialog.showModal();
  });
}

for (const dialog of document.querySelectorAll(".place-dialog")) {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}
