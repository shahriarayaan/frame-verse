// =========================================================
// 1. FIREBASE CONFIGURATION (Replace with your own keys)
// =========================================================
const firebaseConfig = {
  apiKey: "AIzaSyAf6kUvvt27ECxujnuDAQUthRglnA-kSfQ",
  authDomain: "frame-verse.firebaseapp.com",
  databaseURL: "https://frame-verse-default-rtdb.firebaseio.com/",
  projectId: "frame-verse",
  storageBucket: "frame-verse.firebasestorage.app",
  messagingSenderId: "525069275703",
  appId: "1:525069275703:web:874b1745c50cdcbedce5b2"
};

let db = null;
try {
  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }
  db = firebase.database();
} catch (err) {
  console.warn("Firebase not configured yet:", err);
}

// =========================================================
// 2. YOUR CONTACT & BKASH DETAILS
// =========================================================
const BKASH_NUMBER = "01621468100";
const WHATSAPP_NUMBER = "8801621468100"; // Country code + number
const MESSENGER_USERNAME = "FrameVerse"; // Your FB Page username

// =========================================================
// 3. PRODUCT DATA (Each frame has 4-5 images + code + desc)
// =========================================================
const PRODUCTS = [
  {
    id: "fv-m101",
    code: "FV-M101",
    category: "men",
    catLabel: "Men • Square Acetate",
    name: "Classic Matte Black",
    price: 1250,
    badge: "Bestseller",
    badgeClass: "",
    desc: "Crafted from lightweight matte-finish acetate for all-day comfort. Features durable spring hinges and a sharp rectangular silhouette perfect for office or casual wear.",
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?w=800",
      "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=800"
    ]
  },
  {
    id: "fv-m102",
    code: "FV-M102",
    category: "men",
    catLabel: "Men • Titanium Half-Rim",
    name: "Executive Navy Steel",
    price: 1650,
    badge: "New",
    badgeClass: "aqua",
    desc: "Ultra-slim titanium half-rim frame with adjustable silicone nose pads. Built for professionals seeking a clean, modern look.",
    images: [
      "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800",
      "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=800",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=800",
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800"
    ]
  },
  {
    id: "fv-m103",
    code: "FV-M103",
    category: "men",
    catLabel: "Men • Wayfarer",
    name: "Urban Tortoise Shell",
    price: 1350,
    badge: "",
    badgeClass: "",
    desc: "Timeless tortoise-shell pattern blended with a modern wayfarer cut. Comfortable weight and blue-cut lens friendly.",
    images: [
      "https://images.unsplash.com/photo-1577803645773-f96470509666?w=800",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800",
      "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=800",
      "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800"
    ]
  },
  {
    id: "fv-w201",
    code: "FV-W201",
    category: "women",
    catLabel: "Women • Cat-Eye",
    name: "Rose Gold Elegance",
    price: 1450,
    badge: "Trending",
    badgeClass: "gold",
    desc: "Chic cat-eye silhouette finished in soft rose gold alloy. Lightweight and designed to flatter oval and round face shapes.",
    images: [
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=800",
      "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800",
      "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=800",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800"
    ]
  },
  {
    id: "fv-w202",
    code: "FV-W202",
    category: "women",
    catLabel: "Women • Oversized Round",
    name: "Aqua Breeze Clear",
    price: 1300,
    badge: "",
    badgeClass: "",
    desc: "Crystal-clear frame with a hint of ocean aqua tint. Oversized round lenses deliver effortless everyday style.",
    images: [
      "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=800",
      "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=800",
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?w=800"
    ]
  },
  {
    id: "fv-w203",
    code: "FV-W203",
    category: "women",
    catLabel: "Women • Geometric Metal",
    name: "Aura Slim Gold",
    price: 1550,
    badge: "Light",
    badgeClass: "aqua",
    desc: "Delicate geometric metal frame crafted for minimalists. Feather-light construction that feels barely there.",
    images: [
      "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=800",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=800",
      "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800",
      "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=800"
    ]
  },
  {
    id: "fv-u301",
    code: "FV-U301",
    category: "unisex",
    catLabel: "Unisex • TR90 Round",
    name: "Crystal Transparent",
    price: 1150,
    badge: "Popular",
    badgeClass: "",
    desc: "Flexible TR90 transparent round frame suited for every wardrobe. Scratch-resistant finish and prescription ready.",
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800",
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?w=800",
      "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=800"
    ]
  },
  {
    id: "fv-u302",
    code: "FV-U302",
    category: "unisex",
    catLabel: "Unisex • Hexagonal Metal",
    name: "Retro Vintage Silver",
    price: 1400,
    badge: "",
    badgeClass: "",
    desc: "Vintage-inspired hexagonal rim crafted from polished stainless steel. Comfortable for long screen sessions.",
    images: [
      "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=800",
      "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=800",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800"
    ]
  },
  {
    id: "fv-u303",
    code: "FV-U303",
    category: "unisex",
    catLabel: "Unisex • Minimalist",
    name: "Matte Charcoal Slim",
    price: 1250,
    badge: "Blue-Cut",
    badgeClass: "gold",
    desc: "Sleek matte charcoal frame engineered for all-day comfort. Pairs seamlessly with blue-cut and photochromic lenses.",
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?w=800",
      "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=800",
      "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800"
    ]
  }
];

// =========================================================
// 4. PRELOADER (1 Second -> Slide Up)
// =========================================================
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add("slide-up");
    }, 1000);
  }
});

// =========================================================
// 5. CUSTOM MOUSE FOLLOWER
// =========================================================
const cursorDot = document.getElementById("cursorDot");
const cursorOutline = document.getElementById("cursorOutline");
if (cursorDot && cursorOutline) {
  window.addEventListener("mousemove", (e) => {
    cursorDot.style.left = `${e.clientX}px`;
    cursorDot.style.top = `${e.clientY}px`;
    cursorOutline.style.left = `${e.clientX}px`;
    cursorOutline.style.top = `${e.clientY}px`;
  });
}

// =========================================================
// 6. MAGNETIC PRODUCT CARDS + RENDER GRIDS (index.html)
// =========================================================
function attachMagneticEffect(card) {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    card.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px) scale(1.02)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "translate(0px, 0px) scale(1)";
  });
}

function renderProductGrids() {
  const grids = {
    men: document.getElementById("menGrid"),
    women: document.getElementById("womenGrid"),
    unisex: document.getElementById("unisexGrid")
  };

  if (!grids.men && !grids.women && !grids.unisex) return;

  PRODUCTS.forEach((product) => {
    const targetGrid = grids[product.category];
    if (!targetGrid) return;

    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-img">
        ${product.badge ? `<span class="badge ${product.badgeClass}">${product.badge}</span>` : ""}
        <img src="${product.images[0]}" alt="${product.name}" />
      </div>
      <div class="product-info">
        <div class="product-cat">${product.catLabel}</div>
        <div class="product-title">${product.name}</div>
        <div class="product-code-mini">Code: ${product.code}</div>
        <div class="product-bottom">
          <span class="price">৳ ${product.price.toLocaleString()}</span>
          <button type="button" class="order-now-btn" data-id="${product.id}">Order Now</button>
        </div>
      </div>
    `;

    // Clicking card opens separate product.html page
    card.addEventListener("click", (e) => {
      if (e.target.classList.contains("order-now-btn")) {
        e.stopPropagation();
        openOrderModal(product);
        return;
      }
      window.location.href = `product.html?id=${encodeURIComponent(product.id)}`;
    });

    attachMagneticEffect(card);
    targetGrid.appendChild(card);
  });
}

// =========================================================
// 7. SEPARATE PRODUCT DETAILS PAGE (product.html)
// =========================================================
function initProductDetailPage() {
  const gallery = document.getElementById("detailGallery");
  if (!gallery) return;

  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");
  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];

  document.getElementById("detailCategory").textContent = product.catLabel;
  document.getElementById("detailTitle").textContent = product.name;
  document.getElementById("detailCode").textContent = `Product Code: ${product.code}`;
  document.getElementById("detailPrice").textContent = `৳ ${product.price.toLocaleString()}`;
  document.getElementById("detailDesc").textContent = product.desc;

  // WhatsApp & Messenger Links
  const wpMsg = encodeURIComponent(`Hello FrameVerse! I am interested in ${product.name} (Code: ${product.code}).`);
  document.getElementById("wpContactBtn").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${wpMsg}`;
  document.getElementById("msgrContactBtn").href = `https://m.me/${MESSENGER_USERNAME}`;

  // 4-5 Image Grid + Lightbox
  const lightbox = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  product.images.forEach((imgUrl) => {
    const img = document.createElement("img");
    img.src = imgUrl;
    img.alt = product.name;
    img.addEventListener("click", () => {
      lightboxImg.src = imgUrl;
      lightbox.classList.add("active");
    });
    gallery.appendChild(img);
  });

  document.getElementById("closeLightbox").addEventListener("click", () => {
    lightbox.classList.remove("active");
  });
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("active");
  });

  document.getElementById("detailOrderBtn").addEventListener("click", () => {
    openOrderModal(product);
  });
}

// =========================================================
// 8. ORDER MODAL + BKASH COD/ONLINE + FIREBASE SAVE
// =========================================================
let selectedProduct = null;

function openOrderModal(product) {
  selectedProduct = product;
  const modal = document.getElementById("orderModal");
  const summary = document.getElementById("orderProductSummary");
  summary.textContent = `${product.name} (${product.code}) — ৳ ${product.price.toLocaleString()}`;
  document.getElementById("orderStatus").textContent = "";
  updateBkashInstructions();
  modal.classList.add("active");
}

function updateBkashInstructions() {
  if (!selectedProduct) return;
  const method = document.querySelector('input[name="paymentMethod"]:checked').value;
  const amountText = document.getElementById("bkashAmountText");
  const bkashNumberEl = document.querySelector(".bkash-number");
  bkashNumberEl.textContent = `${BKASH_NUMBER} (Personal / Send Money)`;

  if (method === "COD") {
    amountText.innerHTML = `Send Money <strong>150 TK</strong> (Delivery Charge Advance) via bKash to:`;
  } else {
    amountText.innerHTML = `Send Money <strong>${selectedProduct.price.toLocaleString()} TK</strong> (Full Payment) via bKash to:`;
  }
}

document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
  radio.addEventListener("change", updateBkashInstructions);
});

const closeOrderBtn = document.getElementById("closeOrderModal");
if (closeOrderBtn) {
  closeOrderBtn.addEventListener("click", () => {
    document.getElementById("orderModal").classList.remove("active");
  });
}

const orderForm = document.getElementById("orderForm");
if (orderForm) {
  orderForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!selectedProduct) return;

    const method = document.querySelector('input[name="paymentMethod"]:checked').value;
    const paidAmount = method === "COD" ? 150 : selectedProduct.price;
    const orderData = {
      name: document.getElementById("custName").value.trim(),
      phone: document.getElementById("custPhone").value.trim(),
      address: document.getElementById("custAddress").value.trim(),
      productId: selectedProduct.id,
      productCode: selectedProduct.code,
      productName: selectedProduct.name,
      productPrice: selectedProduct.price,
      paymentMethod: method,
      paidAmount,
      transactionId: document.getElementById("trxId").value.trim(),
      createdAt: new Date().toISOString()
    };

    const statusEl = document.getElementById("orderStatus");
    const submitBtn = document.getElementById("confirmOrderBtn");
    submitBtn.disabled = true;
    statusEl.textContent = "Saving your order...";

    try {
      if (db) {
        // Saves inside Firebase Realtime Database -> users node
        await db.ref("users").push(orderData);
      }
      statusEl.textContent = "✅ Order confirmed! We will contact you shortly.";
      orderForm.reset();
    } catch (err) {
      statusEl.textContent = "❌ Error saving order. Please check Firebase config.";
      console.error(err);
    } finally {
      submitBtn.disabled = false;
    }
  });
}

// Initialize everything
renderProductGrids();
initProductDetailPage();