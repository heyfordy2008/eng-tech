const greeting = document.getElementById("greeting");

const hour = new Date().getHours();
let message;

if (hour < 12) {
  message = "Good morning!";
} else if (hour < 18) {
  message = "Good afternoon!";
} else {
  message = "Good evening!";
}

// The greeting is only on the home page
if (greeting) {
  greeting.textContent = message + " Welcome to my portfolio.";
}

// Dark mode: remember the visitor's choice on every page
const root = document.documentElement;
const themeBtn = document.getElementById("theme-btn");

function showThemeButtonText() {
  themeBtn.textContent = root.classList.contains("dark") ? "Light mode" : "Dark mode";
}

themeBtn.addEventListener("click", function () {
  root.classList.toggle("dark");
  showThemeButtonText();

  try {
    localStorage.setItem("theme", root.classList.contains("dark") ? "dark" : "light");
  } catch (error) {
    // Storage is blocked: the theme still changes, it just isn't remembered
  }
});

showThemeButtonText();

// Mobile menu: the button opens and closes the navigation on small screens
const menuBtn = document.getElementById("menu-btn");
const siteNav = document.getElementById("site-nav");

menuBtn.hidden = false;
siteNav.classList.add("can-collapse");

menuBtn.addEventListener("click", function () {
  const isOpen = siteNav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
  menuBtn.textContent = isOpen ? "Close" : "Menu";
});
