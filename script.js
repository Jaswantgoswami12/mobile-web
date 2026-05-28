// Product Data Mock
const products = [
    { id: 1, title: 'Quantum Laptop Pro', category: 'laptops', price: 1499, desc: 'Ultra-thin, high performance for professionals.', icon: 'fa-laptop' },
    { id: 2, title: 'Neon Gaming Headset', category: 'gaming', price: 129, desc: 'Immersive 7.1 surround sound with RGB.', icon: 'fa-headset' },
    { id: 3, title: 'Future Smartphone X', category: 'mobiles', price: 999, desc: 'Bezel-less display with next-gen AI camera.', icon: 'fa-mobile-screen' },
    { id: 4, title: 'Smart Watch Series 5', category: 'electronics', price: 299, desc: 'Advanced health tracking and notifications.', icon: 'fa-stopwatch' },
    { id: 5, title: 'Premium Wireless Earbuds', category: 'accessories', price: 159, desc: 'Active noise cancellation and long battery life.', icon: 'fa-headphones' },
    { id: 6, title: 'Cyberpunk Jacket', category: 'fashion', price: 199, desc: 'LED infused streetwear for the modern era.', icon: 'fa-shirt' },
    { id: 7, title: 'Mechanical Keyboard RGB', category: 'gaming', price: 149, desc: 'Tactile switches with custom keycaps.', icon: 'fa-keyboard' },
    { id: 8, title: '4K Ultra Monitor', category: 'electronics', price: 499, desc: 'Stunning colors and 144Hz refresh rate.', icon: 'fa-desktop' }
];

// Elements
const productsGrid = document.getElementById('products-grid');
const categoryLinks = document.querySelectorAll('.nav-categories .nav-link');
const themeOptions = document.querySelectorAll('.theme-option');
const htmlEl = document.documentElement;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark-blue';
    htmlEl.setAttribute('data-theme', savedTheme);
    
    // Render all products initially
    renderProducts('all');
    
    // Init particles
    initParticles();
    
    // Init scroll reveals
    initScrollReveals();
});

// Theme Switcher
themeOptions.forEach(option => {
    option.addEventListener('click', (e) => {
        e.preventDefault();
        const theme = e.currentTarget.getAttribute('data-theme-value');
        htmlEl.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    });
});

// Category Filtering
categoryLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Update active class
        categoryLinks.forEach(l => l.classList.remove('active'));
        e.currentTarget.classList.add('active');
        
        // Filter products
        const category = e.currentTarget.getAttribute('data-category');
        
        // Animate out
        productsGrid.style.opacity = 0;
        
        setTimeout(() => {
            renderProducts(category);
            // Animate in
            productsGrid.style.opacity = 1;
        }, 300);
    });
});

// Render Products
function renderProducts(category) {
    productsGrid.innerHTML = '';
    
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
        
    if(filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div class="col-12 text-center py-5 reveal-up active">
                <i class="fa-solid fa-box-open fa-3x mb-3 text-muted-custom"></i>
                <br><h5 class="text-muted-custom">No products found in this category.</h5>
            </div>`;
        return;
    }

    filteredProducts.forEach((prod, index) => {
        const delay = index * 100;
        const col = document.createElement('div');
        col.className = `col-md-6 col-lg-3 reveal-up active`; // active class added directly because it's injected
        col.style.transitionDelay = `${delay}ms`;
        
        col.innerHTML = `
            <div class="glass-card product-card">
                <div class="product-category-badge text-capitalize">${prod.category}</div>
                <div class="product-img-wrapper">
                    <i class="fa-solid ${prod.icon}"></i>
                </div>
                <div class="product-details">
                    <h4 class="product-title">${prod.title}</h4>
                    <p class="product-desc">${prod.desc}</p>
                    <div class="product-footer">
                        <span class="product-price">$${prod.price}</span>
                        <button class="btn btn-accent btn-sm rounded-pill px-3"><i class="fa-solid fa-cart-shopping me-1"></i> Buy</button>
                    </div>
                </div>
            </div>
        `;
        productsGrid.appendChild(col);
        
        // Reset transition delay after animation so hover states aren't delayed
        setTimeout(() => {
            col.style.transitionDelay = '0ms';
        }, delay + 800);
    });
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Scroll Reveal Animations
function initScrollReveals() {
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });
    
    revealElements.forEach(el => {
        observer.observe(el);
    });
}

// Simple Particle Effect
function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    
    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    
    window.addEventListener('resize', resize);
    resize();
    
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            this.opacity = Math.random() * 0.5 + 0.1;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x > width) this.x = 0;
            if (this.x < 0) this.x = width;
            if (this.y > height) this.y = 0;
            if (this.y < 0) this.y = height;
        }
        draw() {
            // Soft white particles that look good on all dark themes
            ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    for (let i = 0; i < 60; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    
    animate();
}
