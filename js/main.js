// ============================================================
// Contact Form
// ============================================================

const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || message.length < 10) {
      formStatus.textContent =
        "Please complete each field with a meaningful message.";
      return;
    }

    formStatus.textContent =
      "Thanks for reaching out — your message is ready to send.";

    form.reset();
  });
}


// ============================================================
// Icon Navigation - Active Section Highlight
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".icon-nav-link");
  const sections = document.querySelectorAll("section[id]");

  function highlightActiveSection() {
    const scrollPosition =
      window.pageYOffset + window.innerHeight / 3;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        navLinks.forEach((link) => {
          link.classList.remove("active-link");

          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active-link");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", highlightActiveSection, {
    passive: true
  });

  highlightActiveSection();
});


// ============================================================
// Dark / Light Theme
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  const themeToggleBtn = document.getElementById("themeToggle");

  const moonIcon = themeToggleBtn?.querySelector(".moon-icon");
  const sunIcon = themeToggleBtn?.querySelector(".sun-icon");

  const savedTheme = localStorage.getItem("portfolio-theme");

  const prefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches;

  // Determine initial theme
  if (savedTheme === "light") {
    setTheme("light");
  } else if (savedTheme === "dark") {
    setTheme("dark");
  } else {
    setTheme(prefersDark ? "dark" : "light");
  }

  // Theme toggle
  themeToggleBtn?.addEventListener("click", () => {
    const currentTheme =
      document.documentElement.getAttribute("data-theme");

    const newTheme =
      currentTheme === "light" ? "dark" : "light";

    setTheme(newTheme);
  });

  function setTheme(theme) {
    document.documentElement.setAttribute(
      "data-theme",
      theme
    );

    document.body.setAttribute(
      "data-theme",
      theme
    );

    // Save preference
    localStorage.setItem(
      "portfolio-theme",
      theme
    );

    // Toggle icons
    moonIcon?.classList.toggle(
      "hidden",
      theme === "light"
    );

    sunIcon?.classList.toggle(
      "hidden",
      theme !== "light"
    );

    // Accessibility
    themeToggleBtn?.setAttribute(
      "aria-label",
      theme === "light"
        ? "Switch to Dark Mode"
        : "Switch to Light Mode"
    );

    themeToggleBtn?.setAttribute(
      "title",
      theme === "light"
        ? "Light Mode active, click to switch to Dark Mode"
        : "Dark Mode active, click to switch to Light Mode"
    );
  }
});


// ============================================================
// Slide Animation
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  const slideshows = document.querySelectorAll(".project-slideshow");

  slideshows.forEach((slideshow) => {
    const slides = slideshow.querySelectorAll(".slide");
    const intervalTime = Number(slideshow.dataset.interval) || 5000;

    if (slides.length < 2) {
      return;
    }

    let currentIndex = Array.from(slides).findIndex((slide) =>
      slide.classList.contains("slide-active")
    );

    if (currentIndex === -1) {
      currentIndex = 0;
      slides[0].classList.add("slide-active");
    }

    setInterval(() => {
      slides[currentIndex].classList.remove("slide-active");
      currentIndex = (currentIndex + 1) % slides.length;
      slides[currentIndex].classList.add("slide-active");
    }, intervalTime);
  });
});