/* =========================================================
   ShopEase — Cart Logic (localStorage backed)
   Cart shape: [{ id, qty }]
   ========================================================= */

const CART_KEY = "shopease_cart";
const TAX_RATE = 0.08;
const SHIPPING_FLAT = 6.99;
const FREE_SHIP_THRESHOLD = 100;

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, qty = 1) {
  const cart = getCart();
  const existing = cart.find((i) => i.id === productId);
  if (existing) existing.qty += qty;
  else cart.push({ id: productId, qty });
  saveCart(cart);
  const product = typeof getProductById === "function" ? getProductById(productId) : null;
  showToast(`${product ? product.name : "Product"} added to cart`);
}

function removeFromCart(productId) {
  let cart = getCart().filter((i) => i.id !== productId);
  saveCart(cart);
  if (typeof renderCartPage === "function") renderCartPage();
  showToast("Item removed from cart", "info");
}

function updateQty(productId, delta) {
  const cart = getCart();
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  saveCart(cart);
  if (typeof renderCartPage === "function") renderCartPage();
}

function clearCart() {
  saveCart([]);
  if (typeof renderCartPage === "function") renderCartPage();
}

function cartCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

function cartTotals() {
  const cart = getCart();
  let subtotal = 0;
  cart.forEach((item) => {
    const p = typeof getProductById === "function" ? getProductById(item.id) : null;
    if (p) subtotal += p.price * item.qty;
  });
  const shipping = subtotal === 0 || subtotal >= FREE_SHIP_THRESHOLD ? 0 : SHIPPING_FLAT;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;
  return { subtotal, shipping, tax, total };
}

function updateCartBadge() {
  document.querySelectorAll(".cart-badge").forEach((el) => {
    el.textContent = cartCount();
  });
}

/* ---------- Cart Page Rendering ---------- */
function renderCartPage() {
  const listEl = document.getElementById("cart-items-list");
  if (!listEl) return;

  const cart = getCart();

  if (cart.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-cart-shopping"></i>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet.</p>
        <a href="products.html" class="btn btn-primary">Start Shopping</a>
      </div>`;
  } else {
    listEl.innerHTML = cart
      .map((item) => {
        const p = getProductById(item.id);
        if (!p) return "";
        return `
        <div class="cart-item">
          <img src="${p.img}" alt="${p.name}">
          <div>
            <span class="product-cat">${p.category}</span>
            <h4>${p.name}</h4>
            <div class="qty-selector" style="margin-top:8px;">
              <button onclick="updateQty(${p.id}, -1)" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button onclick="updateQty(${p.id}, 1)" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <span class="cart-price">${formatPrice(p.price * item.qty)}</span>
          <span style="color:var(--slate);font-size:12px;">${formatPrice(p.price)} each</span>
          <button class="remove-btn" onclick="removeFromCart(${p.id})" aria-label="Remove item"><i class="fa-solid fa-trash"></i></button>
        </div>`;
      })
      .join("");
  }

  const totals = cartTotals();
  const subtotalEl = document.getElementById("cart-subtotal");
  const shippingEl = document.getElementById("cart-shipping");
  const taxEl = document.getElementById("cart-tax");
  const totalEl = document.getElementById("cart-total");
  if (subtotalEl) subtotalEl.textContent = formatPrice(totals.subtotal);
  if (shippingEl) shippingEl.textContent = totals.shipping === 0 ? "FREE" : formatPrice(totals.shipping);
  if (taxEl) taxEl.textContent = formatPrice(totals.tax);
  if (totalEl) totalEl.textContent = formatPrice(totals.total);

  const checkoutBtn = document.getElementById("go-to-checkout");
  if (checkoutBtn) {
    const isEmpty = cart.length === 0;
    checkoutBtn.style.pointerEvents = isEmpty ? "none" : "";
    checkoutBtn.style.opacity = isEmpty ? "0.5" : "";
  }
}

/* ---------- Checkout Page ---------- */
function renderCheckoutSummary() {
  const el = document.getElementById("checkout-items");
  if (!el) return;
  const cart = getCart();

  if (cart.length === 0) {
    window.location.href = "cart.html";
    return;
  }

  el.innerHTML = cart
    .map((item) => {
      const p = getProductById(item.id);
      if (!p) return "";
      return `<div class="summary-row"><span>${p.name} × ${item.qty}</span><span>${formatPrice(p.price * item.qty)}</span></div>`;
    })
    .join("");

  const totals = cartTotals();
  document.getElementById("checkout-subtotal").textContent = formatPrice(totals.subtotal);
  document.getElementById("checkout-shipping").textContent = totals.shipping === 0 ? "FREE" : formatPrice(totals.shipping);
  document.getElementById("checkout-tax").textContent = formatPrice(totals.tax);
  document.getElementById("checkout-total").textContent = formatPrice(totals.total);
}

function placeOrder(e) {
  e.preventDefault();
  const orderId = "SE-" + Math.floor(100000 + Math.random() * 900000);
  document.getElementById("order-id-display").textContent = orderId;
  document.getElementById("order-modal").classList.add("show");
  clearCart();
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  renderCartPage();
  renderCheckoutSummary();
});
