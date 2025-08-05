// DOM Elements
const header = document.getElementById('header');
const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('nav');
const navLinks = document.querySelectorAll('.nav__link');
const contactForm = document.getElementById('contact-form');
const successModal = document.getElementById('success-modal');
const closeModalBtn = document.getElementById('close-modal');

// Mobile Navigation Toggle
if (navToggle) {
    navToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (nav) {
            nav.classList.remove('active');
        }
        if (navToggle) {
            navToggle.classList.remove('active');
        }
    });
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = header ? header.offsetHeight : 80;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    if (header) {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
});

// Form validation functions
function validateName(name) {
    return name && name.trim().length >= 2;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return email && emailRegex.test(email.trim());
}

function validateMessage(message) {
    return message && message.trim().length >= 10;
}

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(`${fieldId}-error`);
    
    if (field) field.classList.add('error');
    if (errorElement) errorElement.textContent = message;
}

function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(`${fieldId}-error`);
    
    if (field) field.classList.remove('error');
    if (errorElement) errorElement.textContent = '';
}

function clearAllErrors() {
    const fieldIds = ['name', 'email', 'message'];
    fieldIds.forEach(fieldId => clearError(fieldId));
}

// Real-time validation
const nameField = document.getElementById('name');
const emailField = document.getElementById('email');
const messageField = document.getElementById('message');

if (nameField) {
    nameField.addEventListener('input', (e) => {
        const name = e.target.value;
        if (name.length > 0) {
            if (validateName(name)) {
                clearError('name');
            } else {
                showError('name', 'Name must be at least 2 characters long');
            }
        } else {
            clearError('name');
        }
    });
}

if (emailField) {
    emailField.addEventListener('input', (e) => {
        const email = e.target.value;
        if (email.length > 0) {
            if (validateEmail(email)) {
                clearError('email');
            } else {
                showError('email', 'Please enter a valid email address');
            }
        } else {
            clearError('email');
        }
    });
}

if (messageField) {
    messageField.addEventListener('input', (e) => {
        const message = e.target.value;
        if (message.length > 0) {
            if (validateMessage(message)) {
                clearError('message');
            } else {
                showError('message', 'Message must be at least 10 characters long');
            }
        } else {
            clearError('message');
        }
    });
}

// Contact form submission
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Clear previous errors
        clearAllErrors();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        
        // Validation
        let isValid = true;
        
        if (!validateName(name)) {
            showError('name', 'Name must be at least 2 characters long');
            isValid = false;
        }
        
        if (!validateEmail(email)) {
            showError('email', 'Please enter a valid email address');
            isValid = false;
        }
        
        if (!validateMessage(message)) {
            showError('message', 'Message must be at least 10 characters long');
            isValid = false;
        }
        
        // If form is valid, simulate submission and show success modal
        if (isValid) {
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton ? submitButton.textContent : 'Send Message';
            
            if (submitButton) {
                submitButton.textContent = 'Sending...';
                submitButton.disabled = true;
            }
            
            setTimeout(() => {
                // Reset form
                contactForm.reset();
                clearAllErrors();
                
                // Reset button
                if (submitButton) {
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                }
                
                // Show success modal
                showSuccessModal();
            }, 1500);
        }
    });
}

// Success modal functions
function showSuccessModal() {
    if (successModal) {
        successModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        
        // Focus on close button for accessibility
        if (closeModalBtn) {
            closeModalBtn.focus();
        }
    }
}

function hideSuccessModal() {
    if (successModal) {
        successModal.classList.add('hidden');
        document.body.style.overflow = '';
    }
}

// Close modal event listeners
if (closeModalBtn) {
    closeModalBtn.addEventListener('click', hideSuccessModal);
}

if (successModal) {
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal || e.target.classList.contains('modal__backdrop')) {
            hideSuccessModal();
        }
    });
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && successModal && !successModal.classList.contains('hidden')) {
        hideSuccessModal();
    }
});

// Smooth scroll for "Shop Now" button
document.addEventListener('DOMContentLoaded', () => {
    const heroBtn = document.querySelector('.hero .btn');
    if (heroBtn) {
        heroBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetSection = document.querySelector('#products');
            if (targetSection) {
                const headerHeight = header ? header.offsetHeight : 80;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
});

// Intersection Observer for scroll animations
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

// Initialize animations and image handling
document.addEventListener('DOMContentLoaded', () => {
    // Set up scroll animations
    const cards = document.querySelectorAll('.card, .product, .ingredient, .testimonial');
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(card);
    });
    
    // Handle image loading
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.style.transition = 'opacity 0.3s ease-in-out';
        
        if (img.complete && img.naturalWidth > 0) {
            img.style.opacity = '1';
        } else {
            img.style.opacity = '0';
            
            img.addEventListener('load', () => {
                img.style.opacity = '1';
            });
            
            img.addEventListener('error', (e) => {
                console.warn('Image failed to load:', e.target.src);
                // Hide broken images gracefully
                e.target.style.display = 'none';
            });
        }
    });
    
    // Add hover effects for ingredients
    const ingredients = document.querySelectorAll('.ingredient');
    ingredients.forEach(ingredient => {
        const image = ingredient.querySelector('.ingredient__image img');
        
        if (image) {
            ingredient.addEventListener('mouseenter', () => {
                image.style.transform = 'scale(1.1)';
            });
            
            ingredient.addEventListener('mouseleave', () => {
                image.style.transform = 'scale(1)';
            });
        }
    });
    
    console.log('PureShine Hair Care website initialized');
});

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debouncing to scroll events for performance
const debouncedScrollHandler = debounce(() => {
    if (header) {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);