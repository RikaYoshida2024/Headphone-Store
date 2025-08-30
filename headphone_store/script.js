let cart = [];
let total = 0;

function addToCart(product, price) {
  cart.push({ product, price });
  total += price;
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const totalDisplay = document.getElementById("total");
  const cartCount = document.getElementById("cart-count");

  cartItems.innerHTML = "";
  cart.forEach((item, index) => {
    let li = document.createElement("li");
    li.textContent = `${item.product} - $${item.price}`;
    cartItems.appendChild(li);
  });

  totalDisplay.textContent = `Total: $${total}`;
  cartCount.textContent = cart.length;
}

document.getElementById("cart-btn").addEventListener("click", () => {
  document.getElementById("cart").classList.toggle("active");
});

document.getElementById("checkout").addEventListener("click", () => {
  alert("Thank you for your purchase!");
  cart = [];
  total = 0;
  updateCart();
  document.getElementById("cart").classList.remove("active");
});