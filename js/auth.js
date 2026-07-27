/* =========================================================
   ShopEase — Auth Validation (Login / Register)
   Client-side only: demonstrates real-world validation UX.
   ========================================================= */

function setFieldError(groupEl, message) {
  groupEl.classList.add("invalid");
  const errorEl = groupEl.querySelector(".form-error");
  if (errorEl) errorEl.textContent = message;
}
function clearFieldError(groupEl) {
  groupEl.classList.remove("invalid");
}
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function togglePasswordVisibility(inputId, iconEl) {
  const input = document.getElementById(inputId);
  const isHidden = input.type === "password";
  input.type = isHidden ? "text" : "password";
  iconEl.classList.toggle("fa-eye");
  iconEl.classList.toggle("fa-eye-slash");
}

/* ---------- Login ---------- */
function initLoginForm() {
  const form = document.getElementById("login-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const emailGroup = document.getElementById("login-email-group");
    const emailInput = document.getElementById("login-email");
    if (!isValidEmail(emailInput.value)) {
      setFieldError(emailGroup, "Enter a valid email address.");
      valid = false;
    } else clearFieldError(emailGroup);

    const passGroup = document.getElementById("login-pass-group");
    const passInput = document.getElementById("login-password");
    if (passInput.value.length < 6) {
      setFieldError(passGroup, "Password must be at least 6 characters.");
      valid = false;
    } else clearFieldError(passGroup);

    if (!valid) return;

    showToast("Welcome back! Login successful.");
    setTimeout(() => (window.location.href = "index.html"), 900);
  });
}

/* ---------- Register ---------- */
function initRegisterForm() {
  const form = document.getElementById("register-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const nameGroup = document.getElementById("reg-name-group");
    if (document.getElementById("reg-name").value.trim().length < 2) {
      setFieldError(nameGroup, "Please enter your full name.");
      valid = false;
    } else clearFieldError(nameGroup);

    const emailGroup = document.getElementById("reg-email-group");
    const emailVal = document.getElementById("reg-email").value;
    if (!isValidEmail(emailVal)) {
      setFieldError(emailGroup, "Enter a valid email address.");
      valid = false;
    } else clearFieldError(emailGroup);

    const phoneGroup = document.getElementById("reg-phone-group");
    const phoneVal = document.getElementById("reg-phone").value;
    if (!/^[0-9+\-\s()]{7,15}$/.test(phoneVal)) {
      setFieldError(phoneGroup, "Enter a valid phone number.");
      valid = false;
    } else clearFieldError(phoneGroup);

    const passGroup = document.getElementById("reg-pass-group");
    const passVal = document.getElementById("reg-password").value;
    if (passVal.length < 8) {
      setFieldError(passGroup, "Password must be at least 8 characters.");
      valid = false;
    } else clearFieldError(passGroup);

    const confirmGroup = document.getElementById("reg-confirm-group");
    const confirmVal = document.getElementById("reg-confirm").value;
    if (confirmVal !== passVal || confirmVal === "") {
      setFieldError(confirmGroup, "Passwords do not match.");
      valid = false;
    } else clearFieldError(confirmGroup);

    const termsBox = document.getElementById("reg-terms");
    if (!termsBox.checked) {
      showToast("Please accept the Terms & Conditions.", "error");
      valid = false;
    }

    if (!valid) return;

    showToast("Account created successfully!");
    setTimeout(() => (window.location.href = "login.html"), 900);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initLoginForm();
  initRegisterForm();
});
