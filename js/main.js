// ========== KAYCROWN ELECTRONICS - MAIN JAVASCRIPT ==========

// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
  });
}

// Close mobile menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    if (mobileMenuToggle) mobileMenuToggle.classList.remove('active');
  });
});

// Update active nav link based on current page
function updateActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}
updateActiveNav();

// Sticky CTA - Show on scroll
const stickyCTA = document.getElementById('stickyCTA');
if (stickyCTA) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      stickyCTA.style.display = 'flex';
    } else {
      stickyCTA.style.display = 'none';
    }
  });
}

// Product Category Filter
const categoryButtons = document.querySelectorAll('.category-btn');
const productCards = document.querySelectorAll('.product-card');

if (categoryButtons.length > 0) {
  categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Update active button
      categoryButtons.forEach(b => b.classList.remove('active'));
      button.classList.add('active');

      const category = button.getAttribute('data-category');

      // Filter products
      productCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
          }, 10);
        } else {
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

// Order Now Function
function orderNow(productName) {
  const message = `Hi! I'm interested in ordering: ${productName}. Can you help me?`;
  const encodedMessage = encodeURIComponent(message);
  const whatsappURL = `https://api.whatsapp.com/send?phone=2349025354577&text=${encodedMessage}`;
  window.open(whatsappURL, '_blank');
}

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      category: document.getElementById('category').value,
      message: document.getElementById('message').value
    };

    // Create WhatsApp message
    const whatsappMessage = `
New Contact Form Submission:
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Category: ${formData.category}
Message: ${formData.message}
    `.trim();

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappURL = `https://api.whatsapp.com/send?phone=2349025354577&text=${encodedMessage}`;

    // Show success message
    alert('Thank you for your message! Redirecting to WhatsApp to send detailed inquiry...');

    // Open WhatsApp
    window.open(whatsappURL, '_blank');

    // Reset form
    contactForm.reset();
  });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      const target = document.querySelector(href);
      const offset = 100;
      const targetPosition = target.offsetTop - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Animate elements on scroll
function observeElements() {
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeIn 0.6s ease-out forwards';
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });

  document.querySelectorAll('.product-card, .card, .service-card, .testimonial-card, .value-card, .contact-card').forEach(el => {
    observer.observe(el);
  });
}
observeElements();

// Counter animation for statistics
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const count = parseInt(target.getAttribute('data-count'));
        const duration = 2000;
        const start = 0;
        const increment = count / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
          current += increment;
          if (current >= count) {
            target.textContent = count;
            clearInterval(timer);
          } else {
            target.textContent = Math.floor(current);
          }
        }, 16);

        observer.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}
animateCounters();

// Product price formatting
function formatPrice(price) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0
  }).format(price);
}

// Add loading and error handling for images
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', function() {
    console.warn(`Image failed to load: ${this.src}`);
  });
});

// Performance: Lazy load images if available
if ('IntersectionObserver' in window && 'loading' in HTMLImageElement.prototype) {
  const images = document.querySelectorAll('img[loading="lazy"]');
  images.forEach(img => {
    img.loading = 'lazy';
  });
} else {
  // Fallback for older browsers
  const images = document.querySelectorAll('img[data-src]');
  images.forEach(img => {
    img.src = img.getAttribute('data-src');
  });
}

// Keyboard accessibility
document.addEventListener('keydown', (e) => {
  // Escape key to close mobile menu
  if (e.key === 'Escape' && navMenu?.classList.contains('active')) {
    navMenu.classList.remove('active');
    if (mobileMenuToggle) mobileMenuToggle.classList.remove('active');
  }
});

// Track page views for analytics (if you add Google Analytics later)
function trackPageView() {
  const pageTitle = document.title;
  console.log(`User viewing: ${pageTitle}`);
}
trackPageView();

// Initialize all interactive elements
function init() {
  console.log('Kaycrown Electronics - Website initialized');
  
  // Add any initialization code here
  // For example: Initialize tooltips, popovers, etc.
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Service worker registration for PWA (optional)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Uncomment when service worker is implemented
    // navigator.serviceWorker.register('/sw.js').catch(() => console.log('SW registration failed'));
  });
}

// Export functions for global use
window.orderNow = orderNow;
window.formatPrice = formatPrice;
