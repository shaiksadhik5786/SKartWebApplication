// login validation function
function validateLogin(event) {
  event.preventDefault(); // stop form reload

  const nameInput = document.getElementById("name");   // use name instead of phone
  const passwordInput = document.getElementById("password");

  const name = nameInput.value.trim();
  const password = passwordInput.value.trim();

  if (name.length < 3) {
    alert("Name must be at least 3 characters.");
    nameInput.focus();
    return false;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters.");
    passwordInput.focus();
    return false;
  }

  // Example role-based credentials
  const adminCredentials = { name: "Admin", pass: "admin123" };
  const userCredentials  = { name: "Shaik Sadhik", pass: "user123" };

  if (name === adminCredentials.name && password === adminCredentials.pass) {
    alert("Admin login successful!");
    // ❌ Do NOT set currentUser for Admin
    window.location.href = "../html/admin.html"; 
    return true;
  } else if (name === userCredentials.name && password === userCredentials.pass) {
    alert("User login successful!");
    // ✅ Only set currentUser for normal users
    localStorage.setItem("currentUser", JSON.stringify({ name: userCredentials.name }));
    window.location.href = "../html/s_karthome.html"; 
    return true;
  } else {
    alert("Invalid credentials. Try again.");
    return false;
  }
}



//This handles validation and saving users into localStorage
// Attach event listeners after DOM loads
document.addEventListener("DOMContentLoaded", function() {
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", function(e) {
      e.preventDefault(); // prevent reload
      if (validateRegistration()) {
        saveUser();
        registerForm.reset();
      }
    });
  }
});

// Registration validation
function validateRegistration() {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const address = document.getElementById("address").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();

  if (name.length < 3) {
    alert("Name must be at least 3 characters.");
    return false;
  }

  const phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(phone)) {
    alert("Invalid phone number. Must be 10 digits.");
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Invalid email format.");
    return false;
  }

  if (address.length < 5) {
    alert("Address must be at least 5 characters.");
    return false;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters.");
    return false;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return false;
  }

  return true;
}

// Save user to localStorage
function saveUser() {
  const user = {
    id: Date.now(),
    name: document.getElementById("name").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    email: document.getElementById("email").value.trim(),
    address: document.getElementById("address").value.trim()
  };

  let users = JSON.parse(localStorage.getItem("users")) || [];
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration successful!");
}



//function for slide show
function startSlideshow(interval) {
  let slideIndex = 0;

  function showSlides() {
    let slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1 }
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, interval);
  }

  showSlides();
}

function addWishlist(event) {
  const productCard = event.target.closest(".product-card");
  const image = productCard.querySelector(".product-image").getAttribute("src");
  const title = productCard.querySelector(".product-title").innerText;
  const details = productCard.querySelector(".product-details").innerText;
  const price = productCard.querySelector(".product-price").innerText;

  const product = { image, title, details, price };

  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  if (!wishlist.some(item => item.title === product.title)) {
    wishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    alert(`${title} added to Wishlist!`);
  } else {
    alert(`${title} is already in your Wishlist.`);
  }
}



//function for addWishlish
function addWishlist(event) {
  const productCard = event.target.closest(".product-card");
  const image = productCard.querySelector(".product-image").getAttribute("src");
  const title = productCard.querySelector(".product-title").innerText;
  const details = productCard.querySelector(".product-details").innerText;
  const price = productCard.querySelector(".product-price").innerText;

  const product = { image, title, details, price };

  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  if (!wishlist.some(item => item.title === product.title)) {
    wishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    alert(`${title} added to Wishlist!`);
  } else {
    alert(`${title} is already in your Wishlist.`);
  }
}

//function to add cart
function addCart(event) {
  const productCard = event.target.closest(".product-card");
  const image = productCard.querySelector(".product-image").getAttribute("src");
  const title = productCard.querySelector(".product-title").innerText;
  const details = productCard.querySelector(".product-details").innerText;
  const price = productCard.querySelector(".product-price").innerText;

  const product = { image, title, details, price };

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (!cart.some(item => item.title === product.title)) {
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${title} added to Cart!`);
  } else {
    alert(`${title} is already in your Cart.`);
  }
}

//function to place order
function addOrder(event) {
  const productCard = event.target.closest(".product-card");
  const image = productCard.querySelector(".product-image").getAttribute("src");
  const title = productCard.querySelector(".product-title").innerText;
  const details = productCard.querySelector(".product-details").innerText;
  const price = productCard.querySelector(".product-price").innerText;

  const product = { image, title, details, price };

  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  if (!orders.some(item => item.title === product.title)) {
    orders.push(product);
    localStorage.setItem("orders", JSON.stringify(orders));
    alert(`${title} added to Orders!`);
  } else {
    alert(`${title} is already in your Orders.`);
  }
}

// Separate logout function
function handleLogout(event) {
  event.preventDefault(); // stop link navigation
  if (confirm("Are you sure you want to logout? This will clear your saved data.")) {
    localStorage.clear();
    alert("You have been logged out.");
    window.location.href = "login.html"; // redirect to login page (or index.html if you prefer)
  }
}

// Function to handle editing the profile
function editProfile(userName, userEmail, userAddress, userPhone) {
  const newName = prompt("Enter your name:", userName);
  const newEmail = prompt("Enter your email:", userEmail);
  const newAddress = prompt("Enter your address:", userAddress);
  const newPhone = prompt("Enter your phone:", userPhone);

  if (newName) localStorage.setItem("userName", newName);
  if (newEmail) localStorage.setItem("userEmail", newEmail);
  if (newAddress) localStorage.setItem("userAddress", newAddress);
  if (newPhone) localStorage.setItem("userPhone", newPhone);

  location.reload(); // Refresh to update UI
}


// Load user profile from localStorage
function loadUserProfile() {
  const userName = localStorage.getItem("userName") || "Shaik Sadhik";
  const userEmail = localStorage.getItem("userEmail") || "shaiksadhik@gmail.com";
  const userAddress = localStorage.getItem("userAddress") || "guntur";
  const userPhone = localStorage.getItem("userPhone") || "9573579293";

  const nameEl = document.getElementById("user-name");
  const emailEl = document.getElementById("user-email");
  const addressEl = document.getElementById("user-address");
  const phoneEl = document.getElementById("user-phone");

  if (nameEl) nameEl.textContent = userName;
  if (emailEl) emailEl.textContent = userEmail;
  if (addressEl) addressEl.textContent = userAddress;
  if (phoneEl) phoneEl.textContent = userPhone;

  const editBtn = document.getElementById("edit-btn");
  if (editBtn) {
    editBtn.addEventListener("click", () => {
      editProfile(userName, userEmail, userAddress, userPhone);
    });
  }
}

// Attach event listeners after DOM loads
document.addEventListener("DOMContentLoaded", function() {
  // Existing product actions
  const wishlistButtons = document.querySelectorAll(".btn-wishlist");
  wishlistButtons.forEach(btn => btn.addEventListener("click", addWishlist));

  const cartButtons = document.querySelectorAll(".btn-cart");
  cartButtons.forEach(btn => btn.addEventListener("click", addCart));

  const orderButtons = document.querySelectorAll(".btn-order");
  orderButtons.forEach(btn => btn.addEventListener("click", addOrder));

  // Profile page actions
  loadUserProfile();

  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", handleLogout);
  }

  const homeBtn = document.getElementById("home-btn");
  if (homeBtn) {
    homeBtn.addEventListener("click", () => {
      window.location.href = "s_karthome.html"; // adjust to your dashboard filename
    });
  }
});





//admin related js starts ----------------------------------------------------------------------------------------------

//Load products from localStorage
function loadProducts() {
  return JSON.parse(localStorage.getItem("products")) || [];
}

// Save products to localStorage
function saveProducts(products) {
  localStorage.setItem("products", JSON.stringify(products));
}

// Render products into the table
function renderProducts(products) {
  const tableBody = document.getElementById("product-table-body");
  tableBody.innerHTML = "";

  products.forEach((product, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><img src="${product.image}" alt="${product.name}" width="60"></td>
      <td>${product.name}</td>
      <td>₹${product.price}</td>
      <td>${product.category}</td>
      <td>
        <button class="edit-btn" onclick="editProduct(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteProduct(${index})">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

// Add a new product
function addProduct(event) {
  event.preventDefault();

  const products = loadProducts();
  const newProduct = {
    name: document.getElementById("product-name").value,
    price: document.getElementById("product-price").value,
    category: document.getElementById("product-category").value,
    image: document.getElementById("product-image").value || "../images/default-product.png"
  };

  products.push(newProduct);
  saveProducts(products);
  renderProducts(products);

  document.getElementById("product-form").reset();
}

// Delete a product
function deleteProduct(index) {
  const products = loadProducts();
  if (confirm("Delete this product?")) {
    products.splice(index, 1);
    saveProducts(products);
    renderProducts(products);
  }
}

// Edit a product (load into form for update)
function editProduct(index) {
  const products = loadProducts();
  const product = products[index];

  document.getElementById("product-name").value = product.name;
  document.getElementById("product-price").value = product.price;
  document.getElementById("product-category").value = product.category;
  document.getElementById("product-image").value = product.image;

  // Remove old entry so updated one replaces it on submit
  products.splice(index, 1);
  saveProducts(products);
  renderProducts(products);
}

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
  const products = loadProducts();
  renderProducts(products);

  const form = document.getElementById("product-form");
  form.addEventListener("submit", addProduct);
});





//..........

// Load products from localStorage
function loadProducts() {
  return JSON.parse(localStorage.getItem("products")) || [];
}

// Create product card
function createProductCard(product) {
  const card = document.createElement("div");
  card.classList.add("product-card");
  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}" class="product-image">
    <h3 class="product-title">${product.name}</h3>
    <p class="product-price">₹${product.price}</p>
    <p class="product-details">${product.category}</p>
    <button class="btn-wishlist">Add to Wishlist</button>
    <button class="btn-cart">Add to Cart</button>
    <button class="btn-order">Order Now</button>
  `;
  return card;
}

// Render products on home page
function renderHomeProducts() {
  const productGrid = document.getElementById("product-grid");
  if (!productGrid) return;

  const products = loadProducts();
  productGrid.innerHTML = "";

  products.forEach(product => {
    const card = createProductCard(product);
    productGrid.appendChild(card);
  });

  attachEventListeners();
}

// Attach event listeners for buttons
function attachEventListeners() {
  document.querySelectorAll(".btn-wishlist").forEach(btn => btn.addEventListener("click", addWishlist));
  document.querySelectorAll(".btn-cart").forEach(btn => btn.addEventListener("click", addCart));
  document.querySelectorAll(".btn-order").forEach(btn => btn.addEventListener("click", addOrder));
}

// Initialize
document.addEventListener("DOMContentLoaded", renderHomeProducts);



//This loads and displays users in the admin panel.
document.addEventListener("DOMContentLoaded", () => {
  loadUsers();
});

function loadUsers() {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  document.getElementById("userCount").textContent =
    "Total Registered Users: " + users.length;

  const tbody = document.querySelector("#userTable tbody");
  tbody.innerHTML = "";
  users.forEach(user => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${user.id}</td>
      <td>${user.name}</td>
      <td>${user.phone}</td>
      <td>${user.email}</td>
      <td>${user.address}</td>
    `;
    tbody.appendChild(row);
  });
}


//Your addOrder function currently saves { image, title, details, price }. But in your manage_orders.html you’re trying to display order.productName and order.productPrice.
function addOrder(event) {
  const productCard = event.target.closest(".product-card");
  const image = productCard.querySelector(".product-image").getAttribute("src");
  const productName = productCard.querySelector(".product-title").innerText.trim();
  const productDetails = productCard.querySelector(".product-details").innerText.trim();
  const productPrice = productCard.querySelector(".product-price").childNodes[0].textContent.trim();

  const currentUser = JSON.parse(localStorage.getItem("currentUser")) || { name: "Guest" };

  const order = {
    id: Date.now(),
    image,
    productName,
    productDetails,
    productPrice,
    userName: currentUser.name
  };

  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));

  alert(`${productName} added to Orders!`);
}
//|^
document.addEventListener("DOMContentLoaded", () => {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  const tbody = document.querySelector("#orderTable tbody");
  tbody.innerHTML = "";

  orders.forEach(order => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${order.id}</td>
      <td><img src="${order.image}" alt="${order.productName}" class="product-img"></td>
      <td>${order.productName}</td>
      <td>${order.productPrice}</td>
      <td>${order.userName}</td>
    `;
    tbody.appendChild(row);
  });
});

