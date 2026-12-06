import { addPool } from "./storage.js";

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

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const address = document.querySelector("#addressInput").value.trim();
  const description = document.querySelector("#descInput").value.trim();
  const volumeRaw = document.querySelector("#volumeInput").value.trim();
  const visitorsRaw = document.querySelector("#visitorsInput").value.trim();
  const type = document.querySelector("#typeInput").value;

  if (address.length < 5) {
    showError("Назва/адреса повинна містити щонайменше 5 символів.");
    return;
  }
  if (!description) {
    showError("Будь ласка, введіть опис басейну.");
    return;
  }
  if (!volumeRaw || isNaN(Number(volumeRaw)) || Number(volumeRaw) < 1000) {
    showError("Введіть об'єм води (не менше 1 000 літрів).");
    return;
  }
  if (
    !visitorsRaw ||
    isNaN(Number(visitorsRaw)) ||
    Number(visitorsRaw) < 1 ||
    Number(visitorsRaw) > 1500
  ) {
    showError("Введіть кількість відвідувачів (від 1 до 1 500).");
    return;
  }
  if (!type) {
    showError("Оберіть тип басейну зі списку.");
    return;
  }

  const newPool = {
    address,
    description,
    waterVolume: Number(volumeRaw),
    maxVisitors: Number(visitorsRaw),
    type,
  };

  await addPool(newPool);
  window.location.href = "index.html";
});
