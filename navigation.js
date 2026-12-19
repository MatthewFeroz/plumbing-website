const navigation = document.querySelector(".navigation");
const toggle = navigation.querySelector("button");
const services = navigation.querySelector("details");

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  if (!open) services.open = false;
}

toggle.hidden = false;
toggle.addEventListener("click", () => {
  setMenu(toggle.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (services.open) {
    services.open = false;
    services.querySelector("summary").focus();
  } else if (toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    toggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (!navigation.contains(event.target) || event.target.closest("a")) setMenu(false);
});
document.addEventListener("focusin", (event) => {
  if (!services.contains(event.target)) services.open = false;
  if (!navigation.contains(event.target)) setMenu(false);
});
matchMedia("(max-width: 62rem)").addEventListener("change", () => setMenu(false));
