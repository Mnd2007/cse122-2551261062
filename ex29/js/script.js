const tableBody = document.querySelector("#student-rows");
const pagination = document.querySelector("#pagination");
const allRows = [...tableBody.querySelectorAll("tr")];
const pageSize = 5;
let currentPage = 1;

function renderTable() {
  const pageCount = Math.ceil(allRows.length / pageSize);
  currentPage = Math.min(currentPage, pageCount);
  const firstVisibleIndex = (currentPage - 1) * pageSize;
  const visibleRows = new Set(allRows.slice(firstVisibleIndex, firstVisibleIndex + pageSize));

  for (const row of allRows) row.hidden = !visibleRows.has(row);
  renderPagination(pageCount);
}

function renderPagination(pageCount) {
  pagination.replaceChildren();
  const previousButton = createPageButton("‹", currentPage - 1, "Trang trước");
  previousButton.disabled = currentPage === 1;
  pagination.append(previousButton);

  for (let page = 1; page <= pageCount; page += 1) {
    const button = createPageButton(String(page), page, `Trang ${page}`);
    if (page === currentPage) button.setAttribute("aria-current", "page");
    pagination.append(button);
  }

  const nextButton = createPageButton("›", currentPage + 1, "Trang sau");
  nextButton.disabled = currentPage === pageCount;
  pagination.append(nextButton);
}

function createPageButton(label, page, accessibleLabel) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.setAttribute("aria-label", accessibleLabel);
  button.addEventListener("click", () => {
    currentPage = page;
    renderTable();
  });
  return button;
}

renderTable();
