/* ==========================================================================
   LUXE VISION — Application Logic, 192-Item Catalog & LocalStorage State
   ========================================================================== */

const CATEGORIES = [
  { id: "Men's Sunglasses", label: "Men's Sunglasses", code: "MS" },
  { id: "Women's Sunglasses", label: "Women's Sunglasses", code: "WS" },
  { id: "Unisex Sunglasses", label: "Unisex Sunglasses", code: "US" },
  { id: "Optical Glasses", label: "Optical Glasses", code: "OG" },
  { id: "Sports Glasses", label: "Sports Glasses", code: "SP" },
  { id: "Luxury Glasses", label: "Luxury Glasses", code: "LX" },
  { id: "Kids Glasses", label: "Kids Glasses", code: "KD" },
  { id: "Smart Glasses", label: "Smart Glasses", code: "SM" }
];

const COUNTRIES = [
  "Italy", "Japan", "France", "USA", "Germany", "Switzerland",
  "South Korea", "UK", "Spain", "Austria", "Denmark", "Sweden",
  "Uzbekistan", "UAE", "Turkey", "China", "Australia", "Canada",
  "Brazil", "Russia", "Netherlands", "Portugal", "India", "Norway"
];

const BRANDS = [
  "Ray-Ban", "Gucci", "Prada", "Tom Ford", "Chanel", "Dior",
  "Versace", "Giorgio Armani", "Cartier", "Persol", "Oakley",
  "Gentle Monster", "Lindberg", "Silhouette", "Maui Jim", "Polaroid",
  "Tashkent Atelier"
];

const COLOR_SWATCHES = {
  "Obsidian Black": "#141416",
  "24K Gold": "#d4af37",
  "Tortoise": "#6b3e26",
  "Brushed Silver": "#c4c7ce",
  "Champagne": "#e5d3a4",
  "Ivory": "#f4f1ea",
  "Burgundy": "#6e1d2b",
  "Slate Gray": "#5d646d"
};

const PHOTO_POOL = [
  "[https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80)",
  "[https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80)",
  "[https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=900&q=80)",
  "[https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=900&q=80)",
  "[https://images.unsplash.com/photo-1556306535-0f09a537f0a3?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1556306535-0f09a537f0a3?auto=format&fit=crop&w=900&q=80)",
  "[https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=900&q=80)",
  "[https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=900&q=80)",
  "[https://images.unsplash.com/photo-1591076482161-42ce6469f630?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1591076482161-42ce6469f630?auto=format&fit=crop&w=900&q=80)",
  "[https://images.unsplash.com/photo-1614715838608-dd527c46231d?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1614715838608-dd527c46231d?auto=format&fit=crop&w=900&q=80)",
  "[https://images.unsplash.com/photo-1582142306909-195724d33c59?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1582142306909-195724d33c59?auto=format&fit=crop&w=900&q=80)",
  "[https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=900&q=80)",
  "[https://images.unsplash.com/photo-1516714819001-8ee7a13b71d7?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1516714819001-8ee7a13b71d7?auto=format&fit=crop&w=900&q=80)"
];

const MODEL_PREFIXES = [
  "Aurelia", "Belvedere", "Cortina", "Kyoto", "Montenapoleone", "Solstice",
  "Verona", "Nordic", "Sovereign", "Valen", "Mirage", "Kensington",
  "Samarkand", "Bosphorus", "Zurich", "Sevilla", "Lumina", "Vespera",
  "Atrium", "Helios", "Caspian", "Monolith", "Rialto", "Elysian"
];

const MODEL_SILHOUETTES = [
  "Aviator", "Navigator", "Cat-Eye", "Square Acetate", "Titanium Rimless",
  "Round Panto", "Shield Sport", "Geometric", "Wayfarer", "Clubmaster",
  "Oversized Couture", "Acoustic Smart"
];

/* Deterministic 192 Unique Eyewear Products (24 countries x 8 categories) */
function generateProducts() {
  const list = [];
  const colorKeys = Object.keys(COLOR_SWATCHES);
  let idCounter = 1;

  COUNTRIES.forEach((country, cIdx) => {
    CATEGORIES.forEach((catObj, catIdx) => {
      const brand = BRANDS[(cIdx * 3 + catIdx * 5) % BRANDS.length];
      const prefix = MODEL_PREFIXES[(cIdx + catIdx * 4) % MODEL_PREFIXES.length];
      const silhouette = MODEL_SILHOUETTES[(catIdx * 2 + cIdx) % MODEL_SILHOUETTES.length];
      const codeNum = 101 + ((cIdx * 17 + catIdx * 29) % 890);

      let gender = "Unisex";
      if (catObj.id === "Men's Sunglasses") gender = "Men";
      else if (catObj.id === "Women's Sunglasses") gender = "Women";
      else if (catObj.id === "Kids Glasses") gender = "Kids";
      else gender = (cIdx + catIdx) % 2 === 0 ? "Men" : "Women";

      const isLuxury = catObj.id === "Luxury Glasses" || catObj.id === "Smart Glasses";
      const basePrice = isLuxury
        ? 420 + ((cIdx * 47 + catIdx * 83) % 980)
        : 120 + ((cIdx * 29 + catIdx * 41) % 460);

      const hasDiscount = (cIdx + catIdx) % 3 !== 0;
      const discountPercent = hasDiscount ? [15, 20, 25, 30, 40, 50][(cIdx + catIdx) % 6] : 0;
      const salePrice = hasDiscount
        ? Math.round(basePrice * (1 - discountPercent / 100))
        : basePrice;

      const rating = Number((4.1 + (((cIdx * 7 + catIdx * 3) % 9) * 0.1)).toFixed(1));
      const reviews = 28 + ((cIdx * 37 + catIdx * 53) % 420);
      const popularity = 1000 - idCounter * 4 + ((cIdx * 19) % 120);
      const releaseYear = (cIdx + catIdx) % 2 === 0 ? 2026 : 2025;

      const stockStatus =
        idCounter % 19 === 0 ? "Out of Stock" : idCounter % 7 === 0 ? "Low Stock" : "In Stock";

      const colors = [
        colorKeys[(cIdx + catIdx) % colorKeys.length],
        colorKeys[(cIdx + catIdx + 2) % colorKeys.length],
        colorKeys[(cIdx + catIdx + 5) % colorKeys.length]
      ];

      list.push({
        id: `LV-${String(idCounter).padStart(3, "0")}`,
        name: `${prefix} ${silhouette} ${codeNum}`,
        brand,
        country,
        category: catObj.id,
        gender,
        price: basePrice,
        salePrice,
        discountPercent,
        rating,
        reviews,
        popularity,
        releaseYear,
        stockStatus,
        colors,
        image: PHOTO_POOL[(idCounter - 1) % PHOTO_POOL.length],
        lensSpec: isLuxury
          ? "ZEISS / Polarized UV400 + Anti-Reflective Gold Coating"
          : "UV400 Optical Grade + Scratch-Resistant Hard Coat",
        frameMaterial:
          catObj.id === "Optical Glasses" || catObj.id === "Smart Glasses"
            ? "Japanese Beta-Titanium & Italian Acetate"
            : "Hand-Polished Acetate & Stainless Alloy",
        description: `Crafted in ${country} for ${brand}, the ${prefix} ${silhouette} ${codeNum} pairs balanced ergonomics with ${catObj.id.toLowerCase()} precision and all-day comfort.`
      });

      idCounter++;
    });
  });

  return list;
}

const PRODUCTS = generateProducts();

/* ==========================================================================
   Persistent State (LocalStorage)
   ========================================================================== */

const STORAGE_KEYS = {
  CART: "luxe_vision_cart_v1",
  WISHLIST: "luxe_vision_wishlist_v1",
  THEME: "luxe_vision_theme_v1",
  USER: "luxe_vision_user_v1",
  ORDERS: "luxe_vision_orders_v1"
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

const state = {
  cart: loadJSON(STORAGE_KEYS.CART, []),
  wishlist: loadJSON(STORAGE_KEYS.WISHLIST, []),
  theme: localStorage.getItem(STORAGE_KEYS.THEME) || "dark",
  user: loadJSON(STORAGE_KEYS.USER, null),
  orders: loadJSON(STORAGE_KEYS.ORDERS, []),
  promoCode: "",
  activeView: "home",
  selectedProductId: null,
  previousView: "catalog",
  featuredTab: "popular",
  carouselIndex: 0,
  carouselTimer: null,
  currentPage: 1,
  pageSize: 16,
  filters: {
    search: "",
    category: "ALL",
    gender: "ALL",
    brand: "ALL",
    country: "ALL",
    maxPrice: 1500,
    minRating: 0,
    saleOnly: false,
    inStockOnly: false,
    sort: "popular"
  }
};

/* ==========================================================================
   DOM Helpers & Toast
   ========================================================================== */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function showToast(message) {
  const container = $("#toastContainer");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    setTimeout(() => toast.remove(), 220);
  }, 2600);
}

function formatUSD(amount) {
  return `$${Number(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

function renderStars(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(Math.max(0, 5 - full));
}

/* ==========================================================================
   Theme Management
   ========================================================================== */

function applyTheme(theme) {
  state.theme = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", state.theme);
  localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
}

/* ==========================================================================
   Navigation & Routing
   ========================================================================== */

function navigateTo(viewName, options = {}) {
  state.activeView = viewName;
  $$(".page-view").forEach((el) => el.classList.remove("active"));
  const target = $(`#view-${viewName}`);
  if (target) target.classList.add("active");

  $$(".nav-link").forEach((link) => {
    const navTarget = link.getAttribute("data-nav");
    const genderTarget = link.getAttribute("data-gender");
    const isActive =
      (navTarget && navTarget === viewName && !options.gender) ||
      (genderTarget && options.gender === genderTarget && viewName === "catalog");
    link.classList.toggle("active", Boolean(isActive));
  });

  $("#navLinks")?.classList.remove("open");

  if (viewName === "catalog") {
    renderCatalog();
  } else if (viewName === "details" && state.selectedProductId) {
    renderProductDetails(state.selectedProductId);
  } else if (viewName === "cart") {
    renderCartView();
  } else if (viewName === "wishlist") {
    renderWishlistView();
  } else if (viewName === "profile") {
    renderProfileView();
  }

  if (options.scrollToId) {
    setTimeout(() => {
      document.getElementById(options.scrollToId)?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function openProductDetails(productId) {
  state.previousView = state.activeView === "details" ? "catalog" : state.activeView;
  state.selectedProductId = productId;
  navigateTo("details");
}

/* ==========================================================================
   Badges & Counters
   ========================================================================== */

function updateBadges() {
  const totalCartItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const cartEl = $("#cartCount");
  const wishEl = $("#wishlistCount");
  const authLabel = $("#authBtnLabel");

  if (cartEl) cartEl.textContent = totalCartItems;
  if (wishEl) wishEl.textContent = state.wishlist.length;
  if (authLabel) {
    authLabel.textContent = state.user ? state.user.fullName.split(" ")[0] : "Login / Register";
  }
}

/* ==========================================================================
   Cart & Wishlist Actions
   ========================================================================== */

function addToCart(productId, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  if (product.stockStatus === "Out of Stock") {
    showToast(`${product.name} is currently out of stock.`);
    return;
  }

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id: productId, qty });
  }

  saveJSON(STORAGE_KEYS.CART, state.cart);
  updateBadges();
  showToast(`Added "${product.name}" to shopping cart.`);
  if (state.activeView === "cart") renderCartView();
}

function updateCartQty(productId, delta) {
  const item = state.cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.id !== productId);
  }
  saveJSON(STORAGE_KEYS.CART, state.cart);
  updateBadges();
  renderCartView();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((i) => i.id !== productId);
  saveJSON(STORAGE_KEYS.CART, state.cart);
  updateBadges();
  renderCartView();
  showToast("Removed item from cart.");
}

function toggleWishlist(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const idx = state.wishlist.indexOf(productId);
  if (idx > -1) {
    state.wishlist.splice(idx, 1);
    showToast(`Removed "${product.name}" from wishlist.`);
  } else {
    state.wishlist.push(productId);
    showToast(`Saved "${product.name}" to wishlist.`);
  }

  saveJSON(STORAGE_KEYS.WISHLIST, state.wishlist);
  updateBadges();

  if (state.activeView === "home") renderFeaturedProducts();
  if (state.activeView === "catalog") renderCatalog();
  if (state.activeView === "details") renderProductDetails(productId);
  if (state.activeView === "wishlist") renderWishlistView();
}

/* ==========================================================================
   Product Card Template
   ========================================================================== */

function createProductCard(product) {
  const isWishlisted = state.wishlist.includes(product.id);
  const stockClass =
    product.stockStatus === "In Stock"
      ? "stock-in"
      : product.stockStatus === "Low Stock"
      ? "stock-low"
      : "stock-out";

  const swatchesHtml = product.colors
    .map((c) => {
      const hex = COLOR_SWATCHES[c] || "#888";
      return `<span class="color-dot" style="background:${hex}" title="${c}"></span>`;
    })
    .join("");

  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-media">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        ${product.discountPercent > 0 ? `<span class="sale-badge">-${product.discountPercent}%</span>` : ""}
        <button
          type="button"
          class="wishlist-float-btn ${isWishlisted ? "active" : ""}"
          data-wishlist-id="${product.id}"
          title="${isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}"
          aria-label="Toggle Wishlist"
        >
          ${isWishlisted ? "♥" : "♡"}
        </button>
      </div>
      <div class="product-body">
        <div class="product-meta-top">
          <span class="product-brand">${product.brand}</span>
          <span>${product.country}</span>
        </div>
        <h3 class="product-title" data-details-id="${product.id}">${product.name}</h3>
        <p class="product-sub">${product.category} • ${product.gender}</p>
        <div class="product-colors" title="Available Colors">${swatchesHtml}</div>
        <div class="product-rating-stock">
          <span class="rating-text">${renderStars(product.rating)} ${product.rating} (${product.reviews})</span>
          <span class="${stockClass}">${product.stockStatus}</span>
        </div>
        <div class="product-price-row">
          <span class="price-current">${formatUSD(product.salePrice)}</span>
          ${product.discountPercent > 0 ? `<span class="price-old">${formatUSD(product.price)}</span>` : ""}
        </div>
        <div class="product-actions">
          <button type="button" class="btn-gold-sm" data-add-cart="${product.id}">Add to Cart</button>
          <button type="button" class="btn-outline-gold" data-details-id="${product.id}">View Details</button>
        </div>
      </div>
    </article>
  `;
}

/* ==========================================================================
   Hero Carousel
   ========================================================================== */

function goToSlide(index) {
  const slides = $$("#carouselTrack .carousel-slide");
  const dots = $$("#carouselDots .dot");
  if (!slides.length) return;

  state.carouselIndex = ((index % slides.length) + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle("active", i === state.carouselIndex));
  dots.forEach((d, i) => d.classList.toggle("active", i === state.carouselIndex));
}

function startCarouselAutoplay() {
  stopCarouselAutoplay();
  state.carouselTimer = setInterval(() => {
    goToSlide(state.carouselIndex + 1);
  }, 5500);
}

function stopCarouselAutoplay() {
  if (state.carouselTimer) clearInterval(state.carouselTimer);
}

/* ==========================================================================
   Filtering, Sorting & Catalog Rendering
   ========================================================================== */

function populateFilterOptions() {
  const catSelect = $("#filterCategory");
  const brandSelect = $("#filterBrand");
  const countrySelect = $("#filterCountry");
  const catGrid = $("#categoryGrid");
  const brandChips = $("#brandsChipsGrid");
  const countryChips = $("#countriesChipsGrid");
  const footerCats = $("#footerCategoriesList");

  if (catSelect) {
    CATEGORIES.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = c.label;
      catSelect.appendChild(opt);
    });
  }

  if (brandSelect) {
    BRANDS.forEach((b) => {
      const opt = document.createElement("option");
      opt.value = b;
      opt.textContent = b;
      brandSelect.appendChild(opt);
    });
  }

  if (countrySelect) {
    COUNTRIES.forEach((cnt) => {
      const opt = document.createElement("option");
      opt.value = cnt;
      opt.textContent = cnt;
      countrySelect.appendChild(opt);
    });
  }

  if (catGrid) {
    catGrid.innerHTML = CATEGORIES.map((c) => {
      const count = PRODUCTS.filter((p) => p.category === c.id).length;
      return `
        <button type="button" class="category-card" data-jump-category="${c.id}">
          <div class="category-icon">${c.code}</div>
          <div>
            <h3>${c.label}</h3>
            <span>${count} models available</span>
          </div>
        </button>
      `;
    }).join("");
  }

  if (brandChips) {
    brandChips.innerHTML = BRANDS.map(
      (b) => `<button type="button" class="chip-btn" data-jump-brand="${b}">${b}</button>`
    ).join("");
  }

  if (countryChips) {
    countryChips.innerHTML = COUNTRIES.map(
      (cnt) => `<button type="button" class="chip-btn" data-jump-country="${cnt}">${cnt}</button>`
    ).join("");
  }

  if (footerCats) {
    footerCats.innerHTML = CATEGORIES.slice(0, 6)
      .map((c) => `<li><a href="#catalog" data-jump-category="${c.id}">${c.label}</a></li>`)
      .join("");
  }
}

function syncFilterInputsFromState() {
  const f = state.filters;
  if ($("#filterSearch")) $("#filterSearch").value = f.search;
  if ($("#filterCategory")) $("#filterCategory").value = f.category;
  if ($("#filterGender")) $("#filterGender").value = f.gender;
  if ($("#filterBrand")) $("#filterBrand").value = f.brand;
  if ($("#filterCountry")) $("#filterCountry").value = f.country;
  if ($("#filterMaxPrice")) $("#filterMaxPrice").value = f.maxPrice;
  if ($("#maxPriceValue")) $("#maxPriceValue").textContent = `$${Number(f.maxPrice).toLocaleString("en-US")}`;
  if ($("#filterMinRating")) $("#filterMinRating").value = String(f.minRating);
  if ($("#filterSaleOnly")) $("#filterSaleOnly").checked = f.saleOnly;
  if ($("#filterInStockOnly")) $("#filterInStockOnly").checked = f.inStockOnly;
  if ($("#sortSelect")) $("#sortSelect").value = f.sort;
}

function getFilteredProducts() {
  const f = state.filters;
  const q = f.search.trim().toLowerCase();

  let filtered = PRODUCTS.filter((p) => {
    if (q) {
      const hay = `${p.name} ${p.brand} ${p.country} ${p.category} ${p.gender}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (f.category !== "ALL" && p.category !== f.category) return false;
    if (f.gender !== "ALL" && p.gender !== f.gender) return false;
    if (f.brand !== "ALL" && p.brand !== f.brand) return false;
    if (f.country !== "ALL" && p.country !== f.country) return false;
    if (p.salePrice > Number(f.maxPrice)) return false;
    if (p.rating < Number(f.minRating)) return false;
    if (f.saleOnly && p.discountPercent <= 0) return false;
    if (f.inStockOnly && p.stockStatus === "Out of Stock") return false;
    return true;
  });

  switch (f.sort) {
    case "price-asc":
      filtered.sort((a, b) => a.salePrice - b.salePrice);
      break;
    case "price-desc":
      filtered.sort((a, b) => b.salePrice - a.salePrice);
      break;
    case "newest":
      filtered.sort((a, b) => b.releaseYear - a.releaseYear || b.popularity - a.popularity);
      break;
    case "rating-desc":
      filtered.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      break;
    default:
      filtered.sort((a, b) => b.popularity - a.popularity);
      break;
  }

  return filtered;
}

function renderActiveFilterTags() {
  const bar = $("#activeFiltersBar");
  if (!bar) return;
  const f = state.filters;
  const tags = [];

  if (f.search) tags.push({ key: "search", label: `Search: "${f.search}"` });
  if (f.category !== "ALL") tags.push({ key: "category", label: `Category: ${f.category}` });
  if (f.gender !== "ALL") tags.push({ key: "gender", label: `Gender: ${f.gender}` });
  if (f.brand !== "ALL") tags.push({ key: "brand", label: `Brand: ${f.brand}` });
  if (f.country !== "ALL") tags.push({ key: "country", label: `Country: ${f.country}` });
  if (Number(f.maxPrice) < 1500) tags.push({ key: "maxPrice", label: `Max: $${f.maxPrice}` });
  if (Number(f.minRating) > 0) tags.push({ key: "minRating", label: `Rating: ${f.minRating}+` });
  if (f.saleOnly) tags.push({ key: "saleOnly", label: "Sale Only" });
  if (f.inStockOnly) tags.push({ key: "inStockOnly", label: "In Stock Only" });

  bar.innerHTML = tags
    .map(
      (t) =>
        `<button type="button" class="active-filter-tag" data-clear-filter="${t.key}">${t.label} &times;</button>`
    )
    .join("");
}

function renderCatalog() {
  syncFilterInputsFromState();
  renderActiveFilterTags();

  const headingEl = $("#catalogHeading");
  if (headingEl) {
    if (state.filters.gender !== "ALL") {
      headingEl.textContent = `${state.filters.gender}'s Eyewear`;
    } else if (state.filters.category !== "ALL") {
      headingEl.textContent = state.filters.category;
    } else if (state.filters.brand !== "ALL") {
      headingEl.textContent = `${state.filters.brand} Collection`;
    } else if (state.filters.country !== "ALL") {
      headingEl.textContent = `Eyewear Made in ${state.filters.country}`;
    } else {
      headingEl.textContent = "All Eyewear Collection";
    }
  }

  const list = getFilteredProducts();
  const totalPages = Math.max(1, Math.ceil(list.length / state.pageSize));
  if (state.currentPage > totalPages) state.currentPage = 1;

  const start = (state.currentPage - 1) * state.pageSize;
  const pageItems = list.slice(start, start + state.pageSize);

  const countEl = $("#catalogResultsCount");
  if (countEl) {
    countEl.textContent = `Showing ${pageItems.length} of ${list.length} matching models (Total catalog: ${PRODUCTS.length})`;
  }

  const grid = $("#catalogProductsGrid");
  if (grid) {
    if (!pageItems.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>No Matching Eyewear Found</h3>
          <p>Try adjusting your search keyword, price range, or reset active filters.</p>
          <button type="button" class="btn-gold" id="emptyResetBtn">Reset All Filters</button>
        </div>
      `;
    } else {
      grid.innerHTML = pageItems.map(createProductCard).join("");
    }
  }

  const pagBar = $("#paginationBar");
  if (pagBar) {
    if (totalPages <= 1) {
      pagBar.innerHTML = "";
    } else {
      let html = "";
      for (let i = 1; i <= totalPages; i++) {
        html += `<button type="button" class="page-btn ${i === state.currentPage ? "active" : ""}" data-page="${i}">${i}</button>`;
      }
      pagBar.innerHTML = html;
    }
  }
}

function renderFeaturedProducts() {
  const grid = $("#featuredProductsGrid");
  if (!grid) return;

  let items = [...PRODUCTS];
  if (state.featuredTab === "newest") {
    items = items.filter((p) => p.releaseYear === 2026).sort((a, b) => b.popularity - a.popularity);
  } else if (state.featuredTab === "sale") {
    items = items.filter((p) => p.discountPercent > 0).sort((a, b) => b.discountPercent - a.discountPercent);
  } else {
    items = items.sort((a, b) => b.popularity - a.popularity);
  }

  grid.innerHTML = items.slice(0, 8).map(createProductCard).join("");
}

/* ==========================================================================
   Product Details View
   ========================================================================== */

function renderProductDetails(productId) {
  const container = $("#productDetailsContainer");
  const relatedGrid = $("#relatedProductsGrid");
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!container || !product) return;

  const isWishlisted = state.wishlist.includes(product.id);
  const colorsText = product.colors.join(", ");

  container.innerHTML = `
    <div class="details-image-box">
      <img src="${product.image}" alt="${product.name}" />
    </div>
    <div class="details-info">
      <span class="section-tag">${product.brand} • ${product.country}</span>
      <h1>${product.name}</h1>
      <p class="rating-text">${renderStars(product.rating)} ${product.rating} / 5.0 (${product.reviews} verified reviews)</p>

      <div class="product-price-row" style="margin: 16px 0;">
        <span class="price-current" style="font-size: 1.65rem;">${formatUSD(product.salePrice)}</span>
        ${product.discountPercent > 0 ? `<span class="price-old" style="font-size: 1.05rem;">${formatUSD(product.price)}</span>` : ""}
        ${product.discountPercent > 0 ? `<span class="sale-badge" style="position:static;">Save ${product.discountPercent}%</span>` : ""}
      </div>

      <p style="color: var(--text-secondary);">${product.description}</p>

      <div class="details-specs">
        <div><span>Category</span><strong>${product.category}</strong></div>
        <div><span>Gender</span><strong>${product.gender}</strong></div>
        <div><span>Availability</span><strong>${product.stockStatus}</strong></div>
        <div><span>Release</span><strong>${product.releaseYear} Edition</strong></div>
        <div><span>Frame</span><strong>${product.frameMaterial}</strong></div>
        <div><span>Lenses</span><strong>${product.lensSpec}</strong></div>
        <div style="grid-column: 1 / -1;"><span>Available Finishes</span><strong>${colorsText}</strong></div>
      </div>

      <div class="details-actions">
        <button type="button" class="btn-gold" data-add-cart="${product.id}">Add to Shopping Cart</button>
        <button type="button" class="btn-outline-gold" data-wishlist-id="${product.id}">
          ${isWishlisted ? "♥ Saved in Wishlist" : "♡ Add to Wishlist"}
        </button>
      </div>
    </div>
  `;

  if (relatedGrid) {
    const related = PRODUCTS.filter(
      (p) => p.id !== product.id && (p.category === product.category || p.brand === product.brand)
    ).slice(0, 4);
    relatedGrid.innerHTML = related.map(createProductCard).join("");
  }
}

/* ==========================================================================
   Shopping Cart View & Checkout
   ========================================================================== */

function computeCartTotals() {
  let retailSubtotal = 0;
  let saleSubtotal = 0;

  state.cart.forEach((item) => {
    const p = PRODUCTS.find((prod) => prod.id === item.id);
    if (p) {
      retailSubtotal += p.price * item.qty;
      saleSubtotal += p.salePrice * item.qty;
    }
  });

  const itemMarkdown = Math.max(0, retailSubtotal - saleSubtotal);
  const promoDiscount = state.promoCode === "LUXE20" ? saleSubtotal * 0.2 : 0;
  const finalTotal = Math.max(0, saleSubtotal - promoDiscount);

  return {
    retailSubtotal,
    saleSubtotal,
    itemMarkdown,
    promoDiscount,
    finalTotal
  };
}

function renderCartView() {
  const container = $("#cartContainer");
  if (!container) return;

  if (!state.cart.length) {
    container.style.gridTemplateColumns = "1fr";
    container.innerHTML = `
      <div class="empty-state">
        <h3>Your Shopping Cart is Empty</h3>
        <p>Explore our 192 sunglasses, optical glasses, and smart frames to add pieces to your bag.</p>
        <button type="button" class="btn-gold" id="emptyCartShopBtn">Browse Collection</button>
      </div>
    `;
    return;
  }

  container.style.gridTemplateColumns = "";
  const totals = computeCartTotals();

  const rowsHtml = state.cart
    .map((item) => {
      const p = PRODUCTS.find((prod) => prod.id === item.id);
      if (!p) return "";
      return `
        <div class="cart-item-row">
          <img src="${p.image}" alt="${p.name}" />
          <div>
            <span class="product-brand">${p.brand} • ${p.country}</span>
            <h4 style="font-size: 1.25rem; margin: 2px 0;">${p.name}</h4>
            <p style="font-size: 0.85rem; color: var(--text-secondary);">Unit: ${formatUSD(p.salePrice)} • Subtotal: ${formatUSD(p.salePrice * item.qty)}</p>
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-qty-dec="${p.id}" aria-label="Decrease quantity">−</button>
              <span style="min-width: 22px; text-align: center; font-weight: 700;">${item.qty}</span>
              <button type="button" class="qty-btn" data-qty-inc="${p.id}" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <button type="button" class="btn-ghost-sm cart-item-remove" data-remove-cart="${p.id}">Remove</button>
        </div>
      `;
    })
    .join("");

  container.innerHTML = `
    <div class="cart-items-box">
      <h3 style="font-size: 1.5rem; margin-bottom: 8px;">Bag Items (${state.cart.reduce((s, i) => s + i.qty, 0)})</h3>
      ${rowsHtml}
    </div>

    <div class="cart-summary-box">
      <h3 style="font-size: 1.5rem; margin-bottom: 16px;">Order Summary</h3>
      <div class="summary-line">
        <span>Original Retail Subtotal</span>
        <span>${formatUSD(totals.retailSubtotal)}</span>
      </div>
      <div class="summary-line">
        <span>Frame Sale Savings</span>
        <span style="color: #2ecc71;">−${formatUSD(totals.itemMarkdown)}</span>
      </div>
      <div class="summary-line">
        <span>Current Subtotal</span>
        <span>${formatUSD(totals.saleSubtotal)}</span>
      </div>
      ${
        totals.promoDiscount > 0
          ? `<div class="summary-line"><span>Promo (LUXE20 -20%)</span><span style="color: var(--gold);">−${formatUSD(totals.promoDiscount)}</span></div>`
          : ""
      }
      <div class="promo-row">
        <input
          type="text"
          id="promoCodeInput"
          class="form-input"
          placeholder="Promo code (try LUXE20)"
          value="${state.promoCode}"
        />
        <button type="button" class="btn-outline-gold" id="applyPromoBtn">Apply</button>
      </div>
      <div class="summary-line total">
        <span>Estimated Total</span>
        <span>${formatUSD(totals.finalTotal)}</span>
      </div>
      <button type="button" class="btn-gold full-width" id="checkoutBtn" style="margin-top: 10px;">
        Proceed to Checkout
      </button>
    </div>
  `;
}

function handleCheckout() {
  if (!state.cart.length) return;
  const totals = computeCartTotals();
  const order = {
    id: `ORD-${Date.now().toString().slice(-6)}`,
    date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
    itemsCount: state.cart.reduce((s, i) => s + i.qty, 0),
    total: totals.finalTotal,
    status: "Confirmed"
  };

  state.orders.unshift(order);
  saveJSON(STORAGE_KEYS.ORDERS, state.orders);

  state.cart = [];
  state.promoCode = "";
  saveJSON(STORAGE_KEYS.CART, state.cart);
  updateBadges();

  showToast(`Order ${order.id} confirmed! Total: ${formatUSD(order.total)}`);
  renderCartView();
}

/* ==========================================================================
   Wishlist View
   ========================================================================== */

function renderWishlistView() {
  const container = $("#wishlistContainer");
  if (!container) return;

  const items = PRODUCTS.filter((p) => state.wishlist.includes(p.id));
  if (!items.length) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Your Wishlist is Empty</h3>
        <p>Tap the heart icon on any frame to save it for later comparison.</p>
        <button type="button" class="btn-gold" id="emptyWishShopBtn">Explore Eyewear</button>
      </div>
    `;
    return;
  }

  container.innerHTML = `<div class="products-grid">${items.map(createProductCard).join("")}</div>`;
}

/* ==========================================================================
   Authentication (Login / Register / Logout) & Profile View
   ========================================================================== */

function openAuthModal(defaultTab = "login") {
  const modal = $("#authModal");
  if (!modal) return;
  switchAuthTab(defaultTab);
  modal.classList.add("open");
}

function closeAuthModal() {
  $("#authModal")?.classList.remove("open");
  $$(".error-msg").forEach((el) => (el.textContent = ""));
}

function switchAuthTab(tab) {
  const isLogin = tab === "login";
  $("#tabLoginBtn")?.classList.toggle("active", isLogin);
  $("#tabRegisterBtn")?.classList.toggle("active", !isLogin);
  $("#loginForm")?.classList.toggle("active", isLogin);
  $("#registerForm")?.classList.toggle("active", !isLogin);
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const email = $("#loginEmail").value.trim();
  const password = $("#loginPassword").value;
  let valid = true;

  $("#loginEmailError").textContent = "";
  $("#loginPasswordError").textContent = "";

  if (!email || !validateEmail(email)) {
    $("#loginEmailError").textContent = "Please enter a valid email address.";
    valid = false;
  }
  if (!password || password.length < 6) {
    $("#loginPasswordError").textContent = "Password must be at least 6 characters.";
    valid = false;
  }
  if (!valid) return;

  const derivedName = email
    .split("@")[0]
    .replace(/[._-]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  state.user = {
    fullName: state.user && state.user.email === email ? state.user.fullName : derivedName,
    email,
    phone: state.user && state.user.email === email ? state.user.phone : "+998 90 000 00 00"
  };

  if ($("#rememberMeCheck")?.checked) {
    saveJSON(STORAGE_KEYS.USER, state.user);
  }

  updateBadges();
  closeAuthModal();
  showToast(`Signed in as ${state.user.fullName}.`);
  if (state.activeView === "profile") renderProfileView();
}

function handleRegisterSubmit(e) {
  e.preventDefault();
  const fullName = $("#regFullName").value.trim();
  const email = $("#regEmail").value.trim();
  const phone = $("#regPhone").value.trim();
  const password = $("#regPassword").value;
  const confirm = $("#regConfirmPassword").value;
  let valid = true;

  $("#regFullNameError").textContent = "";
  $("#regEmailError").textContent = "";
  $("#regPhoneError").textContent = "";
  $("#regPasswordError").textContent = "";
  $("#regConfirmPasswordError").textContent = "";

  if (fullName.length < 2) {
    $("#regFullNameError").textContent = "Full name is required.";
    valid = false;
  }
  if (!email || !validateEmail(email)) {
    $("#regEmailError").textContent = "Please enter a valid email address.";
    valid = false;
  }
  if (phone.length < 7) {
    $("#regPhoneError").textContent = "Please enter a valid phone number.";
    valid = false;
  }
  if (password.length < 6) {
    $("#regPasswordError").textContent = "Password must be at least 6 characters.";
    valid = false;
  }
  if (confirm !== password) {
    $("#regConfirmPasswordError").textContent = "Passwords do not match.";
    valid = false;
  }
  if (!valid) return;

  state.user = { fullName, email, phone };
  saveJSON(STORAGE_KEYS.USER, state.user);
  updateBadges();
  closeAuthModal();
  showToast(`Welcome to LUXE VISION, ${fullName}!`);
  navigateTo("profile");
}

function logoutUser() {
  state.user = null;
  localStorage.removeItem(STORAGE_KEYS.USER);
  updateBadges();
  showToast("You have signed out.");
  navigateTo("home");
}

function renderProfileView() {
  const container = $("#profileContainer");
  if (!container) return;

  if (!state.user) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Not Signed In</h3>
        <p>Sign in or register an account to manage your client profile and review past orders.</p>
        <button type="button" class="btn-gold" id="profileOpenAuthBtn">Login / Register</button>
      </div>
    `;
    return;
  }

  const ordersHtml = state.orders.length
    ? state.orders
        .map(
          (o) => `
          <div class="cart-item-row" style="grid-template-columns: 1fr auto;">
            <div>
              <strong>Order #${o.id}</strong> • <span style="color: var(--text-secondary);">${o.date}</span>
              <p style="font-size: 0.85rem; color: var(--text-muted);">${o.itemsCount} item(s) • Status: ${o.status}</p>
            </div>
            <strong style="color: var(--gold);">${formatUSD(o.total)}</strong>
          </div>
        `
        )
        .join("")
    : `<p style="color: var(--text-secondary);">No orders placed yet.</p>`;

  container.innerHTML = `
    <div class="cart-layout">
      <div class="profile-card">
        <span class="section-tag">Account Details</span>
        <h3 style="font-size: 1.8rem; margin-bottom: 14px;">${state.user.fullName}</h3>
        <p style="margin-bottom: 8px;"><strong>Email:</strong> ${state.user.email}</p>
        <p style="margin-bottom: 8px;"><strong>Phone:</strong> ${state.user.phone}</p>
        <p style="margin-bottom: 20px;"><strong>Saved Wishlist Items:</strong> ${state.wishlist.length}</p>
        <button type="button" class="btn-outline-gold" id="logoutBtn">Sign Out</button>
      </div>
      <div class="profile-card">
        <span class="section-tag">Purchase History</span>
        <h3 style="font-size: 1.8rem; margin-bottom: 14px;">Recent Orders (${state.orders.length})</h3>
        ${ordersHtml}
      </div>
    </div>
  `;
}

/* ==========================================================================
   Global Event Listeners
   ========================================================================== */

function bindEvents() {
  // Theme toggle
  $("#themeToggleBtn")?.addEventListener("click", () => {
    const next = state.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    showToast(`Switched to ${next === "dark" ? "Dark" : "Light"} Mode`);
  });

  // Mobile menu toggle
  $("#mobileMenuToggle")?.addEventListener("click", () => {
    $("#navLinks")?.classList.toggle("open");
  });

  // Search drawer toggle
  $("#openSearchBtn")?.addEventListener("click", () => {
    const drawer = $("#searchDrawer");
    drawer?.classList.toggle("open");
    if (drawer?.classList.contains("open")) {
      setTimeout(() => $("#quickSearchInput")?.focus(), 60);
    }
  });

  $("#closeSearchBtn")?.addEventListener("click", () => {
    $("#searchDrawer")?.classList.remove("open");
  });

  $("#quickSearchInput")?.addEventListener("input", (e) => {
    state.filters.search = e.target.value;
    state.currentPage = 1;
    if (state.activeView !== "catalog") {
      navigateTo("catalog");
    } else {
      renderCatalog();
    }
  });

  $("#clearQuickSearchBtn")?.addEventListener("click", () => {
    if ($("#quickSearchInput")) $("#quickSearchInput").value = "";
    state.filters.search = "";
    state.currentPage = 1;
    renderCatalog();
  });

  // Navbar & Delegated Navigation
  document.addEventListener("click", (e) => {
    const navEl = e.target.closest("[data-nav]");
    if (navEl) {
      e.preventDefault();
      navigateTo(navEl.getAttribute("data-nav"));
      return;
    }

    const genderEl = e.target.closest("[data-gender]");
    if (genderEl) {
      e.preventDefault();
      const gender = genderEl.getAttribute("data-gender");
      state.filters.gender = gender;
      state.filters.category = "ALL";
      state.currentPage = 1;
      navigateTo("catalog", { gender });
      return;
    }

    const catJump = e.target.closest("[data-jump-category]");
    if (catJump) {
      e.preventDefault();
      state.filters.category = catJump.getAttribute("data-jump-category");
      state.filters.gender = "ALL";
      state.currentPage = 1;
      navigateTo("catalog");
      return;
    }

    const brandJump = e.target.closest("[data-jump-brand]");
    if (brandJump) {
      e.preventDefault();
      state.filters.brand = brandJump.getAttribute("data-jump-brand");
      state.currentPage = 1;
      navigateTo("catalog");
      return;
    }

    const countryJump = e.target.closest("[data-jump-country]");
    if (countryJump) {
      e.preventDefault();
      state.filters.country = countryJump.getAttribute("data-jump-country");
      state.currentPage = 1;
      navigateTo("catalog");
      return;
    }

    const heroAct = e.target.closest("[data-hero-action]");
    if (heroAct) {
      const action = heroAct.getAttribute("data-hero-action");
      state.filters = {
        ...state.filters,
        category: "ALL",
        brand: "ALL",
        country: "ALL",
        saleOnly: false,
        sort: "popular"
      };
      if (action === "luxury") state.filters.category = "Luxury Glasses";
      else if (action === "optical") state.filters.category = "Optical Glasses";
      else if (action === "sports") state.filters.category = "Sports Glasses";
      else if (action === "smart") state.filters.category = "Smart Glasses";
      else if (action === "sale") state.filters.saleOnly = true;
      else if (action === "italy") state.filters.country = "Italy";
      else if (action === "newest") state.filters.sort = "newest";
      state.currentPage = 1;
      navigateTo("catalog");
      return;
    }

    const addCartBtn = e.target.closest("[data-add-cart]");
    if (addCartBtn) {
      addToCart(addCartBtn.getAttribute("data-add-cart"), 1);
      return;
    }

    const wishBtn = e.target.closest("[data-wishlist-id]");
    if (wishBtn) {
      toggleWishlist(wishBtn.getAttribute("data-wishlist-id"));
      return;
    }

    const detailsBtn = e.target.closest("[data-details-id]");
    if (detailsBtn) {
      openProductDetails(detailsBtn.getAttribute("data-details-id"));
      return;
    }

    const pageBtn = e.target.closest("[data-page]");
    if (pageBtn) {
      state.currentPage = Number(pageBtn.getAttribute("data-page"));
      renderCatalog();
      window.scrollTo({ top: 140, behavior: "smooth" });
      return;
    }

    const clearTag = e.target.closest("[data-clear-filter]");
    if (clearTag) {
      const key = clearTag.getAttribute("data-clear-filter");
      if (key === "search") state.filters.search = "";
      else if (key === "category") state.filters.category = "ALL";
      else if (key === "gender") state.filters.gender = "ALL";
      else if (key === "brand") state.filters.brand = "ALL";
      else if (key === "country") state.filters.country = "ALL";
      else if (key === "maxPrice") state.filters.maxPrice = 1500;
      else if (key === "minRating") state.filters.minRating = 0;
      else if (key === "saleOnly") state.filters.saleOnly = false;
      else if (key === "inStockOnly") state.filters.inStockOnly = false;
      state.currentPage = 1;
      renderCatalog();
      return;
    }

    // Cart item controls
    const incBtn = e.target.closest("[data-qty-inc]");
    if (incBtn) return updateCartQty(incBtn.getAttribute("data-qty-inc"), 1);

    const decBtn = e.target.closest("[data-qty-dec]");
    if (decBtn) return updateCartQty(decBtn.getAttribute("data-qty-dec"), -1);

    const remBtn = e.target.closest("[data-remove-cart]");
    if (remBtn) return removeFromCart(remBtn.getAttribute("data-remove-cart"));

    if (e.target.id === "applyPromoBtn") {
      const code = ($("#promoCodeInput")?.value || "").trim().toUpperCase();
      if (code === "LUXE20") {
        state.promoCode = "LUXE20";
        showToast("Promo code LUXE20 applied! Extra 20% off.");
      } else {
        state.promoCode = "";
        showToast("Invalid promo code. Try LUXE20 for 20% off.");
      }
      renderCartView();
    }

    if (e.target.id === "checkoutBtn") handleCheckout();
    if (e.target.id === "emptyCartShopBtn" || e.target.id === "emptyWishShopBtn") navigateTo("catalog");
    if (e.target.id === "profileOpenAuthBtn") openAuthModal("login");
    if (e.target.id === "logoutBtn") logoutUser();
    if (e.target.id === "emptyResetBtn") {
      $("#resetFiltersBtn")?.click();
    }

    if (e.target.closest("[data-scroll-faq]")) {
      e.preventDefault();
      navigateTo("home", { scrollToId: "faq" });
    }
  });

  // Carousel controls
  $("#prevSlideBtn")?.addEventListener("click", () => {
    goToSlide(state.carouselIndex - 1);
    startCarouselAutoplay();
  });

  $("#nextSlideBtn")?.addEventListener("click", () => {
    goToSlide(state.carouselIndex + 1);
    startCarouselAutoplay();
  });

  $$("#carouselDots .dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSlide(Number(dot.getAttribute("data-slide")));
      startCarouselAutoplay();
    });
  });

  // Featured tabs on Home
  $$("[data-featured-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$("[data-featured-tab]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.featuredTab = btn.getAttribute("data-featured-tab");
      renderFeaturedProducts();
    });
  });

  $("#viewAllFromCatBtn")?.addEventListener("click", () => navigateTo("catalog"));
  $("#jumpToFullCatalogBtn")?.addEventListener("click", () => navigateTo("catalog"));
  $("#aboutExploreBtn")?.addEventListener("click", () => navigateTo("catalog"));
  $("#backFromDetailsBtn")?.addEventListener("click", () => navigateTo(state.previousView || "catalog"));

  // Filter inputs
  $("#filterSearch")?.addEventListener("input", (e) => {
    state.filters.search = e.target.value;
    state.currentPage = 1;
    renderCatalog();
  });

  $("#filterCategory")?.addEventListener("change", (e) => {
    state.filters.category = e.target.value;
    state.currentPage = 1;
    renderCatalog();
  });

  $("#filterGender")?.addEventListener("change", (e) => {
    state.filters.gender = e.target.value;
    state.currentPage = 1;
    renderCatalog();
  });

  $("#filterBrand")?.addEventListener("change", (e) => {
    state.filters.brand = e.target.value;
    state.currentPage = 1;
    renderCatalog();
  });

  $("#filterCountry")?.addEventListener("change", (e) => {
    state.filters.country = e.target.value;
    state.currentPage = 1;
    renderCatalog();
  });

  $("#filterMaxPrice")?.addEventListener("input", (e) => {
    state.filters.maxPrice = Number(e.target.value);
    if ($("#maxPriceValue")) $("#maxPriceValue").textContent = `$${state.filters.maxPrice.toLocaleString("en-US")}`;
    state.currentPage = 1;
    renderCatalog();
  });

  $("#filterMinRating")?.addEventListener("change", (e) => {
    state.filters.minRating = Number(e.target.value);
    state.currentPage = 1;
    renderCatalog();
  });

  $("#filterSaleOnly")?.addEventListener("change", (e) => {
    state.filters.saleOnly = e.target.checked;
    state.currentPage = 1;
    renderCatalog();
  });

  $("#filterInStockOnly")?.addEventListener("change", (e) => {
    state.filters.inStockOnly = e.target.checked;
    state.currentPage = 1;
    renderCatalog();
  });

  $("#sortSelect")?.addEventListener("change", (e) => {
    state.filters.sort = e.target.value;
    renderCatalog();
  });

  $("#resetFiltersBtn")?.addEventListener("click", () => {
    state.filters = {
      search: "",
      category: "ALL",
      gender: "ALL",
      brand: "ALL",
      country: "ALL",
      maxPrice: 1500,
      minRating: 0,
      saleOnly: false,
      inStockOnly: false,
      sort: "popular"
    };
    if ($("#quickSearchInput")) $("#quickSearchInput").value = "";
    state.currentPage = 1;
    renderCatalog();
    showToast("All filters reset.");
  });

  // Cart, Wishlist, Account buttons
  $("#openCartBtn")?.addEventListener("click", () => navigateTo("cart"));
  $("#openWishlistBtn")?.addEventListener("click", () => navigateTo("wishlist"));
  $("#authActionBtn")?.addEventListener("click", () => {
    if (state.user) navigateTo("profile");
    else openAuthModal("login");
  });

  // Auth Modal controls
  $("#closeAuthModalBtn")?.addEventListener("click", closeAuthModal);
  $("#authModal")?.addEventListener("click", (e) => {
    if (e.target.id === "authModal") closeAuthModal();
  });
  $("#tabLoginBtn")?.addEventListener("click", () => switchAuthTab("login"));
  $("#tabRegisterBtn")?.addEventListener("click", () => switchAuthTab("register"));
  $("#loginForm")?.addEventListener("submit", handleLoginSubmit);
  $("#registerForm")?.addEventListener("submit", handleRegisterSubmit);

  $$(".toggle-pass-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.getAttribute("data-target"));
      if (!input) return;
      const isPass = input.type === "password";
      input.type = isPass ? "text" : "password";
      btn.textContent = isPass ? "Hide" : "Show";
    });
  });

  // FAQ Accordions
  $$(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.parentElement?.classList.toggle("open");
    });
  });

  // Contact & Newsletter forms
  $("#contactForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.reset();
    showToast("Thank you! Your message has been sent to LUXE VISION concierge.");
  });

  $("#newsletterForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.reset();
    showToast("Subscribed to LUXE VISION private collection updates.");
  });
}

/* ==========================================================================
   Initialization
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(state.theme);
  populateFilterOptions();
  renderFeaturedProducts();
  updateBadges();
  bindEvents();
  startCarouselAutoplay();
});