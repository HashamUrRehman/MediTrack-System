/* ===================================
   CONSTANTS & INITIAL SETUP
   =================================== */
const HEADER = document.querySelector('.main-header');
const NAV_TOGGLE = document.querySelector('.nav-toggle'); // Assuming a button for mobile nav
const NAV_LINKS = document.querySelectorAll('nav a');
const SCROLL_TRIGGER_POINT = 100;

document.addEventListener('DOMContentLoaded', () => {
    initStickyHeader();
    initMobileNav();
    initSmoothScroll();
    initFormValidation();
    // initScrollReveal(); // Function to add advanced animations on scroll
});

/* ===================================
   1. NAVIGATION & HEADER FUNCTIONS
   =================================== */

function initStickyHeader() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > SCROLL_TRIGGER_POINT) {
            HEADER.classList.add('sticky');
        } else {
            HEADER.classList.remove('sticky');
        }
    });
}

function initMobileNav() {
    if (NAV_TOGGLE) {
        NAV_TOGGLE.addEventListener('click', () => {
            document.body.classList.toggle('nav-open');
        });
        // Close nav when a link is clicked
        NAV_LINKS.forEach(link => {
            link.addEventListener('click', () => {
                document.body.classList.remove('nav-open');
            });
        });
    }
}

/* ===================================
   2. UX AND UTILITY FUNCTIONS
   =================================== */

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
}

function initFormValidation() {
    const loginForms = document.querySelectorAll('.login-form');
    const contactForm = document.querySelector('.contact-form');

    // Simple validation function
    const validateForm = (form) => {
        let isValid = true;
        form.querySelectorAll('input[required], textarea[required]').forEach(input => {
            if (!input.value.trim()) {
                input.classList.add('error');
                isValid = false;
            } else {
                input.classList.remove('error');
            }
        });
        return isValid;
    };

    loginForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            if (!validateForm(form)) {
                e.preventDefault();
                alert('Please fill out all required fields.');
            }
        });
    });

    if (contactForm) {
         contactForm.addEventListener('submit', (e) => {
            if (!validateForm(contactForm)) {
                e.preventDefault();
                alert('Please fill out all required fields in the contact form.');
            }
        });
    }
}

// Additional functions for Carousels, Accordions, etc. would go here.