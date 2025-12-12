// ===== Navbar Scroll Effect =====
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== Mobile Menu Toggle =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// ===== Smooth Scroll =====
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

// ===== Pricing Toggle =====
const billingToggle = document.getElementById('billing-toggle');
const toggleLabels = document.querySelectorAll('.toggle-label');
const priceAmounts = document.querySelectorAll('.amount[data-monthly]');

if (billingToggle) {
    billingToggle.addEventListener('change', () => {
        const isYearly = billingToggle.checked;
        
        // Update toggle labels
        toggleLabels.forEach((label, index) => {
            if (index === 0) {
                label.classList.toggle('active', !isYearly);
            } else {
                label.classList.toggle('active', isYearly);
            }
        });

        // Update prices
        priceAmounts.forEach(amount => {
            const monthly = amount.dataset.monthly;
            const yearly = amount.dataset.yearly;
            amount.textContent = isYearly ? yearly : monthly;
        });
    });
}

// ===== Intersection Observer for Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('.feature-card, .step, .testimonial-card, .pricing-card').forEach(el => {
    observer.observe(el);
});

// ===== Add animation styles dynamically =====
const style = document.createElement('style');
style.textContent = `
    .feature-card, .step, .testimonial-card, .pricing-card {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .feature-card.animate, .step.animate, .testimonial-card.animate, .pricing-card.animate {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);
