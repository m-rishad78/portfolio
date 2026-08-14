const header = document.getElementById("header");
const navMenu = document.getElementById("navMenu");
const navToggle = document.getElementById("navToggle");
const navClose = document.getElementById("navClose");
const scrollProgressBar = document.getElementById("scrollProgressBar");
const backToTop = document.getElementById("backToTop");
const revealItems = document.querySelectorAll(".reveal");
const sectionLinks = document.querySelectorAll(".nav-link");

function updateScrollProgress() {
  const scrollY = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const progress = height > 0 ? (scrollY / height) * 100 : 0;
  if (scrollProgressBar) scrollProgressBar.style.width = `${progress}%`;
  if (backToTop) backToTop.classList.toggle("show", scrollY > 420);
  if (header) header.classList.toggle("scroll-header", scrollY > 24);
}

if (navToggle && navMenu) navToggle.addEventListener("click", () => navMenu.classList.add("show"));
if (navClose && navMenu) navClose.addEventListener("click", () => navMenu.classList.remove("show"));
sectionLinks.forEach((link) => link.addEventListener("click", () => navMenu?.classList.remove("show")));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => observer.observe(item));
window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("load", updateScrollProgress);
