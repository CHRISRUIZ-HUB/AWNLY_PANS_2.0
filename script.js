const products = [
  {
    id: 1,
    name: "Classic Non-Stick Fry Pan",
    category: "Pans",
    price: 1299,
    image: "https://images.unsplash.com/photo-1584990347449-a9f6f5d4d1f3?auto=format&fit=crop&w=900&q=80",
    description: "Reliable non-stick performance for daily frying and sautéing."
  },
  {
    id: 2,
    name: "Cast Iron Skillet",
    category: "Pans",
    price: 1899,
    image: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=900&q=80",
    description: "Heavy-duty skillet for searing, roasting, and long-term kitchen use."
  },
  {
    id: 3,
    name: "Tri-Ply Sauce Pan",
    category: "Cookware",
    price: 1599,
    image: "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=900&q=80",
    description: "Even heat distribution for sauces, soups, and precision cooking."
  },
  {
    id: 4,
    name: "Chef Cooking Pot",
    category: "Cookware",
    price: 2199,
    image: "https://images.unsplash.com/photo-1625944525533-473f1b3d54f6?auto=format&fit=crop&w=900&q=80",
    description: "Spacious and durable pot for meal prep, stews, and family cooking."
  },
  {
    id: 5,
    name: "Silicone Utensil Set",
    category: "Accessories",
    price: 899,
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80",
    description: "Kitchen-ready tools that pair well with non-stick cookware."
  },
  {
    id: 6,
    name: "Glass Lid Pan Set",
    category: "Pans",
    price: 2499,
    image: "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=900&q=80",
    description: "Premium pan set with clear lids for better cooking visibility."
  }
];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const cartBtn = document.getElementById("cartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartPanel = document.getElementById("cartPanel");
const pageOverlay = document.getElementById("pageOverlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const checkoutBtn = document.getElementById("checkoutBtn");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const todayDate = document.getElementById("todayDate");
const todayTime = document.getElementById("todayTime");

let selectedCategory = "All";
let cart = JSON.parse(localStorage.getItem("onlyPansCart")) || [];

function peso(value) {
  return value.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function renderProducts() {
  const term = searchInput.value.trim().toLowerCase();

  const filtered = products.filter(product => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(term) ||
      product.description.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  if (!filtered.length) {
    productGrid.innerHTML = `<div class="empty-state">No products found.</div>`;
    return;
  }

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <div class="product-body">
        <div class="product-category">${product.category}</div>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-price-row">
          <span class="product-price">₱${peso(product.price)}</span>
          <button class="add-cart" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join("");
}

function saveCart() {
  localStorage.setItem("onlyPansCart", JSON.stringify(cart));
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    const product = products.find(item => item.id === id);
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  renderCart();
  openCart();
}

function changeQty(id, amount) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  item.qty += amount;
  if (item.qty <= 0) {
    cart = cart.filter(entry => entry.id !== id);
  }
  saveCart();
  renderCart();
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
}

function renderCart() {
  if (!cart.length) {
    cartItems.innerHTML = `<div class="empty-state">Your cart is empty.</div>`;
    cartTotal.textContent = "0.00";
    cartCount.textContent = "0";
    return;
  }

  let total = 0;
  let totalCount = 0;

  cartItems.innerHTML = cart.map(item => {
    total += item.price * item.qty;
    totalCount += item.qty;
    return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <h4>${item.name}</h4>
          <div class="cart-meta">₱${peso(item.price)}</div>
          <div class="qty-row">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <button class="remove-item" onclick="removeItem(${item.id})">Remove</button>
      </div>
    `;
  }).join("");

  cartTotal.textContent = peso(total);
  cartCount.textContent = totalCount;
}

function openCart() {
  cartPanel.classList.add("open");
  pageOverlay.classList.add("show");
}

function closeCart() {
  cartPanel.classList.remove("open");
  pageOverlay.classList.remove("show");
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    selectedCategory = button.dataset.category;
    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);
cartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
pageOverlay.addEventListener("click", closeCart);
menuToggle.addEventListener("click", () => mainNav.classList.toggle("open"));

checkoutBtn.addEventListener("click", () => {
  if (!cart.length) {
    alert("Your cart is empty.");
    return;
  }
  alert("Checkout is currently a demo. Connect this later to Stripe, PayPal, or your preferred payment option.");
});

function updateDateTime() {
  const now = new Date();
  todayDate.textContent = now.toLocaleDateString("en-PH", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  todayTime.textContent = now.toLocaleTimeString("en-PH", {
    hour: "numeric",
    minute: "2-digit"
  });
}

function initHeroSlider() {
  const slides = document.querySelectorAll(".hero-slide");
  let current = 0;

  setInterval(() => {
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
  }, 5000);
}

renderProducts();
renderCart();
updateDateTime();
initHeroSlider();
setInterval(updateDateTime, 1000);
