const productsGrid = document.getElementById("productsGrid");
const categoriesList = document.getElementById("categoriesList");
const searchInput = document.getElementById("search");
const emptyMessage = document.getElementById("empty");

let selectedCategory = "All";

function money(value) {
  return Number(value).toLocaleString("en-IN");
}

function getCategories() {
  return ["All", ...new Set(products.map(product => product.category))];
}

function renderCategories() {
  categoriesList.innerHTML = getCategories()
    .map(category => `
      <button class="category ${category === selectedCategory ? "active" : ""}"
              onclick="selectCategory('${category.replace(/'/g, "\\'")}')">
        ${category}
      </button>
    `)
    .join("");
}

function selectCategory(category) {
  selectedCategory = category;
  renderCategories();
  renderProducts();
}

function renderProducts() {
  const search = searchInput.value.toLowerCase().trim();

  const filtered = products.filter(product => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.store.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  emptyMessage.hidden = filtered.length !== 0;

  productsGrid.innerHTML = filtered.map(product => `
    <article class="product">
      <img class="product-image"
           src="${product.image}"
           alt="${escapeHtml(product.name)}"
           loading="lazy">

      <div class="product-body">
        <span class="store">${escapeHtml(product.store)}</span>

        <h3>${escapeHtml(product.name)}</h3>

        <div>
          <span class="price">₹${money(product.price)}</span>
          <span class="old-price">₹${money(product.oldPrice)}</span>
        </div>

        <span class="discount">${escapeHtml(product.discount)}</span>

        <a class="shop-button"
           href="${product.affiliateLink}"
           target="_blank"
           rel="nofollow sponsored noopener">
          Shop Now →
        </a>
      </div>
    </article>
  `).join("");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

searchInput.addEventListener("input", renderProducts);

renderCategories();
renderProducts();
