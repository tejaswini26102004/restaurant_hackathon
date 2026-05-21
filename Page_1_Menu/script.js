// =============================================
// SPICE JUNCTION — MENU PAGE SCRIPT
// =============================================

// --- Menu Data: 12+ items across 5 categories ---
const menuItems = [
  {
    name: "Paneer Tikka",
    price: 250,
    category: "Starters",
    image: "https://twosleevers.com/wp-content/uploads/2017/06/Paneer-Tikka-Wide.jpg",
    description: "Marinated paneer cubes grilled in a tandoor with peppers and onions.",
    isVeg: true
  },
  {
    name: "Mushroom 65",
    price: 300,
    category: "Starters",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-N1-Wsa0yi9KFYO9TqH6HG6KSJRzhebulYA&s",
    description: "Crispy mushrooms tossed in a spicy South Indian tempering.",
    isVeg: true
  },
  {
    name: "Chicken Majestic",
    price: 400,
    category: "Starters",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2014/01/chicken-majestic-recipe-1-500x500.jpg",
    description: "Boneless chicken stir-fried with yoghurt, curry leaves, and spices.",
    isVeg: false
  },
  {
    name: "Chicken Fried Rice",
    price: 380,
    category: "Main Course",
    image: "https://nishkitchen.com/wp-content/uploads/2015/11/Indo-Chinese-Chicken-Fried-Rice-2B.jpg",
    description: "Indo-Chinese style rice tossed with egg, chicken, and soy sauce.",
    isVeg: false
  },
  {
    name: "Veg Fried Rice",
    price: 300,
    category: "Main Course",
    image: "https://shwetainthekitchen.com/wp-content/uploads/2023/06/veg-fried-rice.jpg",
    description: "Fragrant rice stir-fried with fresh vegetables and aromatic spices.",
    isVeg: true
  },
  {
    name: "South Indian Meals",
    price: 320,
    category: "Main Course",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1I-EI30-qY2_oGEyDPhgptnGAazbYaRKozg&s",
    description: "Full South Indian thali with rice, sambar, rasam, curries, and papad.",
    isVeg: true
  },
  {
    name: "Mutton Biryani",
    price: 450,
    category: "Biryani",
    image: "https://happietrio.com/wp-content/uploads/2023/10/MuttonBiryani1.jpg",
    description: "Slow-cooked Hyderabadi dum biryani with tender mutton and saffron rice.",
    isVeg: false
  },
  {
    name: "Chicken Biryani",
    price: 380,
    category: "Biryani",
    image: "https://www.cubesnjuliennes.com/wp-content/uploads/2020/07/Chicken-Biryani-Recipe.jpg",
    description: "Aromatic basmati rice layered with spiced chicken and fried onions.",
    isVeg: false
  },
  {
    name: "Veg Biryani",
    price: 300,
    category: "Biryani",
    image: "https://www.indianveggiedelight.com/wp-content/uploads/2020/04/veg-biryani-instant-pot.jpg",
    description: "Fragrant basmati cooked with garden vegetables, mint, and whole spices.",
    isVeg: true
  },
  {
    name: "Strawberry Ice Cream",
    price: 180,
    category: "Desserts",
    image: "https://www.elmundoeats.com/wp-content/uploads/2024/07/Strawberry-ice-cream-in-a-cone.jpg",
    description: "Creamy ice cream made with real strawberry pulp and fresh cream.",
    isVeg: true
  },
  {
    name: "Chocolate Ice Cream",
    price: 180,
    category: "Desserts",
    image: "https://cdn.loveandlemons.com/wp-content/uploads/2025/05/chocolate-ice-cream.jpg",
    description: "Rich dark chocolate ice cream with a velvety smooth finish.",
    isVeg: true
  },
  {
    name: "Chocolate Shake",
    price: 220,
    category: "Beverages",
    image: "https://cookilicious.com/wp-content/uploads/2025/01/Brownie-Milkshake-Recipe-20-scaled.jpg",
    description: "Thick blended milkshake with chocolate syrup, ice cream, and milk.",
    isVeg: true
  },
  {
    name: "Strawberry Shake",
    price: 220,
    category: "Beverages",
    image: "https://fortheloveofcooking.net/wp-content/uploads/2014/06/DSC_6466-1.jpg",
    description: "Chilled shake blended with fresh strawberries and vanilla ice cream.",
    isVeg: true
  }
];

// --- Cart State ---
// cart is an array of { item, quantity } objects
let cart = [];

// --- DOM References ---
const menuContainer = document.getElementById("menuContainer");
const filterButtons  = document.getElementById("filterButtons");
const cartCount      = document.getElementById("cartCount");
const cartTotal      = document.getElementById("cartTotal");
const cartDetails    = document.getElementById("cartDetails");
const cartItemsList  = document.getElementById("cartItemsList");

// --- Render Menu Cards ---
// Filters and renders cards based on selected category
function renderMenu(category) {
  menuContainer.innerHTML = ""; // clear existing cards

  // Filter items: show all if "All", else match category
  const filtered = category === "All"
    ? menuItems
    : menuItems.filter(item => item.category === category);

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "menu-card";

    // Build veg indicator dot
    const dotClass = item.isVeg ? "veg" : "nonveg";
    const dotTitle = item.isVeg ? "Vegetarian" : "Non-Vegetarian";

    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/400x200?text=No+Image'"/>
      <div class="card-body">
        <div class="card-title-row">
          <h3 class="item-name">${item.name}</h3>
          <span class="veg-dot ${dotClass}" title="${dotTitle}"></span>
        </div>
        <p class="item-desc">${item.description}</p>
        <div class="card-footer">
          <span class="item-price">₹${item.price}</span>
          <button class="add-btn" data-name="${item.name}">Add to Cart</button>
        </div>
      </div>
    `;

    // Attach "Add to Cart" click handler
    card.querySelector(".add-btn").addEventListener("click", function () {
      addToCart(item, this);
    });

    menuContainer.appendChild(card);
  });
}

// --- Add to Cart Logic ---
function addToCart(item, btnEl) {
  // Check if item already exists in cart
  const existing = cart.find(entry => entry.item.name === item.name);

  if (existing) {
    existing.quantity += 1; // increment quantity
  } else {
    cart.push({ item: item, quantity: 1 }); // new entry
  }

  updateCartBar();

  // Briefly show "Added!" on the button for 1 second
  btnEl.textContent = "Added!";
  btnEl.classList.add("added");
  setTimeout(() => {
    btnEl.textContent = "Add to Cart";
    btnEl.classList.remove("added");
  }, 1000);
}

// --- Update Cart Summary Bar ---
function updateCartBar() {
  const totalItems = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const totalPrice = cart.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);

  cartCount.textContent = totalItems;
  cartTotal.textContent = totalPrice;

  // Update expanded breakdown list
  cartItemsList.innerHTML = "";
  cart.forEach(entry => {
    const row = document.createElement("div");
    row.className = "cart-detail-row";
    row.innerHTML = `
      <span>${entry.item.name} × ${entry.quantity}</span>
      <span>₹${entry.item.price * entry.quantity}</span>
    `;
    cartItemsList.appendChild(row);
  });
}

// --- Toggle Cart Expanded View ---
function toggleCartDetails() {
  if (cart.length === 0) return; // don't expand if cart is empty

  const isVisible = cartDetails.style.display === "block";
  cartDetails.style.display = isVisible ? "none" : "block";

  // Update toggle arrow hint
  document.querySelector(".cart-toggle-hint").textContent = isVisible ? "▲ View Cart" : "▼ Hide Cart";
}

// --- Category Filter Button Clicks ---
filterButtons.addEventListener("click", function (e) {
  if (!e.target.classList.contains("filter-btn")) return;

  // Remove active from all buttons, set on clicked
  document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
  e.target.classList.add("active");

  const selectedCategory = e.target.getAttribute("data-category");
  renderMenu(selectedCategory);
});

// --- Initial Render: show all items ---
renderMenu("All");
