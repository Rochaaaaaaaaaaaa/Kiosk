let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Toggle dropdown per item
function toggleDropdown(box) {
  const dropdown = box.querySelector(".dropdown");
  dropdown.style.display =
    dropdown.style.display === "block" ? "none" : "block";
}

// Add to cart
function addToCart(event, itemName) {
  event.stopPropagation();
  const qty = parseInt(event.target.parentElement.querySelector("input").value);

  // Check if item already exists
  const existing = cart.find((i) => i.name === itemName);
  if (existing) {
    existing.quantity += qty;
  } else {
    cart.push({ name: itemName, quantity: qty });
  }

  // Save to localStorage
  localStorage.setItem("cart", JSON.stringify(cart));

  // Update UI
  updateCartCount();
  animateToCart(event.target);
  showToast(`${itemName} x${qty} added to cart`);
}

// Update cart count in footer
function updateCartCount() {
  const cartBtn = document.querySelector(".cart-btn");
  const totalQty = cart.reduce((sum, i) => sum + i.quantity, 0);
  cartBtn.textContent = `🛒 (${totalQty})`;
}

// Simple animation (clone → cart)
function animateToCart(btn) {
  const cartBtn = document.querySelector(".cart-btn");
  const clone = btn.closest(".box").cloneNode(true);
  const rect = btn.closest(".box").getBoundingClientRect();

  clone.style.position = "fixed";
  clone.style.left = rect.left + "px";
  clone.style.top = rect.top + "px";
  clone.style.width = rect.width + "px";
  clone.style.height = rect.height + "px";
  clone.style.opacity = "0.8";
  clone.style.transition = "all 0.7s ease-in-out";
  clone.style.zIndex = 1000;

  document.body.appendChild(clone);

  setTimeout(() => {
    const cartRect = cartBtn.getBoundingClientRect();
    clone.style.left = cartRect.left + "px";
    clone.style.top = cartRect.top + "px";
    clone.style.width = "20px";
    clone.style.height = "20px";
    clone.style.opacity = "0";
  }, 100);

  setTimeout(() => {
    clone.remove();
  }, 800);
}

// Toast notification
function showToast(message) {
  let toast = document.createElement("div");
  toast.textContent = message;
  toast.className = "toast";
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add("show"), 50);
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}

// Restore cart on page load
window.onload = () => {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
  updateCartCount();
};
