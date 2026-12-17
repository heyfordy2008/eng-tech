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

const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "Light mode";
  } else {
    themeBtn.textContent = "Dark mode";
  }
});
