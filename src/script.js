const menuToggle = document.querySelector("#menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");

menuToggle.addEventListener("click", function () {
  primaryNavigation.classList.toggle("hidden");
  const isHidden = primaryNavigation.classList.contains("hidden");

  if (!isHidden) {
    menuToggle.setAttribute("aria-expanded", "true");
  } else {
    menuToggle.setAttribute("aria-expanded", "false");
  }
});
