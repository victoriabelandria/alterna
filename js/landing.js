// Page fade-in on load
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// Custom cursor
document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);

    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function updateCursor() {
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
        requestAnimationFrame(updateCursor);
    }
    updateCursor();
});

// Navigation scroll behavior
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Mega menu hover behavior
const navDropdowns = document.querySelectorAll('.nav-dropdown');

navDropdowns.forEach(dropdown => {
    dropdown.addEventListener('mouseenter', () => {
        navbar.classList.add('menu-open');
    });
    
    dropdown.addEventListener('mouseleave', () => {
        // Small delay to check if cursor moved to another dropdown
        setTimeout(() => {
            const anyDropdownHovered = Array.from(navDropdowns).some(d => d.matches(':hover'));
            if (!anyDropdownHovered) {
                navbar.classList.remove('menu-open');
            }
        }, 50);
    });
});

// Mobile menu
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuClose = document.getElementById('mobileMenuClose');

function openMobileMenu() {
    mobileMenu.classList.add('active');
    navbar.classList.add('menu-open');
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    mobileMenu.classList.remove('active');
    navbar.classList.remove('menu-open');
    document.body.style.overflow = '';
}

mobileMenuToggle.addEventListener('click', openMobileMenu);
mobileMenuClose.addEventListener('click', closeMobileMenu);

// Close mobile menu when clicking a link (but not the services toggle)
const mobileNavItems = document.querySelectorAll('.mobile-nav-item:not(.mobile-nav-toggle)');
mobileNavItems.forEach(item => {
    item.addEventListener('click', closeMobileMenu);
});

// Services nested dropdown toggle
const servicesToggle = document.getElementById('servicesToggle');
const servicesNested = document.getElementById('servicesNested');

if (servicesToggle && servicesNested) {
    servicesToggle.addEventListener('click', (e) => {
        e.preventDefault();
        servicesNested.classList.toggle('active');
    });
}

// Close mobile menu on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
        closeMobileMenu();
    }
});