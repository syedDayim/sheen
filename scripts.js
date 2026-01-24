// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });
}

// Search Functionality
const searchBtn = document.getElementById('searchBtn');
const searchOverlay = document.getElementById('searchOverlay');
const closeSearch = document.getElementById('closeSearch');
const searchInput = document.getElementById('searchInput');

if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        searchInput.focus();
    });
}

if (closeSearch) {
    closeSearch.addEventListener('click', () => {
        searchOverlay.classList.remove('active');
    });
}

if (searchOverlay) {
    searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) {
            searchOverlay.classList.remove('active');
        }
    });
}

// Wishlist Functionality
const wishlistBtn = document.getElementById('wishlistBtn');
const wishlistModal = document.getElementById('wishlistModal');
const closeWishlist = document.getElementById('closeWishlist');
const wishlistBadge = document.getElementById('wishlistBadge');
let wishlistCount = 0;

if (wishlistBtn) {
    wishlistBtn.addEventListener('click', () => {
        wishlistModal.classList.add('active');
    });
}

if (closeWishlist) {
    closeWishlist.addEventListener('click', () => {
        wishlistModal.classList.remove('active');
    });
}

if (wishlistModal) {
    wishlistModal.addEventListener('click', (e) => {
        if (e.target === wishlistModal) {
            wishlistModal.classList.remove('active');
        }
    });
}

// Bag Functionality
const bagBtn = document.getElementById('bagBtn');
const bagModal = document.getElementById('bagModal');
const closeBag = document.getElementById('closeBag');
const bagBadge = document.getElementById('bagBadge');
let bagCount = 0;

if (bagBtn) {
    bagBtn.addEventListener('click', () => {
        bagModal.classList.add('active');
    });
}

if (closeBag) {
    closeBag.addEventListener('click', () => {
        bagModal.classList.remove('active');
    });
}

if (bagModal) {
    bagModal.addEventListener('click', (e) => {
        if (e.target === bagModal) {
            bagModal.classList.remove('active');
        }
    });
}

// Update badge counts
function updateBadges() {
    if (wishlistBadge) {
        wishlistBadge.textContent = wishlistCount;
        wishlistBadge.style.display = wishlistCount > 0 ? 'flex' : 'none';
    }
    if (bagBadge) {
        bagBadge.textContent = bagCount;
        bagBadge.style.display = bagCount > 0 ? 'flex' : 'none';
    }
}

// Hero Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');
const heroPrev = document.querySelector('.hero-prev');
const heroNext = document.querySelector('.hero-next');

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    currentSlide = index;
}

function nextSlide() {
    const next = (currentSlide + 1) % slides.length;
    showSlide(next);
}

function prevSlide() {
    const prev = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prev);
}

if (heroNext) {
    heroNext.addEventListener('click', nextSlide);
}

if (heroPrev) {
    heroPrev.addEventListener('click', prevSlide);
}

// Dot navigation
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
    });
});

// Auto-play slider
let sliderInterval = setInterval(nextSlide, 5000);

// Pause on hover
const heroSection = document.querySelector('.hero-section');
if (heroSection) {
    heroSection.addEventListener('mouseenter', () => {
        clearInterval(sliderInterval);
    });
    heroSection.addEventListener('mouseleave', () => {
        sliderInterval = setInterval(nextSlide, 5000);
    });
}

// Tab Functionality
const tabBtns = document.querySelectorAll('.tab-btn');
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        // Here you would typically load different content based on the tab
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Close modals on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (wishlistModal) wishlistModal.classList.remove('active');
        if (bagModal) bagModal.classList.remove('active');
        if (searchOverlay) searchOverlay.classList.remove('active');
    }
});

// Initialize badges
updateBadges();

// Add to wishlist function (for future product integration)
window.addToWishlist = function() {
    wishlistCount++;
    updateBadges();
    // Show notification
    showNotification('Item added to wishlist');
}

// Add to bag function (for future product integration)
window.addToBag = function() {
    bagCount++;
    updateBadges();
    // Show notification
    showNotification('Item added to bag');
}

// Notification system
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--text-dark);
        color: white;
        padding: 15px 25px;
        border-radius: 4px;
        z-index: 4000;
        animation: slideIn 0.3s ease;
        font-size: 13px;
        text-transform: uppercase;
        letter-spacing: 1px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Dropdown menu hover effects
const navItems = document.querySelectorAll('.nav-item.has-dropdown');
navItems.forEach(item => {
    const dropdown = item.querySelector('.dropdown-menu');
    if (dropdown) {
        item.addEventListener('mouseenter', () => {
            dropdown.style.display = 'block';
        });
        item.addEventListener('mouseleave', () => {
            dropdown.style.display = 'none';
        });
    }
});

// Gallery item interactions
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        // Navigate to collection page (placeholder)
        console.log('Navigate to collection');
    });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Set initial slide
    if (slides.length > 0) {
        showSlide(0);
    }
    
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});
