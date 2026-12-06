import { Pool, getPools, addPool } from "./storage.js";

const form = document.querySelector("#createForm");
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

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const address = document.querySelector("#addressInput").value.trim();
  const description = document.querySelector("#descInput").value.trim();
  const volume = Number(document.querySelector("#volumeInput").value);
  const visitors = Number(document.querySelector("#visitorsInput").value);
  const type = document.querySelector("#typeInput").value;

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

  const pools = getPools();
  const newId = pools.length > 0 ? Math.max(...pools.map((p) => p.id)) + 1 : 1;
  const newPool = new Pool(newId, address, description, volume, visitors, type);

  addPool(newPool);
  window.location.href = "index.html";
});
