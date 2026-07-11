function getProductIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return Number(params.get("id"));
}

function renderProductDetail() {
  const productId = getProductIdFromURL();
  const product = getProductById(productId);
  const container = document.getElementById("product-detail");

  if (!product) {
    container.innerHTML = `<p>Product not found. <a href="index.html">Go back to shop</a>.</p>`;
    return;
  }

  container.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <div class="detail-info">
      <h1>${product.name}</h1>
      <p class="price">${formatPrice(product.price)}</p>
      <p class="description">${product.description}</p>

      <div class="quantity-row">
        <label for="quantity">Quantity:</label>
        <input type="number" id="quantity" value="1" min="1">
      </div>

      <button id="add-to-cart-btn">Add to Cart</button>
    </div>
  `;

  document.getElementById("add-to-cart-btn").addEventListener("click", () => {
    const quantity = Number(document.getElementById("quantity").value);
    addProductToCart(product.id, quantity);
  });
}

function addProductToCart(productId, quantity) {
  const cart = getCart();
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ id: productId, quantity: quantity });
  }

  saveCart(cart);
  updateCartCount();
  alert("Added to cart!");
}

renderProductDetail();
updateCartCount();
