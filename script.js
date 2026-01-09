const sprite = document.getElementById("sprite");
const menu = document.getElementById("menu");
const nightmode = document.getElementById("night-mode-button");
const nightbutton = document.getElementById("night-toggle");
const clickme = document.getElementById("clickme");

const aboutMePopup = document.getElementById("about-me-popup");
const aboutMeHeader = aboutMePopup.querySelector(".header");
const aboutMeCloseButton = aboutMePopup.querySelector(".x-button");
const aboutMeButton = document.getElementById("about-me");

aboutMeButton.addEventListener("click", () => {
  aboutMePopup.classList.toggle("open");
});
aboutMeCloseButton.addEventListener("click", () => {
  aboutMePopup.classList.remove("open");
});

nightmode.addEventListener("click", () => {
  document.body.classList.toggle("darkmode");
  nightbutton.classList.toggle("day");
});

sprite.addEventListener("click", () => {
  if (menu.classList.contains("active")) {
    menu.classList.remove("active");
    menu.classList.add("closing");
    setTimeout(() => menu.classList.remove("closing"), 500);
  } else {
    menu.classList.add("active");
  }
  sprite.classList.toggle("active");
  clickme.style.display = "none";
});

let isDragging = false;
let offsetX, offsetY;

aboutMeHeader.addEventListener("mousedown", function (e) {
  isDragging = true;
  offsetX = e.clientX - aboutMePopup.offsetLeft;
  offsetY = e.clientY - aboutMePopup.offsetTop;
});

document.addEventListener("mousemove", function (e) {
  if (isDragging) {
    aboutMePopup.style.left = e.clientX - offsetX + "px";
    aboutMePopup.style.top = e.clientY - offsetY + "px";
  }
});

document.addEventListener("mouseup", function () {
  isDragging = false;
});
