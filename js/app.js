/* =========================================================
   ShopEase — Shared App Logic
   Nav, mobile drawer, dark mode, toast, scroll-to-top,
   page loader, ripple buttons, checkout & contact forms.
   ========================================================= */

/* ---------- Page Loader ---------- */
window.addEventListener("load", () => {
  const loader = document.getElementById("page-loader");
  if (loader) setTimeout(() => loader.classList.add("hidden"), 280);
});

/* ---------- Toast Notifications ---------- */
function showToast(message, type = "success") {
  let wrap = document.querySelector(".toast-wrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.className = "toast-wrap";
    document.body.appendChild(wrap);
  }
  const toast = document.createElement("div");
  toast.className = `toast ${type === "error" ? "error" : ""}`;
  const icon = type === "error" ? "fa-circle-exclamation" : type === "info" ? "fa-circle-info" : "fa-circle-check";
  toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
  wrap.appendChild(toast);
  setTimeout(() => toast.remove(), 2800);
}

/* ---------- Mobile Drawer ---------- */
function initMobileDrawer() {
  const hamburger = document.querySelector(".hamburger");
  const drawer = document.querySelector(".mobile-drawer");
  const overlay = document.querySelector(".drawer-overlay");
  const closeBtn = document.querySelector(".drawer-close");
  if (!hamburger || !drawer) return;

  const open = () => { drawer.classList.add("open"); overlay.classList.add("show"); };
  const close = () => { drawer.classList.remove("open"); overlay.classList.remove("show"); };

  hamburger.addEventListener("click", open);
  if (closeBtn) closeBtn.addEventListener("click", close);
  if (overlay) overlay.addEventListener("click", close);
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
}

/* ---------- Dark Mode ---------- */
function initDarkMode() {
  const toggleBtns = document.querySelectorAll(".dark-toggle");
  if (toggleBtns.length === 0) return;
  const stored = localStorage.getItem("shopease_theme");
  if (stored === "dark") document.body.classList.add("dark-mode");
  updateDarkIcon();

  toggleBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      localStorage.setItem("shopease_theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
      updateDarkIcon();
    })
  );

  function updateDarkIcon() {
    const isDark = document.body.classList.contains("dark-mode");
    toggleBtns.forEach((btn) => {
      const icon = btn.querySelector("i");
      if (icon) icon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
    });
  }
}

/* ---------- Scroll To Top ---------- */
function initScrollTop() {
  const btn = document.querySelector(".scroll-top");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.scrollY > 500);
  });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------- Ripple Effect ---------- */
function initRipple() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn");
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement("span");
    const size = Math.max(rect.width, rect.height);
    ripple.className = "ripple";
    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = e.clientX - rect.left - size / 2 + "px";
    ripple.style.top = e.clientY - rect.top - size / 2 + "px";
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
  });
}

/* ---------- Nav Search (redirect to listing) ---------- */
function initNavSearch() {
  document.querySelectorAll(".nav-search-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input");
      const q = input.value.trim();
      window.location.href = "products.html" + (q ? `?search=${encodeURIComponent(q)}` : "");
    });
  });
}

/* ---------- Active Nav Link ---------- */
function markActiveNavLink() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a, .mobile-drawer nav a").forEach((a) => {
    const href = a.getAttribute("href");
    if (href === path) a.classList.add("active");
  });
}

/* ---------- Newsletter ---------- */
function initNewsletter() {
  document.querySelectorAll(".newsletter-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input");
      if (input.value && isValidEmailLocal(input.value)) {
        showToast("Subscribed! Check your inbox soon.");
        input.value = "";
      } else {
        showToast("Please enter a valid email.", "error");
      }
    });
  });
}
function isValidEmailLocal(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ---------- Contact Form ---------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Message sent! We'll reply within 24 hours.");
    form.reset();
  });
}

/* ---------- Checkout: Payment Method + Validation ---------- */
function initCheckoutForm() {
  const options = document.querySelectorAll(".payment-option");
  const panels = document.querySelectorAll(".payment-detail-panel");
  if (options.length) {
    options.forEach((opt) => {
      opt.addEventListener("click", () => {
        options.forEach((o) => o.classList.remove("selected"));
        panels.forEach((p) => p.classList.remove("active"));
        opt.classList.add("selected");
        const panel = document.getElementById(opt.dataset.panel);
        if (panel) panel.classList.add("active");
      });
    });
    options[0].click();
  }

  const form = document.getElementById("checkout-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll("[required]").forEach((field) => {
      const group = field.closest(".form-group");
      if (!field.value.trim()) {
        if (group) setFieldError(group, "This field is required.");
        valid = false;
      } else if (field.type === "email" && !isValidEmailLocal(field.value)) {
        if (group) setFieldError(group, "Enter a valid email address.");
        valid = false;
      } else if (group) clearFieldError(group);
    });
    if (!valid) {
      showToast("Please complete all required fields.", "error");
      return;
    }
    placeOrder(e);
  });
}

/* ---------- Modal Close ---------- */
function initModalClose() {
  document.querySelectorAll(".modal-close, .modal-overlay").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.target.classList.contains("modal-overlay") || e.target.classList.contains("modal-close")) {
        e.target.closest(".modal-overlay").classList.remove("show");
        if (e.target.closest(".modal-overlay").id === "order-modal") {
          window.location.href = "index.html";
        }
      }
    });
  });
}

/* ---------- Hero / Section Reveal on Scroll ---------- */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((item) => io.observe(item));
}

/* ---------- Init Everything ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initMobileDrawer();
  initDarkMode();
  initScrollTop();
  initRipple();
  initNavSearch();
  markActiveNavLink();
  initNewsletter();
  initContactForm();
  initCheckoutForm();
  initModalClose();
  initReveal();

  if (typeof initHomeProducts === "function") initHomeProducts();
  if (typeof initListingPage === "function") initListingPage();
  if (typeof initProductDetailPage === "function") initProductDetailPage();
});
