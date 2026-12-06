import { parseCSV, validateProducts, normalizeProducts } from "./catalog-core.js";

const grid = document.querySelector("#product-grid");
const search = document.querySelector("#search");
const category = document.querySelector("#category-filter");
const sort = document.querySelector("#sort");
const count = document.querySelector("#product-count");
const resultsLabel = document.querySelector("#results-label");
const status = document.querySelector("#status");
const reset = document.querySelector("#reset");
let products = [];

const icons = { Electronics: "⌁", Office: "▤", Accessories: "✳", Home: "⌂" };
const money = value => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);

function showError(message) {
  grid.innerHTML = `<div class="empty-state"><strong>Catalog could not be loaded</strong>${escapeHTML(message)}</div>`;
  resultsLabel.textContent = "Unable to display products";
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}
function populateCategories(items) {
  [...new Set(items.map(p => p.category))].sort().forEach(c => {
    const option = document.createElement("option");
    option.value = c; option.textContent = c; category.append(option);
  });
}
function render() {
  const term = search.value.trim().toLowerCase();
  const selectedCategory = category.value;
  let visible = products.filter(p =>
    (selectedCategory === "all" || p.category === selectedCategory) &&
    [p.product_id, p.name, p.category].some(v => String(v).toLowerCase().includes(term))
  );
  if (sort.value === "price-low") visible.sort((a,b) => a.price-b.price);
  if (sort.value === "price-high") visible.sort((a,b) => b.price-a.price);
  if (sort.value === "name") visible.sort((a,b) => a.name.localeCompare(b.name));
  if (sort.value === "stock") visible.sort((a,b) => b.stock-a.stock);
  resultsLabel.textContent = `Showing ${visible.length} of ${products.length} products`;
  grid.innerHTML = "";
  if (!visible.length) {
    grid.innerHTML = `<div class="empty-state"><strong>No products found</strong>Try another search or reset your filters.</div>`;
    return;
  }
  visible.forEach(p => {
    const card = document.createElement("article");
    card.className = "product-card";
    const stockClass = p.stock === 0 ? "stock out" : "stock";
    const stockText = p.stock === 0 ? "Out of stock" : `${p.stock} in stock`;
    card.innerHTML = `
      <div class="product-visual">
        <span class="category-chip">${escapeHTML(p.category)}</span>
        <span class="product-symbol" aria-hidden="true">${icons[p.category] || "◇"}</span>
      </div>
      <div class="card-content">
        <div class="product-id">${escapeHTML(p.product_id)}</div>
        <h2 class="product-name">${escapeHTML(p.name)}</h2>
        <div class="product-category">${escapeHTML(p.category)}</div>
        <div class="card-bottom"><span class="price">${money(p.price)}</span><span class="${stockClass}">${stockText}</span></div>
      </div>`;
    grid.append(card);
  });
}
async function init() {
  try {
    const response = await fetch("./practice-data.csv");
    if (!response.ok) throw new Error(`Could not read practice-data.csv (HTTP ${response.status}).`);
    const parsed = parseCSV(await response.text());
    const validation = validateProducts(parsed);
    if (!validation.valid) throw new Error(validation.errors.slice(0, 4).join(" "));
    products = normalizeProducts(parsed);
    count.textContent = products.length;
    populateCategories(products);
    render();
  } catch (error) {
    showError(`${error.message} Start the project using a local server; do not open index.html directly.`);
  }
}
search.addEventListener("input", render);
category.addEventListener("change", render);
sort.addEventListener("change", render);
reset.addEventListener("click", () => { search.value = ""; category.value = "all"; sort.value = "default"; render(); });
init();
