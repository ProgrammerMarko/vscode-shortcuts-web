const osSelect = document.getElementById("os-filter");
const groupSelect = document.getElementById("group-filter");
const descInput = document.getElementById("desc-filter");
const tableBody = document.getElementById("shortcuts-table-body");
const pagination = document.getElementById("shortcuts-pagination");

let allShortcuts = [];
let filteredShortcuts = [];
let currentPage = 1;
const perPage = 5;

function getAllGroups() {
  const all = [...shortcutsWindows, ...shortcutsLinux, ...shortcutsMac];
  return Array.from(new Set(all.map((s) => s.group)));
}

function initFilters() {
  const groups = getAllGroups();
  groupSelect.innerHTML =
    `<option value="" selected>Sve grupe</option>` +
    groups.map((g) => `<option value="${g}">${g}</option>`).join("");
}

function getShortcutsForOS(os) {
  if (os === "Windows") return shortcutsWindows;
  if (os === "Linux") return shortcutsLinux;
  if (os === "Mac") return shortcutsMac;
  return shortcutsLinux;
}

function filterShortcuts() {
  const os = osSelect.value;
  const group = groupSelect.value;
  const desc = descInput.value.trim().toLowerCase();
  let list = getShortcutsForOS(os);
  if (group) list = list.filter((s) => s.group === group);
  if (desc)
    list = list.filter((s) => s.description.toLowerCase().includes(desc));
  filteredShortcuts = list;
  currentPage = 1;
  renderTable();
  renderPagination();
}

function renderTable() {
  tableBody.innerHTML = "";
  const start = (currentPage - 1) * perPage;
  const pageShortcuts = filteredShortcuts.slice(start, start + perPage);
  pageShortcuts.forEach((s) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
        <td>${s.keys}</td>
        <td>${s.group}</td>
        <td>${s.description}</td>
      `;
    tableBody.appendChild(tr);
  });
  if (pageShortcuts.length === 0) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td colspan="3" class="text-center text-muted">Nema rezultata.</td>`;
    tableBody.appendChild(tr);
  }
}

function renderPagination() {
  pagination.innerHTML = "";
  const total = filteredShortcuts.length;
  const pages = Math.ceil(total / perPage);
  if (pages <= 1) return;
  for (let i = 1; i <= pages; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className =
      "btn btn-sm mx-1 " +
      (i === currentPage ? "btn-primary" : "btn-outline-primary");
    btn.textContent = i;
    btn.onclick = function () {
      currentPage = i;
      renderTable();
      renderPagination();
    };
    pagination.appendChild(btn);
  }
}

// Eventi
osSelect.onchange = filterShortcuts;
groupSelect.onchange = filterShortcuts;
descInput.oninput = filterShortcuts;

// Initial
initFilters();
filterShortcuts();
