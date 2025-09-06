// Toggle mobile panel
const toggle = document.getElementById("menu-toggle");
const panel = document.getElementById("mobile-panel");
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  toggle.setAttribute("aria-label", !open ? "Cerrar menú" : "Abrir menú");
  panel.hidden = open; // if was open, hide; else show
});

// Accessible dropdown for desktop
const dropdown = document.getElementById("drop-productos");
const btn = dropdown.querySelector("button");
const menu = dropdown.querySelector(".dropdown-menu");

function closeDropdown() {
  dropdown.setAttribute("aria-expanded", "false");
}
function openDropdown() {
  dropdown.setAttribute("aria-expanded", "true");
}

btn.addEventListener("click", (e) => {
  const isOpen = dropdown.getAttribute("aria-expanded") === "true";
  isOpen ? closeDropdown() : openDropdown();
});

// Cerrar al hacer click fuera
document.addEventListener("click", (e) => {
  if (!dropdown.contains(e.target)) closeDropdown();
});

// Cerrar con Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeDropdown();
});
