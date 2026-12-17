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

// Contact form: check every field, then open the message in the visitor's email app
const form = document.getElementById("contact-form");

function checkField(field) {
  const value = field.value.trim();
  let error = "";

  if (value === "") {
    error = {
      name: "Enter your name.",
      email: "Enter your email address.",
      message: "Write a message."
    }[field.id];
  } else if (field.id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    error = "Enter a full email address, like name@example.com.";
  }

  document.getElementById(field.id + "-error").textContent = error;
  field.setAttribute("aria-invalid", error !== "");
  return error === "";
}

// The form is only on the contact page
if (form) {
  const fields = [form.elements["name"], form.elements["email"], form.elements["message"]];

  // Use the messages above instead of the browser's own pop-ups
  form.noValidate = true;

  fields.forEach(function (field) {
    field.addEventListener("input", function () {
      // Once a field has been marked wrong, re-check it while the visitor types
      if (field.getAttribute("aria-invalid") === "true") {
        checkField(field);
      }
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const wrongFields = fields.filter(function (field) {
      return !checkField(field);
    });
    const status = document.getElementById("form-status");

    if (wrongFields.length > 0) {
      status.textContent = "";
      wrongFields[0].focus();
      return;
    }

    const [name, email, message] = fields.map(function (field) {
      return field.value.trim();
    });
    const subject = "Portfolio message from " + name;
    const body = message + "\n\n" + name + "\n" + email;

    status.textContent = "Your email app should open with the message ready. Press send there.";
    window.location.href = "mailto:calebhayford56@gmail.com?subject=" +
      encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });
}
