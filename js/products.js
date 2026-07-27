/* =========================================================
   ShopEase — Product Data & Rendering
   Single source of truth for the product catalog. Every page
   (home, listing, detail, related) reads from PRODUCTS.
   ========================================================= */

const PRODUCTS = [
  { id: 1, name: "Aria Wireless Headphones", category: "Electronics", price: 89.99, oldPrice: 129.99, rating: 4.6, reviews: 214, stock: true, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80", img2: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&q=80", img3: "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?w=600&q=80", desc: "Over-ear wireless headphones with active noise cancellation and 40-hour battery life.", features: ["Active Noise Cancellation", "40-hour battery life", "Bluetooth 5.3", "Foldable design", "Built-in mic for calls"], sku: "SE-EL-0001", brand: "Aria Audio" },
  { id: 2, name: "Pulse Smartwatch Series 4", category: "Watches", price: 199.0, oldPrice: 249.0, rating: 4.8, reviews: 342, stock: true, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80", img2: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&q=80", img3: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&q=80", desc: "GPS smartwatch with heart-rate tracking, sleep insights, and a week-long battery.", features: ["Always-on AMOLED display", "Heart-rate & SpO2 sensor", "5ATM water resistance", "7-day battery", "50+ workout modes"], sku: "SE-WT-0002", brand: "Pulse" },
  { id: 3, name: "Nova Running Sneakers", category: "Shoes", price: 74.5, oldPrice: 95.0, rating: 4.4, reviews: 178, stock: true, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80", img2: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80", img3: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=600&q=80", desc: "Lightweight knit running sneakers with responsive cushioning for daily miles.", features: ["Breathable knit upper", "Responsive foam midsole", "Rubber outsole grip", "Reflective details"], sku: "SE-SH-0003", brand: "Nova" },
  { id: 4, name: "Halo Denim Jacket", category: "Fashion", price: 64.0, oldPrice: 88.0, rating: 4.3, reviews: 96, stock: true, img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80", img2: "https://images.unsplash.com/photo-1601333144130-8cbb312386b6?w=600&q=80", img3: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600&q=80", desc: "Classic mid-wash denim jacket, tailored for a relaxed, everyday fit.", features: ["100% cotton denim", "Button-front closure", "Chest & side pockets", "Machine washable"], sku: "SE-FA-0004", brand: "Halo" },
  { id: 5, name: "Zenith Pro Smartphone", category: "Mobiles", price: 649.0, oldPrice: 749.0, rating: 4.7, reviews: 521, stock: true, img: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80", img2: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80", img3: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=600&q=80", desc: "6.7-inch OLED flagship with a triple camera system and all-day battery.", features: ["6.7\" 120Hz OLED display", "Triple 50MP camera system", "5000mAh battery", "256GB storage", "5G connectivity"], sku: "SE-MB-0005", brand: "Zenith" },
  { id: 6, name: "Drift Leather Backpack", category: "Accessories", price: 54.0, oldPrice: 72.0, rating: 4.5, reviews: 133, stock: true, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80", img2: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&q=80", img3: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=600&q=80", desc: "Vegan-leather backpack with a padded 15\" laptop sleeve and anti-theft zips.", features: ["Fits 15\" laptop", "Water-resistant lining", "Anti-theft zip pockets", "USB charging port"], sku: "SE-AC-0006", brand: "Drift" },
  { id: 7, name: "Echo Bluetooth Speaker", category: "Electronics", price: 39.99, oldPrice: 54.99, rating: 4.2, reviews: 267, stock: true, img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80", img2: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&q=80", img3: "https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=600&q=80", desc: "Portable waterproof speaker with 360° sound and 12-hour playtime.", features: ["360° immersive sound", "IPX7 waterproof", "12-hour playtime", "Pair two for stereo"], sku: "SE-EL-0007", brand: "Echo" },
  { id: 8, name: "Voyage Chronograph Watch", category: "Watches", price: 129.0, oldPrice: 169.0, rating: 4.6, reviews: 88, stock: true, img: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&q=80", img2: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=600&q=80", img3: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=80", desc: "Stainless steel chronograph with sapphire crystal and genuine leather strap.", features: ["Sapphire crystal glass", "Stainless steel case", "Genuine leather strap", "100m water resistance"], sku: "SE-WT-0008", brand: "Voyage" },
  { id: 9, name: "Strata Canvas Sneakers", category: "Shoes", price: 49.0, oldPrice: 65.0, rating: 4.1, reviews: 152, stock: true, img: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&q=80", img2: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80", img3: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&q=80", desc: "Everyday canvas sneakers with a vulcanized rubber sole for extra grip.", features: ["Durable canvas upper", "Vulcanized rubber sole", "Cushioned footbed", "Classic lace-up"], sku: "SE-SH-0009", brand: "Strata" },
  { id: 10, name: "Muse Silk Scarf", category: "Fashion", price: 28.0, oldPrice: 38.0, rating: 4.4, reviews: 61, stock: true, img: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&q=80", img2: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600&q=80", img3: "https://images.unsplash.com/photo-1601924287811-e34de5d8b0f9?w=600&q=80", desc: "Hand-finished silk scarf with a hand-rolled edge, made for year-round wear.", features: ["100% mulberry silk", "Hand-rolled edges", "90x90cm", "Dry clean only"], sku: "SE-FA-0010", brand: "Muse" },
  { id: 11, name: "Orbit Mini Tablet", category: "Electronics", price: 219.0, oldPrice: 279.0, rating: 4.5, reviews: 198, stock: true, img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80", img2: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600&q=80", img3: "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=600&q=80", desc: "8.3-inch tablet perfect for reading, streaming, and note-taking on the go.", features: ["8.3\" Retina-class display", "128GB storage", "10-hour battery", "Stylus support"], sku: "SE-EL-0011", brand: "Orbit" },
  { id: 12, name: "Fable Mobile Gimbal", category: "Mobiles", price: 45.0, oldPrice: 60.0, rating: 4.3, reviews: 74, stock: true, img: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?w=600&q=80", img2: "https://images.unsplash.com/photo-1585298723682-7115561c51b7?w=600&q=80", img3: "https://images.unsplash.com/photo-1533228876829-65c94e7b5025?w=600&q=80", desc: "3-axis smartphone gimbal for silky-smooth video and vlogging.", features: ["3-axis stabilization", "12-hour battery", "Gesture control", "Fits most phones"], sku: "SE-MB-0012", brand: "Fable" },
  { id: 13, name: "Cove Sunglasses", category: "Accessories", price: 32.0, oldPrice: 42.0, rating: 4.2, reviews: 109, stock: true, img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80", img2: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80", img3: "https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&q=80", desc: "Polarized acetate sunglasses with UV400 protection for everyday wear.", features: ["Polarized UV400 lenses", "Acetate frame", "Spring hinges", "Includes hard case"], sku: "SE-AC-0013", brand: "Cove" },
  { id: 14, name: "Ridge Trail Boots", category: "Shoes", price: 98.0, oldPrice: 130.0, rating: 4.7, reviews: 165, stock: true, img: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=600&q=80", img2: "https://images.unsplash.com/photo-1520256862855-398228c41684?w=600&q=80", img3: "https://images.unsplash.com/photo-1542840410-3092f99611a3?w=600&q=80", desc: "Waterproof trail boots built with a grippy lug outsole for any terrain.", features: ["Waterproof membrane", "Lug rubber outsole", "Cushioned ankle collar", "Reinforced toe cap"], sku: "SE-SH-0014", brand: "Ridge" },
  { id: 15, name: "Linen Weekend Shirt", category: "Fashion", price: 42.0, oldPrice: 56.0, rating: 4.3, reviews: 87, stock: true, img: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80", img2: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&q=80", img3: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80", desc: "Breathable linen-blend shirt cut for a relaxed weekend fit.", features: ["55% linen / 45% cotton", "Relaxed fit", "Button-down collar", "Machine washable"], sku: "SE-FA-0015", brand: "Weekend Co." },
  { id: 16, name: "Circuit Mechanical Keyboard", category: "Electronics", price: 79.0, oldPrice: 99.0, rating: 4.6, reviews: 240, stock: true, img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80", img2: "https://images.unsplash.com/photo-1595225476474-63038da0d0f5?w=600&q=80", img3: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&q=80", desc: "Hot-swappable mechanical keyboard with per-key RGB and a compact 75% layout.", features: ["Hot-swappable switches", "Per-key RGB lighting", "75% compact layout", "USB-C detachable cable"], sku: "SE-EL-0016", brand: "Circuit" },
  { id: 17, name: "Terra Field Watch", category: "Watches", price: 89.0, oldPrice: 115.0, rating: 4.5, reviews: 71, stock: true, img: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=600&q=80", img2: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=600&q=80", img3: "https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=600&q=80", desc: "Rugged field watch with a matte dial and rugged nylon strap.", features: ["Matte no-glare dial", "Nylon NATO strap", "50m water resistance", "Luminous hands"], sku: "SE-WT-0017", brand: "Terra" },
  { id: 18, name: "Aster Crossbody Bag", category: "Accessories", price: 58.0, oldPrice: 76.0, rating: 4.4, reviews: 118, stock: true, img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&q=80", img2: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&q=80", img3: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80", desc: "Compact crossbody bag in pebbled vegan leather with an adjustable strap.", features: ["Vegan pebbled leather", "Adjustable crossbody strap", "Interior zip pocket", "Magnetic closure"], sku: "SE-AC-0018", brand: "Aster" },
  { id: 19, name: "Quartz Buds Pro", category: "Electronics", price: 59.0, oldPrice: 79.0, rating: 4.5, reviews: 302, stock: true, img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80", img2: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600&q=80", img3: "https://images.unsplash.com/photo-1631867675167-25f4a2d3a1ce?w=600&q=80", desc: "True wireless earbuds with adaptive noise cancellation and wireless charging case.", features: ["Adaptive ANC", "6-hour battery + case", "Wireless charging case", "IPX5 sweat resistant"], sku: "SE-EL-0019", brand: "Quartz" },
  { id: 20, name: "Fold Phone Stand & Charger", category: "Mobiles", price: 25.0, oldPrice: 34.0, rating: 4.1, reviews: 56, stock: true, img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80", img2: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=600&q=80", img3: "https://images.unsplash.com/photo-1592921870789-04563d55041c?w=600&q=80", desc: "Foldable 15W wireless charging stand compatible with most smartphones.", features: ["15W fast wireless charging", "Foldable & portable", "Case-friendly design", "LED charge indicator"], sku: "SE-MB-0020", brand: "Fold" },
];

const CATEGORY_ICONS = {
  Electronics: "fa-laptop",
  Fashion: "fa-shirt",
  Shoes: "fa-shoe-prints",
  Watches: "fa-clock",
  Mobiles: "fa-mobile-screen",
  Accessories: "fa-bag-shopping",
};

/* ---------- Helpers ---------- */
function formatPrice(n) {
  return "$" + n.toFixed(2);
}

function starString(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  let s = "★".repeat(full);
  if (half) s += "☆";
  s += "✩".repeat(5 - full - (half ? 1 : 0));
  return s;
}

function discountPercent(p) {
  if (!p.oldPrice) return 0;
  return Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
}

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === Number(id));
}

/* ---------- Product Card Renderer ---------- */
function productCardHTML(p) {
  const wishlist = getWishlist();
  const isWished = wishlist.includes(p.id);
  const off = discountPercent(p);
  return `
  <div class="product-card reveal" data-id="${p.id}" data-category="${p.category}" data-price="${p.price}" data-rating="${p.rating}" data-name="${p.name.toLowerCase()}">
    <div class="product-thumb">
      ${off > 0 ? `<span class="product-tag">-${off}%</span>` : ""}
      <button class="wishlist-btn ${isWished ? "active" : ""}" onclick="toggleWishlist(event, ${p.id})" aria-label="Toggle wishlist">
        <i class="fa-${isWished ? "solid" : "regular"} fa-heart"></i>
      </button>
      <a href="product.html?id=${p.id}"><img src="${p.img}" alt="${p.name}" loading="lazy"></a>
      <div class="quick-actions">
        <button onclick="addToCart(${p.id}, 1); event.stopPropagation();"><i class="fa-solid fa-cart-plus"></i> Add</button>
        <a href="product.html?id=${p.id}" style="background:transparent;color:#fff;font-size:12px;font-weight:600;display:flex;align-items:center;gap:6px;"><i class="fa-solid fa-eye"></i> View</a>
      </div>
    </div>
    <div class="product-info">
      <span class="product-cat">${p.category}</span>
      <a href="product.html?id=${p.id}"><h3 class="product-name">${p.name}</h3></a>
      <div class="product-rating"><span class="stars">${starString(p.rating)}</span> ${p.rating} (${p.reviews})</div>
      <div class="price-row">
        <span class="price-now">${formatPrice(p.price)}</span>
        ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span><span class="price-off">${off}% OFF</span>` : ""}
      </div>
      <div class="card-actions">
        <button class="btn btn-primary" onclick="addToCart(${p.id}, 1)"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button>
      </div>
    </div>
  </div>`;
}

function renderProductGrid(containerId, list) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (list.length === 0) {
    el.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">
      <i class="fa-solid fa-box-open"></i>
      <h3>No products found</h3>
      <p>Try adjusting your search or filters.</p>
    </div>`;
    return;
  }
  el.innerHTML = list.map(productCardHTML).join("");
  observeReveal();
}

/* Intersection Observer for card entrance animation */
function observeReveal() {
  const items = document.querySelectorAll(".product-card:not(.in-view), .reveal:not(.in-view)");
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

/* ---------- Home Page Featured ---------- */
function initHomeProducts() {
  if (!document.getElementById("featured-grid")) return;
  renderProductGrid("featured-grid", PRODUCTS.slice(0, 12));
}

/* ---------- Listing Page ---------- */
function initListingPage() {
  const grid = document.getElementById("listing-grid");
  if (!grid) return;

  const params = new URLSearchParams(window.location.search);
  const state = {
    search: params.get("search") || "",
    categories: params.get("category") ? [params.get("category")] : [],
    maxPrice: 700,
    sort: "featured",
  };

  const searchInput = document.getElementById("listing-search");
  if (searchInput) searchInput.value = state.search;

  function apply() {
    let list = PRODUCTS.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(state.search.toLowerCase()) || p.category.toLowerCase().includes(state.search.toLowerCase());
      const matchCat = state.categories.length === 0 || state.categories.includes(p.category);
      const matchPrice = p.price <= state.maxPrice;
      return matchSearch && matchCat && matchPrice;
    });

    switch (state.sort) {
      case "price-low": list.sort((a, b) => a.price - b.price); break;
      case "price-high": list.sort((a, b) => b.price - a.price); break;
      case "rating": list.sort((a, b) => b.rating - a.rating); break;
      case "newest": list.sort((a, b) => b.id - a.id); break;
      default: break;
    }

    renderProductGrid("listing-grid", list);
    const countEl = document.getElementById("result-count");
    if (countEl) countEl.textContent = `${list.length} product${list.length !== 1 ? "s" : ""} found`;
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => { state.search = e.target.value; apply(); });
  }

  document.querySelectorAll(".cat-filter").forEach((cb) => {
    if (state.categories.includes(cb.value)) cb.checked = true;
    cb.addEventListener("change", () => {
      state.categories = Array.from(document.querySelectorAll(".cat-filter:checked")).map((c) => c.value);
      apply();
    });
  });

  const priceRange = document.getElementById("price-range");
  const priceLabel = document.getElementById("price-range-label");
  if (priceRange) {
    priceRange.addEventListener("input", (e) => {
      state.maxPrice = Number(e.target.value);
      if (priceLabel) priceLabel.textContent = formatPrice(state.maxPrice);
      apply();
    });
  }

  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => { state.sort = e.target.value; apply(); });
  }

  const clearBtn = document.getElementById("clear-filters");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      state.search = ""; state.categories = []; state.maxPrice = 700; state.sort = "featured";
      if (searchInput) searchInput.value = "";
      document.querySelectorAll(".cat-filter").forEach((c) => (c.checked = false));
      if (priceRange) priceRange.value = 700;
      if (priceLabel) priceLabel.textContent = formatPrice(700);
      if (sortSelect) sortSelect.value = "featured";
      apply();
    });
  }

  apply();
}

/* ---------- Product Detail Page ---------- */
function initProductDetailPage() {
  const wrap = document.getElementById("pd-wrap");
  if (!wrap) return;

  const params = new URLSearchParams(window.location.search);
  const product = getProductById(params.get("id")) || PRODUCTS[0];
  let qty = 1;

  document.title = `${product.name} — ShopEase`;
  const off = discountPercent(product);
  const images = [product.img, product.img2, product.img3];

  document.getElementById("pd-main-img").src = product.img;
  document.getElementById("pd-thumbs").innerHTML = images
    .map((src, i) => `<img src="${src}" class="${i === 0 ? "active" : ""}" onclick="switchPdImage(this, '${src}')" alt="${product.name} view ${i + 1}">`)
    .join("");

  document.getElementById("pd-category").textContent = product.category;
  document.getElementById("pd-name").textContent = product.name;
  document.getElementById("pd-rating").innerHTML = `<span class="stars">${starString(product.rating)}</span> ${product.rating} (${product.reviews} reviews)`;
  document.getElementById("pd-price-now").textContent = formatPrice(product.price);
  document.getElementById("pd-price-old").innerHTML = product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span><span class="price-off">${off}% OFF</span>` : "";
  document.getElementById("pd-desc").textContent = product.desc;
  document.getElementById("pd-breadcrumb-name").textContent = product.name;

  document.getElementById("pd-meta-list").innerHTML = `
    <div><span>Brand</span><span>${product.brand}</span></div>
    <div><span>SKU</span><span>${product.sku}</span></div>
    <div><span>Category</span><span>${product.category}</span></div>
    <div><span>Availability</span><span>${product.stock ? "In Stock" : "Out of Stock"}</span></div>`;

  document.getElementById("pd-features").innerHTML = product.features.map((f) => `<li>${f}</li>`).join("");
  document.getElementById("pd-spec-panel").innerHTML = `<ul>${product.features.map((f) => `<li>${f}</li>`).join("")}</ul>`;

  document.getElementById("qty-count").textContent = qty;
  document.getElementById("qty-minus").addEventListener("click", () => { if (qty > 1) qty--; document.getElementById("qty-count").textContent = qty; });
  document.getElementById("qty-plus").addEventListener("click", () => { qty++; document.getElementById("qty-count").textContent = qty; });

  document.getElementById("pd-add-cart").addEventListener("click", () => addToCart(product.id, qty));
  document.getElementById("pd-buy-now").addEventListener("click", () => { addToCart(product.id, qty); window.location.href = "checkout.html"; });

  const wishlist = getWishlist();
  const wBtn = document.getElementById("pd-wishlist");
  if (wishlist.includes(product.id)) wBtn.classList.add("active");
  wBtn.addEventListener("click", (e) => toggleWishlist(e, product.id, wBtn));

  // Related products
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  renderProductGrid("related-grid", related.length ? related : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4));

  // Tabs
  document.querySelectorAll(".pd-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".pd-tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".pd-tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });
}

function switchPdImage(el, src) {
  document.getElementById("pd-main-img").src = src;
  document.querySelectorAll("#pd-thumbs img").forEach((i) => i.classList.remove("active"));
  el.classList.add("active");
}

/* ---------- Wishlist ---------- */
function getWishlist() {
  return JSON.parse(localStorage.getItem("shopease_wishlist") || "[]");
}
function saveWishlist(list) {
  localStorage.setItem("shopease_wishlist", JSON.stringify(list));
}
function toggleWishlist(e, id, btnEl) {
  if (e) e.preventDefault();
  let list = getWishlist();
  const btn = btnEl || (e ? e.currentTarget : null);
  if (list.includes(id)) {
    list = list.filter((x) => x !== id);
    if (btn) { btn.classList.remove("active"); btn.querySelector("i") && btn.querySelector("i").classList.replace("fa-solid", "fa-regular"); }
    showToast("Removed from wishlist", "info");
  } else {
    list.push(id);
    if (btn) { btn.classList.add("active"); btn.querySelector("i") && btn.querySelector("i").classList.replace("fa-regular", "fa-solid"); }
    showToast("Added to wishlist");
  }
  saveWishlist(list);
}
