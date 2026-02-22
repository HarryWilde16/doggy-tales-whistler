// Doggy Tales Whistler - Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize any interactive elements
    console.log('Doggy Tales Whistler website loaded');

    // Header transparency effect on scroll (homepage only)
    const header = document.querySelector('header');
    const isHomepage = window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/DoggyTalesWhistler/') || window.location.pathname.endsWith('/DoggyTalesWhistler/index.html');
    
    if (isHomepage) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    } else {
        // On non-homepage, always show solid black header
        header.classList.add('scrolled');
    }

    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Mobile menu toggle (if needed in future)
    const setupMobileMenu = () => {
        // Add mobile menu functionality here
    };
});

// Function to handle form submissions
function handleFormSubmit(e) {
    e.preventDefault();
    // Add form handling logic here
    console.log('Form submitted');
}

// Utility function for tracking
function trackEvent(eventName, eventData) {
    console.log(`Event: ${eventName}`, eventData);
    // Add analytics tracking here if needed
}
