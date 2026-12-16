// js/data.js
// Product Catalog Seed Data
// All prices are stored in minor units (centavos: PHP 1.00 = 100 centavos)
// Change any `image` path to match your local files inside /images/

const INITIAL_CATALOG = [
  // ================= TOYS (6 Items) =================
  {
    id: "toy-01",
    sku: "TOY-RC-101",
    title: "Remote Control Car",
    category: "Toys",
    priceCentavos: 149900,
    stock: 12,
    variants: ["Matte Black", "Neon Orange", "Nissan Skyline GT-R(R34)"],
    image: "images/rc-car.jpg",
    description: "2.4GHz high-speed off-road RC stunt car with rechargeable battery pack and shock-absorbing tires.",
    createdAt: 20261206
  },
  {
    id: "toy-02",
    sku: "TOY-DIN-102",
    title: "Dinosaur Figures",
    category: "Toys",
    priceCentavos: 64900,
    stock: 4,
    variants: ["12-Piece Jurassic Pack", "T-Rex Deluxe Edition"],
    image: "images/dinosaur.jpg",
    description: "Hand-painted realistic dinosaur action figures made from durable, non-toxic ABS material.",
    createdAt: 20261205
  },
  {
    id: "toy-03",
    sku: "TOY-WTR-103",
    title: "Water Gun",
    category: "Toys",
    priceCentavos: 49900,
    stock: 18,
    variants: ["800ml Blaster", "1200ml Twin Nozzle"],
    image: "images/water-gun.jpg",
    description: "Long-range high-pressure water blaster with quick-fill tank for outdoor summer battles.",
    createdAt: 20261204
  },
  {
    id: "toy-04",
    sku: "TOY-FDG-104",
    title: "Fidget Toys",
    category: "Toys",
    priceCentavos: 29900,
    stock: 25,
    variants: ["Sensory Bundle (6 pcs)", "Squishy Stress Relief Pack"],
    image: "images/fidget-toys.jpg",
    description: "Stress-relief tactile fidget pack featuring silent spinners, pop cubes, and smooth squishy blobs  .",
    createdAt: 20261203
  },
  {
    id: "toy-05",
    sku: "TOY-KIT-105",
    title: "Toy Kitchen Set",
    category: "Toys",
    priceCentavos: 129900,
    stock: 3,
    variants: ["28-Piece Chef Set", "Deluxe Mini Stove Set"],
    image: "images/toy-kitchen.jpg",
    description: "Interactive pretend-play kitchen cookware, utensils, and cuttable play food with realistic sound effects.",
    createdAt: 20261202
  },
  {
    id: "toy-06",
    sku: "TOY-AIR-106",
    title: "Toy Airplane",
    category: "Toys",
    priceCentavos: 55000,
    stock: 0,
    variants: ["LED Foam Glider", "Die-Cast Commercial Jet"],
    image: "images/toy-airplane.jpg",
    description: "Aerodynamic EPP foam glider with built-in LED wing lights and dual flight mode tail slots.",
    createdAt: 20261201
  },

  // ================= HOBBIES (5 Items) =================
  {
    id: "hob-01",
    sku: "HOB-PNT-201",
    title: "Acrylic Paint Set",
    category: "Hobbies",
    priceCentavos: 79900,
    stock: 15,
    variants: ["24 Colors + 6 Brushes", "36 Studio Tubes"],
    image: "images/paint.jpg",
    description: "Richly pigmented, quick-drying waterproof acrylic paints ideal for canvas, wood, rock, and model kits.",
    createdAt: 20261206
  },
  {
    id: "hob-02",
    sku: "HOB-TRD-202",
    title: "NBA Trading Cards",
    category: "Hobbies",
    priceCentavos: 45000,
    stock: 20,  
    variants: ["Collector Booster Box", "Starter Deck + Sleeves"],
    image: "images/trading-cards.jpg",
    description: "Holographic foil collector booster pack with protective matte deck sleeves included.",
    createdAt: 20261205
  },
  {
    id: "hob-03",
    sku: "HOB-CHS-203",
    title: "Chess Set",
    category: "Hobbies",
    priceCentavos: 95000,
    stock: 9,
    variants: ["Magnetic Folding Wood", "Tournament Weighted"],
    image: "images/chess-set.jpg",
    description: "Handcrafted folding wooden chessboard with felt-bottomed Staunton pieces and interior storage.",
    createdAt: 20261204
  },
  {
    id: "hob-04",
    sku: "HOB-CAL-204",
    title: "Calligraphy Set",
    category: "Hobbies",
    priceCentavos: 68000,
    stock: 7,
    variants: ["Dip Pen & 5 Nibs", "Brush Lettering Kit"],
    image: "images/calligraphy-set.jpg",
    description: "Complete hand-lettering kit with ergonomic nib holder, interchangeable stainless nibs, and black ink.",
    createdAt: 20261203
  },
  {
    id: "hob-05",
    sku: "HOB-FIG-205",
    title: "Collectible Figurines",
    category: "Hobbies",
    priceCentavos: 185000,
    stock: 2,
    variants: ["Mecha Edition (18cm)", "Limited Shadow Variant"],
    image: "images/collectible-figurine.jpg",
    description: "Highly articulated display figurine with interchangeable hands, weapons, and acrylic display stand.",
    createdAt: 20261202
  },

  // ================= SPORTS GOODS (9 Items) =================
  {
    id: "spt-01",
    sku: "SPT-VLB-301",
    title: "Volleyball",
    category: "Sports Goods",
    priceCentavos: 115000,
    stock: 14,
    variants: ["Official Size 5 (PU Leather)", "Beach Soft-Touch"],
    image: "images/volleyball.jpg",
    description: "Microfiber composite leather volleyball engineered for superior flight stability and soft forearm touch.",
    createdAt: 20261206
  },
  {
    id: "spt-02",
    sku: "SPT-TTN-302",
    title: "Table Tennis Set",
    category: "Sports Goods",
    priceCentavos: 89000,
    stock: 11,
    variants: ["2 Paddles + 3 Balls + Net", "Carbon Pro Paddle"],
    image: "images/table-tennis.jpg",
    description: "7-ply wood paddles with high-spin inverted rubber, retractable net, and 3-star training balls.",
    createdAt: 20261205
  },
  {
    id: "spt-03",
    sku: "SPT-SHT-303",
    title: "Shuttlecock Set",
    category: "Sports Goods",
    priceCentavos: 52000,
    stock: 19,
    variants: ["Tube of 12 (Feather)", "Tube of 6 (Nylon Pro)"],
    image: "images/shuttlecock.jpg",
    description: "Tournament-grade shuttlecocks tested for consistent speed, balance, and cork durability.",
    createdAt: 20261204
  },
  {
    id: "spt-04",
    sku: "SPT-BSK-304",
    title: "Basketball",
    category: "Sports Goods",
    priceCentavos: 139900,
    stock: 16,
    variants: ["Size 7 Indoor/Outdoor", "Size 6 Women/Youth"],
    image: "images/basketball.jpg",
    description: "Deep-channel composite grip basketball built for indoor hardwood and outdoor concrete courts.",
    createdAt: 20261203
  },
  {
    id: "spt-05",
    sku: "SPT-JMP-305",
    title: "Jumping Rope",
    category: "Sports Goods",
    priceCentavos: 34900,
    stock: 30,
    variants: ["Steel Speed Cable", "Weighted Handle Pro"],
    image: "images/jumping-rope.jpg",
    description: "Tangle-free ball-bearing speed jump rope with adjustable coated steel wire and anti-slip handles.",
    createdAt: 20261202
  },
  {
    id: "spt-06",
    sku: "SPT-HLM-306",
    title: "Cycling Helmet",
    category: "Sports Goods",
    priceCentavos: 165000,
    stock: 6,
    variants: ["Medium (54-58cm)", "Large (58-62cm)"],
    image: "images/cycling-helmet.jpg",
    description: "In-mold polycarbonate shell with EPS impact foam, 18 aerodynamic vents, and rear dial fit adjuster.",
    createdAt: 20261201
  },
  {
    id: "spt-07",
    sku: "SPT-SKT-307",
    title: "Skateboard",
    category: "Sports Goods",
    priceCentavos: 229900,
    stock: 5,
    variants: ["8.0\" Maple Complete", "8.25\" Street Deck"],
    image: "images/skateboard.jpg",
    description: "7-ply Canadian maple deck with ABEC-9 bearings, aluminum trucks, and 52mm 99A urethane wheels.",
    createdAt: 20261130
  },
  {
    id: "spt-08",
    sku: "SPT-BTL-308",
    title: "Sports Water Bottle",
    category: "Sports Goods",
    priceCentavos: 48000,
    stock: 22,
    variants: ["1000ml Matte Black", "750ml Insulated"],
    image: "images/water-bottle.jpg",
    description: "BPA-free leakproof sports bottle with one-hand flip lid, carry loop, and volume markers.",
    createdAt: 20261129
  },
  {
    id: "spt-09",
    sku: "SPT-DMB-309",
    title: "Dumbbells",
    category: "Sports Goods",
    priceCentavos: 159900,
    stock: 8,
    variants: ["Pair of 5kg Hex", "Pair of 10kg Hex"],
    image: "images/dumbbells.jpg",
    description: "Anti-roll rubber-encased hex dumbbells with contoured chrome steel handles for home strength workouts.",
    createdAt: 20261128
  }
];

// js/validation.js
// Separation of Concerns: Sanitization, Validation Rules & Authoritative Pricing Math

const StoreValidation = {
  sanitize(str) {
    if (typeof str !== "string") return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;")
      .trim();
  },

  formatPHP(centavos) {
    const safeCentavos = Math.max(0, Math.round(Number(centavos) || 0));
    const pesos = safeCentavos / 100;
    return "\u20B1" + pesos.toLocaleString("en-PH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  },

  validateAuth({ mode, fullName, email, password }) {
    const errors = {};
    const cleanEmail = (email || "").trim().toLowerCase();

    if (mode === "register") {
      if (!fullName || fullName.trim().length < 2) {
        errors.fullName = "Please enter your full name (at least 2 characters).";
      }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!cleanEmail || !emailRegex.test(cleanEmail)) {
      errors.email = "Please enter a valid Gmail address (e.g., name@gmail.com).";
    }

    if (!password || password.length < 6) {
      errors.password = "Password must be at least 6 characters long.";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },

  validateCheckout({ name, phone, address }) {
    const errors = {};

    if (!name || name.trim().length < 2) {
      errors.name = "Recipient full name is required.";
    }

    const cleanPhone = (phone || "").replace(/[\s-]/g, "");
    const phoneRegex = /^(\+639|09)\d{9}$/;
    if (!phoneRegex.test(cleanPhone)) {
      errors.phone = "Enter a valid PH mobile number (e.g., 09171234567).";
    }

    if (!address || address.trim().length < 10) {
      errors.address = "Please provide a complete street, barangay, and city address.";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },

  getShippingCentavos(deliveryMethod, subtotalCentavos) {
    if (subtotalCentavos <= 0) return 0;
    switch (deliveryMethod) {
      case "express":
        return 18000;
      case "pickup":
        return 0;
      case "standard":
      default:
        return 8000;
    }
  },

  calculateCartTotals(cartItems, catalog, deliveryMethod = "standard") {
    let totalItems = 0;
    let subtotalCentavos = 0;

    for (const item of cartItems) {
      const product = catalog.find((p) => p.id === item.productId);
      if (!product) continue;
      const qty = Math.max(0, Math.min(item.qty, product.stock));
      totalItems += qty;
      subtotalCentavos += product.priceCentavos * qty;
    }

    const shippingCentavos = this.getShippingCentavos(deliveryMethod, subtotalCentavos);
    const vatIncludedCentavos = Math.round(subtotalCentavos - subtotalCentavos / 1.12);
    const grandTotalCentavos = subtotalCentavos + shippingCentavos;

    return {
      totalItems,
      subtotalCentavos,
      shippingCentavos,
      vatIncludedCentavos,
      grandTotalCentavos
    };
  }
};

// js/api.js
// Simulated Authoritative Server & Persistence Layer
// Manages relational schemas: users, products, carts, orders, and order_items

const StoreAPI = (() => {
  const KEYS = {
    PRODUCTS: "ignite_db_products_v1",
    USERS: "ignite_db_users_v1",
    SESSION: "ignite_db_session_v1",
    CARTS: "ignite_db_carts_v1",
    ORDERS: "ignite_db_orders_v1"
  };

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  // Clone initial seed only once so stock mutations persist across reloads
  function initCatalog() {
    const existing = readStorage(KEYS.PRODUCTS, null);
    if (!existing || !Array.isArray(existing) || existing.length === 0) {
      const cloned = INITIAL_CATALOG.map((item) => ({ ...item }));
      writeStorage(KEYS.PRODUCTS, cloned);
      return cloned;
    }
    return existing;
  }

  async function hashPassword(plainText) {
    if (window.crypto && window.crypto.subtle) {
      const encoder = new TextEncoder();
      const data = encoder.encode("ignite_salt_" + plainText);
      const hashBuffer = await crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(hashBuffer))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
    return btoa("ignite_salt_" + plainText);
  }

  function delay(ms = 220) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  return {
    async getProducts() {
      await delay(80);
      return initCatalog();
    },

    getCurrentUser() {
      return readStorage(KEYS.SESSION, null);
    },

    async registerUser({ fullName, email, password }) {
      await delay(250);
      const users = readStorage(KEYS.USERS, []);
      const cleanEmail = email.trim().toLowerCase();

      if (users.some((u) => u.email === cleanEmail)) {
        throw new Error("An account with this Gmail already exists. Please sign in.");
      }

      const passwordHash = await hashPassword(password);
      const newUser = {
        id: "USR-" + Date.now(),
        fullName: StoreValidation.sanitize(fullName),
        email: cleanEmail,
        passwordHash,
        savedPhone: "",
        savedAddress: "",
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      writeStorage(KEYS.USERS, users);

      const sessionUser = {
        id: newUser.id,
        fullName: newUser.fullName,
        email: newUser.email,
        savedPhone: newUser.savedPhone,
        savedAddress: newUser.savedAddress
      };
      writeStorage(KEYS.SESSION, sessionUser);
      return sessionUser;
    },

    async loginUser({ email, password }) {
      await delay(250);
      const users = readStorage(KEYS.USERS, []);
      const cleanEmail = email.trim().toLowerCase();
      const passwordHash = await hashPassword(password);

      const found = users.find(
        (u) => u.email === cleanEmail && u.passwordHash === passwordHash
      );

      if (!found) {
        throw new Error("Invalid Gmail or password. Please check your credentials.");
      }

      const sessionUser = {
        id: found.id,
        fullName: found.fullName,
        email: found.email,
        savedPhone: found.savedPhone || "",
        savedAddress: found.savedAddress || ""
      };
      writeStorage(KEYS.SESSION, sessionUser);
      return sessionUser;
    },

    logoutUser() {
      localStorage.removeItem(KEYS.SESSION);
    },

    getUserCart(userId) {
      if (!userId) return [];
      const allCarts = readStorage(KEYS.CARTS, {});
      return allCarts[userId] || [];
    },

    saveUserCart(userId, cartItems) {
      if (!userId) return;
      const allCarts = readStorage(KEYS.CARTS, {});
      allCarts[userId] = cartItems;
      writeStorage(KEYS.CARTS, allCarts);
    },

    async placeOrder({ userId, recipientName, phone, address, deliveryMethod, paymentMethod }) {
      await delay(350);

      if (!userId) {
        throw new Error("Authentication required to place an order.");
      }

      const products = initCatalog();
      const userCart = this.getUserCart(userId);

      if (userCart.length === 0) {
        throw new Error("Your shopping cart is empty.");
      }

      // 1. Authoritative Stock & Price Verification
      const snapshotLineItems = [];
      let subtotalCentavos = 0;

      for (const cartItem of userCart) {
        const dbProduct = products.find((p) => p.id === cartItem.productId);
        if (!dbProduct) {
          throw new Error("One of the products in your cart is no longer available.");
        }
        if (cartItem.qty <= 0 || cartItem.qty > dbProduct.stock) {
          throw new Error(
            `Insufficient stock for "${dbProduct.title}". Available: ${dbProduct.stock}.`
          );
        }

        const lineTotalCentavos = dbProduct.priceCentavos * cartItem.qty;
        subtotalCentavos += lineTotalCentavos;

        snapshotLineItems.push({
          productId: dbProduct.id,
          sku: dbProduct.sku,
          title: dbProduct.title,
          variant: cartItem.variant || dbProduct.variants[0],
          unitPriceCentavos: dbProduct.priceCentavos,
          qty: cartItem.qty,
          lineTotalCentavos
        });
      }

      const shippingCentavos = StoreValidation.getShippingCentavos(
        deliveryMethod,
        subtotalCentavos
      );
      const grandTotalCentavos = subtotalCentavos + shippingCentavos;

      // 2. Atomic Stock Deduction
      const updatedProducts = products.map((prod) => {
        const orderedQty = snapshotLineItems
          .filter((item) => item.productId === prod.id)
          .reduce((sum, item) => sum + item.qty, 0);

        if (orderedQty <= 0) return prod;
        return {
          ...prod,
          stock: Math.max(0, Number(prod.stock) - orderedQty)
        };
      });
      writeStorage(KEYS.PRODUCTS, updatedProducts);

      // 3. Save Order Record
      const orderId =
        "ORD-" +
        Date.now().toString().slice(-6) +
        "-" +
        Math.floor(100 + Math.random() * 900);

      const newOrder = {
        orderId,
        userId,
        recipientName: StoreValidation.sanitize(recipientName),
        phone: StoreValidation.sanitize(phone),
        address: StoreValidation.sanitize(address),
        deliveryMethod,
        paymentMethod,
        status: "Paid / Processing",
        subtotalCentavos,
        shippingCentavos,
        grandTotalCentavos,
        items: snapshotLineItems,
        createdAt: new Date().toISOString()
      };

      const orders = readStorage(KEYS.ORDERS, []);
      orders.unshift(newOrder);
      writeStorage(KEYS.ORDERS, orders);

      // 4. Save user's shipping details
      const users = readStorage(KEYS.USERS, []);
      const userIdx = users.findIndex((u) => u.id === userId);
      if (userIdx !== -1) {
        users[userIdx].savedPhone = newOrder.phone;
        users[userIdx].savedAddress = newOrder.address;
        writeStorage(KEYS.USERS, users);

        const session = this.getCurrentUser();
        if (session && session.id === userId) {
          session.savedPhone = newOrder.phone;
          session.savedAddress = newOrder.address;
          writeStorage(KEYS.SESSION, session);
        }
      }

      // 5. Clear active cart
      this.saveUserCart(userId, []);

      return newOrder;
    },

    getUserOrders(userId) {
      if (!userId) return [];
      const orders = readStorage(KEYS.ORDERS, []);
      return orders.filter((o) => o.userId === userId);
    },

    // Cancel Order & Atomically Restore Purchased Stock
    async cancelOrder(userId, orderId) {
      await delay(250);
      if (!userId) throw new Error("Authentication required.");

      const orders = readStorage(KEYS.ORDERS, []);
      const orderIndex = orders.findIndex(
        (o) => o.orderId === orderId && o.userId === userId
      );

      if (orderIndex === -1) {
        throw new Error("Order not found.");
      }

      const order = orders[orderIndex];
      if (order.status === "Cancelled") {
        throw new Error("This order is already cancelled.");
      }
      if (order.status !== "Paid / Processing" && order.status !== "Pending") {
        throw new Error("Only pending or processing orders can be cancelled.");
      }

      // 1. Mark order as Cancelled and stamp cancellation time
      order.status = "Cancelled";
      order.cancelledAt = new Date().toISOString();
      orders[orderIndex] = order;
      writeStorage(KEYS.ORDERS, orders);

      // 2. Restore exact quantities back to each product's stock
      const products = initCatalog();
      const restoredProducts = products.map((prod) => {
        const returnedQty = order.items
          .filter((item) => item.productId === prod.id)
          .reduce((sum, item) => sum + Number(item.qty || 0), 0);

        if (returnedQty <= 0) return prod;
        return {
          ...prod,
          stock: Number(prod.stock) + returnedQty
        };
      });
      writeStorage(KEYS.PRODUCTS, restoredProducts);

      return {
        order,
        restoredProducts
      };
    }
  };
})();

// js/app.js
// Storefront UI Controller & Event Bindings

document.addEventListener("DOMContentLoaded", async () => {
  const state = {
    products: [],
    user: StoreAPI.getCurrentUser(),
    cart: [],
    selectedCategory: "ALL",
    searchQuery: "",
    stockFilter: "ALL",
    sortBy: "newest",
    pendingAction: null,
    isSubmitting: false
  };

  // DOM References
  const productGrid = document.getElementById("product-grid");
  const catalogStateContainer = document.getElementById("catalog-state-container");
  const resultsCount = document.getElementById("results-count");
  const authStatusArea = document.getElementById("auth-status-area");
  const headerCartCount = document.getElementById("header-cart-count");

  // Modals & Drawers
  const authModal = document.getElementById("auth-modal");
  const productModal = document.getElementById("product-modal");
  const cartDrawer = document.getElementById("cart-drawer");
  const checkoutModal = document.getElementById("checkout-modal");
  const confirmationModal = document.getElementById("confirmation-modal");
  const ordersModal = document.getElementById("orders-modal");

  // Toast Notification Helper
  function showToast(message) {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3800);
  }

  // Image Fallback Helper
  window.handleProductImgError = function (imgEl, expectedPath) {
    imgEl.onerror = null;
    const label = expectedPath || "images/product.jpg";
    imgEl.src =
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">
          <rect width="400" height="300" fill="#18181b"/>
          <rect x="16" y="16" width="368" height="268" rx="12" fill="none" stroke="#ff6b1a" stroke-dasharray="6 6"/>
          <text x="200" y="142" fill="#ffffff" font-family="sans-serif" font-size="15" font-weight="bold" text-anchor="middle">Place Image At:</text>
          <text x="200" y="168" fill="#ff6b1a" font-family="monospace" font-size="14" text-anchor="middle">${label}</text>
        </svg>`
      );
  };

  // Local Video Folder Fallback Helper (shows exact path e.g. videos/unboxing.mp4 if missing)
  window.handleVideoError = function (videoEl, expectedPath) {
    videoEl.onerror = null;
    const wrapper = videoEl.parentElement;
    if (!wrapper || wrapper.querySelector(".video-fallback-box")) return;
    const fallback = document.createElement("div");
    fallback.className = "video-fallback-box";
    fallback.innerHTML = `
      <strong>Local Video Ready</strong>
      <span>Place your downloaded MP4 file at:</span>
      <code>${expectedPath}</code>
    `;
    wrapper.appendChild(fallback);
  };

  // Modal Open / Close Helpers
  function openModal(modalEl) {
    modalEl.hidden = false;
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
  }

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.getAttribute("data-close-modal"));
      if (target) closeModal(target);
    });
  });

  // Require Login Guard
  function requireAuth(callback) {
    if (state.user) {
      callback();
      return;
    }
    state.pendingAction = callback;
    setAuthMode("login");
    openModal(authModal);
    showToast("Please sign in with your Full Name, Gmail, and Password first.");
  }

  // Render Header Auth Status
  function renderAuthHeader() {
    if (state.user) {
      authStatusArea.innerHTML = `
        <div class="user-pill">
          <span>Hi, <strong>${StoreValidation.sanitize(state.user.fullName.split(" ")[0])}</strong></span>
          <button type="button" id="logout-btn">Sign Out</button>
        </div>
      `;
      document.getElementById("logout-btn").addEventListener("click", () => {
        StoreAPI.logoutUser();
        state.user = null;
        state.cart = [];
        renderAuthHeader();
        updateCartUI();
        showToast("Signed out successfully.");
      });
    } else {
      authStatusArea.innerHTML = `
        <button type="button" class="btn btn-outline btn-sm" id="header-login-btn">Sign In</button>
      `;
      document.getElementById("header-login-btn").addEventListener("click", () => {
        setAuthMode("login");
        openModal(authModal);
      });
    }
  }

  // Auth Form Mode Switcher
  function setAuthMode(mode) {
    const modeInput = document.getElementById("auth-mode");
    const fullNameField = document.getElementById("fullname-field");
    const title = document.getElementById("auth-modal-title");
    const submitBtn = document.getElementById("auth-submit-btn");
    const tabLogin = document.getElementById("tab-login");
    const tabRegister = document.getElementById("tab-register");
    const alertBox = document.getElementById("auth-form-alert");

    modeInput.value = mode;
    alertBox.hidden = true;
    document.querySelectorAll("#auth-form .error-msg").forEach((el) => (el.textContent = ""));

    if (mode === "register") {
      fullNameField.hidden = false;
      title.textContent = "Create Customer Account";
      submitBtn.textContent = "Register & Continue";
      tabRegister.classList.add("active");
      tabLogin.classList.remove("active");
    } else {
      fullNameField.hidden = true;
      title.textContent = "Sign In to Shop";
      submitBtn.textContent = "Sign In";
      tabLogin.classList.add("active");
      tabRegister.classList.remove("active");
    }
  }

  document.getElementById("tab-login").addEventListener("click", () => setAuthMode("login"));
  document.getElementById("tab-register").addEventListener("click", () => setAuthMode("register"));

  // Handle Login / Registration Submit
  document.getElementById("auth-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (state.isSubmitting) return;

    const mode = document.getElementById("auth-mode").value;
    const fullName = document.getElementById("auth-fullname").value;
    const email = document.getElementById("auth-email").value;
    const password = document.getElementById("auth-password").value;
    const alertBox = document.getElementById("auth-form-alert");
    const submitBtn = document.getElementById("auth-submit-btn");

    document.querySelectorAll("#auth-form .error-msg").forEach((el) => (el.textContent = ""));
    alertBox.hidden = true;

    const validation = StoreValidation.validateAuth({ mode, fullName, email, password });
    if (!validation.isValid) {
      if (validation.errors.fullName) {
        document.getElementById("err-auth-fullname").textContent = validation.errors.fullName;
      }
      if (validation.errors.email) {
        document.getElementById("err-auth-email").textContent = validation.errors.email;
      }
      if (validation.errors.password) {
        document.getElementById("err-auth-password").textContent = validation.errors.password;
      }
      return;
    }

    try {
      state.isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = "Please wait...";

      const user =
        mode === "register"
          ? await StoreAPI.registerUser({ fullName, email, password })
          : await StoreAPI.loginUser({ email, password });

      state.user = user;
      state.cart = StoreAPI.getUserCart(user.id);
      renderAuthHeader();
      updateCartUI();
      closeModal(authModal);
      e.target.reset();
      showToast(`Welcome, ${user.fullName}!`);

      if (typeof state.pendingAction === "function") {
        const action = state.pendingAction;
        state.pendingAction = null;
        action();
      }
    } catch (err) {
      alertBox.textContent = err.message;
      alertBox.hidden = false;
    } finally {
      state.isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = mode === "register" ? "Register & Continue" : "Sign In";
    }
  });

  // Stock Badge Helper
  function getStockMeta(stock) {
    if (stock <= 0) {
      return { label: "Out of Stock", cssClass: "stock-out", canBuy: false };
    }
    if (stock <= 5) {
      return { label: `Low Stock (${stock} left)`, cssClass: "stock-low", canBuy: true };
    }
    return { label: "In Stock", cssClass: "stock-in", canBuy: true };
  }

  // Filter & Sort Catalog
  function getFilteredProducts() {
    return state.products
      .filter((p) => {
        if (state.selectedCategory !== "ALL" && p.category !== state.selectedCategory) {
          return false;
        }
        if (state.stockFilter === "IN_STOCK" && p.stock <= 0) return false;
        if (state.stockFilter === "LOW_STOCK" && (p.stock <= 0 || p.stock > 5)) return false;

        if (state.searchQuery) {
          const q = state.searchQuery.toLowerCase();
          const matchTitle = p.title.toLowerCase().includes(q);
          const matchCat = p.category.toLowerCase().includes(q);
          const matchSku = p.sku.toLowerCase().includes(q);
          if (!matchTitle && !matchCat && !matchSku) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (state.sortBy === "price-asc") return a.priceCentavos - b.priceCentavos;
        if (state.sortBy === "price-desc") return b.priceCentavos - a.priceCentavos;
        if (state.sortBy === "name-asc") return a.title.localeCompare(b.title);
        return b.createdAt - a.createdAt;
      });
  }

  // Render Catalog Grid
  function renderCatalog() {
    const filtered = getFilteredProducts();
    resultsCount.textContent = `Showing ${filtered.length} product${filtered.length === 1 ? "" : "s"}`;

    if (filtered.length === 0) {
      productGrid.innerHTML = "";
      catalogStateContainer.innerHTML = `
        <div class="empty-state">
          <h3>No matching products found</h3>
          <p>Try clearing your search term or switching category filters.</p>
          <button type="button" class="btn btn-outline btn-sm" id="reset-filters-btn">Reset Filters</button>
        </div>
      `;
      document.getElementById("reset-filters-btn").addEventListener("click", () => {
        state.selectedCategory = "ALL";
        state.searchQuery = "";
        state.stockFilter = "ALL";
        document.getElementById("search-input").value = "";
        document.getElementById("stock-filter").value = "ALL";
        document.querySelectorAll(".tab-btn").forEach((b) => {
          b.classList.toggle("active", b.dataset.category === "ALL");
        });
        renderCatalog();
      });
      return;
    }

    catalogStateContainer.innerHTML = "";
    productGrid.innerHTML = filtered
      .map((product) => {
        const stockMeta = getStockMeta(product.stock);
        return `
          <article class="product-card">
            <div class="product-img-wrap" data-view-id="${product.id}">
              <img 
                src="${product.image}" 
                alt="${StoreValidation.sanitize(product.title)} - ${StoreValidation.sanitize(product.category)}"
                loading="lazy"
                onerror="handleProductImgError(this, '${product.image}')"
              />
              <span class="stock-badge ${stockMeta.cssClass}">${stockMeta.label}</span>
            </div>

            <div class="product-body">
              <span class="product-cat-label">${StoreValidation.sanitize(product.category)}</span>
              <h3 class="product-title" data-view-id="${product.id}">${StoreValidation.sanitize(product.title)}</h3>

              <div class="product-price-row">
                <span class="product-price tabular-nums">${StoreValidation.formatPHP(product.priceCentavos)}</span>
                <span class="product-stock-text tabular-nums">Stock: <strong>${product.stock}</strong></span>
              </div>

              <div class="product-actions">
                <button type="button" class="btn btn-outline btn-sm" data-view-id="${product.id}">
                  Details
                </button>
                <button 
                  type="button" 
                  class="btn btn-primary btn-sm" 
                  data-add-id="${product.id}"
                  ${stockMeta.canBuy ? "" : "disabled"}
                >
                  ${stockMeta.canBuy ? "Add to Cart" : "Sold Out"}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    productGrid.querySelectorAll("[data-view-id]").forEach((el) => {
      el.addEventListener("click", () => openProductDetail(el.dataset.viewId));
    });

    productGrid.querySelectorAll("[data-add-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prodId = btn.dataset.addId;
        requireAuth(() => addToCart(prodId, 1));
      });
    });
  }

  // Open Product Detail Modal
  function openProductDetail(productId) {
    const product = state.products.find((p) => p.id === productId);
    if (!product) return;

    const stockMeta = getStockMeta(product.stock);
    document.getElementById("detail-category").textContent = product.category;

    const variantOptions = product.variants
      .map((v) => `<option value="${StoreValidation.sanitize(v)}">${StoreValidation.sanitize(v)}</option>`)
      .join("");

    document.getElementById("product-detail-content").innerHTML = `
      <div>
        <img 
          class="detail-img"
          src="${product.image}" 
          alt="${StoreValidation.sanitize(product.title)}"
          onerror="handleProductImgError(this, '${product.image}')"
        />
      </div>

      <div class="detail-meta">
        <span class="sku-tag">SKU: ${product.sku}</span>
        <h2 id="detail-title">${StoreValidation.sanitize(product.title)}</h2>
        <div class="product-price tabular-nums" style="font-size:1.5rem; color: var(--accent-orange);">
          ${StoreValidation.formatPHP(product.priceCentavos)}
        </div>
        <p><span class="stock-badge ${stockMeta.cssClass}" style="position:static;">${stockMeta.label}</span> &bull; Available: <strong>${product.stock}</strong></p>
        <p style="color: var(--text-secondary);">${StoreValidation.sanitize(product.description)}</p>

        <div class="form-field">
          <label for="detail-variant">Select Option / Variant</label>
          <select id="detail-variant">${variantOptions}</select>
        </div>

        <div class="form-field">
          <label for="detail-qty">Quantity (Max: ${product.stock})</label>
          <input 
            type="number" 
            id="detail-qty" 
            min="1" 
            max="${Math.max(1, product.stock)}" 
            value="1" 
            ${stockMeta.canBuy ? "" : "disabled"}
          />
        </div>

        <button 
          type="button" 
          class="btn btn-primary btn-block" 
          id="detail-add-btn"
          ${stockMeta.canBuy ? "" : "disabled"}
        >
          ${stockMeta.canBuy ? "Add to Shopping Cart" : "Out of Stock"}
        </button>
      </div>
    `;

    const addBtn = document.getElementById("detail-add-btn");
    if (addBtn && stockMeta.canBuy) {
      addBtn.addEventListener("click", () => {
        const qtyInput = document.getElementById("detail-qty");
        const variant = document.getElementById("detail-variant").value;
        const requestedQty = Math.max(1, parseInt(qtyInput.value, 10) || 1);

        requireAuth(() => {
          addToCart(product.id, requestedQty, variant);
          closeModal(productModal);
        });
      });
    }

    openModal(productModal);
  }

  // Cart Operations
  function addToCart(productId, qtyToAdd = 1, variant = null) {
    const product = state.products.find((p) => p.id === productId);
    if (!product || product.stock <= 0) {
      showToast("This item is currently out of stock.");
      return;
    }

    const chosenVariant = variant || product.variants[0];
    const existingIndex = state.cart.findIndex(
      (item) => item.productId === productId && item.variant === chosenVariant
    );

    const currentProductTotalQty = state.cart
      .filter((item) => item.productId === productId)
      .reduce((sum, item) => sum + item.qty, 0);

    const remainingAllowed = product.stock - currentProductTotalQty;
    if (remainingAllowed <= 0) {
      showToast(`Stock limit reached! Maximum ${product.stock} available for ${product.title}.`);
      return;
    }

    const actualAdd = Math.min(qtyToAdd, remainingAllowed);
    if (existingIndex !== -1) {
      state.cart[existingIndex].qty += actualAdd;
    } else {
      state.cart.push({
        productId,
        variant: chosenVariant,
        qty: actualAdd
      });
    }

    StoreAPI.saveUserCart(state.user.id, state.cart);
    updateCartUI();

    if (actualAdd < qtyToAdd) {
      showToast(`Added ${actualAdd} (capped at available stock of ${product.stock}).`);
    } else {
      showToast(`Added "${product.title}" to cart.`);
    }
  }

  function updateCartItemQty(index, delta) {
    const item = state.cart[index];
    if (!item) return;
    const product = state.products.find((p) => p.id === item.productId);
    if (!product) return;

    const newQty = item.qty + delta;
    if (newQty <= 0) {
      state.cart.splice(index, 1);
    } else {
      const otherVariantsQty = state.cart
        .filter((c, idx) => c.productId === item.productId && idx !== index)
        .reduce((sum, c) => sum + c.qty, 0);

      if (newQty + otherVariantsQty > product.stock) {
        showToast(`Maximum available stock is ${product.stock}.`);
        return;
      }
      item.qty = newQty;
    }

    StoreAPI.saveUserCart(state.user.id, state.cart);
    updateCartUI();
  }

  function updateCartUI() {
    const totals = StoreValidation.calculateCartTotals(state.cart, state.products, "standard");
    headerCartCount.textContent = totals.totalItems;

    const container = document.getElementById("cart-items-container");
    const footer = document.getElementById("cart-footer");

    if (!state.user || state.cart.length === 0) {
      footer.hidden = true;
      container.innerHTML = `
        <div class="empty-state">
          <h3>Your cart is empty</h3>
          <p>${state.user ? "Browse our Toys, Hobbies, and Sports catalog to add items." : "Sign in first to start adding items to your cart."}</p>
        </div>
      `;
      return;
    }

    footer.hidden = false;
    container.innerHTML = state.cart
      .map((item, idx) => {
        const product = state.products.find((p) => p.id === item.productId);
        if (!product) return "";
        const lineSubtotal = product.priceCentavos * item.qty;

        return `
          <div class="cart-item">
            <img 
              src="${product.image}" 
              alt="${StoreValidation.sanitize(product.title)}"
              onerror="handleProductImgError(this, '${product.image}')"
            />
            <div>
              <strong>${StoreValidation.sanitize(product.title)}</strong>
              <div style="font-size:0.78rem; color:var(--text-secondary);">Option: ${StoreValidation.sanitize(item.variant)}</div>
              <div class="tabular-nums" style="color:var(--accent-orange); font-weight:600; margin-top:2px;">
                ${StoreValidation.formatPHP(lineSubtotal)}
              </div>
              <div class="qty-controls">
                <button type="button" class="qty-btn" data-qty-dec="${idx}" aria-label="Decrease quantity">-</button>
                <span class="tabular-nums">${item.qty}</span>
                <button type="button" class="qty-btn" data-qty-inc="${idx}" aria-label="Increase quantity">+</button>
                <button type="button" class="remove-item-btn" data-remove-idx="${idx}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    document.getElementById("cart-total-items").textContent = totals.totalItems;
    document.getElementById("cart-subtotal").textContent = StoreValidation.formatPHP(totals.subtotalCentavos);
    document.getElementById("cart-shipping").textContent = StoreValidation.formatPHP(totals.shippingCentavos);
    document.getElementById("cart-tax").textContent = StoreValidation.formatPHP(totals.vatIncludedCentavos);
    document.getElementById("cart-grand-total").textContent = StoreValidation.formatPHP(totals.grandTotalCentavos);

    container.querySelectorAll("[data-qty-dec]").forEach((btn) =>
      btn.addEventListener("click", () => updateCartItemQty(Number(btn.dataset.qtyDec), -1))
    );
    container.querySelectorAll("[data-qty-inc]").forEach((btn) =>
      btn.addEventListener("click", () => updateCartItemQty(Number(btn.dataset.qtyInc), 1))
    );
    container.querySelectorAll("[data-remove-idx]").forEach((btn) =>
      btn.addEventListener("click", () => {
        state.cart.splice(Number(btn.dataset.removeIdx), 1);
        StoreAPI.saveUserCart(state.user.id, state.cart);
        updateCartUI();
      })
    );
  }

  document.getElementById("open-cart-btn").addEventListener("click", () => {
    requireAuth(() => {
      updateCartUI();
      openModal(cartDrawer);
    });
  });

  document.getElementById("clear-cart-btn").addEventListener("click", () => {
    if (confirm("Are you sure you want to remove all items from your cart?")) {
      state.cart = [];
      StoreAPI.saveUserCart(state.user.id, []);
      updateCartUI();
      showToast("Cart cleared.");
    }
  });

  document.getElementById("proceed-checkout-btn").addEventListener("click", () => {
    requireAuth(() => {
      if (state.cart.length === 0) return;
      closeModal(cartDrawer);

      document.getElementById("chk-name").value = state.user.fullName || "";
      document.getElementById("chk-phone").value = state.user.savedPhone || "";
      document.getElementById("chk-address").value = state.user.savedAddress || "";
      document.getElementById("checkout-form-alert").hidden = true;
      document.querySelectorAll("#checkout-form .error-msg").forEach((el) => (el.textContent = ""));

      renderCheckoutSummary();
      openModal(checkoutModal);
    });
  });

  function renderCheckoutSummary() {
    const deliveryMethod = document.getElementById("chk-delivery").value;
    const totals = StoreValidation.calculateCartTotals(state.cart, state.products, deliveryMethod);

    document.getElementById("checkout-line-items").innerHTML = state.cart
      .map((item) => {
        const prod = state.products.find((p) => p.id === item.productId);
        if (!prod) return "";
        return `
          <div class="checkout-line tabular-nums">
            <span>${item.qty}x ${StoreValidation.sanitize(prod.title)} (${StoreValidation.sanitize(item.variant)})</span>
            <strong>${StoreValidation.formatPHP(prod.priceCentavos * item.qty)}</strong>
          </div>
        `;
      })
      .join("");

    document.getElementById("chk-subtotal").textContent = StoreValidation.formatPHP(totals.subtotalCentavos);
    document.getElementById("chk-shipping").textContent = StoreValidation.formatPHP(totals.shippingCentavos);
    document.getElementById("chk-grand-total").textContent = StoreValidation.formatPHP(totals.grandTotalCentavos);
  }

  document.getElementById("chk-delivery").addEventListener("change", renderCheckoutSummary);

  // Place Order Submission
  document.getElementById("checkout-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (state.isSubmitting) return;

    const name = document.getElementById("chk-name").value;
    const phone = document.getElementById("chk-phone").value;
    const address = document.getElementById("chk-address").value;
    const deliveryMethod = document.getElementById("chk-delivery").value;
    const paymentMethod = document.getElementById("chk-payment").value;
    const alertBox = document.getElementById("checkout-form-alert");
    const submitBtn = document.getElementById("place-order-btn");

    document.querySelectorAll("#checkout-form .error-msg").forEach((el) => (el.textContent = ""));
    alertBox.hidden = true;

    const validation = StoreValidation.validateCheckout({ name, phone, address });
    if (!validation.isValid) {
      if (validation.errors.name) document.getElementById("err-chk-name").textContent = validation.errors.name;
      if (validation.errors.phone) document.getElementById("err-chk-phone").textContent = validation.errors.phone;
      if (validation.errors.address) document.getElementById("err-chk-address").textContent = validation.errors.address;
      return;
    }

    try {
      state.isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = "Processing Order...";

      const order = await StoreAPI.placeOrder({
        userId: state.user.id,
        recipientName: name,
        phone,
        address,
        deliveryMethod,
        paymentMethod
      });

      state.products = await StoreAPI.getProducts();
      state.user = StoreAPI.getCurrentUser();
      state.cart = [];
      renderCatalog();
      updateCartUI();

      closeModal(checkoutModal);
      showOrderConfirmation(order);
    } catch (err) {
      alertBox.textContent = err.message;
      alertBox.hidden = false;
    } finally {
      state.isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = "Confirm & Place Order";
    }
  });

  // Order Confirmation Screen
  function showOrderConfirmation(order) {
    const itemsHtml = order.items
      .map(
        (i) => `
        <div class="checkout-line tabular-nums">
          <span>${i.qty}x ${i.title} (${i.variant})</span>
          <span>${StoreValidation.formatPHP(i.lineTotalCentavos)}</span>
        </div>
      `
      )
      .join("");

    document.getElementById("confirmation-content").innerHTML = `
      <div style="text-align:center; margin-bottom:18px;">
        <span class="order-status-pill">ORDER CONFIRMED</span>
        <h2 id="confirm-title" style="margin-top:10px;">Thank You for Your Order!</h2>
        <p style="color:var(--text-secondary);">Reference ID: <strong style="color:var(--accent-orange);">${order.orderId}</strong></p>
      </div>

      <div class="order-card">
        <p><strong>Recipient:</strong> ${order.recipientName} (${order.phone})</p>
        <p><strong>Shipping Address:</strong> ${order.address}</p>
        <p><strong>Payment Method:</strong> ${order.paymentMethod}</p>
        <div style="margin:12px 0;">${itemsHtml}</div>
        <div class="summary-row total-row tabular-nums">
          <span>Total Paid</span>
          <span>${StoreValidation.formatPHP(order.grandTotalCentavos)}</span>
        </div>
      </div>

      <div style="display:flex; gap:10px; justify-content:center; margin-top:16px;">
        <button type="button" class="btn btn-outline" id="confirm-view-orders-btn">View Order History</button>
        <button type="button" class="btn btn-primary" id="confirm-continue-btn">Continue Shopping</button>
      </div>
    `;

    document.getElementById("confirm-continue-btn").addEventListener("click", () => closeModal(confirmationModal));
    document.getElementById("confirm-view-orders-btn").addEventListener("click", () => {
      closeModal(confirmationModal);
      openOrderHistory();
    });

    openModal(confirmationModal);
  }

  // Order History & Functional Cancellation with Immediate Stock Restoration
  function openOrderHistory() {
    requireAuth(() => {
      const orders = StoreAPI.getUserOrders(state.user.id);
      const container = document.getElementById("orders-history-content");

      if (orders.length === 0) {
        container.innerHTML = `
          <div class="empty-state">
            <h3>No orders yet</h3>
            <p>Signed in as <strong>${StoreValidation.sanitize(state.user.email)}</strong>. Your completed orders will appear here.</p>
          </div>
        `;
      } else {
        container.innerHTML = orders
          .map((ord) => {
            const dateStr = new Date(ord.createdAt).toLocaleString("en-PH");
            const lines = ord.items
              .map(
                (item) => `
                <div class="checkout-line tabular-nums">
                  <span>${item.qty}x ${item.title} (${item.variant}) @ ${StoreValidation.formatPHP(item.unitPriceCentavos)}</span>
                  <span>${StoreValidation.formatPHP(item.lineTotalCentavos)}</span>
                </div>
              `
              )
              .join("");

            const isCancelled = ord.status === "Cancelled";
            const canCancel = ord.status === "Paid / Processing" || ord.status === "Pending";

            return `
              <div class="order-card">
                <div class="order-card-header">
                  <div>
                    <strong>${ord.orderId}</strong>
                    <div style="font-size:0.78rem; color:var(--text-secondary);">${dateStr}</div>
                  </div>
                  <span class="order-status-pill ${isCancelled ? "order-status-cancelled" : ""}">${ord.status}</span>
                </div>
                <div style="font-size:0.84rem; color:var(--text-secondary); margin-bottom:10px;">
                  Deliver to: ${ord.recipientName} &bull; ${ord.phone} &bull; ${ord.address}
                </div>
                ${lines}
                <div class="summary-row total-row tabular-nums" style="margin-top:8px;">
                  <span>Grand Total (incl. shipping)</span>
                  <span>${StoreValidation.formatPHP(ord.grandTotalCentavos)}</span>
                </div>
                ${
                  canCancel
                    ? `<div style="margin-top:12px; display:flex; justify-content:flex-end;">
                        <button type="button" class="btn btn-danger-outline btn-xs" data-cancel-order="${ord.orderId}">
                          Cancel Order &amp; Restore Stock
                        </button>
                      </div>`
                    : ""
                }
              </div>
            `;
          })
          .join("");

        container.querySelectorAll("[data-cancel-order]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            if (state.isSubmitting) return;
            const orderId = btn.dataset.cancelOrder;
            if (!confirm(`Cancel order ${orderId}? All purchased quantities will return to available stock.`)) {
              return;
            }

            try {
              state.isSubmitting = true;
              btn.disabled = true;
              btn.textContent = "Cancelling...";

              const result = await StoreAPI.cancelOrder(state.user.id, orderId);

              // Immediately update in-memory catalog and re-render storefront stock
              state.products = result.restoredProducts;
              renderCatalog();
              updateCartUI();
              openOrderHistory();

              const restoredSummary = result.order.items
                .map((i) => `+${i.qty} ${i.title}`)
                .join(", ");
              showToast(`Order ${orderId} cancelled. Stock restored: ${restoredSummary}`);
            } catch (err) {
              showToast(err.message);
            } finally {
              state.isSubmitting = false;
            }
          });
        });
      }

      openModal(ordersModal);
    });
  }

  document.getElementById("nav-orders-btn").addEventListener("click", openOrderHistory);

  // Filter, Search & Sort Listeners
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.selectedCategory = btn.dataset.category;
      renderCatalog();
    });
  });

  document.getElementById("search-input").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderCatalog();
  });

  document.getElementById("stock-filter").addEventListener("change", (e) => {
    state.stockFilter = e.target.value;
    renderCatalog();
  });

  document.getElementById("sort-select").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderCatalog();
  });

  // Live Section Quick Add & View Triggers
  document.querySelectorAll("[data-quick-product]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.quickProduct;
      requireAuth(() => addToCart(id, 1));
    });
  });

  document.querySelectorAll("[data-view-product]").forEach((btn) => {
    btn.addEventListener("click", () => openProductDetail(btn.dataset.viewProduct));
  });

  // Initial Load
  state.products = await StoreAPI.getProducts();
  if (state.user) {
    state.cart = StoreAPI.getUserCart(state.user.id);
  }
  renderAuthHeader();
  renderCatalog();
  updateCartUI();
});