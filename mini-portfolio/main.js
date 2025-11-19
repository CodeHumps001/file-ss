//selecting needed elemenst
const openOverlay = document.querySelector(".open-socials");
const closeOverlay = document.querySelector(".close-modal");
const overlay = document.querySelector(".overlay");

const darkMode = document.querySelector(".dark");
const lightMode = document.querySelector(".white");

function openModal() {
  overlay.classList.add("active-modal");
}
function closeModal() {
  overlay.classList.remove("active-modal");
}

openOverlay.addEventListener("click", openModal);
closeOverlay.addEventListener("click", closeModal);

darkMode.addEventListener("click", () => {
  document.body.classList.add("dark-mode");
  darkMode.classList.add("active-mode");
  lightMode.classList.remove("active-mode");
});
lightMode.addEventListener("click", () => {
  document.body.classList.remove("dark-mode");
  darkMode.classList.remove("active-mode");
  lightMode.classList.add("active-mode");
});
