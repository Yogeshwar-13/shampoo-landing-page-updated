// Application Data
const appData = {
  company: {
    name: "PureShine Hair Care",
    tagline: "Naturally Beautiful Hair",
    mission: "Transform your hair with our premium natural formulations"
  },
  products: [
    {
      name: "Hydrating Shampoo",
      description: "Deep moisture for dry and damaged hair with argan oil and shea butter",
      image: "hydrating-shampoo.jpg",
      benefits: ["Deep hydration", "Repairs damage", "Adds shine"]
    },
    {
      name: "Volumizing Shampoo", 
      description: "Lightweight formula that adds body and fullness to fine hair",
      image: "volumizing-shampoo.jpg",
      benefits: ["Increases volume", "Lightweight feel", "Long-lasting lift"]
    },
    {
      name: "Color Protect Shampoo",
      description: "Gentle cleansing that preserves hair color and prevents fading",
      image: "color-protect-shampoo.jpg", 
      benefits: ["Color protection", "UV defense", "Gentle cleansing"]
    },
    {
      name: "Clarifying Shampoo",
      description: "Deep cleansing formula that removes buildup and impurities",
      image: "clarifying-shampoo.jpg",
      benefits: ["Deep cleansing", "Removes buildup", "Refreshes scalp"]
    }
  ],
  ingredients: [
    {
      name: "Argan Oil",
      benefit: "Provides deep hydration and shine",
      icon: "🌰"
    },
    {
      name: "Shea Butter", 
      benefit: "Nourishes and repairs damaged hair",
      icon: "🧴"
    },
    {
      name: "Coconut Oil",
      benefit: "Strengthens hair and prevents breakage", 
      icon: "🥥"
    },
    {
      name: "Aloe Vera",
      benefit: "Soothes scalp and adds moisture",
      icon: "🌿"
    }
  ],
  testimonials: [
    {
      name: "Sarah Johnson",
      review: "PureShine transformed my dry, damaged hair into silky smooth locks. I've never received so many compliments!",
      rating: 5
    },
    {
      name: "Maria Garcia", 
      review: "The volumizing shampoo gave my fine hair the body I've always wanted. Amazing results!",
      rating: 5
    },
    {
      name: "Emily Chen",
      review: "My colored hair stays vibrant for weeks longer with the Color Protect formula. Highly recommend!",
      rating: 5
    }
  ]
};

// State management (React-like hooks simulation)
class AppState {
  constructor() {
    this.state = {
      mobileMenuOpen: false,
      formData: {
        name: '',
        email: '',
        subject: '',
        message: ''
      },
      formErrors: {},
      isScrolled: false
    };
    this.listeners = {};
  }

  setState(newState) {
    this.state = { ...this.state, ...newState };
    this.notifyListeners();
  }

  subscribe(key, callback) {
    if (!this.listeners[key]) {
      this.listeners[key] = [];
    }
    this.listeners[key].push(callback);
  }

  notifyListeners() {
    Object.keys(this.listeners).forEach(key => {
      this.listeners[key].forEach(callback => callback(this.state));
    });
  }
}

const appState = new AppState();

// DOM Elements
const elements = {
  header: null,
  navToggle: null,
  navMenu: null,
  navLinks: null,
  contactForm: null,
  modal: null,
  modalClose: null,
  productsGrid: null,
  ingredientsGrid: null,
  testimonialsGrid: null
};

// Initialize DOM elements
function initializeElements() {
  elements.header = document.getElementById('header');
  elements.navToggle = document.getElementById('nav-toggle');
  elements.navMenu = document.getElementById('nav-menu');
  elements.navLinks = document.querySelectorAll('.nav__link');
  elements.contactForm = document.getElementById('contact-form');
  elements.modal = document.getElementById('success-modal');
  elements.modalClose = elements.modal?.querySelector('.modal__close');
  elements.productsGrid = document.getElementById('products-grid');
  elements.ingredientsGrid = document.getElementById('ingredients-grid');
  elements.testimonialsGrid = document.getElementById('testimonials-grid');
}

// Mobile Menu Toggle
function toggleMobileMenu() {
  const isOpen = !appState.state.mobileMenuOpen;
  appState.setState({ mobileMenuOpen: isOpen });
  
  elements.navToggle.classList.toggle('active', isOpen);
  elements.navMenu.classList.toggle('active', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

// Smooth Scrolling
function smoothScrollTo(targetId) {
  // Handle home link special case - scroll to top
  if (targetId === '#home') {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    return;
  }
  
  const target = document.querySelector(targetId);
  if (target) {
    const headerHeight = elements.header.offsetHeight;
    const targetPosition = target.offsetTop - headerHeight - 20;
    
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }
}

// Form Validation
function validateForm(formData) {
  const errors = {};
  
  if (!formData.name.trim()) {
    errors.name = 'Name is required';
  } else if (formData.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formData.email.trim()) {
    errors.email = 'Email is required';
  } else if (!emailRegex.test(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }
  
  if (!formData.subject) {
    errors.subject = 'Please select a subject';
  }
  
  if (!formData.message.trim()) {
    errors.message = 'Message is required';
  } else if (formData.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters';
  }
  
  return errors;
}

// Display Form Errors
function displayFormErrors(errors) {
  Object.keys(errors).forEach(field => {
    const errorElement = document.getElementById(`${field}-error`);
    if (errorElement) {
      errorElement.textContent = errors[field];
    }
  });
}

// Clear Form Errors
function clearFormErrors() {
  const errorElements = document.querySelectorAll('.form-error');
  errorElements.forEach(element => {
    element.textContent = '';
  });
}

// Handle Form Submission
function handleFormSubmit(event) {
  event.preventDefault();
  
  const formData = new FormData(elements.contactForm);
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    subject: formData.get('subject'),
    message: formData.get('message')
  };
  
  clearFormErrors();
  const errors = validateForm(data);
  
  if (Object.keys(errors).length > 0) {
    displayFormErrors(errors);
    return;
  }
  
  // Simulate form submission
  setTimeout(() => {
    elements.modal.classList.remove('hidden');
    elements.contactForm.reset();
  }, 500);
}

// Close Modal
function closeModal() {
  elements.modal.classList.add('hidden');
}

// Render Products
function renderProducts() {
  if (!elements.productsGrid) return;
  
  const productsHTML = appData.products.map(product => `
    <div class="product-card fade-in">
      <div class="product-card__image">
        <span>${product.name}</span>
      </div>
      <div class="product-card__content">
        <h3 class="product-card__title">${product.name}</h3>
        <p class="product-card__description">${product.description}</p>
        <ul class="product-card__benefits">
          ${product.benefits.map(benefit => `
            <li class="product-card__benefit">${benefit}</li>
          `).join('')}
        </ul>
      </div>
    </div>
  `).join('');
  
  elements.productsGrid.innerHTML = productsHTML;
}

// Render Ingredients
function renderIngredients() {
  if (!elements.ingredientsGrid) return;
  
  const ingredientsHTML = appData.ingredients.map(ingredient => `
    <div class="ingredient-card fade-in">
      <div class="ingredient-card__icon">${ingredient.icon}</div>
      <h3 class="ingredient-card__name">${ingredient.name}</h3>
      <p class="ingredient-card__benefit">${ingredient.benefit}</p>
    </div>
  `).join('');
  
  elements.ingredientsGrid.innerHTML = ingredientsHTML;
}

// Render Testimonials
function renderTestimonials() {
  if (!elements.testimonialsGrid) return;
  
  const testimonialsHTML = appData.testimonials.map(testimonial => `
    <div class="testimonial-card fade-in">
      <p class="testimonial-card__review">${testimonial.review}</p>
      <div class="testimonial-card__author">${testimonial.name}</div>
      <div class="testimonial-card__rating">${'★'.repeat(testimonial.rating)}</div>
    </div>
  `).join('');
  
  elements.testimonialsGrid.innerHTML = testimonialsHTML;
}

// Scroll Animation Observer
function initializeScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);
  
  // Observe all fade-in elements
  const animatedElements = document.querySelectorAll('.fade-in');
  animatedElements.forEach(el => observer.observe(el));
}

// Handle Scroll Events
function handleScroll() {
  const scrolled = window.scrollY > 50;
  
  if (scrolled !== appState.state.isScrolled) {
    appState.setState({ isScrolled: scrolled });
    elements.header.classList.toggle('scrolled', scrolled);
  }
}

// Event Listeners Setup
function setupEventListeners() {
  // Mobile menu toggle
  if (elements.navToggle) {
    elements.navToggle.addEventListener('click', toggleMobileMenu);
  }
  
  // Navigation links
  elements.navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      smoothScrollTo(targetId);
      
      // Close mobile menu if open
      if (appState.state.mobileMenuOpen) {
        toggleMobileMenu();
      }
    });
  });
  
  // Contact form submission
  if (elements.contactForm) {
    elements.contactForm.addEventListener('submit', handleFormSubmit);
  }
  
  // Modal close
  if (elements.modalClose) {
    elements.modalClose.addEventListener('click', closeModal);
  }
  
  // Close modal when clicking overlay
  if (elements.modal) {
    elements.modal.addEventListener('click', (e) => {
      if (e.target === elements.modal || e.target.classList.contains('modal__overlay')) {
        closeModal();
      }
    });
  }
  
  // Scroll events
  window.addEventListener('scroll', handleScroll);
  
  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (appState.state.mobileMenuOpen && 
        !elements.navMenu.contains(e.target) && 
        !elements.navToggle.contains(e.target)) {
      toggleMobileMenu();
    }
  });
  
  // Handle CTA buttons
  const ctaButtons = document.querySelectorAll('.hero__cta, .nav__cta');
  ctaButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      if (button.classList.contains('nav__cta')) {
        smoothScrollTo('#contact');
      } else {
        smoothScrollTo('#about');
      }
    });
  });
  
  // Handle form field changes for real-time validation
  const formFields = elements.contactForm?.querySelectorAll('input, select, textarea');
  formFields?.forEach(field => {
    field.addEventListener('blur', () => {
      const fieldName = field.name;
      const fieldValue = field.value;
      const errors = validateForm({
        ...Object.fromEntries(new FormData(elements.contactForm)),
        [fieldName]: fieldValue
      });
      
      const errorElement = document.getElementById(`${fieldName}-error`);
      if (errorElement) {
        errorElement.textContent = errors[fieldName] || '';
      }
    });
  });
}

// Initialize scroll animations with delay
function initializeScrollAnimationsWithDelay() {
  setTimeout(() => {
    initializeScrollAnimations();
  }, 100);
}

// Main initialization function
function init() {
  initializeElements();
  renderProducts();
  renderIngredients();
  renderTestimonials();
  setupEventListeners();
  initializeScrollAnimationsWithDelay();
  
  // Initial scroll check
  handleScroll();
}

// Loading animation
function showLoadingAnimation() {
  const fadeInElements = document.querySelectorAll('.fade-in');
  fadeInElements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add('visible');
    }, index * 100);
  });
}

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Initialize loading animations after a short delay
setTimeout(showLoadingAnimation, 500);

// Utility function for debouncing scroll events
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

// Apply debouncing to scroll handler
const debouncedScrollHandler = debounce(handleScroll, 10);
window.removeEventListener('scroll', handleScroll);
window.addEventListener('scroll', debouncedScrollHandler);

// Handle keyboard accessibility
document.addEventListener('keydown', (e) => {
  // Close modal with Escape key
  if (e.key === 'Escape' && !elements.modal.classList.contains('hidden')) {
    closeModal();
  }
  
  // Close mobile menu with Escape key
  if (e.key === 'Escape' && appState.state.mobileMenuOpen) {
    toggleMobileMenu();
  }
});

// Handle window resize
window.addEventListener('resize', debounce(() => {
  // Close mobile menu on desktop
  if (window.innerWidth > 768 && appState.state.mobileMenuOpen) {
    toggleMobileMenu();
  }
}, 250));

// Add loading class to body initially
document.body.classList.add('loading');

// Remove loading class after initialization
setTimeout(() => {
  document.body.classList.remove('loading');
}, 1000);