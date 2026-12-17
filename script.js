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
