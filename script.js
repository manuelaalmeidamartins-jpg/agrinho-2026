// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        
        // Change icon
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileMenu.classList.contains('hidden')) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        } else {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        }
    });

    // Close mobile menu when clicking on a link
    const mobileLinks = document.querySelectorAll('.mobile-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
}

// Tab System for Evolution Section
function showTab(tabIndex) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => content.classList.add('hidden'));

    // Remove active class from all buttons
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => btn.classList.remove('active'));

    // Show selected tab content
    const selectedTab = document.getElementById(`tab-${tabIndex}`);
    if (selectedTab) {
        selectedTab.classList.remove('hidden');
    }

    // Add active class to clicked button
    if (tabButtons[tabIndex]) {
        tabButtons[tabIndex].classList.add('active');
    }
}

// Initialize first tab as active on page load
document.addEventListener('DOMContentLoaded', () => {
    const firstTab = document.getElementById('tab-0');
    const firstBtn = document.querySelector('.tab-btn');
    
    if (firstTab) firstTab.classList.remove('hidden');
    if (firstBtn) firstBtn.classList.add('active');

    // Optional: Highlight current section in navbar on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-emerald-400');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('text-emerald-400');
            }
        });
    });
});

// Keyboard accessibility for tabs
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const activeBtn = document.querySelector('.tab-btn.active');
        if (!activeBtn) return;

        const buttons = Array.from(document.querySelectorAll('.tab-btn'));
        const currentIndex = buttons.indexOf(activeBtn);
        let newIndex;

        if (e.key === 'ArrowRight') {
            newIndex = (currentIndex + 1) % buttons.length;
        } else {
            newIndex = (currentIndex - 1 + buttons.length) % buttons.length;
        }

        buttons[newIndex].click();
    }
});