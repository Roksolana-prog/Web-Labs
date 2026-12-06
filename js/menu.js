const burger = document.getElementById("burger");
const navigation = document.getElementById("navigation");
const links = document.querySelectorAll(".nav__link");

function setMenu(open) {
  burger.classList.toggle("active", open);
  navigation.classList.toggle("active", open);

  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

burger.addEventListener("click", () => {
  setMenu(!navigation.classList.contains("active"));
});

links.forEach((link) => {
  link.addEventListener("click", () => {
    setMenu(false);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenu(false);
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 900) {
    setMenu(false);
  }
});
