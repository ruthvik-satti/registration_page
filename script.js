// Updated products with images
const products = [
  {
    id: 1,
    name: "Shirt",
    price: 500,
    image: "https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 2,
    name: "Shoes",
    price: 1200,
    image: "https://images.pexels.com/photos/19090/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 3,
    name: "Jeans",
    price: 800,
    image: "https://images.pexels.com/photos/52518/jeans-pants-blue-shop-52518.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 4,
    name: "Hat",
    price: 300,
    image: "https://images.pexels.com/photos/984619/pexels-photo-984619.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  }
];

// Registration
function register() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  localStorage.setItem("user", JSON.stringify({ username, password }));
  alert("Registered!");
}

function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const stored = JSON.parse(localStorage.getItem("user"));
  if (stored && stored.username === username && stored.password === password) {
    window.location.href = "catalog.html";
  } else {
    alert("Invalid credentials");
  }
}

// Catalog Page
if (document.getElementById("catalog")) {
  const container = document.getElementById("catalog");
  products.forEach(p => {
    const col = document.createElement("div");
    col.className = "col-sm-6 col-md-4 col-lg-3 mb-4";
    col.innerHTML = `
      <div class="card h-100 shadow-sm">
        <img src="${p.image}" class="card-img-top" alt="${p.name}">
        <div class="card-body text-center">
          <h5 class="card-title">${p.name}</h5>
          <p class="card-text">₹${p.price}</p>
          <button class="btn btn-primary" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    `;
    container.appendChild(col);
  });
}

function addToCart(id) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(products.find(p => p.id === id));
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart!");
}

// Cart Page
if (document.getElementById("cartItems")) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const container = document.getElementById("cartItems");
  let total = 0;

  cart.forEach(item => {
    const div = document.createElement("div");
    div.className = "list-group-item d-flex justify-content-between align-items-center";
    div.innerHTML = `<strong>${item.name}</strong><span>₹${item.price}</span>`;
    container.appendChild(div);
    total += item.price;
  });

  document.getElementById("total").textContent = `Total: ₹${total}`;
}

function clearCart() {
  localStorage.removeItem("cart");
  location.reload();
}

function checkout() {
  alert("Checkout successful! (Simulation)");
  clearCart();
}