import { getPools } from "./storage.js";

const container = document.querySelector("#poolsContainer");
const searchInput = document.querySelector("#searchInput");
const searchBtn = document.querySelector("#searchBtn");
const clearBtn = document.querySelector("#clearBtn");
const sortSwitch = document.querySelector("#sortSwitch");
const countBtn = document.querySelector("#countBtn");
const totalValueSpan = document.querySelector("#totalValueSpan");

let pools = getPools();

function renderCards(items) {
  container.innerHTML = "";

  if (items.length === 0) {
    container.innerHTML = `<p style="color:#888; font-size:14px; grid-column:1/-1;">
      Басейнів за вашим запитом не знайдено.
    </p>`;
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

          <div class="card-specs">
            <strong>Тип:</strong> ${pool.type}
          </div>

          <div class="card-specs">
            <strong>Об'єм:</strong>
            ${Number(pool.waterVolume).toLocaleString()} л
          </div>

          <div class="card-specs">
            <strong>Місткість:</strong>
            ${pool.maxVisitors} осіб
          </div>
        </div>
      </div>
    `,
    )
    .join("");

  container.insertAdjacentHTML("beforeend", html);
}

function getProcessedPools() {
  const query = searchInput.value.toLowerCase().trim();

  let result = pools.filter((p) => p.address.toLowerCase().includes(query));

  if (sortSwitch.checked) {
    result.sort((a, b) => b.maxVisitors - a.maxVisitors);
  }

  return result;
}

function filterAndRender() {
  const currentList = getProcessedPools();
  renderCards(currentList);
}

searchBtn.addEventListener("click", filterAndRender);

searchInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") filterAndRender();
});

searchInput.addEventListener("input", filterAndRender);

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  filterAndRender();
});

sortSwitch.addEventListener("change", filterAndRender);

countBtn.addEventListener("click", () => {
  const currentList = getProcessedPools();

  const total = currentList.reduce((sum, p) => sum + Number(p.waterVolume), 0);

  totalValueSpan.textContent = `${total.toLocaleString()} L`;
});

renderCards(pools);
