// Set current year in footer
document.addEventListener('DOMContentLoaded', function() {
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});

// Animate color swatches in hero section
function animateSwatches() {
  const swatches = document.querySelectorAll('.swatch');
  let currentIndex = 0;
  
  setInterval(() => {
    // Remove pulse class from all swatches
    swatches.forEach(swatch => swatch.classList.remove('pulse'));
    
    // Add pulse class to current swatch
    if (swatches[currentIndex]) {
      swatches[currentIndex].classList.add('pulse');
    }
    
    // Move to next swatch
    currentIndex = (currentIndex + 1) % swatches.length;
  }, 900);
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
  const navLinks = document.querySelectorAll('a[href^="#"]');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Contact form handling
function initContactForm() {
  const contactForm = document.querySelector('.contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(this);
      const name = this.querySelector('input[type="text"]').value;
      const email = this.querySelector('input[type="email"]').value;
      const message = this.querySelector('textarea').value;
      
      // Basic validation
      if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
      }
      
      // Show success message (replace with actual form submission logic)
      alert('Thank you for your message! We will get back to you soon.');
      
      // Reset form
      this.reset();
    });
  }
}

// Add scroll effect to header
function initScrollEffect() {
  const header = document.querySelector('.site-header');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.background = 'linear-gradient(180deg, rgba(0,0,0,0.9), rgba(0,0,0,0.8))';
    } else {
      header.style.background = 'linear-gradient(180deg, rgba(0,0,0,0.25), rgba(0,0,0,0.06))';
    }
  });
}

// Mobile menu functionality
function initMobileMenu() {
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav a');
  
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuBtn.classList.toggle('active');
      mobileNav.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        mobileNav.classList.remove('active');
      });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!mobileMenuBtn.contains(e.target) && !mobileNav.contains(e.target)) {
        mobileMenuBtn.classList.remove('active');
        mobileNav.classList.remove('active');
      }
    });
  }
}

// Enhanced touch support for mobile devices
function initTouchSupport() {
  // Add touch feedback to buttons and cards
  const touchElements = document.querySelectorAll('.btn, .product-card, .nav a, .mobile-nav a');
  
  touchElements.forEach(element => {
    element.addEventListener('touchstart', function() {
      this.style.opacity = '0.8';
    });
    
    element.addEventListener('touchend', function() {
      this.style.opacity = '';
    });
    
    element.addEventListener('touchcancel', function() {
      this.style.opacity = '';
    });
  });
}

// Optimize scroll performance for mobile
function initOptimizedScroll() {
  let ticking = false;
  
  function updateScrollEffects() {
    const header = document.querySelector('.site-header');
    const scrollY = window.pageYOffset;
    
    if (scrollY > 50) {
      header.style.background = 'linear-gradient(180deg, rgba(0,0,0,0.9), rgba(0,0,0,0.8))';
    } else {
      header.style.background = 'linear-gradient(180deg, rgba(0,0,0,0.25), rgba(0,0,0,0.06))';
    }
    
    ticking = false;
  }
  
  function requestScrollUpdate() {
    if (!ticking) {
      requestAnimationFrame(updateScrollEffects);
      ticking = true;
    }
  }
  
  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
}

// Initialize all functions when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  animateSwatches();
  initSmoothScrolling();
  initContactForm();
  initMobileMenu();
  initTouchSupport();
  initOptimizedScroll();
  initScrollAnimations();
});

// Optional: Add typing animation to hero text
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = '';
  
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  
  type();
}

// Intersection Observer for scroll animations
function initScrollAnimations() {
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
  
}
(function () {
  const init = () => {
    const cards = document.querySelectorAll('.product-card');
    if (!cards.length) return;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) {
      cards.forEach(card => card.classList.add('show-logos'));
      return;
    }

    const THRESH = 140;
    const HYST = 40;
    let last = { x: 0, y: 0 };
    let scheduled = false;

    function distanceToRect(x, y, r) {
      const dx = Math.max(r.left - x, 0, x - r.right);
      const dy = Math.max(r.top - y, 0, y - r.bottom);
      return Math.hypot(dx, dy);
    }

    function process() {
      scheduled = false;
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const dist = distanceToRect(last.x, last.y, rect);
        const visible = card.classList.contains('show-logos');
        if (!visible && dist < THRESH) {
          card.classList.add('show-logos');
          card.setAttribute('aria-hidden', 'false');
        } else if (visible && dist > (THRESH + HYST)) {
          card.classList.remove('show-logos');
          card.setAttribute('aria-hidden', 'true');
        }
      });
    }

    document.addEventListener('pointermove', e => {
      last.x = e.clientX;
      last.y = e.clientY;
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(process);
      }
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
