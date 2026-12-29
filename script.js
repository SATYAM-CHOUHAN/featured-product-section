// Featured Product — vanilla JavaScript only.
// One small hardcoded data set drives the colour image swap and the
// per-colour size stock, the same way variant data would come from Shopify.

const VARIANTS = [
  {
    id: "ivory",
    colour: "Ivory White",
    swatch: "#f3eee3",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1100&q=85",
    alt: "Essential cotton tee in ivory white",
    stock: { S: 6, M: 12, L: 0, XL: 4 },
  },
  {
    id: "sage",
    colour: "Sage Green",
    swatch: "#9caf88",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1100&q=85",
    alt: "Essential cotton tee in sage green",
    stock: { S: 0, M: 8, L: 5, XL: 0 },
  },
  {
    id: "charcoal",
    colour: "Charcoal",
    swatch: "#3a3a3a",
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1100&q=85",
    alt: "Essential cotton tee in charcoal",
    stock: { S: 3, M: 0, L: 9, XL: 7 },
  },
];

const RECOMMENDATIONS = [
  { name: "Relaxed Linen Shirt", price: "₹2,199", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80", alt: "Relaxed linen shirt" },
  { name: "Everyday Crew Tee", price: "₹1,299", image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=700&q=80", alt: "Everyday crew neck tee" },
  { name: "Classic Fit Polo", price: "₹1,799", image: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=700&q=80", alt: "Classic fit polo shirt" },
  { name: "Weekend Overshirt", price: "₹2,499", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80", alt: "Weekend overshirt" },
];

const state = { variant: VARIANTS[0], size: null, quantity: 1, cartCount: 0 };

const el = {
  image: document.getElementById("productImage"),
  badge: document.getElementById("mediaBadge"),
  thumbs: document.getElementById("thumbRow"),
  swatches: document.getElementById("colourSwatches"),
  sizes: document.getElementById("sizeOptions"),
  selectedColour: document.getElementById("selectedColour"),
  selectedSize: document.getElementById("selectedSize"),
  stockNote: document.getElementById("stockNote"),
  qtyValue: document.getElementById("qtyValue"),
  cartCount: document.getElementById("cartCount"),
  feedback: document.getElementById("cartFeedback"),
  cardRow: document.getElementById("cardRow"),
};

function renderColours() {
  el.swatches.innerHTML = "";
  el.thumbs.innerHTML = "";
  VARIANTS.forEach((variant) => {
    const isActive = variant.id === state.variant.id;

    const swatch = document.createElement("button");
    swatch.type = "button";
    swatch.className = "swatch";
    swatch.style.background = variant.swatch;
    swatch.setAttribute("aria-label", `Colour ${variant.colour}`);
    swatch.setAttribute("aria-pressed", String(isActive));
    swatch.addEventListener("click", () => selectVariant(variant));
    el.swatches.appendChild(swatch);

    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = "thumb";
    thumb.setAttribute("aria-label", `View ${variant.colour}`);
    thumb.setAttribute("aria-pressed", String(isActive));
    thumb.innerHTML = `<img src="${variant.image}" alt="" loading="lazy" />`;
    thumb.addEventListener("click", () => selectVariant(variant));
    el.thumbs.appendChild(thumb);
  });
}

function renderSizes() {
  el.sizes.innerHTML = "";
  Object.entries(state.variant.stock).forEach(([size, stock]) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "size-btn";
    btn.textContent = stock > 0 ? size : `${size} · Out`;
    btn.disabled = stock === 0;
    btn.setAttribute("aria-pressed", String(state.size === size));
    btn.setAttribute("aria-label", stock > 0 ? `Size ${size}, in stock` : `Size ${size}, out of stock`);
    btn.addEventListener("click", () => {
      state.size = size;
      el.selectedSize.textContent = size;
      el.stockNote.textContent = stock <= 5 ? `Only ${stock} left in ${state.variant.colour}, size ${size}.` : `${size} is in stock in ${state.variant.colour}.`;
      renderSizes();
    });
    el.sizes.appendChild(btn);
  });
}

function selectVariant(variant) {
  state.variant = variant;
  // If the previously chosen size is sold out in the new colour, clear it
  // so the user can never add an out-of-stock variant to the cart.
  if (state.size && variant.stock[state.size] === 0) {
    state.size = null;
    el.selectedSize.textContent = "Select a size";
  }

  el.image.classList.add("fading");
  const preload = new Image();
  preload.onload = () => {
    el.image.src = variant.image;
    el.image.alt = variant.alt;
    el.image.classList.remove("fading");
  };
  preload.src = variant.image;

  el.badge.textContent = variant.colour;
  el.selectedColour.textContent = variant.colour;
  const soldOut = Object.entries(variant.stock).filter(([, n]) => n === 0).map(([s]) => s);
  el.stockNote.textContent = soldOut.length
    ? `In ${variant.colour}, size ${soldOut.join(" and ")} ${soldOut.length > 1 ? "are" : "is"} out of stock.`
    : `All sizes are in stock in ${variant.colour}.`;

  renderColours();
  renderSizes();
}

function addToCart(amount, label) {
  state.cartCount += amount;
  el.cartCount.textContent = state.cartCount;
  el.cartCount.classList.add("bump");
  setTimeout(() => el.cartCount.classList.remove("bump"), 220);
  el.feedback.textContent = `Added to bag: ${label}. Your bag now has ${state.cartCount} item${state.cartCount === 1 ? "" : "s"}.`;
}

document.getElementById("addToCart").addEventListener("click", () => {
  if (!state.size) {
    el.feedback.textContent = "Please select a size first — out-of-stock sizes are crossed out.";
    el.sizes.querySelector("button:not(:disabled)")?.focus();
    return;
  }
  addToCart(state.quantity, `${state.quantity} × Essential Cotton Tee (${state.variant.colour}, ${state.size})`);
});

document.getElementById("qtyMinus").addEventListener("click", () => {
  state.quantity = Math.max(1, state.quantity - 1);
  el.qtyValue.textContent = state.quantity;
});
document.getElementById("qtyPlus").addEventListener("click", () => {
  state.quantity = Math.min(10, state.quantity + 1);
  el.qtyValue.textContent = state.quantity;
});

const dialog = document.getElementById("sizeGuideDialog");
document.getElementById("sizeGuideBtn").addEventListener("click", () => dialog.showModal());

function renderRecommendations() {
  RECOMMENDATIONS.forEach((item) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.alt}" loading="lazy" />
      <div class="card-body">
        <h3>${item.name}</h3>
        <p>${item.price}</p>
        <button class="card-add" type="button">Add to Cart</button>
      </div>`;
    card.querySelector(".card-add").addEventListener("click", () => addToCart(1, `1 × ${item.name}`));
    el.cardRow.appendChild(card);
  });
}

renderColours();
renderSizes();
renderRecommendations();
el.stockNote.textContent = "In Ivory White, size L is out of stock.";
