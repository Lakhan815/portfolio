const sprite = document.getElementById("sprite");
const menu = document.getElementById("menu");
const nightmode = document.getElementById("night-mode-button");
const nightbutton = document.getElementById("night-toggle");
const clickme = document.getElementById("clickme");

const aboutMePopup = document.getElementById("about-me-popup");
const aboutMeHeader = aboutMePopup.querySelector(".header");
const aboutMeCloseButton = aboutMePopup.querySelector(".x-button");
const aboutMeButton = document.getElementById("about-me");

const linksPopup = document.getElementById("links-popup");
const linksHeader = linksPopup.querySelector(".header");
const linksButton = document.getElementById("links");
const linksCloseButton = linksPopup.querySelector(".x-button");

const workPopup = document.getElementById("work-popup");
const workHeader = workPopup.querySelector(".header");
const workButton = document.getElementById("work");
const workCloseButton = workPopup.querySelector(".x-button");

const projectsPopup = document.getElementById("projects-popup");
const projectsHeader = projectsPopup.querySelector(".header");
const projectsButton = document.getElementById("projects");
const projectsCloseButton = projectsPopup.querySelector(".x-button");

const contactPopup = document.getElementById("contact-popup");
const contactHeader = contactPopup.querySelector(".header");
const contactButton = document.getElementById("contact");
const contactCloseButton = contactPopup.querySelector(".x-button");

aboutMeButton.addEventListener("click", () => {
  aboutMePopup.classList.toggle("open");
});
aboutMeCloseButton.addEventListener("click", () => {
  aboutMePopup.classList.remove("open");
});

linksButton.addEventListener("click", () => {
  linksPopup.classList.toggle("open");
});
linksCloseButton.addEventListener("click", () => {
  linksPopup.classList.remove("open");
});

workButton.addEventListener("click", () => {
  workPopup.classList.toggle("open");
});
workCloseButton.addEventListener("click", () => {
  workPopup.classList.remove("open");
});

projectsButton.addEventListener("click", () => {
  projectsPopup.classList.toggle("open");
});
projectsCloseButton.addEventListener("click", () => {
  projectsPopup.classList.remove("open");
});

contactButton.addEventListener("click", () => {
  contactPopup.classList.toggle("open");
});
contactCloseButton.addEventListener("click", () => {
  contactPopup.classList.remove("open");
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

let dragTarget = null;
let offsetX = 0;
let offsetY = 0;
let highestZ = 100;

function bringToFront(popup) {
  highestZ++;
  popup.style.zIndex = highestZ;
}

aboutMeHeader.addEventListener("mousedown", (e) => {
  bringToFront(aboutMePopup);
  dragTarget = aboutMePopup;
  offsetX = e.clientX - dragTarget.offsetLeft;
  offsetY = e.clientY - dragTarget.offsetTop;
});

linksHeader.addEventListener("mousedown", (e) => {
  bringToFront(linksPopup);
  dragTarget = linksPopup;
  offsetX = e.clientX - dragTarget.offsetLeft;
  offsetY = e.clientY - dragTarget.offsetTop;
});

workHeader.addEventListener("mousedown", (e) => {
  bringToFront(workPopup);
  dragTarget = workPopup;
  offsetX = e.clientX - dragTarget.offsetLeft;
  offsetY = e.clientY - dragTarget.offsetTop;
});

projectsHeader.addEventListener("mousedown", (e) => {
  bringToFront(projectsPopup);
  dragTarget = projectsPopup;
  offsetX = e.clientX - dragTarget.offsetLeft;
  offsetY = e.clientY - dragTarget.offsetTop;
});

contactHeader.addEventListener("mousedown", (e) => {
  bringToFront(contactPopup);
  dragTarget = contactPopup;
  offsetX = e.clientX - dragTarget.offsetLeft;
  offsetY = e.clientY - dragTarget.offsetTop;
});

document.addEventListener("mousemove", (e) => {
  if (!dragTarget) return;

  dragTarget.style.left = e.clientX - offsetX + "px";
  dragTarget.style.top = e.clientY - offsetY + "px";
});

document.addEventListener("mouseup", () => {
  dragTarget = null;
});
