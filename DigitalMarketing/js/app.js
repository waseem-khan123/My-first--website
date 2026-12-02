const SUPABASE_URL = "https://zjngzcrgwwxevuzuyvjj.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_xxnFQPgGSxItCX_uRQsslg_lkT_twXA";
const WHATSAPP_CONTACT_NUMBER = "923095525699";
const WHATSAPP_PREFILLED_MESSAGE =
  "Hello! I visited your website and would like to know more about your products.";
const CURRENCY_STORAGE_KEY = "dm_display_currency";
const THEME_STORAGE_KEY = "dm_color_theme";
const USD_EXCHANGE_RATE_URL = "https://open.er-api.com/v6/latest/USD";
let currentTheme = "light";
let themeToggle = null;
let displayCurrency = "PKR";
let preferredCurrency = "PKR";
let usdToPkrRate = null;
let currencyRateUpdatedAt = "";
let currencyToggle = null;

let products = [
  {
    id: "p1",
    name: "Wireless Headphones",
    category: "Tech",
    price: 2499,
    oldPrice: 3199,
    tag: "Popular",
    desc: "Comfortable everyday audio with a clean, modern look.",
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
    kind: "resell",
    offer: true,
  },
  {
    id: "p2",
    name: "Minimal Desk Lamp",
    category: "Home",
    price: 1899,
    oldPrice: null,
    tag: "Featured",
    desc: "A simple lighting upgrade for your workspace.",
    img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80",
    kind: "resell",
    offer: false,
  },
  {
    id: "p3",
    name: "Everyday Backpack",
    category: "Accessories",
    price: 3299,
    oldPrice: 3999,
    tag: "New pick",
    desc: "A versatile companion for work, study and travel.",
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
    kind: "resell",
    offer: true,
  },
  {
    id: "p4",
    name: "Smart Watch",
    category: "Tech",
    price: 4599,
    oldPrice: null,
    tag: "Popular",
    desc: "A modern accessory for your everyday routine.",
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
    kind: "affiliate",
    retailer: "Amazon",
    affiliateUrl: "",
    offer: false,
  },
  {
    id: "p5",
    name: "Classic Sunglasses",
    category: "Lifestyle",
    price: 1599,
    oldPrice: null,
    tag: "Featured",
    desc: "A timeless style for bright days outdoors.",
    img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=80",
    kind: "resell",
    offer: false,
  },
  {
    id: "p6",
    name: "Wireless Speaker",
    category: "Tech",
    price: 2799,
    oldPrice: 3499,
    tag: "Special pick",
    desc: "Bring your favourite sound along wherever you go.",
    img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=80",
    kind: "affiliate",
    retailer: "Amazon",
    affiliateUrl: "",
    offer: true,
  },
  {
    id: "p7",
    name: "Ceramic Coffee Set",
    category: "Home",
    price: 1299,
    oldPrice: null,
    tag: "Everyday",
    desc: "A clean, calm addition to your coffee ritual.",
    img: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=700&q=80",
    kind: "resell",
    offer: false,
  },
  {
    id: "p8",
    name: "Running Sneakers",
    category: "Lifestyle",
    price: 3899,
    oldPrice: null,
    tag: "Selected",
    desc: "Sport-inspired comfort for active everyday plans.",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
    kind: "affiliate",
    retailer: "Amazon",
    affiliateUrl: "",
    offer: false,
  },
  {
    id: "p9",
    name: "Laptop Stand",
    category: "Tech",
    price: 2999,
    oldPrice: null,
    tag: "New pick",
    desc: "A clean, comfortable setup for your desk and laptop.",
    img: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=700&q=80",
    kind: "resell",
    offer: false,
    previewOnly: true,
  },
  {
    id: "p10",
    name: "Wireless Earbuds",
    category: "Tech",
    price: 2799,
    oldPrice: null,
    tag: "Popular",
    desc: "Compact everyday audio for work, travel and downtime.",
    img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=700&q=80",
    kind: "resell",
    offer: false,
    previewOnly: true,
  },
  {
    id: "p11",
    name: "Minimal Home Decor",
    category: "Home",
    price: 1899,
    oldPrice: null,
    tag: "Everyday",
    desc: "A calm, modern accent to refresh your living space.",
    img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=80",
    kind: "resell",
    offer: false,
    previewOnly: true,
  },
  {
    id: "p12",
    name: "Everyday Tote Bag",
    category: "Accessories",
    price: 2199,
    oldPrice: null,
    tag: "New pick",
    desc: "A practical carryall for daily errands and outings.",
    img: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80",
    kind: "resell",
    offer: false,
    previewOnly: true,
  },
  {
    id: "p13",
    name: "Reusable Water Bottle",
    category: "Lifestyle",
    price: 999,
    oldPrice: null,
    tag: "Everyday",
    desc: "A reusable bottle to keep close throughout the day.",
    img: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=80",
    kind: "resell",
    offer: false,
    previewOnly: true,
  },
];
const pakistanCities = {
  Punjab: [
    "Lahore",
    "Faisalabad",
    "Rawalpindi",
    "Multan",
    "Gujranwala",
    "Sialkot",
    "Bahawalpur",
    "Sargodha",
    "Sheikhupura",
    "Rahim Yar Khan",
    "Dera Ghazi Khan",
    "Gujrat",
    "Jhelum",
    "Kasur",
    "Jhang",
    "Okara",
  ],
  Sindh: [
    "Karachi",
    "Hyderabad",
    "Sukkur",
    "Larkana",
    "Mirpur Khas",
    "Shaheed Benazirabad",
    "Khairpur",
    "Thatta",
    "Jacobabad",
    "Shikarpur",
  ],
  "Khyber Pakhtunkhwa (KPK)": [
    "Peshawar",
    "Mardan",
    "Abbottabad",
    "Mingora",
    "Kohat",
    "Bannu",
    "Lakki Marwat",
    "Dera Ismail Khan",
    "Charsadda",
    "Nowshera",
    "Mansehra",
    "Haripur",
    "Swabi",
  ],
  Balochistan: [
    "Quetta",
    "Gwadar",
    "Turbat",
    "Khuzdar",
    "Chaman",
    "Sibi",
    "Loralai",
    "Zhob",
    "Hub",
    "Dera Murad Jamali",
  ],
  "Islamabad Capital Territory": ["Islamabad"],
  "Gilgit-Baltistan": ["Gilgit", "Skardu", "Hunza", "Chilas", "Ghanche"],
  "Azad Jammu & Kashmir": [
    "Muzaffarabad",
    "Mirpur",
    "Kotli",
    "Rawalakot",
    "Bagh",
    "Bhimber",
  ],
};
const directPaymentAccounts = {
  Easypaisa: { accountTitle: "Majid Khan", accountNumber: "03095525699" },
  JazzCash: { accountTitle: "Majid Khan", accountNumber: "03095525699" },
  "Bank transfer": {
    accountTitle: "",
    bankName: "",
    accountNumber: "",
    iban: "",
  },
  NayaPay: { accountTitle: "Majid Khan", accountNumber: "03095525699" },
  SadaPay: { accountTitle: "Majid Khan", accountNumber: "03095525699" },
};
const walletBrands = {
  Easypaisa: {
    code: "EP",
    tagline: "Mobile Wallet Transfer",
    accent: "#00a859",
    softBg: "#eaf9f1",
    border: "#bce9cf",
    appName: "Easypaisa App",
    steps: [
      "Open your Easypaisa app and tap Send Money > Easypaisa Transfer.",
      "Enter the account number below and verify the account title.",
      "Send the exact PKR amount, then enter your TID / Reference ID below.",
    ],
  },
  JazzCash: {
    code: "JC",
    tagline: "Mobile Account Transfer",
    accent: "#d71920",
    softBg: "#fdeef0",
    border: "#f5c2c7",
    appName: "JazzCash App",
    steps: [
      "Open your JazzCash app and tap Money Transfer > JazzCash.",
      "Enter the wallet number below and confirm the account title.",
      "Enter your MPIN to pay the exact PKR amount, then paste your TID below.",
    ],
  },
  NayaPay: {
    code: "NP",
    tagline: "Instant Wallet Transfer",
    accent: "#ff5a1f",
    softBg: "#fff1eb",
    border: "#ffd2c2",
    appName: "NayaPay App",
    steps: [
      "Open your NayaPay app and tap Send Money.",
      "Choose NayaPay / Mobile Account and enter the number below.",
      "Send the exact PKR amount, then enter your Transaction ID below.",
    ],
  },
  SadaPay: {
    code: "SP",
    tagline: "Instant Wallet Transfer",
    accent: "#00a896",
    softBg: "#e8f8f6",
    border: "#bae9e3",
    appName: "SadaPay App",
    steps: [
      "Open your SadaPay app and tap Send / Transfer.",
      "Enter the wallet number below and verify the recipient name.",
      "Complete the PKR transfer, then enter your Transaction Reference below.",
    ],
  },
  "Bank transfer": {
    code: "BK",
    tagline: "Direct Bank Transfer",
    accent: "#4c5d8a",
    softBg: "#eef1f8",
    border: "#cfd7eb",
    appName: "Banking App",
    steps: [
      "Open your banking app and select Funds Transfer / IBFT.",
      "Enter the bank account number or IBAN shown below.",
      "Send the exact PKR amount, then enter your transaction reference below.",
    ],
  },
};

async function loadProducts() {
  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/products?select=*&active=eq.true&order=sort_order.asc`,
      {
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
          Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
        },
      },
    );

    if (!response.ok) {
      throw new Error(`Supabase returned HTTP ${response.status}.`);
    }

    const rows = await response.json();
    if (!Array.isArray(rows) || rows.length === 0) return;

    const liveProducts = rows.map((row) => ({
      id: String(row.id),
      name: row.name,
      category: row.category,
      price: Number(row.price),
      oldPrice: row.old_price == null ? null : Number(row.old_price),
      tag: row.tag || "",
      desc: row.description || "",
      img: row.image_url || "",
      kind: row.kind || "resell",
      retailer: row.retailer || "",
      affiliateUrl: row.affiliate_url || "",
      offer: Boolean(row.offer),
    }));
    const liveProductNames = new Set(
      liveProducts.map((product) => product.name.toLowerCase()),
    );
    const previewProducts = products.filter(
      (product) =>
        product.previewOnly &&
        !liveProductNames.has(product.name.toLowerCase()),
    );
    products = [...liveProducts, ...previewProducts];

    cartItems = readCart();
    updateCartBadge();
    renderCart();
    renderProducts("featuredProducts", products.slice(0, 4));
    updateCatalog();
    updateOffers();
  } catch (error) {
    console.error("Could not load products from Supabase.", error);
  }
}

loadProducts();
function isDirectPaymentConfigured(method) {
  const details = directPaymentAccounts[method];
  if (!details) return false;
  if (method === "Bank transfer")
    return Boolean(
      details.accountTitle &&
        details.bankName &&
        (details.accountNumber || details.iban),
    );
  return Boolean(details.accountTitle && details.accountNumber);
}
// Demo-only sample catalogue. Replace prices, product data, images and affiliate URLs with verified details before launch.
function money(value) {
  const amount = Number(value);
  if (displayCurrency === "USD" && usdToPkrRate > 0) {
    return (
      "$" +
      (amount / usdToPkrRate).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    );
  }
  return "Rs. " + amount.toLocaleString("en-PK");
}
function refreshPriceDisplays() {
  renderProducts("featuredProducts", products.slice(0, 4));
  updateCatalog();
  updateOffers();
  renderCart();
  if (pendingOrderItems.length) {
    const total = pendingOrderItems.reduce(
      (sum, product) => sum + product.price,
      0,
    );
    const orderProduct = document.getElementById("orderProduct");
    if (orderProduct) {
      orderProduct.textContent = `${pendingOrderItems
        .map((product) => product.name)
        .join(", ")} · ${money(total)}`;
    }
  }
}
function updateCurrencyToggle() {
  if (!currencyToggle) return;
  const nextCurrency = displayCurrency === "PKR" ? "USD" : "PKR";
  currencyToggle.textContent = "PKR / USD";
  currencyToggle.dataset.currency = displayCurrency;
  currencyToggle.disabled = !(usdToPkrRate > 0);
  currencyToggle.setAttribute(
    "aria-label",
    `Prices are shown in ${displayCurrency}. Click to switch to ${nextCurrency}.`,
  );
  const updatedAt = currencyRateUpdatedAt
    ? `; rate updated ${currencyRateUpdatedAt}`
    : "";
  currencyToggle.title =
    usdToPkrRate > 0
      ? `Current display: ${displayCurrency}. 1 USD = Rs. ${usdToPkrRate.toFixed(2)}${updatedAt}. Orders remain in PKR.`
      : "Loading live USD/PKR exchange rate.";
}
async function loadUsdExchangeRate() {
  try {
    const response = await fetch(USD_EXCHANGE_RATE_URL, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Exchange-rate service returned HTTP ${response.status}.`);
    }
    const data = await response.json();
    const rate = Number(data?.rates?.PKR);
    if (data.result !== "success" || !Number.isFinite(rate) || rate <= 0) {
      throw new Error("Exchange-rate service returned an invalid USD/PKR rate.");
    }
    usdToPkrRate = rate;
    currencyRateUpdatedAt = data.time_last_update_utc || "";
    displayCurrency = preferredCurrency;
    updateCurrencyToggle();
    refreshPriceDisplays();
  } catch (error) {
    console.error("Could not load the live USD/PKR exchange rate.", error);
    displayCurrency = "PKR";
    if (currencyToggle) {
      currencyToggle.disabled = true;
      currencyToggle.dataset.currency = "PKR";
      currencyToggle.title =
        "Live exchange rate unavailable. Prices are shown in PKR.";
      currencyToggle.setAttribute(
        "aria-label",
        "Currency conversion unavailable; prices are shown in PKR.",
      );
    }
    refreshPriceDisplays();
  }
}
function setupCurrencyToggle() {
  if (document.getElementById("adminAuth")) return;
  const toggler = document.querySelector(".navbar .navbar-toggler");
  if (!toggler) return;

  try {
    preferredCurrency =
      localStorage.getItem(CURRENCY_STORAGE_KEY) === "USD" ? "USD" : "PKR";
  } catch (error) {
    console.error("Could not read the saved currency preference.", error);
  }

  toggler.insertAdjacentHTML(
    "afterend",
    '<button class="currency-toggle btn btn-outline-custom" type="button" disabled>PKR / USD</button>',
  );
  currencyToggle = document.querySelector(".currency-toggle");
  updateCurrencyToggle();
  currencyToggle.addEventListener("click", () => {
    if (!(usdToPkrRate > 0)) return;
    displayCurrency = displayCurrency === "PKR" ? "USD" : "PKR";
    preferredCurrency = displayCurrency;
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, displayCurrency);
    } catch (error) {
      console.error("Could not save the currency preference.", error);
    }
    updateCurrencyToggle();
    refreshPriceDisplays();
  });
  loadUsdExchangeRate();
}
function updateThemeToggle() {
  if (!themeToggle) return;
  const isDark = currentTheme === "dark";
  themeToggle.innerHTML = isDark
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.2 15.3A8.5 8.5 0 0 1 8.7 3.8 8.5 8.5 0 1 0 20.2 15.3Z"></path></svg>';
  themeToggle.setAttribute(
    "aria-label",
    `Switch to ${isDark ? "light" : "dark"} mode`,
  );
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.title = `Switch to ${isDark ? "light" : "dark"} mode`;
}
function applyTheme(theme) {
  currentTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = currentTheme;
  updateThemeToggle();
}
function setupThemeToggle() {
  let savedTheme = "";
  try {
    savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "";
  } catch (error) {
    console.error("Could not read the saved color theme.", error);
  }
  const systemTheme =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  const hasSavedTheme = savedTheme === "dark" || savedTheme === "light";
  applyTheme(hasSavedTheme ? savedTheme : systemTheme);

  const toggler = document.querySelector(".navbar .navbar-toggler");
  if (!toggler) return;
  const insertAfter =
    document.querySelector(".navbar .currency-toggle") || toggler;
  insertAfter.insertAdjacentHTML(
    "afterend",
    '<button class="theme-toggle" type="button" aria-label="Switch to dark mode" title="Switch to dark mode"></button>',
  );
  themeToggle = document.querySelector(".navbar .theme-toggle");
  updateThemeToggle();
  themeToggle.addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, currentTheme);
    } catch (error) {
      console.error("Could not save the color theme.", error);
    }
  });
}
async function getSupabaseError(response) {
  const responseText = await response.text();
  if (!responseText) return `Supabase returned HTTP ${response.status}.`;
  try {
    const errorBody = JSON.parse(responseText);
    return errorBody.message || errorBody.details || responseText;
  } catch {
    return responseText;
  }
}
const CART_KEY = "dm_cart";
let cartItems = readCart();
let pendingOrderItems = [];
let orderFromCart = false;
let cartToastTimer;

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    if (!Array.isArray(saved)) throw new TypeError("Saved cart is not a list.");
    return saved.filter(
      (item) =>
        products.some((product) => product.id === item.id) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0,
    );
  } catch (error) {
    console.error("Could not read the saved cart.", error);
    return [];
  }
}
function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  } catch (error) {
    console.error("Could not save the cart in this browser.", error);
    showCartToast("Your browser could not save the cart.");
  }
  updateCartBadge();
  renderCart();
}
function cartQuantity() {
  return cartItems.reduce((total, item) => total + item.quantity, 0);
}
function showCartToast(message) {
  const toast = document.getElementById("cartToast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(cartToastTimer);
  cartToastTimer = window.setTimeout(
    () => toast.classList.remove("is-visible"),
    2800,
  );
}
function updateCartBadge() {
  const count = cartQuantity();
  document.querySelectorAll(".cart-toggle").forEach((button) => {
    const badge = button.querySelector(".cart-count");
    if (badge) {
      badge.textContent = count;
      badge.hidden = count === 0;
    }
    button.setAttribute(
      "aria-label",
      `Shopping cart, ${count} ${count === 1 ? "item" : "items"}`,
    );
  });
}
function addToCart(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  const cartItem = cartItems.find((item) => item.id === id);
  if (cartItem) cartItem.quantity += 1;
  else cartItems.push({ id, quantity: 1 });
  saveCart();
  showCartToast(`${product.name} added · ${cartQuantity()} in your cart`);
}
function updateCartItem(id, change) {
  const item = cartItems.find((entry) => entry.id === id);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) cartItems = cartItems.filter((entry) => entry.id !== id);
  saveCart();
}
function ensureCartInterface() {
  const toggler = document.querySelector(".navbar .navbar-toggler");
  if (toggler && !document.querySelector(".cart-toggle")) {
    toggler.insertAdjacentHTML(
      "afterend",
      `<button class="cart-toggle btn" type="button" aria-label="Shopping cart, 0 items">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 1.9-1.4L21 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
        <span>Cart</span><span class="cart-count" hidden>0</span>
      </button>`,
    );
  }
  if (!document.getElementById("cartModal")) {
    document.body.insertAdjacentHTML(
      "beforeend",
      `<div class="modal fade" id="cartModal" tabindex="-1" aria-labelledby="cartModalTitle" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-lg"><div class="modal-content cart-modal">
          <div class="modal-header"><div><div class="eyebrow">Your selection</div><h2 class="modal-title" id="cartModalTitle">Shopping cart</h2></div><button class="btn-close" type="button" data-bs-dismiss="modal" aria-label="Close cart"></button></div>
          <div class="modal-body"><div id="cartItemsList"></div><div class="cart-summary" id="cartSummary"></div></div>
          <div class="modal-footer"><button class="btn btn-outline-custom" type="button" data-bs-dismiss="modal">Continue shopping</button><button class="btn btn-primary-custom" type="button" data-cart-action="checkout">Order store items</button></div>
        </div></div>
      </div>
      <div class="cart-toast" id="cartToast" role="status" aria-live="polite"></div>`,
    );
  }
}
function ensureOrderModal() {
  if (document.getElementById("orderModal")) return;
  document.body.insertAdjacentHTML(
    "beforeend",
    `<div class="modal fade" id="orderModal" tabindex="-1" aria-labelledby="orderModalTitle" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered"><div class="modal-content order-modal">
        <div class="modal-header"><div><div class="eyebrow">Almost there</div><h2 class="modal-title" id="orderModalTitle">Complete your order</h2></div><button class="btn-close" type="button" data-bs-dismiss="modal" aria-label="Close"></button></div>
        <div class="modal-body"><div id="orderProduct" class="order-product"></div>
          <form id="orderForm"><input type="hidden" id="orderProductId">
            <label class="form-label" for="orderName">Full name *</label><input id="orderName" class="form-control mb-3" name="name" required>
            <label class="form-label" for="orderPhone">Phone number *</label><input id="orderPhone" class="form-control mb-3" name="phone" required>
            <label class="form-label" for="orderCountry">Country *</label><input id="orderCountry" class="form-control mb-3" name="country" value="Pakistan" required>
            <div class="col-12 address-city-source" data-order-city-field><label class="form-label" for="orderCity">City / Tehsil *</label><input id="orderCity" class="form-control" name="city" required></div>
            <label class="form-label" for="orderAddress">Delivery address *</label><textarea id="orderAddress" class="form-control mb-3" name="address" rows="2" required></textarea>
            <label class="form-label" for="orderPayment">Payment method *</label><select id="orderPayment" class="form-select" name="payment" required><option>Cash on Delivery</option></select>
            <div class="form-note">COD orders are confirmed when submitted. Payment is collected on delivery.</div><button class="btn btn-primary-custom w-100 mt-3" type="submit">Order Confirm</button>
          </form>
          <div id="orderSuccess" class="success-panel d-none"><div class="success-check">✓</div><h3>Thank you!</h3><p>Your order request was received. Our team will contact you to confirm it.</p></div>
        </div>
      </div></div>
    </div>`,
  );
}
function renderCart() {
  const list = document.getElementById("cartItemsList");
  const summary = document.getElementById("cartSummary");
  if (!list || !summary) return;
  const entries = cartItems
    .map((item) => ({
      ...item,
      product: products.find((product) => product.id === item.id),
    }))
    .filter((item) => item.product);
  if (!entries.length) {
    list.innerHTML =
      '<div class="cart-empty"><span>♧</span><h3>Your cart is empty</h3><p>Add products to keep them together while you browse.</p><a class="btn btn-primary-custom" href="products.html" data-bs-dismiss="modal">Explore products ↗</a></div>';
    summary.innerHTML = "";
    return;
  }
  list.innerHTML = entries
    .map(({ product, quantity }) => {
      const isStoreProduct = product.kind === "resell";
      const retailer = product.retailer || "Retailer";
      const retailerAction = product.affiliateUrl
        ? `<button class="btn btn-outline-custom cart-retailer-link" type="button" data-cart-action="buy" data-product-id="${product.id}">Continue to ${retailer} ↗</button>`
        : `<span class="cart-link-pending">${retailer} link needed</span>`;
      return `<article class="cart-line">
        <img src="${product.img}" alt="" loading="lazy">
        <div class="cart-line-info"><strong>${product.name}</strong><small>${isStoreProduct ? "Store order" : `${retailer} affiliate`}</small><span>${money(product.price)} each</span>${isStoreProduct ? "" : retailerAction}</div>
        <div class="cart-line-controls"><strong>${money(product.price * quantity)}</strong><div class="cart-quantity" aria-label="Quantity for ${product.name}"><button type="button" data-cart-action="quantity" data-product-id="${product.id}" data-change="-1" aria-label="Remove one ${product.name}">−</button><span>${quantity}</span><button type="button" data-cart-action="quantity" data-product-id="${product.id}" data-change="1" aria-label="Add one ${product.name}">+</button></div><button class="cart-remove" type="button" data-cart-action="remove" data-product-id="${product.id}">Remove</button></div>
      </article>`;
    })
    .join("");
  const storeEntries = entries.filter(({ product }) => product.kind === "resell");
  const storeSubtotal = storeEntries.reduce(
    (total, { product, quantity }) => total + product.price * quantity,
    0,
  );
  const affiliateCount = entries
    .filter(({ product }) => product.kind === "affiliate")
    .reduce((total, item) => total + item.quantity, 0);
  summary.innerHTML = `<div><span>Store order subtotal</span><strong>${money(storeSubtotal)}</strong></div><p>${storeEntries.length ? `${cartQuantity()} item${cartQuantity() === 1 ? "" : "s"} in cart` : "Affiliate retailer purchases are completed separately on the retailer's website."}${affiliateCount && storeEntries.length ? ` ${affiliateCount} affiliate item${affiliateCount === 1 ? "" : "s"} are excluded from this total.` : ""}</p>`;
  const checkout = document.querySelector('[data-cart-action="checkout"]');
  if (checkout) {
    checkout.disabled = storeEntries.length === 0;
    checkout.textContent = storeEntries.length
      ? `Order store items (${storeEntries.reduce((count, item) => count + item.quantity, 0)})`
      : "No store items to order";
  }
}
function resetPakistanAddress(form) {
  const province = form.querySelector("[data-order-province]");
  const city = form.querySelector("[data-order-city-select]");
  const cityField = form.querySelector('[name="city"]');
  const otherCity = form.querySelector("[data-order-city-other]");
  const otherCityGroup = form.querySelector("[data-order-city-other-group]");
  if (!province || !city || !cityField || !otherCity || !otherCityGroup) return;
  province.value = "";
  city.replaceChildren(new Option("Choose a province first", ""));
  city.disabled = true;
  otherCity.value = "";
  otherCity.required = false;
  otherCityGroup.hidden = true;
  cityField.value = "";
}
function setupPakistanAddress(form) {
  const cityField = form.querySelector('[name="city"]');
  if (!cityField || form.querySelector("[data-order-province]")) return;
  const cityFieldGroup =
    cityField.closest("[data-order-city-field]") ||
    cityField.closest(".col-12");
  if (!cityFieldGroup) return;
  const addressFields = document.createElement("div");
  addressFields.className = "col-12 address-selection";
  addressFields.innerHTML = `<div class="row g-3">
    <div class="col-md-6"><label class="form-label" for="orderProvince">Province / Region *</label><select class="form-select" id="orderProvince" name="province" data-order-province required><option value="">Select province / region</option>${Object.keys(
      pakistanCities,
    )
      .map((province) => `<option value="${province}">${province}</option>`)
      .join("")}</select></div>
    <div class="col-md-6"><label class="form-label" for="orderCitySelect">City / Tehsil *</label><select class="form-select" id="orderCitySelect" data-order-city-select required disabled><option value="">Choose a province first</option></select></div>
    <div class="col-12" data-order-city-other-group hidden><label class="form-label" for="orderCityOther">Other city / tehsil / village *</label><input class="form-control" id="orderCityOther" data-order-city-other autocomplete="address-level2" placeholder="Enter your city, tehsil or village"></div>
  </div>`;
  cityFieldGroup.parentElement.insertBefore(addressFields, cityFieldGroup);
  cityFieldGroup.hidden = true;
  cityField.type = "hidden";
  cityField.required = false;
  cityField.autocomplete = "address-level2";
  const provinceSelect = addressFields.querySelector("[data-order-province]");
  const citySelect = addressFields.querySelector("[data-order-city-select]");
  const otherCity = addressFields.querySelector("[data-order-city-other]");
  const otherCityGroup = addressFields.querySelector(
    "[data-order-city-other-group]",
  );
  provinceSelect.addEventListener("change", () => {
    citySelect.replaceChildren(new Option("Select city / tehsil", ""));
    (pakistanCities[provinceSelect.value] || []).forEach((city) =>
      citySelect.add(new Option(city, city)),
    );
    if (provinceSelect.value)
      citySelect.add(new Option("Other — enter manually", "__other__"));
    citySelect.disabled = !provinceSelect.value;
    citySelect.value = "";
    cityField.value = "";
    otherCity.value = "";
    otherCity.required = false;
    otherCityGroup.hidden = true;
  });
  citySelect.addEventListener("change", () => {
    const isOther = citySelect.value === "__other__";
    otherCityGroup.hidden = !isOther;
    otherCity.required = isOther;
    cityField.value = isOther ? otherCity.value.trim() : citySelect.value;
  });
  otherCity.addEventListener("input", () => {
    cityField.value = otherCity.value.trim();
  });
  resetPakistanAddress(form);
}
function isDirectPaymentMethod(method) {
  return Boolean(directPaymentAccounts[method]);
}
function copyTextWithFeedback(text, button) {
  if (!text) return;
  const finish = () => {
    if (!button) return;
    const original = button.dataset.originalText || button.textContent;
    button.dataset.originalText = original;
    button.textContent = "Copied ✓";
    button.classList.add("is-copied");
    window.clearTimeout(button._copyTimer);
    button._copyTimer = window.setTimeout(() => {
      button.textContent = original;
      button.classList.remove("is-copied");
    }, 1800);
  };
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(text)
      .then(finish)
      .catch(() => {
        fallbackCopyText(text);
        finish();
      });
    return;
  }
  fallbackCopyText(text);
  finish();
}
function fallbackCopyText(text) {
  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.opacity = "0";
  document.body.appendChild(helper);
  helper.select();
  try {
    document.execCommand("copy");
  } catch (error) {
    console.error("Could not copy text.", error);
  }
  document.body.removeChild(helper);
}
function getOrderItemsFromForm(form) {
  if (pendingOrderItems.length) return pendingOrderItems;
  const idsInput = form.querySelector("#orderProductId");
  const ids = idsInput ? idsInput.value.split(",").filter(Boolean) : [];
  return products.filter((product) => ids.includes(product.id));
}
function getOrderTotalPkr(form) {
  return getOrderItemsFromForm(form).reduce(
    (sum, product) => sum + Number(product.price || 0),
    0,
  );
}
function updateOrderModalHeader(eyebrowText, titleText) {
  const modal = document.getElementById("orderModal");
  if (!modal) return;
  const eyebrow = modal.querySelector(".modal-header .eyebrow");
  const title = modal.querySelector(".modal-header .modal-title");
  if (eyebrow) eyebrow.textContent = eyebrowText;
  if (title) title.textContent = titleText;
}
function renderWalletScreen(form, method) {
  const paymentStep = form.querySelector('[data-checkout-step="payment"]');
  if (!paymentStep) return;
  const details = directPaymentAccounts[method] || {};
  const brand = walletBrands[method] || {
    code: method.slice(0, 2).toUpperCase(),
    tagline: "Mobile Wallet Transfer",
    accent: "#5b4db5",
    softBg: "#ece9fa",
    border: "#d8d1f5",
    appName: method,
    steps: [
      `Open your ${method} app.`,
      "Send the exact PKR amount to the account shown below.",
      "Enter your Transaction ID (TID) below and confirm.",
    ],
  };

  paymentStep.style.setProperty("--wallet-accent", brand.accent);
  paymentStep.style.setProperty("--wallet-soft", brand.softBg);
  paymentStep.style.setProperty("--wallet-border", brand.border);

  const badge = paymentStep.querySelector("[data-wallet-badge]");
  const title = paymentStep.querySelector("[data-wallet-title]");
  const tagline = paymentStep.querySelector("[data-wallet-tagline]");
  const amountEl = paymentStep.querySelector("[data-wallet-amount]");
  const copyAmountBtn = paymentStep.querySelector("[data-copy-amount]");
  const customerSummary = paymentStep.querySelector("[data-wallet-customer]");
  const stepsList = paymentStep.querySelector("[data-wallet-steps]");

  const totalPkr = getOrderTotalPkr(form);
  const totalText = `Rs. ${totalPkr.toLocaleString("en-PK")}`;
  if (badge) badge.textContent = brand.code;
  if (title) title.textContent = `${method} Account`;
  if (tagline) tagline.textContent = brand.tagline;
  if (amountEl) {
    amountEl.textContent =
      displayCurrency === "USD" && usdToPkrRate > 0
        ? `${totalText} (≈ ${money(totalPkr)})`
        : totalText;
  }
  if (copyAmountBtn) {
    copyAmountBtn.dataset.copyValue = String(totalPkr);
  }

  const customerName =
    form.querySelector('[name="name"]')?.value.trim() || "Customer";
  const customerPhone = form.querySelector('[name="phone"]')?.value.trim() || "";
  const customerCity = form.querySelector('[name="city"]')?.value.trim() || "";
  if (customerSummary) {
    const parts = [customerName, customerPhone, customerCity].filter(Boolean);
    customerSummary.textContent = `Order for: ${parts.join(" · ")}`;
  }

  const rows = [
    ["accountTitle", "Account Title", details.accountTitle || "", false],
    ["bankName", "Bank Name", details.bankName || "", false],
    ["accountNumber", "Account / Wallet Number", details.accountNumber || "", true],
    ["iban", "IBAN", details.iban || "", true],
  ];
  const detailsContainer = paymentStep.querySelector("[data-wallet-fields]");
  if (detailsContainer) {
    detailsContainer.innerHTML = rows
      .filter(([, , value]) => Boolean(value))
      .map(
        ([, label, value, copyable]) => `<div class="wallet-field-row">
          <div><small>${escapeHtml(label)}</small><strong>${escapeHtml(value)}</strong></div>
          ${copyable ? `<button class="btn-copy-wallet" type="button" data-copy-value="${escapeHtml(value)}">Copy</button>` : ""}
        </div>`,
      )
      .join("");
  }

  if (stepsList) {
    stepsList.innerHTML = brand.steps
      .map((stepText) => `<li>${escapeHtml(stepText)}</li>`)
      .join("");
  }
}
function setCheckoutStep(form, step) {
  const detailsStep = form.querySelector('[data-checkout-step="details"]');
  const paymentStep = form.querySelector('[data-checkout-step="payment"]');
  const referenceInput = form.querySelector('[name="paymentReference"]');
  const paymentSelect = form.querySelector('select[name="payment"]');
  if (!detailsStep || !paymentStep) return;

  const isPaymentStep = step === "payment";
  const method = paymentSelect ? paymentSelect.value : "";
  form.dataset.checkoutStep = isPaymentStep ? "payment" : "details";
  detailsStep.hidden = isPaymentStep;
  paymentStep.hidden = !isPaymentStep;
  if (referenceInput) {
    referenceInput.required = isPaymentStep && isDirectPaymentMethod(method);
  }

  if (isPaymentStep) {
    renderWalletScreen(form, method);
    updateOrderModalHeader(
      `Step 2 of 2 · ${method} payment`,
      `Pay via ${method}`,
    );
    const body = document.querySelector("#orderModal .modal-body");
    if (body) body.scrollTop = 0;
    if (referenceInput) {
      window.setTimeout(() => referenceInput.focus(), 80);
    }
  } else {
    updateOrderModalHeader("Step 1 of 2 · Order details", "Complete your order");
  }
}
function setupPaymentMethods(form) {
  const paymentSelect = form.querySelector('select[name="payment"]');
  if (!paymentSelect) return;
  let codOption = Array.from(paymentSelect.options).find(
    (option) => option.value === "Cash on Delivery",
  );
  if (!codOption) {
    codOption = new Option("Cash on Delivery (COD)", "Cash on Delivery");
    paymentSelect.add(codOption);
  }
  codOption.textContent = "Cash on Delivery (COD)";
  let placeholderOption = Array.from(paymentSelect.options).find(
    (option) => option.value === "",
  );
  if (!placeholderOption) {
    placeholderOption = new Option(
      "Select a payment method",
      "",
      true,
      true,
    );
  }
  placeholderOption.textContent = "Select a payment method";
  placeholderOption.disabled = true;
  for (const option of paymentSelect.options) {
    option.defaultSelected = option === placeholderOption;
  }
  paymentSelect.insertBefore(placeholderOption, paymentSelect.firstChild);
  paymentSelect.value = "";
  if (!paymentSelect.querySelector('[value="Cash at pickup/location"]')) {
    paymentSelect.add(
      new Option(
        "Cash at store / pickup location (confirm with our team)",
        "Cash at pickup/location",
      ),
    );
  }
  Object.keys(directPaymentAccounts).forEach((method) => {
    if (!paymentSelect.querySelector(`option[value="${method}"]`))
      paymentSelect.add(new Option(method, method));
  });

  const hiddenIdInput = form.querySelector("#orderProductId");
  const detailsStep = document.createElement("div");
  detailsStep.className = "checkout-step";
  detailsStep.dataset.checkoutStep = "details";
  const childrenToMove = Array.from(form.children).filter(
    (child) => child !== hiddenIdInput,
  );
  childrenToMove.forEach((child) => detailsStep.appendChild(child));
  form.appendChild(detailsStep);

  const methodCards = document.createElement("div");
  methodCards.className = "wallet-selector-grid";
  methodCards.setAttribute("role", "group");
  methodCards.setAttribute("aria-label", "Quick payment method selection");
  const cardMethods = [
    { value: "Easypaisa", label: "Easypaisa", code: "EP", accent: "#00a859" },
    { value: "JazzCash", label: "JazzCash", code: "JC", accent: "#d71920" },
    { value: "NayaPay", label: "NayaPay", code: "NP", accent: "#ff5a1f" },
    { value: "SadaPay", label: "SadaPay", code: "SP", accent: "#00a896" },
    { value: "Cash on Delivery", label: "Cash on Delivery", code: "COD", accent: "#5b4db5" },
  ];
  cardMethods.forEach((item) => {
    const configured =
      !isDirectPaymentMethod(item.value) || isDirectPaymentConfigured(item.value);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "wallet-choice-card";
    btn.dataset.paymentChoice = item.value;
    btn.style.setProperty("--choice-accent", item.accent);
    btn.disabled = !configured;
    btn.innerHTML = `<span class="wallet-choice-badge">${escapeHtml(item.code)}</span><span class="wallet-choice-name">${escapeHtml(item.label)}</span>`;
    btn.addEventListener("click", () => {
      paymentSelect.value = item.value;
      paymentSelect.dispatchEvent(new Event("change", { bubbles: true }));
    });
    methodCards.appendChild(btn);
  });

  const guidance = document.createElement("small");
  guidance.className = "form-note payment-guidance";
  guidance.setAttribute("aria-live", "polite");
  paymentSelect.insertAdjacentElement("afterend", methodCards);
  methodCards.insertAdjacentElement("afterend", guidance);

  const paymentStep = document.createElement("div");
  paymentStep.className = "checkout-step checkout-payment-screen";
  paymentStep.dataset.checkoutStep = "payment";
  paymentStep.hidden = true;
  paymentStep.innerHTML = `
    <div class="wallet-screen-header">
      <div class="wallet-brand-wrap">
        <span class="wallet-brand-badge" data-wallet-badge>EP</span>
        <div>
          <h3 class="wallet-brand-title" data-wallet-title>Easypaisa Account</h3>
          <small class="wallet-brand-tagline" data-wallet-tagline>Mobile Wallet Transfer</small>
        </div>
      </div>
      <div class="wallet-amount-box">
        <small>Payable amount</small>
        <strong data-wallet-amount>Rs. 0</strong>
        <button class="btn-copy-wallet btn-copy-amount" type="button" data-copy-amount data-copy-value="">Copy amount</button>
      </div>
    </div>
    <div class="wallet-customer-bar" data-wallet-customer></div>
    <div class="wallet-account-card" data-wallet-fields></div>
    <div class="wallet-instructions">
      <strong>How to pay:</strong>
      <ol class="wallet-steps-list" data-wallet-steps></ol>
    </div>
    <div class="payment-reference">
      <label class="form-label" for="paymentReference">Transaction ID (TID) / Reference *</label>
      <input class="form-control" id="paymentReference" name="paymentReference" placeholder="e.g. 1234567890" autocomplete="off">
    </div>
    <div class="form-note" data-payment-step-notice role="status" aria-live="polite">
      After sending payment, enter the Transaction ID (TID) from your receipt. Our team verifies the transfer before dispatch.
    </div>
    <div class="wallet-step-actions">
      <button class="btn btn-outline-custom" type="button" data-checkout-back>← Back</button>
      <button class="btn btn-primary-custom" type="submit" data-checkout-confirm>Confirm Payment & Place Order ✓</button>
    </div>
  `;
  form.appendChild(paymentStep);

  paymentStep.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    const copyButton = target.closest("[data-copy-value]");
    if (copyButton) {
      copyTextWithFeedback(copyButton.dataset.copyValue, copyButton);
      return;
    }
    if (target.closest("[data-checkout-back]")) {
      setCheckoutStep(form, "details");
    }
  });

  const referenceInput = paymentStep.querySelector('[name="paymentReference"]');
  const submitButton = detailsStep.querySelector('button[type="submit"]');
  const deliveryAddress = detailsStep.querySelector('[name="address"]');
  const deliveryAddressLabel = deliveryAddress
    ? detailsStep.querySelector(`label[for="${deliveryAddress.id}"]`)
    : null;

  const updatePaymentSelection = () => {
    const method = paymentSelect.value;
    const isDirect = isDirectPaymentMethod(method);
    const pickup = method === "Cash at pickup/location";
    const accountConfigured = Boolean(
      isDirect && isDirectPaymentConfigured(method),
    );

    methodCards.querySelectorAll("[data-payment-choice]").forEach((card) => {
      card.classList.toggle("is-selected", card.dataset.paymentChoice === method);
    });

    if (isDirect) {
      guidance.textContent = accountConfigured
        ? `Click "Proceed to ${method}" after filling your details to open the ${method} account screen.`
        : `${method} is not available yet. The store must configure its receiving account details first.`;
    } else if (pickup) {
      guidance.textContent =
        "Choose pickup only after our team confirms the collection location and time.";
    } else if (method === "Cash on Delivery") {
      guidance.textContent =
        "Pay cash when your parcel arrives at your doorstep.";
    } else {
      guidance.textContent =
        "Choose Easypaisa, JazzCash, NayaPay, SadaPay, or Cash on Delivery.";
    }

    if (submitButton) {
      submitButton.disabled = !method || Boolean(isDirect && !accountConfigured);
      if (!method) {
        submitButton.title = "Choose a payment method to continue.";
      } else if (isDirect && !accountConfigured) {
        submitButton.title = "This payment account has not been configured yet.";
      } else {
        submitButton.title = "";
      }
    }
    if (deliveryAddress && deliveryAddressLabel) {
      deliveryAddress.required = !pickup;
      deliveryAddressLabel.textContent = pickup
        ? "Pickup notes (optional)"
        : "Delivery address *";
    }
  };

  paymentSelect.addEventListener("change", () => {
    if (referenceInput) referenceInput.value = "";
    if (form.dataset.checkoutStep === "payment") {
      setCheckoutStep(form, "details");
    }
    updatePaymentSelection();
    updateOrderPaymentCopy(form);
  });
  setCheckoutStep(form, "details");
  updatePaymentSelection();
}
function updateOrderPaymentCopy(form) {
  const payment = form.querySelector('select[name="payment"]')?.value;
  const detailsStep = form.querySelector('[data-checkout-step="details"]') || form;
  const submitButton = detailsStep.querySelector('[type="submit"]');
  const notice = detailsStep.querySelector("[data-order-notice]");
  const isCod = payment === "Cash on Delivery";
  const isPickup = payment === "Cash at pickup/location";
  const isDirect = isDirectPaymentMethod(payment);

  if (submitButton) {
    if (isCod) {
      submitButton.textContent = "Order Confirm";
    } else if (isDirect) {
      submitButton.textContent = `Proceed to ${payment} →`;
    } else if (payment) {
      submitButton.textContent = "Send order request ↗";
    } else {
      submitButton.textContent = "Choose payment method";
    }
    if (!payment) submitButton.disabled = true;
  }
  if (notice) {
    if (isCod) {
      notice.textContent =
        "COD orders are confirmed when submitted. Payment is collected on delivery.";
    } else if (isPickup) {
      notice.textContent =
        "Pickup requests are not confirmed until the store confirms the location and time.";
    } else if (isDirect) {
      notice.textContent =
        `Next step: Your ${payment} account details & total amount will open so you can send the payment and submit your Transaction ID (TID).`;
    } else {
      notice.textContent = "Select a payment method to continue.";
    }
    notice.textContent +=
      " To request cancellation, contact us through the Contact page or by phone before processing or dispatch begins.";
  }
}
function openOrderForProducts(items, fromCart) {
  const storeItems = items.filter((product) => product.kind === "resell");
  if (!storeItems.length) {
    showCartToast("Only store products can be ordered through this form.");
    return;
  }
  ensureOrderModal();
  pendingOrderItems = storeItems.map((product) => ({ ...product }));
  orderFromCart = Boolean(fromCart);
  const total = storeItems.reduce((sum, product) => sum + product.price, 0);
  const orderProduct = document.getElementById("orderProduct");
  orderProduct.textContent = `${storeItems.map((product) => product.name).join(", ")} · ${money(total)}`;
  document.getElementById("orderProductId").value = storeItems
    .map((product) => product.id)
    .join(",");
  document.getElementById("orderForm").classList.remove("d-none");
  document.getElementById("orderSuccess").classList.add("d-none");
  const form = document.getElementById("orderForm");
  form.reset();
  setCheckoutStep(form, "details");
  updateOrderPaymentCopy(form);
  const notice = form.querySelector("[data-order-notice]");
  if (notice) {
    notice.classList.remove("text-danger");
  }
  const stepNotice = form.querySelector("[data-payment-step-notice]");
  if (stepNotice) {
    stepNotice.classList.remove("text-danger");
    stepNotice.textContent =
      "After sending payment, enter the Transaction ID (TID) from your receipt. Our team verifies the transfer before dispatch.";
  }
  const successMessage = document.querySelector("#orderSuccess p");
  if (successMessage) {
    successMessage.textContent =
      "Your order was submitted. Check the confirmation details below.";
  }
  const existingReceipt = document.querySelector("#orderSuccess .order-receipt-summary");
  if (existingReceipt) existingReceipt.remove();
  resetPakistanAddress(form);
  form
    .querySelector('select[name="payment"]')
    .dispatchEvent(new Event("change", { bubbles: true }));
  bootstrap.Modal.getOrCreateInstance(document.getElementById("orderModal")).show();
}
function buyProduct(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  if (product.kind === "affiliate") {
    if (!product.affiliateUrl) {
      showCartToast(`${product.retailer || "Retailer"} affiliate link is not set yet.`);
      return;
    }
    window.open(product.affiliateUrl, "_blank", "noopener,noreferrer");
    return;
  }
  openOrderForProducts([product], false);
}
function openCart() {
  renderCart();
  bootstrap.Modal.getOrCreateInstance(document.getElementById("cartModal")).show();
}
ensureCartInterface();
ensureOrderModal();
setupCurrencyToggle();
setupThemeToggle();
updateCartBadge();
renderCart();
function productCard(p) {
  const imageUrl = safeHttpUrl(p.img);
  const oldPrice = Number(p.oldPrice);
  const showOfferPrice = hasOfferPrice(p);
  const savings = showOfferPrice
    ? Math.round(((oldPrice - Number(p.price)) / oldPrice) * 100)
    : 0;
  const priceMarkup = showOfferPrice
    ? `<div class="product-prices"><span class="product-price">${money(p.price)}</span><del class="product-old-price">${money(oldPrice)}</del><span class="product-savings">Save ${savings}%</span></div>`
    : `<span class="product-price">${money(p.price)}</span>`;
  const productTag = showOfferPrice ? "Offer" : p.tag;
  const productActions = p.previewOnly
    ? '<div class="product-actions"><button class="btn-add-cart" type="button" disabled>Add to cart</button><button class="btn-buy-now" type="button" disabled aria-label="Order now; add this product to the live catalogue first" title="Add this product in Admin to enable orders.">Order now ↗</button></div>'
    : `<div class="product-actions"><button class="btn-add-cart" type="button" data-product-action="add" data-product-id="${escapeHtml(p.id)}"><span aria-hidden="true">+</span> Add to cart</button><button class="btn-buy-now" type="button" data-product-action="buy" data-product-id="${escapeHtml(p.id)}">Order now <span aria-hidden="true">↗</span></button></div>`;
  return `<div class="col-12 col-sm-6 col-lg-3"><article class="product-card"><div class="product-image"><img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.style.opacity='.15'"><span class="product-tag">${escapeHtml(productTag)}</span></div><div class="product-info"><div class="product-category">${escapeHtml(p.category)}</div><h3>${escapeHtml(p.name)}</h3><p class="product-desc">${escapeHtml(p.desc)}</p><div class="product-bottom">${priceMarkup}</div>${productActions}</div></article></div>`;
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}
function safeHttpUrl(value) {
  try {
    const url = new URL(value, window.location.href);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : "";
  } catch (error) {
    console.error("Could not use the product image URL.", error);
    return "";
  }
}
function renderProducts(target, list) {
  const el = document.getElementById(target);
  if (el) el.innerHTML = list.map(productCard).join("");
}
function hasOfferPrice(product) {
  const oldPrice = Number(product.oldPrice);
  return (
    product.offer &&
    Number.isFinite(oldPrice) &&
    oldPrice > Number(product.price)
  );
}
function setupOfferCatalog() {
  const panel = document
    .querySelector(".offer-banner")
    ?.closest(".content-page")
    ?.querySelector(".info-panel");
  if (!panel) return null;
  panel.classList.remove("info-panel", "mt-5");
  panel.classList.add("offers-catalog");

  const heading = document.createElement("h2");
  heading.textContent = "Current offers";
  const description = document.createElement("p");
  description.textContent =
    "These active offers are selected by our store team. Check each product's original and current price.";
  const grid = document.createElement("div");
  grid.id = "offerProducts";
  grid.className = "row g-4 mt-2";
  const emptyMessage = document.createElement("p");
  emptyMessage.className = "form-note";
  emptyMessage.textContent = "There are no active offers right now.";
  panel.replaceChildren(heading, description, grid, emptyMessage);
  return { grid, emptyMessage };
}
const offerCatalog = setupOfferCatalog();
function updateOffers() {
  if (!offerCatalog) return;
  const offers = products.filter(hasOfferPrice);
  renderProducts(offerCatalog.grid.id, offers);
  offerCatalog.emptyMessage.hidden = offers.length > 0;
}
renderProducts("featuredProducts", products.slice(0, 4));
const search = document.getElementById("productSearch"),
  category = document.getElementById("categoryFilter"),
  sort = document.getElementById("sortProducts");
function updateCatalog() {
  let list = [...products];
  if (search)
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(search.value.toLowerCase()) ||
        p.category.toLowerCase().includes(search.value.toLowerCase()),
    );
  if (category && category.value !== "all")
    list = list.filter((p) => p.category === category.value);
  if (sort && sort.value === "low") list.sort((a, b) => a.price - b.price);
  if (sort && sort.value === "high") list.sort((a, b) => b.price - a.price);
  renderProducts("allProducts", list);
  const empty = document.getElementById("noProducts");
  if (empty) empty.classList.toggle("d-none", list.length > 0);
}
if (search) search.addEventListener("input", updateCatalog);
if (category) category.addEventListener("change", updateCatalog);
if (sort) sort.addEventListener("change", updateCatalog);
updateCatalog();
updateOffers();
window.buyProduct = buyProduct;
window.addToCart = addToCart;
document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;
  const cartButton = target.closest(".cart-toggle");
  if (cartButton) {
    event.preventDefault();
    openCart();
    return;
  }
  const productButton = target.closest("[data-product-action]");
  if (productButton) {
    const { productAction, productId } = productButton.dataset;
    if (productAction === "add") addToCart(productId);
    if (productAction === "buy") buyProduct(productId);
    return;
  }
  const actionButton = target.closest("[data-cart-action]");
  if (!actionButton) return;
  const { cartAction, productId } = actionButton.dataset;
  if (cartAction === "quantity") {
    updateCartItem(productId, Number(actionButton.dataset.change));
  } else if (cartAction === "remove") {
    cartItems = cartItems.filter((item) => item.id !== productId);
    saveCart();
  } else if (cartAction === "buy") {
    buyProduct(productId);
  } else if (cartAction === "checkout") {
    const storeProducts = cartItems
      .filter((item) => products.some((product) => product.id === item.id && product.kind === "resell"))
      .flatMap((item) =>
        Array.from(
          { length: item.quantity },
          () => products.find((product) => product.id === item.id),
        ),
      );
    if (!storeProducts.length) return;
    const cartModal = document.getElementById("cartModal");
    cartModal.addEventListener(
      "hidden.bs.modal",
      () => openOrderForProducts(storeProducts, true),
      { once: true },
    );
    bootstrap.Modal.getOrCreateInstance(cartModal).hide();
  }
});
window.addEventListener("storage", (event) => {
  if (event.key === CART_KEY) {
    cartItems = readCart();
    updateCartBadge();
    renderCart();
  }
});
const orderForm = document.getElementById("orderForm");
if (orderForm) {
  setupPakistanAddress(orderForm);
  const detailsNotice = orderForm.querySelector(
    ".form-note:not(.payment-guidance)",
  );
  if (detailsNotice) {
    detailsNotice.dataset.orderNotice = "";
    detailsNotice.setAttribute("role", "status");
    detailsNotice.setAttribute("aria-live", "polite");
    detailsNotice.textContent = "";
  }
  setupPaymentMethods(orderForm);
  updateOrderPaymentCopy(orderForm);
  orderForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const selectedPayment = orderForm.querySelector(
      'select[name="payment"]',
    ).value;
    const isDirect = isDirectPaymentMethod(selectedPayment);
    if (isDirect && !isDirectPaymentConfigured(selectedPayment)) {
      showCartToast(
        `${selectedPayment} account details are not configured yet.`,
      );
      return;
    }
    if (!orderForm.reportValidity()) return;

    // Step 1 -> Step 2: Open the selected wallet's dedicated payment screen
    if (isDirect && orderForm.dataset.checkoutStep !== "payment") {
      setCheckoutStep(orderForm, "payment");
      return;
    }

    const formData = Object.fromEntries(new FormData(orderForm).entries());
    const orderedProducts = getOrderItemsFromForm(orderForm);
    if (!orderedProducts.length) {
      showCartToast("Could not find the selected store product. Please try again.");
      return;
    }
    const activeStepSelector =
      orderForm.dataset.checkoutStep === "payment"
        ? '[data-checkout-step="payment"]'
        : '[data-checkout-step="details"]';
    const activeStep = orderForm.querySelector(activeStepSelector) || orderForm;
    const submitButton = activeStep.querySelector('button[type="submit"]');
    const originalButtonText = submitButton ? submitButton.textContent : "";
    const submitNotice =
      activeStep.querySelector("[data-payment-step-notice]") ||
      orderForm.querySelector("[data-order-notice]");
    const backButton = orderForm.querySelector("[data-checkout-back]");
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Submitting order...";
    }
    if (backButton) backButton.disabled = true;
    if (submitNotice) {
      submitNotice.textContent = "";
      submitNotice.classList.remove("text-danger");
    }

    try {
      const totalPkr = orderedProducts.reduce(
        (sum, product) => sum + Number(product.price || 0),
        0,
      );
      const itemQuantities = new Map();
      orderedProducts.forEach((product) => {
        const id = String(product.id);
        itemQuantities.set(id, (itemQuantities.get(id) || 0) + 1);
      });
      const response = await fetch(`${SUPABASE_URL}/rest/v1/orders`, {
        method: "POST",
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
          Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          name: String(formData.name || "").trim(),
          phone: String(formData.phone || "").trim(),
          country: String(formData.country || "").trim(),
          city: String(formData.city || "").trim(),
          area: String(formData.area || "").trim(),
          street: String(formData.street || "").trim(),
          landmark: String(formData.landmark || "").trim(),
          address: String(formData.address || "").trim(),
          instructions: String(formData.instructions || "").trim(),
          payment_method: formData.payment,
          payment_reference: String(formData.paymentReference || "").trim(),
          items: Array.from(itemQuantities, ([id, quantity]) => ({
            id,
            quantity,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error(await getSupabaseError(response));
      }

      if (orderFromCart) {
        const orderedIds = new Set(orderedProducts.map((product) => product.id));
        cartItems = cartItems.filter((item) => !orderedIds.has(item.id));
        saveCart();
      }
      pendingOrderItems = [];
      orderFromCart = false;
      updateOrderModalHeader("Order complete", "Order submitted");
      const orderSuccess = document.getElementById("orderSuccess");
      const successMessage = orderSuccess?.querySelector("p");
      if (successMessage) {
        successMessage.textContent =
          selectedPayment === "Cash on Delivery"
            ? "Your COD order is confirmed. Payment will be collected on delivery."
            : isDirect
              ? `Your ${selectedPayment} payment reference was submitted. Our team will verify the transfer and confirm your order.`
              : "Your order request was received. The store will contact you to confirm it.";
      }
      if (orderSuccess) {
        const oldReceipt = orderSuccess.querySelector(".order-receipt-summary");
        if (oldReceipt) oldReceipt.remove();
        const tid = String(formData.paymentReference || "").trim();
        const receiptRows = [
          ["Customer", String(formData.name || "").trim()],
          ["Payment Method", selectedPayment],
          ["Amount", `Rs. ${totalPkr.toLocaleString("en-PK")}`],
          ...(tid ? [["Transaction ID (TID)", tid]] : []),
          [
            "Status",
            selectedPayment === "Cash on Delivery"
              ? "Confirmed (COD)"
              : "Pending verification",
          ],
        ];
        orderSuccess.insertAdjacentHTML(
          "beforeend",
          `<dl class="order-receipt-summary">${receiptRows
            .map(
              ([k, v]) =>
                `<div><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`,
            )
            .join("")}</dl>`,
        );
      }
      orderForm.classList.add("d-none");
      orderSuccess?.classList.remove("d-none");
    } catch (error) {
      console.error("Could not submit the order to Supabase.", error);
      if (submitNotice) {
        submitNotice.textContent = `Order was not submitted: ${error.message}`;
        submitNotice.classList.add("text-danger");
      } else {
        showCartToast(`Order was not submitted: ${error.message}`);
      }
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
      }
      if (backButton) backButton.disabled = false;
    }
  });
}
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  const [nameField, emailField, messageField] =
    contactForm.querySelectorAll("input, textarea");
  nameField.name = "name";
  nameField.maxLength = 120;
  emailField.name = "email";
  emailField.maxLength = 254;
  messageField.name = "message";
  messageField.maxLength = 3000;

  const messageNotice = document.getElementById("contactMessage");
  const submitButton = contactForm.querySelector('[type="submit"]');
  const contactDetail = document.querySelector(".contact-detail");
  const contactIntro = contactDetail?.parentElement.querySelector("p");
  if (contactIntro) {
    contactIntro.textContent =
      "For product questions, order support or general enquiries, email or call us below.";
  }
  if (messageNotice) {
    messageNotice.textContent =
      "Your message will be sent to our team. Please do not include passwords or payment credentials.";
    messageNotice.setAttribute("role", "status");
    messageNotice.setAttribute("aria-live", "polite");
  }
  submitButton.textContent = "Send message ↗";

  const contactDetails = document.querySelectorAll(".contact-detail p");
  if (contactDetails.length >= 2) {
    const emailLink = document.createElement("a");
    emailLink.href = "mailto:majidkhan202611@gmail.com";
    emailLink.textContent = "majidkhan202611@gmail.com";
    contactDetails[0].replaceChildren(emailLink);

    const phoneLink = document.createElement("a");
    phoneLink.href = "tel:+923095525699";
    phoneLink.textContent = "03095525699";
    contactDetails[1].replaceChildren(phoneLink);
  }

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    submitButton.disabled = true;
    submitButton.textContent = "Sending message...";
    if (messageNotice) {
      messageNotice.textContent = "";
      messageNotice.classList.remove("text-danger");
    }

    try {
      const response = await fetch(
        `${SUPABASE_URL}/rest/v1/contact_messages`,
        {
          method: "POST",
          headers: {
            apikey: SUPABASE_PUBLISHABLE_KEY,
            Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
            "Content-Type": "application/json",
            Prefer: "return=minimal",
          },
          body: JSON.stringify({
            name: nameField.value.trim(),
            email: emailField.value.trim(),
            message: messageField.value.trim(),
          }),
        },
      );
      if (!response.ok) throw new Error(await getSupabaseError(response));

      contactForm.reset();
      if (messageNotice) {
        messageNotice.textContent =
          "Thank you. Your message was sent to our team.";
      }
    } catch (error) {
      console.error("Could not send the contact message to Supabase.", error);
      if (messageNotice) {
        messageNotice.textContent = `Message was not sent: ${error.message}`;
        messageNotice.classList.add("text-danger");
      }
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Send message ↗";
    }
  });
}
document
  .querySelectorAll("#year")
  .forEach((el) => (el.textContent = new Date().getFullYear()));
const socialChannels = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/share/1E8FbuEBe7/",
    icon: '<path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2V10H7.5v3h2.7v8z"/>',
  },
  {
    name: "YouTube",
    url: "https://youtube.com/@majidkhan-m3c?si=iTPXaf1BkXDz2O8v",
    icon: '<path d="M22 12s0-3.3-.4-4.9a2.5 2.5 0 0 0-1.7-1.7C18.4 5 12 5 12 5s-6.4 0-7.9.4a2.5 2.5 0 0 0-1.7 1.7C2 8.7 2 12 2 12s0 3.3.4 4.9a2.5 2.5 0 0 0 1.7 1.7C5.6 19 12 19 12 19s6.4 0 7.9-.4a2.5 2.5 0 0 0 1.7-1.7C22 15.3 22 12 22 12z"/><path d="m10 15 5-3-5-3z" fill="#fff"/>',
  },
  {
    name: "WhatsApp",
    url: "https://wa.me/923095525699",
    icon: '<path d="M20.5 11.6a8.4 8.4 0 0 1-12.4 7.3L3 20l1.2-4.9a8.4 8.4 0 1 1 16.3-3.5z" fill="none"/><path d="M8.2 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.9c.1.2 0 .4-.1.6l-.6.7c-.2.2-.2.4-.1.6a7 7 0 0 0 3.4 3c.3.1.5.1.6-.1l.8-.9c.2-.2.4-.3.6-.2l1.8.9c.3.1.4.3.4.5 0 .3-.2 1.4-.8 1.8-.6.5-1.4.7-2.3.4-1.1-.3-2.5-.9-4.1-2.4-1.2-1.1-2.1-2.5-2.4-3.6-.3-1.1 0-2 .4-2.6.2-.3.5-.5.9-.6z"/>',
  },
  {
    name: "Email",
    url: "mailto:majidkhan202611@gmail.com",
    icon: '<rect x="3" y="5" width="18" height="14" rx="2" fill="none"/><path d="m4 7 8 6 8-6" fill="none"/>',
  },
];
function renderSocialLinks() {
  const footerIntro = document.querySelector(".footer-top > div:first-child");
  if (!footerIntro || footerIntro.querySelector(".social-links")) return;
  const icons = socialChannels
    .map(({ name, url, icon }) => {
      const svg = `<svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>`;
      const externalAttributes = url.startsWith("http")
        ? ' target="_blank" rel="noopener noreferrer"'
        : "";
      return url
        ? `<a class="social-icon" href="${url}" aria-label="${name}" title="${name}"${externalAttributes}>${svg}</a>`
        : `<span class="social-icon is-unconfigured" role="img" aria-label="${name} link not configured" title="${name} link not configured">${svg}</span>`;
    })
    .join("");
  footerIntro.insertAdjacentHTML(
    "beforeend",
    `<nav class="social-links" aria-label="Social media">${icons}</nav>`,
  );
}
function setupWhatsAppFloat() {
  if (/\/admin-panel(?:\/|$)/i.test(window.location.pathname)) return;
  const footer = document.querySelector(".site-footer");
  if (!footer || document.querySelector(".whatsapp-float")) return;

  const whatsappChannel = socialChannels.find(
    (channel) => channel.name === "WhatsApp",
  );
  if (!whatsappChannel) {
    throw new Error("The WhatsApp contact icon is not configured.");
  }

  const button = document.createElement("a");
  button.className = "whatsapp-float";
  button.href = `https://wa.me/${WHATSAPP_CONTACT_NUMBER}?text=${encodeURIComponent(WHATSAPP_PREFILLED_MESSAGE)}`;
  button.target = "_blank";
  button.rel = "noopener noreferrer";
  button.setAttribute("aria-label", "Chat with us on WhatsApp");
  button.title = "Chat with us on WhatsApp";
  button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${whatsappChannel.icon}</svg><span>Chat with us</span>`;
  document.body.append(button);

  const updateFooterVisibility = () => {
    const bounds = footer.getBoundingClientRect();
    button.classList.toggle(
      "is-footer-visible",
      bounds.top < window.innerHeight && bounds.bottom > 0,
    );
  };
  if ("IntersectionObserver" in window) {
    const footerObserver = new IntersectionObserver(([entry]) => {
      button.classList.toggle("is-footer-visible", entry.isIntersecting);
    });
    footerObserver.observe(footer);
  } else {
    updateFooterVisibility();
    window.addEventListener("scroll", updateFooterVisibility, {
      passive: true,
    });
    window.addEventListener("resize", updateFooterVisibility);
  }

  const cartToast = document.getElementById("cartToast");
  if (cartToast && "MutationObserver" in window) {
    const cartToastObserver = new MutationObserver(() => {
      button.classList.toggle(
        "is-raised",
        cartToast.classList.contains("is-visible"),
      );
    });
    cartToastObserver.observe(cartToast, {
      attributes: true,
      attributeFilter: ["class"],
    });
  }
}
function normalizeNavPath(pathname) {
  let clean = String(pathname || "/").toLowerCase();
  clean = clean.replace(/\/index\.html$/i, "/");
  if (clean.length > 1 && clean.endsWith("/")) {
    clean = clean.slice(0, -1);
  }
  clean = clean.replace(/\.html$/i, "");
  return clean || "/";
}
function setupActiveNavLinks() {
  const navLinks = document.querySelectorAll(".navbar .navbar-nav .nav-link[href]");
  if (!navLinks.length) return;
  const currentPath = normalizeNavPath(window.location.pathname);

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (!href) return;
    let linkPath = "";
    try {
      linkPath = normalizeNavPath(new URL(href, window.location.href).pathname);
    } catch {
      return;
    }
    const isCurrent = linkPath === currentPath;
    link.classList.toggle("active", isCurrent);
    if (isCurrent) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}
setupActiveNavLinks();
renderSocialLinks();
setupWhatsAppFloat();
// Gentle scroll-reveal animation for longer page sections.
document.addEventListener("DOMContentLoaded", () => {
  const candidates = document.querySelectorAll(
    [
      ".section-space, .category-tile, .process-card, .benefit-card, .route-card",
      ".offer-info-card, .value-card, .support-card, .info-panel, .admin-table",
      ".story-image, .step-list > div, .promo-copy, .promo-visual",
      ".about-business-visual, .about-note, .contact-detail, .contact-form",
      ".contact-support-band .container > .eyebrow",
      ".contact-support-band .container > h2",
      ".home-page #featuredProducts > div",
    ].join(", "),
  );
  candidates.forEach((el) => el.classList.add("reveal"));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.01 },
    );
    candidates.forEach((el) => observer.observe(el));
  } else {
    candidates.forEach((el) => el.classList.add("is-visible"));
  }
});
