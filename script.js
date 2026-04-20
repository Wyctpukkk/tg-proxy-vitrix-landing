// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    const target = document.querySelector(targetId);
    if (target) {
      const header = document.querySelector(".header");
      const headerHeight = header ? header.offsetHeight : 0;
      const targetPosition =
        target.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = targetPosition - headerHeight - 20;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      const navToggle = document.getElementById("nav-toggle");
      if (navToggle) navToggle.checked = false;
    }
  });
});

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

// Theme management
const STORAGE_KEY = "theme-preference";

function getThemePreference() {
  // Check localStorage first
  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme) {
    return savedTheme;
  }

  // Fall back to system preference
  if (
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }

  return "light";
}

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_KEY, theme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  setTheme(newTheme);
}

// Apply theme on page load
setTheme(getThemePreference());

// Theme toggle button handler
const themeToggle = document.getElementById("theme-toggle");
if (themeToggle) {
  themeToggle.addEventListener("click", toggleTheme);
}

// Listen for system theme changes (only if user hasn't manually set preference)
if (window.matchMedia) {
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (e) => {
      // Only auto-switch if user hasn't manually set a preference
      if (!localStorage.getItem(STORAGE_KEY)) {
        const newTheme = e.matches ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", newTheme);
      }
    });
}

// Hide green shape (shape--3) when scrolled past hero section
function handleShapeVisibility() {
  const heroSection = document.querySelector(".hero");
  const greenShape = document.querySelector(".shape--3");

  if (!heroSection || !greenShape) return;

  const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
  const scrollPosition = window.pageYOffset + window.innerHeight / 2;

  if (scrollPosition > heroBottom) {
    greenShape.classList.add("hidden");
  } else {
    greenShape.classList.remove("hidden");
  }
}

// Initial check
handleShapeVisibility();

// Check on scroll
window.addEventListener("scroll", handleShapeVisibility);

// Copy link button functionality
const copyLinkBtn = document.getElementById("copy-link-btn");
if (copyLinkBtn) {
  copyLinkBtn.addEventListener("click", async function () {
    const link = this.getAttribute("data-link");
    const originalText = this.textContent;

    try {
      await navigator.clipboard.writeText(link);
      this.textContent = "Скопировано";

      setTimeout(() => {
        this.textContent = originalText;
      }, 2000);
    } catch (err) {
      console.error("Ошибка при копировании:", err);
    }
  });
}
