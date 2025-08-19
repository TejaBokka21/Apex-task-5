/* ========= Utilities ========= */
const qs = (s, sc = document) => sc.querySelector(s);
const qsa = (s, sc = document) => [...sc.querySelectorAll(s)];
const clamp = (n, min, max) => Math.max(min, Math.min(n, max));

/* Year */
qs("#year").textContent = new Date().getFullYear();

/* No-JS helper */
document.body.classList.remove("no-js");

/* ========= Mobile Nav ========= */
const navToggle = qs("#navToggle");
const nav = qs("#nav");
navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

/* ========= Theme Toggle ========= */
const THEME_KEY = "capstone_theme";
const themeToggle = qs("#themeToggle");
const applyTheme = (mode) => {
  document.documentElement.dataset.theme = mode;
};
const storedTheme = localStorage.getItem(THEME_KEY);
if (storedTheme) applyTheme(storedTheme);
themeToggle.addEventListener("click", () => {
  const current =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(current);
  localStorage.setItem(THEME_KEY, current);
});

/* ========= Reveal on view (progressive, reduced-motion aware) ========= */
const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReduced && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  qsa(".reveal").forEach((el) => io.observe(el));
} else {
  qsa(".reveal").forEach((el) => el.classList.add("in"));
}

/* ========= Demo Product Data ========= */
const products = [
  {
    id: 1,
    name: "Aero Laptop",
    price: 799,
    rating: 4.6,
    category: "tech",
    img: "images/product-1.jpg",
  },
  {
    id: 2,
    name: "Studio Headphones",
    price: 129,
    rating: 4.3,
    category: "tech",
    img: "images/product-2.jpg",
  },
  {
    id: 3,
    name: "Minimal Tee",
    price: 29,
    rating: 4.1,
    category: "fashion",
    img: "images/product-3.jpg",
  },
  {
    id: 4,
    name: "Comfort Sofa",
    price: 499,
    rating: 4.4,
    category: "home",
    img: "images/product-4.jpg",
  },
  {
    id: 5,
    name: "Smart Watch",
    price: 199,
    rating: 4.7,
    category: "fashion",
    img: "images/product-5.jpg",
  },
  {
    id: 6,
    name: "LED Desk Lamp",
    price: 59,
    rating: 4.2,
    category: "home",
    img: "images/product-6.jpg",
  },
];

/* ========= Render Products ========= */
const productGrid = qs("#productGrid");
const filterCategory = qs("#filterCategory");
const filterPrice = qs("#filterPrice");
const sortBy = qs("#sortBy");

function inPriceRange(p, key) {
  if (key === "any") return true;
  const [min, max] = key.split("-").map(Number);
  return p.price >= min && p.price <= max;
}

function renderProducts(list) {
  productGrid.innerHTML = "";
  const frag = document.createDocumentFragment();
  list.forEach((p) => {
    const card = document.createElement("article");
    card.className = "card reveal";
    card.innerHTML = `
      <img alt="${p.name}" src="${p.img}" loading="lazy" decoding="async" />
      <div class="card-body">
        <h3>${p.name}</h3>
        <p class="muted">₹${p.price} • ★ ${p.rating}</p>
        <div class="tag-row"><span>${p.category}</span></div>
        <button class="btn btn-primary" data-add="${p.id}">Add to cart</button>
      </div>`;
    frag.appendChild(card);
  });
  productGrid.appendChild(frag);

  // bind add buttons
  qsa("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(Number(btn.dataset.add)));
  });
}
function currentList() {
  let list = products.filter(
    (p) =>
      (filterCategory.value === "all" || p.category === filterCategory.value) &&
      inPriceRange(p, filterPrice.value)
  );
  switch (sortBy.value) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "rating-desc":
      list.sort((a, b) => b.rating - a.rating);
      break;
    default:
      break;
  }
  return list;
}
renderProducts(currentList());
[filterCategory, filterPrice, sortBy].forEach((el) =>
  el.addEventListener("change", () => renderProducts(currentList()))
);

/* ========= Cart (Drawer + localStorage) ========= */
const CART_KEY = "capstone_cart";
const cartBtn = qs("#openCart");
const cartClose = qs("#closeCart");
const drawer = qs("#cartDrawer");
const scrim = qs("#scrim");
const cartItems = qs("#cartItems");
const cartTotal = qs("#cartTotal");
const cartCount = qs("#cartCount");

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
}
function setCart(v) {
  localStorage.setItem(CART_KEY, JSON.stringify(v));
}

function openCart() {
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  scrim.hidden = false;
}
function closeCart() {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  scrim.hidden = true;
}

cartBtn.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
scrim.addEventListener("click", closeCart);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCart();
});

function addToCart(id) {
  const prod = products.find((p) => p.id === id);
  if (!prod) return;
  const cart = getCart();
  const ex = cart.find((i) => i.id === id);
  if (ex) ex.qty = clamp(ex.qty + 1, 1, 99);
  else
    cart.push({
      id: prod.id,
      name: prod.name,
      price: prod.price,
      img: prod.img,
      qty: 1,
    });
  setCart(cart);
  renderCart();
  openCart();
}

function renderCart() {
  const cart = getCart();
  cartItems.innerHTML = "";
  let total = 0;
  let count = 0;
  const frag = document.createDocumentFragment();
  cart.forEach((item) => {
    total += item.price * item.qty;
    count += item.qty;
    const li = document.createElement("li");
    li.innerHTML = `
      <img src="${item.img}" alt="${item.name}" loading="lazy" width="56" height="56"/>
      <div>
        <strong>${item.name}</strong>
        <div class="muted">₹${item.price} × 
          <button class="icon-btn" data-dec="${item.id}" aria-label="Decrease quantity">−</button>
          <span>${item.qty}</span>
          <button class="icon-btn" data-inc="${item.id}" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button class="icon-btn" data-rem="${item.id}" aria-label="Remove item">✕</button>`;
    frag.appendChild(li);
  });
  cartItems.appendChild(frag);
  cartTotal.textContent = ₹${total.toFixed(0)};
  cartCount.textContent = count;

  // bind
  qsa("[data-inc]").forEach((b) =>
    b.addEventListener("click", () => qty(+b.dataset.inc, +1))
  );
  qsa("[data-dec]").forEach((b) =>
    b.addEventListener("click", () => qty(+b.dataset.dec, -1))
  );
  qsa("[data-rem]").forEach((b) =>
    b.addEventListener("click", () => removeItem(+b.dataset.rem))
  );
}
function qty(id, delta) {
  const cart = getCart();
  const it = cart.find((i) => i.id === id);
  if (!it) return;
  it.qty = clamp(it.qty + delta, 0, 99);
  if (it.qty === 0) cart.splice(cart.indexOf(it), 1);
  setCart(cart);
  renderCart();
}
function removeItem(id) {
  const cart = getCart().filter((i) => i.id !== id);
  setCart(cart);
  renderCart();
}
renderCart();

qs("#checkoutBtn").addEventListener("click", () => {
  const cart = getCart();
  if (!cart.length) return alert("Your cart is empty.");
  alert("Pretend checkout complete ✅");
  setCart([]);
  renderCart();
  closeCart();
});

/* ========= Contact Form Validation ========= */
const form = qs("#contactForm");
const formMsg = qs("#formMessage");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = qs("#name").value.trim();
  const email = qs("#email").value.trim();
  const msg = qs("#message").value.trim();

  if (!name || !email || !msg) {
    formMsg.style.color = "var(--danger)";
    formMsg.textContent = "Please fill all required fields.";
    return;
  }
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  if (!emailOk) {
    formMsg.style.color = "var(--danger)";
    formMsg.textContent = "Please enter a valid email.";
    return;
  }
  formMsg.style.color = "var(--primary)";
  formMsg.textContent = "Message sent (demo). Thank you!";
  form.reset();
});

/* ========= Performance niceties ========= */
/* lazy: already added with loading="lazy"
   defer: script included with defer
   minimal DOM writes: use fragments above
*/