// Luxury Jewelry Website - Main JavaScript

// Product Data
const products = [
    {
        id: 1,
        name: "Diamond Solitaire Ring",
        category: "rings",
        collection: "royal",
        price: 12500,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&h=600&fit=crop",
        badge: "Best Seller",
        description: "Exquisite 2-carat diamond solitaire ring in 18k white gold."
    },
    {
        id: 2,
        name: "Pearl Drop Necklace",
        category: "necklaces",
        collection: "nature",
        price: 3800,
        originalPrice: 4500,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=600&fit=crop",
        badge: "Sale",
        description: "Elegant freshwater pearl necklace with diamond accents."
    },
    {
        id: 3,
        name: "Diamond Stud Earrings",
        category: "earrings",
        collection: "modern",
        price: 2400,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&h=600&fit=crop",
        badge: null,
        description: "Classic 1-carat total weight diamond stud earrings."
    },
    {
        id: 4,
        name: "Vintage Halo Ring",
        category: "rings",
        collection: "eternal",
        price: 8900,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1603974372310-37b7125d8db2?w=500&h=600&fit=crop",
        badge: "New",
        description: "Vintage-inspired halo engagement ring with pavé diamonds."
    },
    {
        id: 5,
        name: "Gold Chain Bracelet",
        category: "bracelets",
        collection: "modern",
        price: 3200,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&h=600&fit=crop",
        badge: null,
        description: "Delicate 18k gold chain bracelet with heart charm."
    },
    {
        id: 6,
        name: "Sapphire Pendant",
        category: "necklaces",
        collection: "royal",
        price: 6800,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&h=600&fit=crop",
        badge: "Popular",
        description: "Stunning blue sapphire pendant with diamond border."
    },
    {
        id: 7,
        name: "Diamond Tennis Bracelet",
        category: "bracelets",
        collection: "eternal",
        price: 15800,
        originalPrice: 18000,
        image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=500&h=600&fit=crop",
        badge: "Sale",
        description: "Elegant 5-carat diamond tennis bracelet in platinum."
    },
    {
        id: 8,
        name: "Ruby Drop Earrings",
        category: "earrings",
        collection: "nature",
        price: 4500,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1630019852942-f89202989a51?w=500&h=600&fit=crop",
        badge: "New",
        description: "Vibrant ruby drop earrings with diamond studs."
    },
    {
        id: 9,
        name: "Eternity Band",
        category: "rings",
        collection: "eternal",
        price: 5600,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=500&h=600&fit=crop",
        badge: null,
        description: "Full eternity band with channel-set diamonds."
    },
    {
        id: 10,
        name: "Diamond Choker",
        category: "necklaces",
        collection: "royal",
        price: 22000,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=600&fit=crop",
        badge: "Exclusive",
        description: "Luxurious diamond choker with vintage design."
    },
    {
        id: 11,
        name: "Gold Hoop Earrings",
        category: "earrings",
        collection: "modern",
        price: 1800,
        originalPrice: 2200,
        image: "https://images.unsplash.com/photo-1635767798638-3e25234ae6e3?w=500&h=600&fit=crop",
        badge: "Sale",
        description: "Classic 18k gold hoop earrings with secure closure."
    },
    {
        id: 12,
        name: "Emerald Cut Ring",
        category: "rings",
        collection: "royal",
        price: 18500,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&h=600&fit=crop",
        badge: "Luxury",
        description: "Stunning emerald-cut diamond with platinum band."
    }
];

// Collections Data
const collections = [
    {
        id: "royal",
        name: "Royal Collection",
        description: "Inspired by royal elegance and aristocratic beauty",
        image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&h=600&fit=crop",
        link: "products.html?collection=royal"
    },
    {
        id: "eternal",
        name: "Eternal Love",
        description: "Timeless pieces celebrating love and commitment",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=600&fit=crop",
        link: "products.html?collection=eternal"
    },
    {
        id: "nature",
        name: "Nature's Grace",
        description: "Organic designs inspired by the beauty of nature",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=600&fit=crop",
        link: "products.html?collection=nature"
    },
    {
        id: "modern",
        name: "Modern Elegance",
        description: "Contemporary designs for the modern connoisseur",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=600&fit=crop",
        link: "products.html?collection=modern"
    }
];

// Cart functionality
let cart = JSON.parse(localStorage.getItem('luxaCart')) || [];

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    }
}

function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }

    localStorage.setItem('luxaCart', JSON.stringify(cart));
    updateCartCount();
    
    // Show confirmation
    showNotification('Added to cart successfully!');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('luxaCart', JSON.stringify(cart));
    updateCartCount();
    
    // Refresh cart display if on cart page
    if (typeof renderCart === 'function') {
        renderCart();
    }
}

function updateQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('luxaCart', JSON.stringify(cart));
            updateCartCount();
            if (typeof renderCart === 'function') {
                renderCart();
            }
        }
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: #1a1a1a;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        font-family: 'Montserrat', sans-serif;
        font-size: 0.9rem;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    // Add animation keyframes
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100px); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100px); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2500);
}

// Product card template
function createProductCard(product) {
    return `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <div class="product-actions">
                    <button class="action-btn" onclick="quickView(${product.id})">👁</button>
                    <button class="action-btn" onclick="addToCart(${product.id})">♡</button>
                    <button class="action-btn" onclick="window.location.href='products.html?id=${product.id}'">→</button>
                </div>
            </div>
            <div class="product-content">
                <p class="product-category">${product.category}</p>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">
                    ${product.originalPrice ? `<span class="original">$${product.originalPrice.toLocaleString()}</span>` : ''}
                    $${product.price.toLocaleString()}
                </p>
            </div>
        </div>
    `;
}

// Quick view function
function quickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Create modal
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        padding: 20px;
    `;
    
    modal.innerHTML = `
        <div style="background: white; max-width: 800px; width: 100%; display: grid; grid-template-columns: 1fr 1fr; border-radius: 10px; overflow: hidden; position: relative;">
            <button onclick="this.closest('.modal-overlay').remove()" style="position: absolute; top: 15px; right: 15px; background: none; border: none; font-size: 1.5rem; cursor: pointer; z-index: 1;">✕</button>
            <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">
            <div style="padding: 40px; display: flex; flex-direction: column; justify-content: center;">
                <p class="product-category">${product.category}</p>
                <h3 style="font-size: 1.8rem; margin: 10px 0;">${product.name}</h3>
                <p style="color: #8b7355; font-size: 1.3rem; margin-bottom: 15px;">$${product.price.toLocaleString()}</p>
                <p style="color: #666; margin-bottom: 25px; line-height: 1.8;">${product.description}</p>
                <div style="display: flex; gap: 15px;">
                    <button onclick="addToCart(${product.id}); this.closest('.modal-overlay').remove()" class="btn btn-primary">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
    modal.classList.add('modal-overlay');
    document.body.appendChild(modal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

// Render new arrivals on home page
function renderNewArrivals() {
    const container = document.getElementById('new-arrivals');
    if (!container) return;
    
    const newProducts = products.slice(0, 4);
    container.innerHTML = newProducts.map(createProductCard).join('');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    renderNewArrivals();
    initMobileMenu();
    initHeaderScroll();
    initNewsletterForm();
});

// Mobile menu toggle
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
    }
}

// Header scroll effect
function initHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Newsletter form
function initNewsletterForm() {
    const form = document.getElementById('newsletter-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value;
        if (email) {
            showNotification('Thank you for subscribing!');
            form.reset();
        }
    });
}

// Filter products
function filterProducts(category, collection, sortBy) {
    let filtered = [...products];
    
    if (category && category !== 'all') {
        filtered = filtered.filter(p => p.category === category);
    }
    
    if (collection) {
        filtered = filtered.filter(p => p.collection === collection);
    }
    
    if (sortBy) {
        switch (sortBy) {
            case 'price-low':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                // Keep original order for newest
                break;
            case 'name':
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }
    }
    
    return filtered;
}

// Export functions for other modules
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.quickView = quickView;
window.filterProducts = filterProducts;
window.createProductCard = createProductCard;
window.products = products;
window.collections = collections;
