// Load cart and render summary
function loadCartSummary() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const summary = document.getElementById("cart-summary");
  let total = 0;

  if (cart.length === 0) {
    summary.innerHTML = "<p>Your cart is empty.</p>";
    document.getElementById("total-price").textContent = 0;
    return;
  }

  let table = `<table>
    <tr><th>Item</th><th>Qty</th><th>Subtotal</th><th>Action</th></tr>`;

  cart.forEach((item, index) => {
    const price = 50; // placeholder price
    const subtotal = item.quantity * price;
    total += subtotal;

    table += `<tr>
      <td>${item.name}</td>
      <td>
        <input type="number" min="1" value="${item.quantity}" 
               data-index="${index}" class="qty-input"/>
      </td>
      <td>₱${subtotal}</td>
      <td class="cart-actions">
        <button class="remove" data-index="${index}">🗑 Remove</button>
      </td>
    </tr>`;
  });

  table += "</table>";
  summary.innerHTML = table;
  document.getElementById("total-price").textContent = total;
}

// Update cart count (for cart button)
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartBtn = document.querySelector(".cart-btn");
  if (cartBtn) cartBtn.textContent = `🛒 (${cart.reduce((sum, item) => sum + item.quantity, 0)})`;
}

// Remove item (inline creative confirmation)
function removeItem(index) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const row = document.querySelector(`button.remove[data-index="${index}"]`).closest("tr");

  const confirmDiv = document.createElement("div");
  confirmDiv.style.background = "#f8d7da";
  confirmDiv.style.padding = "5px";
  confirmDiv.style.marginTop = "5px";
  confirmDiv.style.borderRadius = "5px";
  confirmDiv.textContent = `Click here to confirm removal of ${cart[index].name}`;
  confirmDiv.style.cursor = "pointer";

  row.appendChild(confirmDiv);

  confirmDiv.addEventListener("click", () => {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCartSummary();
    updateCartCount();
  });

  setTimeout(() => confirmDiv.remove(), 5000); // remove after 5s
}

// Proceed to payment (creative message)
function proceedPayment() {
  const summary = document.getElementById("cart-summary");
  const msg = document.createElement("div");
  msg.style.background = "#d4edda";
  msg.style.color = "#155724";
  msg.style.padding = "10px";
  msg.style.borderRadius = "5px";
  msg.style.marginBottom = "10px";
  msg.textContent = "🎉 Yay! You are ready to proceed to payment!";
  summary.prepend(msg);

  setTimeout(() => msg.remove(), 3000);
}

// Cancel order (creative message)
function cancelOrder() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length === 0) return;

  const summary = document.getElementById("cart-summary");
  const msg = document.createElement("div");
  msg.style.background = "#fff3cd";
  msg.style.color = "#856404";
  msg.style.padding = "10px";
  msg.style.borderRadius = "5px";
  msg.style.marginBottom = "10px";
  msg.style.fontWeight = "bold";
  msg.textContent = "⚠️ Your cart has been cleared!";

  summary.prepend(msg);

  localStorage.removeItem("cart");
  loadCartSummary();
  updateCartCount();

  setTimeout(() => msg.remove(), 3000);
}

// Event delegation for cart table (quantity change & remove)
document.addEventListener("DOMContentLoaded", () => {
  const cartSummary = document.getElementById("cart-summary");

  cartSummary.addEventListener("input", (e) => {
    if (e.target.classList.contains("qty-input")) {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      const index = e.target.dataset.index;
      const val = parseInt(e.target.value);
      if (!isNaN(val) && val > 0) {
        cart[index].quantity = val;
        localStorage.setItem("cart", JSON.stringify(cart));
        loadCartSummary();
        updateCartCount();
      }
    }
  });

  cartSummary.addEventListener("click", (e) => {
    if (e.target.classList.contains("remove")) {
      const index = e.target.dataset.index;
      removeItem(index);
    }
  });

  // Footer buttons
  document.getElementById("back-btn").addEventListener("click", () => {
    window.location.href = "index.html";
  });

  document.getElementById("proceed-btn").addEventListener("click", proceedPayment);
  document.getElementById("cancel-btn").addEventListener("click", cancelOrder);

  loadCartSummary();
  updateCartCount();
});
