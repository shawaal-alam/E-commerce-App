/* =========================================================
   ALAM ATELIER — Store logic
   In-memory state only (no localStorage — resets on refresh)
   ========================================================= */

(function () {
  "use strict";

  /* ---------------- Product data ---------------- */
  const PRODUCTS = [
    { id: "p01", name: "The Overcoat", category: "Men", section: "new", price: 18500, salePrice: null, badge: "New",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbnfBHtfJHOlC40TI_wRq3nQUiD1kb5tLSG6lFyNlKZQ&s=10",
      desc: "A structured wool-blend overcoat with a hand-finished collar. Cut long, worn open." },
    { id: "p02", name: "Linen Wrap Shirt", category: "Men", section: "new", price: 6200, salePrice: 4900, badge: "Sale",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0qaSUiyvnpqsekONhea9zJGHzTl3_t1ODvhGI5WGnHg&s=10",
      desc: "Breathable linen with a soft wrap tie. Lives between office and evening." },
    { id: "p03", name: "Tailored Trousers", category: "Men", section: "new", price: 7400, salePrice: null, badge: "New",
      img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=600&q=80",
      desc: "High-rise wool trousers with a clean taper. Built for a full day standing." },
    { id: "p04", name: "Bracelet for Men", category: "Accessories", section: "new", price: 3200, salePrice: null, badge: "New",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrrBjoBrqP8RoU5eX6kTLfLjyItiOhhL4XLnrEbUxx5A&s=10",
      desc: "Brushed brass cuff, hand-hammered edge. One size, adjustable." },
    
    { id: "p05", name: "Black Kameez Shalwar with Suiting Waistcoat", category: "Men", section: "men", price: 5600, salePrice: null, badge: null,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzIxXjyWMnzXrl2_O4f5aJt4aKxeKLSiC0BI1mVkDR1Q&s=10https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzIxXjyWMnzXrl2_O4f5aJt4aKxeKLSiC0BI1mVkDR1Q&s=10",
      desc: "Classic oxford weave, mother-of-pearl buttons. Presses easily." },

    { id: "p06", name: "Men's Olive Blended kameez Shalwar ", category: "Men", section: "men", price: 6200, salePrice: null, badge: null,
      img: "https://primepointstore.com/cdn/shop/files/olive-men-wash-wear-shalwar-kameezshalwar-kameezmen-484480.jpg?v=1756902998https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=600&q=80",
      desc: "Classic oxford weave, mother-of-pearl buttons. Presses easily." },

    { id: "p07", name: "Textured Cotton Kameez Shalwar White color", category: "Men", section: "men", price: 5400, salePrice: null, badge: null,
      img: "https://khasstores.com/cdn/shop/files/luxury-wash-wear-unstitched-fabric-mens-shalwar-kameez-mens-unstitched-suit-katanya-707531.jpg?v=1782813037&width=720",
      desc: "Classic oxford weave, mother-of-pearl buttons. Presses easily." },

    { id: "p08", name: "Men's Navy Blue Wash & Wear kameez Shalwaar", category: "Men", section: "men", price: 5600, salePrice: null, badge: null,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSvWonHmHsvCLUqrBpEDxjHCSpD4b7q-iAfkkFdwbYfw&s=10",
      desc: "Classic oxford weave, mother-of-pearl buttons. Presses easily." },

    { id: "p09", name: "Oxford Shirt", category: "Men", section: "men", price: 5600, salePrice: null, badge: null,
      img: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=600&q=80",
      desc: "Classic oxford weave, mother-of-pearl buttons. Presses easily." },

    { id: "p10", name: "Three piece Suits", category: "Men", section: "men", price: 16800, salePrice: 13900, badge: "Sale",
      img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80",
      desc: "A soft-shouldered blazer in brushed wool. Half-lined for warmer days." },
    { id: "p11", name: "Selvedge Denim", category: "Men", section: "men", price: 9200, salePrice: null, badge: "New",
      img: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80",
      desc: "Raw selvedge denim that breaks in around you, not the other way around." },
    { id: "p12", name: "Merino Polo", category: "Men", section: "men", price: 4800, salePrice: null, badge: null,
      img: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?auto=format&fit=crop&w=600&q=80",
      desc: "Fine-gauge merino polo. Regulates temperature better than cotton." },


    { id: "p13", name: "Mens Leather Wallet ", category: "Accessories", section: "accessories", price: 10200, salePrice: null, badge: "New",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-Zy9V8bMTTLdaJ2ZGHAh8iGrJXCpy3Nso9-ymhHS8ew&s=10",
      desc: "Vegetable-tanned leather tote, hand-stitched gusset. Ages beautifully." },

    { id: "p14", name: "Mens Silk Scarf", category: "Accessories", section: "accessories", price: 3600, salePrice: 2900, badge: "Sale",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR68HyuJb_CkZErAqDpFYnjSm1k0AlUsmmcAteKoIyU2Q&s=10",
      desc: "Hand-rolled silk twill in a house print. Ties four different ways." },
    { id: "p15", name: "Minimal Watch", category: "Accessories", section: "accessories", price: 14500, salePrice: null, badge: null,
      img: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=600&q=80",
      desc: "Sapphire crystal, brushed steel case. A quiet second hand, nothing else." },
    { id: "p16", name: "Woven Belt", category: "Accessories", section: "accessories", price: 2800, salePrice: null, badge: null,
      img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
      desc: "Interwoven leather belt with a matte brass buckle." },
  ];

  const SIZES = ["XS", "S", "M", "L", "XL"];

  /* ---------------- State ---------------- */
  let cart = []; // { id, size, qty }
  let activeProduct = null;
  let activeSize = null;
  let activeQty = 1;

  /* ---------------- Helpers ---------------- */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);
  const fmt = (n) => "PKR " + n.toLocaleString("en-PK");
  const findProduct = (id) => PRODUCTS.find((p) => p.id === id);

  function priceOf(product) {
    return product.salePrice || product.price;
  }

  /* ---------------- Render product grids ---------------- */
  function productCardHTML(p) {
    const price = priceOf(p);
    return `
      <article class="product-card" data-id="${p.id}">
        <div class="product-media">
          ${p.badge ? `<span class="product-badge ${p.badge === "Sale" ? "sale" : ""}">${p.badge}</span>` : ""}
          <img src="${p.img}" alt="${p.name}" loading="lazy">
          <button class="quick-add" data-quickview="${p.id}">Quick View</button>
        </div>
        <div class="product-info">
          <span class="product-cat">${p.category}</span>
          <h3 class="product-name">${p.name}</h3>
          <p class="product-price">
            ${p.salePrice ? `<span class="price-strike">${fmt(p.price)}</span><span class="price-now">${fmt(p.salePrice)}</span>` : `<span class="price-now">${fmt(p.price)}</span>`}
          </p>
        </div>
      </article>
    `;
  }

  function renderGrids() {
    const groups = {
      newGrid: PRODUCTS.filter((p) => p.section === "new"),
      womenGrid: PRODUCTS.filter((p) => p.section === "women"),
      menGrid: PRODUCTS.filter((p) => p.section === "men"),
      accGrid: PRODUCTS.filter((p) => p.section === "accessories"),
    };
    Object.entries(groups).forEach(([gridId, items]) => {
      const el = document.getElementById(gridId);
      if (el) el.innerHTML = items.map(productCardHTML).join("");
    });
  }

  /* ---------------- Quick view modal ---------------- */
  function openQuickView(id) {
    const p = findProduct(id);
    if (!p) return;
    activeProduct = p;
    activeSize = null;
    activeQty = 1;

    $("#qvImage").src = p.img;
    $("#qvImage").alt = p.name;
    $("#qvBadge").textContent = p.badge || "";
    $("#qvBadge").style.display = p.badge ? "inline-block" : "none";
    $("#qvCategory").textContent = p.category;
    $("#qvName").textContent = p.name;
    $("#qvPrice").textContent = p.salePrice
      ? `${fmt(p.salePrice)}  ·  was ${fmt(p.price)}`
      : fmt(p.price);
    $("#qvDesc").textContent = p.desc;
    $("#qtyValue").textContent = "1";

    $("#sizePills").innerHTML = SIZES.map(
      (s) => `<button type="button" class="size-pill" data-size="${s}">${s}</button>`
    ).join("");

    $("#modalOverlay").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeQuickView() {
    $("#modalOverlay").classList.remove("open");
    document.body.style.overflow = "";
  }

  /* ---------------- Cart logic ---------------- */
  function addToCart(product, size, qty) {
    if (!size) {
      showToast("Pick a size first");
      return;
    }
    const existing = cart.find((c) => c.id === product.id && c.size === size);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id: product.id, size, qty });
    }
    renderCart();
    showToast(`Added “${product.name}” (${size}) to your bag`);
    closeQuickView();
    openCart();
  }

  function removeFromCart(id, size) {
    cart = cart.filter((c) => !(c.id === id && c.size === size));
    renderCart();
  }

  function changeQty(id, size, delta) {
    const item = cart.find((c) => c.id === id && c.size === size);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      removeFromCart(id, size);
    } else {
      renderCart();
    }
  }

  function cartItemHTML(item) {
    const p = findProduct(item.id);
    if (!p) return "";
    const price = priceOf(p);
    return `
      <div class="cart-item" data-id="${item.id}" data-size="${item.size}">
        <img src="${p.img}" alt="${p.name}">
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-meta">Size ${item.size}</div>
          <div class="cart-item-row">
            <div class="cart-qty">
              <button data-action="dec" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button data-action="inc" aria-label="Increase quantity">+</button>
            </div>
            <span class="cart-item-price">${fmt(price * item.qty)}</span>
          </div>
          <button class="remove-item" data-action="remove">Remove</button>
        </div>
      </div>
    `;
  }

  function renderCart() {
    const totalCount = cart.reduce((sum, c) => sum + c.qty, 0);
    $("#cartCount").textContent = totalCount;
    $("#cartDrawerCount").textContent = `(${totalCount})`;

    const itemsEl = $("#cartItems");
    if (cart.length === 0) {
      itemsEl.innerHTML = `<p class="cart-empty" id="cartEmpty">Your bag is empty — every good outfit starts somewhere.</p>`;
    } else {
      itemsEl.innerHTML = cart.map(cartItemHTML).join("");
    }

    const subtotal = cart.reduce((sum, c) => {
      const p = findProduct(c.id);
      return sum + (p ? priceOf(p) * c.qty : 0);
    }, 0);
    $("#cartSubtotal").textContent = fmt(subtotal);
  }

  function openCart() {
    $("#cartDrawer").classList.add("open");
    $("#drawerOverlay").classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeCart() {
    $("#cartDrawer").classList.remove("open");
    $("#drawerOverlay").classList.remove("open");
    document.body.style.overflow = "";
  }

  /* ---------------- Toast ---------------- */
  let toastTimer = null;
  function showToast(msg) {
    const toast = $("#toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  /* ---------------- Search filter ---------------- */
  function filterProducts(query) {
    const q = query.trim().toLowerCase();
    $$(".product-card").forEach((card) => {
      const p = findProduct(card.dataset.id);
      if (!p) return;
      const haystack = `${p.name} ${p.category} ${p.desc}`.toLowerCase();
      card.style.display = !q || haystack.includes(q) ? "" : "none";
    });
  }

  /* ---------------- Event wiring ---------------- */
  function init() {
    renderGrids();
    renderCart();

    // Mobile menu
    $("#menuToggle").addEventListener("click", () => {
      $("#mainNav").classList.toggle("open");
    });
    $$(".main-nav .nav-link").forEach((link) =>
      link.addEventListener("click", () => $("#mainNav").classList.remove("open"))
    );

    // Search
    $("#searchToggle").addEventListener("click", () => {
      $("#searchPanel").classList.toggle("open");
      if ($("#searchPanel").classList.contains("open")) $("#searchInput").focus();
    });
    $("#searchClose").addEventListener("click", () => {
      $("#searchPanel").classList.remove("open");
      $("#searchInput").value = "";
      filterProducts("");
    });
    $("#searchInput").addEventListener("input", (e) => filterProducts(e.target.value));

    // Cart drawer
    $("#cartToggle").addEventListener("click", openCart);
    $("#cartClose").addEventListener("click", closeCart);
    $("#drawerOverlay").addEventListener("click", closeCart);
    $("#checkoutBtn").addEventListener("click", () => {
      if (cart.length === 0) {
        showToast("Your bag is empty");
        return;
      }
      showToast("This is a demo store — checkout isn't wired up yet");
    });

    // Cart item interactions (delegated)
    $("#cartItems").addEventListener("click", (e) => {
      const itemEl = e.target.closest(".cart-item");
      if (!itemEl) return;
      const { id, size } = itemEl.dataset;
      const action = e.target.dataset.action;
      if (action === "inc") changeQty(id, size, 1);
      if (action === "dec") changeQty(id, size, -1);
      if (action === "remove") removeFromCart(id, size);
    });

    // Product grid interactions (delegated)
    document.body.addEventListener("click", (e) => {
      const qvBtn = e.target.closest("[data-quickview]");
      if (qvBtn) {
        openQuickView(qvBtn.dataset.quickview);
        return;
      }
      const card = e.target.closest(".product-card");
      if (card && !e.target.closest(".quick-add")) {
        openQuickView(card.dataset.id);
      }
    });

    // Quick view modal
    $("#modalClose").addEventListener("click", closeQuickView);
    $("#modalOverlay").addEventListener("click", (e) => {
      if (e.target === $("#modalOverlay")) closeQuickView();
    });

    $("#sizePills").addEventListener("click", (e) => {
      const pill = e.target.closest(".size-pill");
      if (!pill) return;
      activeSize = pill.dataset.size;
      $$(".size-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
    });

    $("#qtyMinus").addEventListener("click", () => {
      activeQty = Math.max(1, activeQty - 1);
      $("#qtyValue").textContent = activeQty;
    });
    $("#qtyPlus").addEventListener("click", () => {
      activeQty += 1;
      $("#qtyValue").textContent = activeQty;
    });

    $("#addToCartBtn").addEventListener("click", () => {
      if (activeProduct) addToCart(activeProduct, activeSize, activeQty);
    });

    // Newsletter
    $("#newsletterForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = $("#newsletterEmail").value;
      $("#newsletterNote").textContent = `Thanks — ${email} is on the fitting list.`;
      $("#newsletterForm").reset();
    });

    // Escape key closes overlays
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeCart();
        closeQuickView();
        $("#mainNav").classList.remove("open");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
