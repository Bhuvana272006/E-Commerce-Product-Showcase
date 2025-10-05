// Sample product data
const products = [
    {
        id: 1,
        title: "Wireless Bluetooth Headphones",
        category: "electronics",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
        rating: 4.5,
        reviews: 128,
        description: "Premium wireless headphones with noise cancellation, 30-hour battery life, and crystal-clear audio quality. Perfect for music lovers and professionals.",
        badge: "Popular"
    },
    {
        id: 2,
        title: "Smart Fitness Watch",
        category: "electronics",
        price: 199.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
        rating: 4.7,
        reviews: 89,
        description: "Advanced fitness tracking with heart rate monitoring, GPS, sleep tracking, and 7-day battery life. Water-resistant design for all activities.",
        badge: "New"
    },
    {
        id: 3,
        title: "Vintage Leather Jacket",
        category: "clothing",
        price: 159.99,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop",
        rating: 4.3,
        reviews: 67,
        description: "Genuine leather jacket with vintage styling. Comfortable fit and durable construction. Perfect for casual and semi-formal occasions."
    },
    {
        id: 4,
        title: "Designer Sunglasses",
        category: "accessories",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",
        rating: 4.6,
        reviews: 156,
        description: "Stylish designer sunglasses with UV protection and polarized lenses. Lightweight frame with premium materials and elegant design."
    },
    {
        id: 5,
        title: "Organic Cotton T-Shirt",
        category: "clothing",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop",
        rating: 4.4,
        reviews: 234,
        description: "Soft, comfortable organic cotton t-shirt. Eco-friendly production and sustainable materials. Available in multiple colors and sizes."
    },
    {
        id: 6,
        title: "Smartphone Camera Lens Kit",
        category: "electronics",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400&h=300&fit=crop",
        rating: 4.2,
        reviews: 78,
        description: "Professional camera lens kit for smartphones. Includes wide-angle, macro, and telephoto lenses with carrying case and cleaning cloth."
    },
    {
        id: 7,
        title: "Minimalist Watch",
        category: "accessories",
        price: 129.99,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=300&fit=crop",
        rating: 4.8,
        reviews: 92,
        description: "Elegant minimalist watch with Swiss movement. Stainless steel case and genuine leather strap. Perfect for both business and casual wear.",
        badge: "Bestseller"
    },
    {
        id: 8,
        title: "Indoor Plant Collection",
        category: "home",
        price: 39.99,
        image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
        rating: 4.5,
        reviews: 145,
        description: "Beautiful collection of low-maintenance indoor plants. Includes decorative pots and care instructions. Perfect for home and office decoration."
    },
    {
        id: 9,
        title: "Premium Denim Jeans",
        category: "clothing",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop",
        rating: 4.6,
        reviews: 187,
        description: "High-quality denim jeans with perfect fit and comfort. Durable construction with modern styling. Available in various sizes and washes."
    },
    {
        id: 10,
        title: "Wireless Charging Pad",
        category: "electronics",
        price: 34.99,
        image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop",
        rating: 4.3,
        reviews: 156,
        description: "Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicator and overcharge protection."
    },
    {
        id: 11,
        title: "Handcrafted Ceramic Mug",
        category: "home",
        price: 24.99,
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop",
        rating: 4.7,
        reviews: 89,
        description: "Beautiful handcrafted ceramic mug with unique glaze finish. Perfect for coffee, tea, or hot chocolate. Dishwasher and microwave safe."
    },
    {
        id: 12,
        title: "Leather Wallet",
        category: "accessories",
        price: 59.99,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",
        rating: 4.4,
        reviews: 167,
        description: "Premium leather wallet with RFID blocking technology. Multiple card slots and bill compartments. Compact design with elegant finish."
    }
];

// DOM elements
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const noResults = document.getElementById('noResults');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');

// State
let currentFilter = 'all';
let currentSearch = '';

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    renderProducts(products);
    setupEventListeners();
    setupNavigation();
    setupContactForm();
});

// Setup navigation
function setupNavigation() {
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Remove active class from all nav links
                navLinks.forEach(l => l.classList.remove('active'));
                // Add active class to clicked link
                link.classList.add('active');
                
                // Smooth scroll to target section
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Update active nav link on scroll
    window.addEventListener('scroll', updateActiveNavLink);
}

// Update active navigation link based on scroll position
function updateActiveNavLink() {
    const sections = ['home', 'products', 'about', 'contact'];
    const scrollPosition = window.scrollY + 100;

    sections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        const navLink = document.querySelector(`a[href="#${sectionId}"]`);
        
        if (section && navLink) {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                navLinks.forEach(l => l.classList.remove('active'));
                navLink.classList.add('active');
            }
        }
    });
}

// Setup contact form
function setupContactForm() {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Here you would typically send the form data to a server
        // For now, we'll just show a success message
        showNotification(`Thank you ${name}! Your message has been sent successfully.`, 'success');
        
        // Reset form
        contactForm.reset();
    });
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value.toLowerCase();
        filterProducts();
    });

    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update active button
            filterButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            currentFilter = e.target.dataset.category;
            filterProducts();
        });
    });

    // Modal close
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // Escape key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Render products
function renderProducts(productsToRender) {
    if (productsToRender.length === 0) {
        productsGrid.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }

    productsGrid.style.display = 'grid';
    noResults.style.display = 'none';

    productsGrid.innerHTML = productsToRender.map(product => `
        <div class="product-card" onclick="openModal(${product.id})">
            <div class="product-image">
                <img src="${product.image}" alt="${product.title}" loading="lazy">
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">$${product.price}</div>
                <div class="product-rating">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span class="rating-text">${product.rating} (${product.reviews})</span>
                </div>
                <div class="product-actions">
                    <button class="btn-primary" onclick="event.stopPropagation(); addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i>
                        Add to Cart
                    </button>
                    <button class="btn-secondary" onclick="event.stopPropagation(); addToWishlist(${product.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter products
function filterProducts() {
    let filteredProducts = products;

    // Apply category filter
    if (currentFilter !== 'all') {
        filteredProducts = filteredProducts.filter(product => 
            product.category === currentFilter
        );
    }

    // Apply search filter
    if (currentSearch) {
        filteredProducts = filteredProducts.filter(product =>
            product.title.toLowerCase().includes(currentSearch) ||
            product.category.toLowerCase().includes(currentSearch) ||
            product.description.toLowerCase().includes(currentSearch)
        );
    }

    renderProducts(filteredProducts);
}

// Generate star rating
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';

    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }

    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }

    return stars;
}

// Open product modal
function openModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Populate modal content
    document.getElementById('modalImg').src = product.image;
    document.getElementById('modalImg').alt = product.title;
    document.getElementById('modalTitle').textContent = product.title;
    document.getElementById('modalCategory').textContent = product.category.toUpperCase();
    document.getElementById('modalPrice').textContent = `$${product.price}`;
    document.getElementById('modalRating').innerHTML = `
        <div class="stars">${generateStars(product.rating)}</div>
        <span class="rating-text">${product.rating} (${product.reviews} reviews)</span>
    `;
    document.getElementById('modalDescription').textContent = product.description;

    // Show modal
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Add to cart functionality
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        // Here you would typically add to cart logic
        showNotification(`${product.title} added to cart!`, 'success');
    }
}

// Add to wishlist functionality
function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        // Here you would typically add to wishlist logic
        showNotification(`${product.title} added to wishlist!`, 'success');
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;

    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : '#667eea'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        display: flex;
        align-items: center;
        gap: 10px;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add scroll effect to header
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(102, 126, 234, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        header.style.backdropFilter = 'none';
    }
});

// Lazy loading animation for product cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe product cards when they're created
function observeProductCards() {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Call observe function after rendering products
const originalRenderProducts = renderProducts;
renderProducts = function(productsToRender) {
    originalRenderProducts(productsToRender);
    setTimeout(observeProductCards, 100);
};