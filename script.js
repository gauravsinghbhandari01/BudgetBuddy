// script.js (UPDATED: 20 products, all prices >= ₹50,000)
// For Gaurav Electronics - replace your existing script.js with this file



(function () {
  const products = [
    { id: "p1",  name: "MSI THIN A15",          price: 40999,  original: 109999, image: "./assets/2.png",  description: "High-performance gaming laptop with RGB keyboard." },
    { id: "p2",  name: "ACER OMEN",         price: 39990,  original: 69990,  image:"./assets/1.png",  description: "Reliable everyday laptop with long battery life." },
    { id: "p3",  name: "ASUS TUFF LAPTOP",       price: 32990,  original: 64990,  image: "./assets/3.png",  description: "Balanced performance for work and media." },
    { id: "p4",  name: "ACER GTX RISEN",    price: 29999,  original: 79999,  image: "./assets/1.png",  description: "Business-grade build, comfortable keyboard." },
    { id: "p5",  name: "Asus Vivobook 15",       price: 30999,  original: 60999,  image: "./assets/5.png",  description: "Thin & light with stylish design." },
    { id: "p6",  name: "Acer Swift 3",           price: 21999,  original: 67999,  image: "./assets/6.png",  description: "Portable ultrabook with solid performance." },
    { id: "p7",  name: "MSI Modern 14",          price: 33990,  original: 83990,  image: "./assets/1.png",  description: "Creator-focused laptop with color-accurate screen." },
    { id: "p8",  name: "Apple MacBook Air",      price: 41990,  original: 119990, image: "./assets/2.png", description: "Thin, fanless design — lightweight and fast." },
    { id: "p9",  name: "Razer Blade 15",         price: 74990, original: 129990, image: "./assets/6.png", description: "Premium gaming laptop with powerful GPU." },
    { id: "p10", name: "Lenovo modern 12",         price: 35999,  original: 74999,  image: "./assets/11.png", description: "Custom Gaurav series laptop for students." },
    { id: "p11", name: "Dell Book",     price: 39990,  original: 77990,  image: "./assets/9.png", description: "Sleek Samsung laptop with AMOLED option." },
    { id: "p12", name: "Huawei MateBook D",       price: 29999,  original: 62999,  image: "./assets/10.png", description: "Good value with premium metal finish." },
    { id: "p13", name: "Dell XPS 13",            price: 50990, original: 124990, image: "./assets/1.png", description: "Compact premium laptop with tiny bezels." },
    { id: "p14", name: "Lenovo Yoga Slim",        price: 38990,  original: 84990,  image: "./assets/10.png", description: "2-in-1 convertible for tablet mode." },
    { id: "p15", name: "Asus ROG Strix",         price: 80990, original: 139990, image: "./assets/6.png", description: "High-refresh gaming display and strong cooling." },
    { id: "p16", name: "Acer Nitro 5",           price: 39990,  original: 74990,  image: "./assets/3.png", description: "Best budget gaming laptop option." },
    { id: "p17", name: "HP Envy 13",             price: 25990,  original: 69990,  image: "./assets/1.png", description: "Premium look with powerful internals." },
    { id: "p18", name: "Microsoft Surface Laptop",price: 49990,  original: 99990,  image: "./assets/5.png", description: "Excellent keyboard and display." },
    { id: "p19", name: "LG Gram 14",             price: 45990,  original: 91990,  image: "./assets/10.png", description: "Ultra lightweight with long battery life." },
    { id: "p20", name: "Custom Workstation Pro",  price: 89990, original: 159990, image: "./assets/2.png", description: "Powerhouse for CAD, 3D, and heavy workloads." }
  ];



  // localStorage key (project-specific)
  const CART_KEY = "Budget_Buddy_cart_v1";

  function getCart() {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  }
  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCountBadge();
  }
  function findProductById(id) { return products.find(p => p.id === id); }

  // RENDER PRODUCTS (home)
  function renderProducts() {
    const container = document.getElementById("products_row");
    if (!container) return;
    container.innerHTML = "";
    products.forEach(p => {
      const col = document.createElement("div");
      col.className = "col-sm-6 col-md-4 col-lg-3";
      col.innerHTML = `
        <div class="card card-hover h-100">
          <img src="${p.image}" class="card-img-top" alt="${p.name}" onerror="this.src='https://via.placeholder.com/600x400?text=No+Image'">
          <div class="card-body d-flex flex-column">
            <h6 class="mb-1">${p.name}</h6>
            <p class="text-muted small mb-2">${p.description}</p>
            <div class="mt-auto d-flex justify-content-between align-items-center">
              <div>
                <span class="original-price">₹${p.original.toLocaleString()}</span>
                <span class="product-price">₹${p.price.toLocaleString()}</span>
              </div>
              <div>
                <button class="btn btn-sm btn-outline-secondary me-2" onclick='quickAdd("${p.id}")'>Add</button>
                <button class="btn btn-sm btn-buy" onclick='addToCart("${p.id}", 1)'>Buy</button>
              </div>
            </div>
          </div>
        </div>
      `;
      container.appendChild(col);
    });
  }

  // SEARCH
  window.searchProducts = function () {
    const q = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
    const container = document.getElementById("products_row");
    if (!container) return;
    container.innerHTML = "";
    const list = q ? products.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)) : products;
    list.forEach(p => {
      const col = document.createElement("div");
      col.className = "col-sm-6 col-md-4 col-lg-3";
      col.innerHTML = `
        <div class="card card-hover h-100">
          <img src="${p.image}" class="card-img-top" alt="${p.name}" onerror="this.src='https://via.placeholder.com/600x400?text=No+Image'">
          <div class="card-body d-flex flex-column">
            <h6 class="mb-1">${p.name}</h6>
            <p class="text-muted small mb-2">${p.description}</p>
            <div class="mt-auto d-flex justify-content-between align-items-center">
              <div>
                <span class="original-price">₹${p.original.toLocaleString()}</span>
                <span class="product-price">₹${p.price.toLocaleString()}</span>
              </div>
              <div>
                <button class="btn btn-sm btn-outline-secondary me-2" onclick='quickAdd("${p.id}")'>Add</button>
                <button class="btn btn-sm btn-buy" onclick='addToCart("${p.id}", 1)'>Buy</button>
              </div>
            </div>
          </div>
        </div>
      `;
      container.appendChild(col);
    });
  };

  // CART OPERATIONS
  window.quickAdd = function (productId) { addToCart(productId, 1); alert("Added to cart"); };
  window.addToCart = function (productId, qty = 1) {
    const prod = findProductById(productId);
    if (!prod) return;
    const cart = getCart();
    const existing = cart.find(i => i.id === productId);
    if (existing) existing.qty = existing.qty + qty;
    else cart.push({ id: productId, qty: qty });
    saveCart(cart);
  };
  window.removeFromCart = function (productId) {
    let cart = getCart();
    cart = cart.filter(i => i.id !== productId);
    saveCart(cart);
    renderCartPage();
  };
  window.changeQty = function (productId, newQty) {
    const cart = getCart();
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    item.qty = Math.max(1, Number(newQty) || 1);
    saveCart(cart);
    renderCartPage();
  };

  function calculateTotals() {
    const cart = getCart();
    let subtotal = 0;
    cart.forEach(i => {
      const prod = findProductById(i.id);
      if (prod) subtotal += prod.price * i.qty;
    });
    const shipping = subtotal === 0 ? 0 : (subtotal >= 5000 ? 0 : 199);
    const grand = subtotal + shipping;
    return { subtotal, shipping, grand };
  }

  // RENDER CART PAGE
  function renderCartPage() {
    const cartItemsEl = document.getElementById("cart_items");
    const cartEmptyEl = document.getElementById("cart_empty");
    if (!cartItemsEl) return;
    const cart = getCart();
    cartItemsEl.innerHTML = "";

    if (cart.length === 0) {
      cartEmptyEl.style.display = "block";
    } else {
      cartEmptyEl.style.display = "none";
      cart.forEach(item => {
        const prod = findProductById(item.id);
        if (!prod) return;
        const row = document.createElement("div");
        row.className = "list-group-item";
        row.innerHTML = `
          <div class="d-flex align-items-center">
            <img src="${prod.image}" class="product-img me-3" onerror="this.src='https://via.placeholder.com/100x80?text=No+Img'">
            <div class="flex-grow-1">
              <h6 class="mb-1">${prod.name}</h6>
              <p class="mb-1 text-muted small">${prod.description}</p>
              <div class="d-flex align-items-center gap-3">
                <div>Price: <strong>₹${prod.price.toLocaleString()}</strong></div>
                <div>
                  Qty:
                  <input class="form-control form-control-sm qty-input" type="number" min="1" value="${item.qty}"
                    onchange='changeQty("${item.id}", this.value)'>
                </div>
                <div class="ms-auto">
                  <button class="remove-btn" onclick='removeFromCart("${item.id}")'><i class="fa fa-trash"></i></button>
                </div>
              </div>
            </div>
          </div>
        `;
        cartItemsEl.appendChild(row);
      });
    }

    const totals = calculateTotals();
    document.getElementById("subtotal").innerText = `₹${totals.subtotal.toLocaleString()}`;
    document.getElementById("shipping").innerText = `₹${totals.shipping.toLocaleString()}`;
    document.getElementById("grand_total").innerText = `₹${totals.grand.toLocaleString()}`;
  }

  // CART BADGE
  function updateCartCountBadge() {
    const badge = document.getElementById("cart_count");
    if (!badge) return;
    const cart = getCart();
    const count = cart.reduce((s, i) => s + (i.qty || 0), 0);
    badge.innerText = count;
  }

  // CHECKOUT placeholder
  function checkout() {
    const totals = calculateTotals();
    if (totals.subtotal === 0) { alert("Cart is empty."); return; }
    alert(`Proceeding to checkout. Total: ₹${totals.grand.toLocaleString()}`);
  }

  // INIT
  document.addEventListener("DOMContentLoaded", function () {
    try { renderProducts(); } catch (e) {}
    try { renderCartPage(); } catch (e) {}
    updateCartCountBadge();
    const co = document.getElementById("checkout_btn");
    if (co) co.addEventListener("click", checkout);
  });

  // Expose products for debugging if needed
  window.__GAURAV_PRODUCTS = products;
})   
();
