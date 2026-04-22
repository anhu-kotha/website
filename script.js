const products = [
  // Electronics
  {
    name: "iPhone 13",
    price: "KES 75,000",
    image: "https://via.placeholder.com/300x200/4CAF50/white?text=iPhone+13",
    rating: 4.5,
    discount: "10% off",
    id: 1,
    category: "electronics"
  },
  {
    name: "Samsung Galaxy S22",
    price: "KES 65,000",
    image: "https://via.placeholder.com/300x200/2196F3/white?text=Samsung+Galaxy",
    rating: 4.3,
    discount: "15% off",
    id: 2,
    category: "electronics"
  },
  {
    name: "MacBook Pro",
    price: "KES 2,00,000",
    image: "https://via.placeholder.com/300x200/9C27B0/white?text=MacBook+Pro",
    rating: 4.8,
    discount: "5% off",
    id: 4,
    category: "electronics"
  },
  {
    name: "Dell XPS Laptop",
    price: "KES 1,20,000",
    image: "https://via.placeholder.com/300x200/607D8B/white?text=Dell+XPS",
    rating: 4.4,
    discount: "12% off",
    id: 6,
    category: "electronics"
  },
  {
    name: "iPad Air",
    price: "KES 55,000",
    image: "https://via.placeholder.com/300x200/2196F3/white?text=iPad+Air",
    rating: 4.6,
    discount: "8% off",
    id: 7,
    category: "electronics"
  },
  {
    name: "Sony WH-1000XM4",
    price: "KES 35,000",
    image: "https://via.placeholder.com/300x200/FF9800/white?text=Sony+WH-1000XM4",
    rating: 4.8,
    discount: "15% off",
    id: 8,
    category: "electronics"
  },
  {
    name: "Apple Watch Series 8",
    price: "KES 45,000",
    image: "https://via.placeholder.com/300x200/4CAF50/white?text=Apple+Watch",
    rating: 4.4,
    discount: "10% off",
    id: 9,
    category: "electronics"
  },
  {
    name: "Nintendo Switch OLED",
    price: "KES 38,000",
    image: "https://via.placeholder.com/300x200/FF5722/white?text=Nintendo+Switch",
    rating: 4.7,
    discount: "5% off",
    id: 10,
    category: "electronics"
  },

  // Fashion
  {
    name: "Nike Air Max",
    price: "KES 15,000",
    image: "https://via.placeholder.com/300x200/FF5722/white?text=Nike+Air+Max",
    rating: 4.2,
    discount: "25% off",
    id: 5,
    category: "fashion"
  },
  {
    name: "Adidas Ultraboost",
    price: "KES 18,000",
    image: "https://via.placeholder.com/300x200/9C27B0/white?text=Adidas+Ultraboost",
    rating: 4.5,
    discount: "20% off",
    id: 11,
    category: "fashion"
  },
  {
    name: "Levi's Jeans",
    price: "KES 5,500",
    image: "https://via.placeholder.com/300x200/607D8B/white?text=Levi%27s+Jeans",
    rating: 4.3,
    discount: "15% off",
    id: 12,
    category: "fashion"
  },
  {
    name: "H&M Cotton T-Shirt",
    price: "KES 1,500",
    image: "https://via.placeholder.com/300x200/4CAF50/white?text=H%26M+T-Shirt",
    rating: 4.1,
    discount: "30% off",
    id: 13,
    category: "fashion"
  },
  {
    name: "Zara Winter Jacket",
    price: "KES 10,000",
    image: "https://via.placeholder.com/300x200/2196F3/white?text=Zara+Jacket",
    rating: 4.4,
    discount: "25% off",
    id: 14,
    category: "fashion"
  },
  {
    name: "Ray-Ban Sunglasses",
    price: "KES 15,000",
    image: "https://via.placeholder.com/300x200/FF9800/white?text=Ray-Ban+Sunglasses",
    rating: 4.6,
    discount: "10% off",
    id: 15,
    category: "fashion"
  },

  // Home & Kitchen
  {
    name: "Philips Air Fryer",
    price: "KES 10,000",
    image: "https://via.placeholder.com/300x200/FF5722/white?text=Philips+Air+Fryer",
    rating: 4.5,
    discount: "15% off",
    id: 16,
    category: "home-kitchen"
  },
  {
    name: "Instant Pot Duo",
    price: "KES 8,000",
    image: "https://via.placeholder.com/300x200/9C27B0/white?text=Instant+Pot",
    rating: 4.7,
    discount: "20% off",
    id: 17,
    category: "home-kitchen"
  },
  {
    name: "Dyson Vacuum Cleaner",
    price: "KES 45,000",
    image: "https://via.placeholder.com/300x200/607D8B/white?text=Dyson+Vacuum",
    rating: 4.6,
    discount: "10% off",
    id: 18,
    category: "home-kitchen"
  },
  {
    name: "KitchenAid Mixer",
    price: "KES 32,000",
    image: "https://via.placeholder.com/300x200/4CAF50/white?text=KitchenAid+Mixer",
    rating: 4.8,
    discount: "12% off",
    id: 19,
    category: "home-kitchen"
  },
  {
    name: "Nespresso Coffee Machine",
    price: "KES 22,000",
    image: "https://via.placeholder.com/300x200/2196F3/white?text=Nespresso+Machine",
    rating: 4.4,
    discount: "8% off",
    id: 20,
    category: "home-kitchen"
  },

  // Books & Media
  {
    name: "The Alchemist",
    price: "KES 450",
    image: "https://via.placeholder.com/300x200/FF9800/white?text=The+Alchemist",
    rating: 4.8,
    discount: "20% off",
    id: 21,
    category: "books-media"
  },
  {
    name: "Atomic Habits",
    price: "KES 550",
    image: "https://via.placeholder.com/300x200/FF5722/white?text=Atomic+Habits",
    rating: 4.9,
    discount: "15% off",
    id: 22,
    category: "books-media"
  },
  {
    name: "Kindle Paperwhite",
    price: "KES 15,000",
    image: "https://via.placeholder.com/300x200/9C27B0/white?text=Kindle+Paperwhite",
    rating: 4.5,
    discount: "10% off",
    id: 23,
    category: "books-media"
  },
  {
    name: "Sony Bluetooth Speaker",
    price: "KES 5,500",
    image: "https://via.placeholder.com/300x200/607D8B/white?text=Sony+Speaker",
    rating: 4.3,
    discount: "25% off",
    id: 24,
    category: "books-media"
  },

  // Sports & Fitness
  {
    name: "Yoga Mat",
    price: "KES 1,500",
    image: "https://via.placeholder.com/300x200/4CAF50/white?text=Yoga+Mat",
    rating: 4.4,
    discount: "30% off",
    id: 25,
    category: "sports-fitness"
  },
  {
    name: "Dumbbell Set",
    price: "KES 4,500",
    image: "https://via.placeholder.com/300x200/2196F3/white?text=Dumbbell+Set",
    rating: 4.6,
    discount: "15% off",
    id: 26,
    category: "sports-fitness"
  },
  {
    name: "Treadmill",
    price: "KES 55,000",
    image: "https://via.placeholder.com/300x200/FF9800/white?text=Treadmill",
    rating: 4.5,
    discount: "10% off",
    id: 27,
    category: "sports-fitness"
  },
  {
    name: "Protein Powder",
    price: "KES 3,200",
    image: "https://via.placeholder.com/300x200/FF5722/white?text=Protein+Powder",
    rating: 4.2,
    discount: "20% off",
    id: 28,
    category: "sports-fitness"
  },

  // Beauty & Personal Care
  {
    name: "The Ordinary Hyaluronic Acid",
    price: "KES 1,000",
    image: "https://via.placeholder.com/300x200/9C27B0/white?text=The+Ordinary",
    rating: 4.7,
    discount: "25% off",
    id: 29,
    category: "beauty-care"
  },
  {
    name: "Dyson Hair Dryer",
    price: "KES 45,000",
    image: "https://via.placeholder.com/300x200/607D8B/white?text=Dyson+Hair+Dryer",
    rating: 4.6,
    discount: "12% off",
    id: 30,
    category: "beauty-care"
  },
  {
    name: "Cetaphil Cleanser",
    price: "KES 550",
    image: "https://via.placeholder.com/300x200/4CAF50/white?text=Cetaphil+Cleanser",
    rating: 4.4,
    discount: "15% off",
    id: 31,
    category: "beauty-care"
  },
  {
    name: "Philips Trimmer",
    price: "KES 2,800",
    image: "https://via.placeholder.com/300x200/2196F3/white?text=Philips+Trimmer",
    rating: 4.3,
    discount: "20% off",
    id: 32,
    category: "beauty-care"
  }
];

// Cart functionality
let cart = [];

function addToCart(productId) {
  const product = products.find(p => p.id == productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartCount();
  showNotification(`${product.name} added to cart!`);
  saveCartToLocalStorage();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartCount();
  updateCartDisplay();
  saveCartToLocalStorage();
}

function updateQuantity(productId, change) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      updateCartCount();
      updateCartDisplay();
      saveCartToLocalStorage();
    }
  }
}

function updateCartCount() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const cartCountElement = document.getElementById('cart-count');
  if (cartCountElement) {
    cartCountElement.textContent = count;
    cartCountElement.style.display = count > 0 ? 'block' : 'none';
  }
}

function showCart() {
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartOverlay = document.getElementById('cart-overlay');
  cartSidebar.classList.add('active');
  cartOverlay.style.opacity = '1';
  cartOverlay.style.visibility = 'visible';
  updateCartDisplay();
}

function hideCart() {
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartOverlay = document.getElementById('cart-overlay');
  cartSidebar.classList.remove('active');
  cartOverlay.style.opacity = '0';
  cartOverlay.style.visibility = 'hidden';
}

function updateCartDisplay() {
  const cartItems = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');

  if (cart.length === 0) {
    cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
    cartTotal.textContent = '₹0';
    return;
  }

  cartItems.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    const itemTotal = parseInt(item.price.replace(/[KES ,]/g, '')) * item.quantity;
    total += itemTotal;

    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <p class="cart-item-price">${item.price}</p>
        <div class="quantity-controls">
          <button onclick="updateQuantity(${item.id}, -1)">-</button>
          <span>${item.quantity}</span>
          <button onclick="updateQuantity(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="remove-item" onclick="removeFromCart(${item.id})">×</button>
    `;
    cartItems.appendChild(cartItem);
  });

  cartTotal.textContent = `KES ${total.toLocaleString()}`;
}

function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 2000);
}

function saveCartToLocalStorage() {
  localStorage.setItem('flipkart-cart', JSON.stringify(cart));
}

function loadCartFromLocalStorage() {
  const savedCart = localStorage.getItem('flipkart-cart');
  if (savedCart) {
    cart = JSON.parse(savedCart);
    updateCartCount();
  }
}

// Cart functionality
let cart = [];
let currentCategory = 'all';

function filterByCategory(category) {
  currentCategory = category;

  // Update active button
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');

  // Clear search when switching categories
  document.getElementById("search").value = '';

  displayProducts();
}

function displayProducts() {
  const container = document.getElementById("productList");

  let filteredProducts = products;
  if (currentCategory !== 'all') {
    filteredProducts = products.filter(p => p.category === currentCategory);
  }

  container.innerHTML = "";

  if (filteredProducts.length === 0) {
    container.innerHTML = `
      <div class="no-results">
        <h2>No products found</h2>
        <p>Try selecting a different category</p>
      </div>
    `;
    return;
  }

  filteredProducts.forEach((product, index) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.animationDelay = `${index * 0.05}s`;

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      <div class="discount-badge">${product.discount}</div>
      <h3>${product.name}</h3>
      <div class="rating">⭐ ${product.rating}</div>
      <p class="price">${product.price}</p>
      <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
    `;

    container.appendChild(card);
  });
}

function searchProduct() {
  const value = document.getElementById("search").value.toLowerCase().trim();

  if (value === '') {
    // If search is empty, show current category
    displayProducts();
  } else {
    // Search within current category
    const container = document.getElementById("productList");

    let filteredProducts = products;
    if (currentCategory !== 'all') {
      filteredProducts = products.filter(p => p.category === currentCategory);
    }

    const searchResults = filteredProducts.filter(p =>
      p.name.toLowerCase().includes(value)
    );

    container.innerHTML = "";

    if (searchResults.length === 0) {
      container.innerHTML = `
        <div class="no-results">
          <h2>No products found</h2>
          <p>Try searching for something else or select a different category</p>
        </div>
      `;
      return;
    }

    searchResults.forEach((product, index) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.style.animationDelay = `${index * 0.05}s`;

      card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="discount-badge">${product.discount}</div>
        <h3>${product.name}</h3>
        <div class="rating">⭐ ${product.rating}</div>
        <p class="price">${product.price}</p>
        <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
      `;

      container.appendChild(card);
    });
  }

  // Add search animation
  const searchInput = document.getElementById("search");
  searchInput.style.transform = "scale(0.98)";
  setTimeout(() => {
    searchInput.style.transform = "scale(1)";
  }, 150);
}

// Real-time search
document.getElementById("search").addEventListener("input", function() {
  searchProduct();
});

function checkout() {
  if (cart.length === 0) {
    showNotification('Your cart is empty!');
    return;
  }

  showNotification('Order placed successfully! 🎉');
  cart = [];
  updateCartCount();
  updateCartDisplay();
  saveCartToLocalStorage();
  hideCart();
}

// Add event listener for checkout button
document.addEventListener('DOMContentLoaded', function() {
  loadCartFromLocalStorage();
  updateCategoryCounts();
  displayProducts();

  // Add checkout button event listener
  const checkoutBtn = document.querySelector('.checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', checkout);
  }
});

function updateCategoryCounts() {
  const categories = {
    'all': products.length,
    'electronics': products.filter(p => p.category === 'electronics').length,
    'fashion': products.filter(p => p.category === 'fashion').length,
    'home-kitchen': products.filter(p => p.category === 'home-kitchen').length,
    'books-media': products.filter(p => p.category === 'books-media').length,
    'sports-fitness': products.filter(p => p.category === 'sports-fitness').length,
    'beauty-care': products.filter(p => p.category === 'beauty-care').length
  };

  Object.keys(categories).forEach(cat => {
    const button = document.querySelector(`[onclick="filterByCategory('${cat}')"]`);
    if (button) {
      const icon = button.textContent.split(' ')[0];
      const categoryName = cat === 'all' ? 'All' : cat.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' & ');
      button.innerHTML = `${icon} ${categoryName} <span class="category-count">(${categories[cat]})</span>`;
    }
  });
}
