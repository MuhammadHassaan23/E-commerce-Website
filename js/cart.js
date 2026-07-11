function renderCart() {
  const cart = getCart();
  const itemsContainer = document.getElementById("cart-items");
  const summaryContainer = document.getElementById("cart-summary");

  if (cart.length === 0) {
    itemsContainer.innerHTML = `<p class="empty-cart">Your cart is empty. <a href="index.html">Continue shopping</a>.</p>`;
    summaryContainer.innerHTML = "";
    return;
  }

  itemsContainer.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const product = getProductById(item.id);
    if (!product) return;

    const lineTotal = product.price * item.quantity;
    total += lineTotal;

    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="cart-row-info">
        <h3>${product.name}</h3>
        <p>${formatPrice(product.price)} each</p>
      </div>
      <input type="number" class="qty-input" data-id="${product.id}" value="${item.quantity}" min="1">
      <p class="line-total">${formatPrice(lineTotal)}</p>
      <button class="remove-btn" data-id="${product.id}">Remove</button>
    `;
    itemsContainer.appendChild(row);
  });

  summaryContainer.innerHTML = `
    <div class="summary-row">
      <span>Total</span>
      <span>${formatPrice(total)}</span>
    </div>
    <button id="checkout-btn">Place Order</button>
  `;
}

function updateQuantity(productId, newQuantity) {
  const cart = getCart();
  const item = cart.find(item => item.id === productId);

  if (newQuantity < 1) {
    removeFromCart(productId);
    return;
  }

  item.quantity = newQuantity;
  saveCart(cart);
  updateCartCount();
  renderCart();
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  updateCartCount();
  renderCart();
}

document.getElementById("cart-items").addEventListener("change", event => {
  if (event.target.classList.contains("qty-input")) {
    const productId = Number(event.target.dataset.id);
    const newQuantity = Number(event.target.value);
    updateQuantity(productId, newQuantity);
  }
});

document.getElementById("cart-items").addEventListener("click", event => {
  if (event.target.classList.contains("remove-btn")) {
    const productId = Number(event.target.dataset.id);
    removeFromCart(productId);
  }
});

document.getElementById("cart-summary").addEventListener("click", event => {
  if (event.target.id === "checkout-btn") {
    alert("Thank you! Your order has been placed.");
    saveCart([]);
    updateCartCount();
    renderCart();
  }
});

renderCart();
updateCartCount();
