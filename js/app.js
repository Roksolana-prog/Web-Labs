import { deletePool, getPools, getTotalVolume } from "./storage.js";

const container = document.getElementById("poolsContainer");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const sortSwitch = document.getElementById("sortSwitch");
const countBtn = document.getElementById("countBtn");
const totalValueSpan = document.getElementById("totalValueSpan");

let pools = [];

function renderCards(items) {
  if (!container) return;
  container.innerHTML = "";

  if (items.length === 0) {
    container.innerHTML = `<p style="color:#888; font-size:14px; grid-column:1/-1;">Басейнів за вашим запитом не знайдено.</p>`;
    return;
  }

  const html = items
    .map(
      (pool) => `
    <div class="item-card">
      <img src="${pool.imageUrl}" alt="${pool.address}" class="card-img">
      <div class="card-body">
        <div class="card-title">${pool.address}</div>
        <div class="card-text">${pool.description}</div>
        <div class="card-specs"><strong>Тип:</strong> ${pool.type}</div>
        <div class="card-specs"><strong>Об'єм:</strong> ${Number(pool.waterVolume).toLocaleString()} л</div>
        <div class="card-specs"><strong>Місткість:</strong> ${pool.maxVisitors} осіб</div>
        <div class="card-updated">Last updated just now</div>
        <div class="card-btns">
          <a href="edit.html?id=${pool.id}" class="btn-card-edit">Edit</a>
          <button class="btn-card-remove" data-id="${pool.id}">Remove</button>
        </div>
      </div>
    </div>
  `,
    )
    .join("");

  container.insertAdjacentHTML("beforeend", html);

  document.querySelectorAll(".btn-card-remove").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const id = Number(e.target.dataset.id);
      await deletePool(id);
      await loadData();
    });
  });
}

async function loadData() {
  const searchValue = searchInput ? searchInput.value.trim() : "";
  const sortValue = sortSwitch && sortSwitch.checked ? "capacity_desc" : "";
  pools = await getPools(searchValue, sortValue);
  renderCards(pools);
}

searchBtn?.addEventListener("click", () => {
  loadData();
});

searchInput?.addEventListener("keyup", (e) => {
  if (e.key === "Enter") loadData();
});

clearBtn?.addEventListener("click", () => {
  if (searchInput) searchInput.value = "";
  loadData();
});

sortSwitch?.addEventListener("change", () => {
  loadData();
});

countBtn?.addEventListener("click", async () => {
  const searchValue = searchInput ? searchInput.value.trim() : "";
  const total = await getTotalVolume(searchValue);
  if (totalValueSpan) totalValueSpan.textContent = `${total.toLocaleString()} L`;
});

loadData();
