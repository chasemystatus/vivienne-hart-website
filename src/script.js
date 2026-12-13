// Elements and responsive breakpoint

const menuToggle = document.querySelector("#menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");
const desktopBreakpoint = window.matchMedia("(min-width: 64rem)");

// Menu functions

function closeMenu() {
  primaryNavigation.classList.add("hidden");
  menuToggle.setAttribute("aria-expanded", "false");
}

// Event listeners

menuToggle.addEventListener("click", function () {
  const isHidden = primaryNavigation.classList.contains("hidden");

  if (isHidden) {
    primaryNavigation.classList.remove("hidden");
    menuToggle.setAttribute("aria-expanded", "true");
  } else {
    closeMenu();
  }
});

document.addEventListener("keydown", function (event) {
  if (
    event.key === "Escape" &&
    menuToggle.getAttribute("aria-expanded") === "true"
  ) {
    closeMenu();
    menuToggle.focus();
  }
});

desktopBreakpoint.addEventListener("change", function (event) {
  if (event.matches) {
    closeMenu();
  }
});
