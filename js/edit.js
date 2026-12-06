import { Pool, getPools, updatePool } from "./storage.js";

const params = new URLSearchParams(window.location.search);
const poolId = Number(params.get("id"));

const pools = getPools();
const currentPool = pools.find((p) => p.id === poolId);

const addressInput = document.querySelector("#editAddress");
const descInput = document.querySelector("#editDesc");
const volumeInput = document.querySelector("#editVolume");
const visitorsInput = document.querySelector("#editVisitors");
const typeInput = document.querySelector("#editType");

const alertBanner = document.querySelector("#errorAlert");
const alertMsg = document.querySelector("#alertMsg");
const closeAlertBtn = document.querySelector("#closeAlertBtn");

function showError(msg) {
  alertMsg.textContent = msg;
  alertBanner.classList.add("active");
}

closeAlertBtn.addEventListener("click", () => {
  alertBanner.classList.remove("active");
});

if (currentPool) {
  addressInput.value = currentPool.address;
  descInput.value = currentPool.description;
  volumeInput.value = currentPool.waterVolume;
  visitorsInput.value = currentPool.maxVisitors;
  if (typeInput && currentPool.type) typeInput.value = currentPool.type;
} else {
  showError("Басейн не знайдено!");
}

document.querySelector("#editForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const address = addressInput.value.trim();
  const description = descInput.value.trim();
  const volume = Number(volumeInput.value);
  const visitors = Number(visitorsInput.value);
  const type = typeInput.value;

  if (address.length < 5) {
    showError("Назва/адреса повинна містити щонайменше 5 символів.");
    return;
  }
  if (isNaN(volume) || volume < 1000) {
    showError("Об'єм води повинен бути не менше 1 000 літрів.");
    return;
  }
  if (isNaN(visitors) || visitors < 1 || visitors > 1500) {
    showError("Кількість відвідувачів має бути від 1 до 1 500.");
    return;
  }

  const updated = new Pool(
    poolId,
    address,
    description,
    volume,
    visitors,
    type,
    currentPool?.imageUrl,
  );
  updatePool(updated);

  window.location.href = "index.html";
});
