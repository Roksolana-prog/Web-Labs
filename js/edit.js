import { getPoolById, updatePool } from "./storage.js";

const params = new URLSearchParams(window.location.search);
const poolId = Number(params.get("id"));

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

async function fillData() {
  const currentPool = await getPoolById(poolId);
  if (currentPool) {
    addressInput.value = currentPool.address;
    descInput.value = currentPool.description;
    volumeInput.value = currentPool.waterVolume;
    visitorsInput.value = currentPool.maxVisitors;
    if (typeInput && currentPool.type) typeInput.value = currentPool.type;
  } else {
    showError("Басейн не знайдено на сервері!");
  }
}

fillData();

document.querySelector("#editForm").addEventListener("submit", async (e) => {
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

  const updatedData = {
    address,
    description,
    waterVolume: volume,
    maxVisitors: visitors,
    type,
  };

  await updatePool(poolId, updatedData);
  window.location.href = "index.html";
});
