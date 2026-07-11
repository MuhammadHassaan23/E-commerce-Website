function renderProducts(productList) {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = "";

  productList.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <a href="product.html?id=${product.id}" class="product-link">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="price">${formatPrice(product.price)}</p>
      </a>
      <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
    `;
    grid.appendChild(card);
  });
}

function populateCategoryFilter() {
  const filter = document.getElementById("category-filter");
  const categories = [...new Set(products.map(product => product.category))];

  categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category.charAt(0).toUpperCase() + category.slice(1);
    filter.appendChild(option);
  });
}

function getFilteredAndSortedProducts() {
  const categoryValue = document.getElementById("category-filter").value;
  const sortValue = document.getElementById("sort-select").value;

  let result = [...products];

  if (categoryValue !== "all") {
    result = result.filter(product => product.category === categoryValue);
  }

  if (sortValue === "price-asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (sortValue === "price-desc") {
    result.sort((a, b) => b.price - a.price);
  } else if (sortValue === "name-asc") {
    result.sort((a, b) => a.name.localeCompare(b.name));
  }

  return result;
}

function updateGrid() {
  const filteredProducts = getFilteredAndSortedProducts();
  renderProducts(filteredProducts);
}

function addToCart(productId) {
  const cart = getCart();
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart(cart);
  updateCartCount();
}

document.getElementById("category-filter").addEventListener("change", updateGrid);
document.getElementById("sort-select").addEventListener("change", updateGrid);

document.getElementById("product-grid").addEventListener("click", event => {
  if (event.target.classList.contains("add-to-cart-btn")) {
    const productId = Number(event.target.dataset.id);
    addToCart(productId);
  }
});

populateCategoryFilter();
updateGrid();
updateCartCount();
