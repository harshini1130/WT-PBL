// Sample product data
const products = [
    { id: 1, name: "Classic White T-Shirt", price: 599, category: "men", image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", rating: 4.5 },
    { id: 2, name: "Floral Summer Dress", price: 2499, category: "women", image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", rating: 4.2 },
    { id: 3, name: "Denim Jacket", price: 2999, category: "men", image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", rating: 4.8 },
    { id: 4, name: "Sports Running Shoes", price: 3999, category: "shoes", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", rating: 4.6 },
    { id: 5, name: "Leather Handbag", price: 3499, category: "accessories", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", rating: 4.3 },
    { id: 6, name: "Slim Fit Jeans", price: 1799, category: "men", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", rating: 4.1 },
    { id: 7, name: "Summer Blouse", price: 1299, category: "women", image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", rating: 4.4 },
    { id: 8, name: "Formal Shoes", price: 2799, category: "shoes", image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", rating: 4.7 }
];

// Sample category data
const categories = [
    { id: "men", name: "Men's Fashion", image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", count: 12 },
    { id: "women", name: "Women's Fashion", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", count: 15 },
    { id: "shoes", name: "Footwear", image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", count: 8 },
    { id: "accessories", name: "Accessories", image: "https://plus.unsplash.com/premium_photo-1670963025497-d6d582ea9319?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", count: 10 }
];

// App state
let currentPage = 'home';
let cart = [];
let currentUser = null;
let carouselInterval;

// DOM elements
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link');
const productsContainer = document.querySelectorAll('.products');
const cartIcon = document.getElementById('cart-icon');
const cartCount = document.querySelector('.cart-count');
const loginBtn = document.getElementById('login-btn');
const signupBtn = document.getElementById('signup-btn');
const gotoLogin = document.getElementById('goto-login');
const gotoSignup = document.getElementById('goto-signup');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const placeOrderBtn = document.getElementById('place-order-btn');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const sortFilter = document.getElementById('sort-filter');
const priceFilter = document.getElementById('price-filter');
const carouselControls = document.querySelectorAll('.carousel-control');
const carouselInner = document.querySelector('.carousel-inner');

// Initialize the app
function init() {
    // Check if users exist in localStorage, if not initialize
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([]));
    }
    
    renderProducts();
    renderCategories();
    setupEventListeners();
    startCarousel();
    updateCartUI();
    updateAuthUI();
}

// Set up event listeners
function setupEventListeners() {
    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            navigateTo(page);
        });
    });

    // Auth buttons
    loginBtn.addEventListener('click', () => {
        if (currentUser) {
            // Logout logic
            currentUser = null;
            showNotification('Logged out successfully');
            updateAuthUI();
            navigateTo('home');
        } else {
            navigateTo('login');
        }
    });
    
    signupBtn.addEventListener('click', () => navigateTo('signup'));
    gotoLogin.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo('login');
    });
    gotoSignup.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo('signup');
    });

    // Forms
    loginForm.addEventListener('submit', handleLogin);
    signupForm.addEventListener('submit', handleSignup);
    placeOrderBtn.addEventListener('click', handlePlaceOrder);

    // Cart
    cartIcon.addEventListener('click', () => navigateTo('checkout'));

    // Filters
    searchInput.addEventListener('input', filterProducts);
    categoryFilter.addEventListener('change', filterProducts);
    sortFilter.addEventListener('change', filterProducts);
    priceFilter.addEventListener('input', filterProducts);

    // Carousel controls
    carouselControls.forEach(control => {
        control.addEventListener('click', () => {
            const index = parseInt(control.getAttribute('data-index'));
            showCarouselSlide(index);
        });
    });
}

// Navigation function
function navigateTo(page) {
    // Update active nav link
    navLinks.forEach(link => {
        if (link.getAttribute('data-page') === page) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Hide all pages
    pages.forEach(page => page.classList.remove('active'));

    // Show the requested page
    document.getElementById(`${page}-page`).classList.add('active');
    currentPage = page;
    
    // Special handling for certain pages
    if (page === 'products') {
        filterProducts();
    } else if (page === 'checkout') {
        updateCheckoutSummary();
    }
}

// Render products
function renderProducts() {
    const productsHTML = products.map(product => `
        <div class="product" data-id="${product.id}" data-category="${product.category}" data-price="${product.price}">
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-content">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">₹${product.price.toLocaleString()}</div>
                <div class="product-rating">
                    ${renderRating(product.rating)}
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
    
    productsContainer.forEach(container => {
        container.innerHTML = productsHTML;
    });
}

// Render categories
function renderCategories() {
    const categoriesHTML = categories.map(category => `
        <div class="product" data-category="${category.id}">
            <img src="${category.image}" alt="${category.name}" class="product-img">
            <div class="product-content">
                <h3 class="product-title">${category.name}</h3>
                <p>${category.count} items</p>
                <button class="add-to-cart" onclick="filterByCategory('${category.id}')">Explore</button>
            </div>
        </div>
    `).join('');
    
    document.querySelector('#categories-page .products').innerHTML = categoriesHTML;
}

// Render star rating
function renderRating(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Add to cart function
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    updateCartUI();
    showNotification(`${product.name} added to cart!`);
}

// Remove from cart function
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    updateCheckoutSummary();
}

// Update quantity function
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
            updateCheckoutSummary();
        }
    }
}

// Update cart UI
function updateCartUI() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Update checkout summary
function updateCheckoutSummary() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.18; // 18% tax
    const total = subtotal + tax + 50; // Including ₹50 shipping
    
    document.getElementById('subtotal').textContent = subtotal.toLocaleString();
    document.getElementById('tax').textContent = tax.toLocaleString();
    document.getElementById('total').textContent = total.toLocaleString();
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.backgroundColor = 'var(--accent)';
    notification.style.color = 'white';
    notification.style.padding = '10px 20px';
    notification.style.borderRadius = '5px';
    notification.style.zIndex = '1000';
    notification.style.boxShadow = '0 3px 10px rgba(0, 0, 0, 0.2)';
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.5s';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 3000);
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users'));
    
    // Find user with matching email
    const user = users.find(u => u.email === email);
    
    if (!user) {
        showNotification('No account found with this email. Please sign up.');
        return;
    }

    // Check if password matches
    if (user.password === password) {
        currentUser = email;
        updateAuthUI();
        showNotification('Login successful!');
        navigateTo('home');
    } else {
        showNotification('Incorrect password. Please try again.');
    }
}

// Handle signup
function handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirm = document.getElementById('signup-confirm').value;
    
    // Simple validation
    if (password !== confirm) {
        showNotification('Passwords do not match');
        return;
    }
    
    if (!name || !email || !password) {
        showNotification('Please fill all fields');
        return;
    }
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users'));
    
    // Check if email already exists
    if (users.some(user => user.email === email)) {
        showNotification('Email already registered. Please login.');
        return;
    }
    
    // Add new user
    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    
    currentUser = email;
    updateAuthUI();
    showNotification('Account created successfully!');
    navigateTo('home');
}

// Update authentication UI
function updateAuthUI() {
    if (currentUser) {
        loginBtn.textContent = 'Logout';
        signupBtn.style.display = 'none';
    } else {
        loginBtn.textContent = 'Login';
        signupBtn.style.display = 'inline-block';
    }
}

// Handle place order
function handlePlaceOrder() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    // Generate random order ID
    const orderId = Math.floor(1000 + Math.random() * 9000);
    document.getElementById('order-id').textContent = orderId;
    
    // Clear cart
    cart = [];
    updateCartUI();
    
    // Show success page
    navigateTo('order-success');
}

// Filter products
function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    const sortBy = sortFilter.value;
    const maxPrice = priceFilter.value ? parseInt(priceFilter.value) : Infinity;
    
    let filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm);
        const matchesCategory = category === 'all' || product.category === category;
        const matchesPrice = product.price <= maxPrice;
        
        return matchesSearch && matchesCategory && matchesPrice;
    });
    
    // Sort products
    switch(sortBy) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }
    
    // Render filtered products
    const productsHTML = filteredProducts.map(product => `
        <div class="product" data-id="${product.id}" data-category="${product.category}" data-price="${product.price}">
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-content">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">₹${product.price.toLocaleString()}</div>
                <div class="product-rating">
                    ${renderRating(product.rating)}
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
    
    document.querySelector('#products-page .products').innerHTML = productsHTML;
}

// Filter by category
function filterByCategory(category) {
    navigateTo('products');
    categoryFilter.value = category;
    filterProducts();
}

// Carousel functions
function startCarousel() {
    let currentSlide = 0;
    
    carouselInterval = setInterval(() => {
        currentSlide = (currentSlide + 1) % 3;
        showCarouselSlide(currentSlide);
    }, 5000);
}

function showCarouselSlide(index) {
    carouselInner.style.transform = `translateX(-${index * 100}%)`;
    
    // Update controls
    carouselControls.forEach((control, i) => {
        if (i === index) {
            control.classList.add('active');
        } else {
            control.classList.remove('active');
        }
    });
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', init);