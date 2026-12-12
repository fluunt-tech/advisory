const header = document.querySelector(".header");
const toggle = header.querySelector(".menu-toggle");
const nav = header.querySelector("nav");
const mobile = window.matchMedia("(max-width: 700px)");
const english = document.documentElement.lang === "en";
const openLabel = english ? "Open menu" : "Menü öffnen";
const closeLabel = english ? "Close menu" : "Menü schließen";

function arrangeLinks() {
  const language = nav.querySelector(".language-switch");
  const contact = nav.querySelector(".nav-contact");
  if (mobile.matches) contact.after(language);
  else language.after(contact);
}

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? closeLabel : openLabel);
}

header.classList.add("menu-ready");
toggle.hidden = false;
arrangeLinks();

toggle.addEventListener("click", () => {
  setMenu(toggle.getAttribute("aria-expanded") !== "true");
});

nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

header.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    toggle.focus();
  }
});

mobile.addEventListener("change", () => {
  setMenu(false);
  arrangeLinks();
});
