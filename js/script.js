alert("JavaScript is running!");
const password = document.getElementById("password");
const bar = document.getElementById("strength-bar");
const text = document.getElementById("strength-text");
const toggle = document.getElementById("toggle");

password.addEventListener("input", () => {
  let val = password.value;
  let strength = 0;

  if (val.length >= 8) strength++;
  if (/[0-9]/.test(val)) strength++;
  if (/[A-Z]/.test(val)) strength++;
  if (/[^A-Za-z0-9]/.test(val)) strength++;

  // Update bar width
  bar.style.width = (strength * 25) + "%";

  // Change color & text
  if (strength === 0) {
    bar.style.background = "#ccc";
    text.textContent = "Start typing to check your password strength...";
  } else if (strength <= 2) {
    bar.style.background = "#ef4444"; // red
    text.textContent = "Weak password";
  } else if (strength === 3) {
    bar.style.background = "#f59e0b"; // orange
    text.textContent = "Medium password";
  } else {
    bar.style.background = "#22c55e"; // green
    text.textContent = "Strong password";
  }
});

toggle.addEventListener("click", () => {
  if (password.type === "password") {
    password.type = "text";
    toggle.textContent = "Hide";
  } else {
    password.type = "password";
    toggle.textContent = "Show";
  }
});