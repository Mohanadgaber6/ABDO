/**
 * ================================================================
 * EJRAA CO. — Main JavaScript
 * RTL Arabic Business Services Website
 * Author: Built with Antigravity AI
 * Version: 1.0.0
 * ================================================================
 */

'use strict';

/* ===================================
   UTILITY HELPERS
=================================== */

/**
 * Select a single DOM element
 * @param {string} selector - CSS selector
 * @param {Element} [parent=document] - Parent element to search within
 * @returns {Element|null}
 */
const $ = (selector, parent = document) => parent.querySelector(selector);

/**
 * Select all matching DOM elements as an array
 * @param {string} selector - CSS selector
 * @param {Element} [parent=document] - Parent element to search within
 * @returns {Element[]}
 */
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

/**
 * Debounce function — limits how often a callback fires
 * @param {Function} fn - Callback function
 * @param {number} delay - Delay in ms
 * @returns {Function}
 */
const debounce = (fn, delay = 150) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

/* ===================================
   LOADING SCREEN
=================================== */

/**
 * Hide the loading screen after page assets load.
 * Uses a minimum display time to avoid flash of loader.
 */
const initLoader = () => {
  const loader = $('#loader');
  if (!loader) return;

  const minDisplayTime = 1200; // ms
  const startTime = Date.now();

  const hideLoader = () => {
    const elapsed = Date.now() - startTime;
    const remaining = Math.max(0, minDisplayTime - elapsed);

    setTimeout(() => {
      loader.classList.add('hidden');
      // Remove from DOM after transition completes
      loader.addEventListener('transitionend', () => loader.remove(), { once: true });
    }, remaining);
  };

  // Hide once all page resources are loaded
  if (document.readyState === 'complete') {
    hideLoader();
  } else {
    window.addEventListener('load', hideLoader);
  }
};

/* ===================================
   STICKY HEADER
=================================== */

/**
 * Add/remove "scrolled" class to header based on scroll position.
 * Scrolled class triggers enhanced shadow effect.
 */
const initStickyHeader = () => {
  const header = $('#header');
  if (!header) return;

  const onScroll = debounce(() => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }, 50);

  window.addEventListener('scroll', onScroll, { passive: true });
};

/* ===================================
   MOBILE NAVIGATION
=================================== */

/**
 * Toggle mobile hamburger menu open/close.
 * Handles click outside, escape key, and link clicks to close.
 */
const initMobileNav = () => {
  const hamburger = $('#hamburger');
  const navMenu   = $('#navMenu');
  if (!hamburger || !navMenu) return;

  const openMenu = () => {
    hamburger.classList.add('open');
    navMenu.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.setAttribute('aria-label', 'إغلاق القائمة');
    document.body.style.overflow = 'hidden'; // Prevent background scroll
  };

  const closeMenu = () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'فتح القائمة');
    document.body.style.overflow = '';
  };

  const toggleMenu = () => hamburger.classList.contains('open') ? closeMenu() : openMenu();

  // Hamburger click
  hamburger.addEventListener('click', toggleMenu);

  // Close when a nav link is clicked
  $$('.nav__link', navMenu).forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
      closeMenu();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
};

/* ===================================
   ACTIVE NAV LINK ON SCROLL
=================================== */

/**
 * Highlight the nav link corresponding to the currently visible section.
 * Uses IntersectionObserver for performance.
 */
const initActiveNavLinks = () => {
  const sections  = $$('section[id]');
  const navLinks  = $$('.nav__link');

  if (!sections.length || !navLinks.length) return;

  const setActive = (id) => {
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${id}`);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActive(entry.target.id);
      }
    });
  }, {
    rootMargin: `-${getComputedStyle(document.documentElement).getPropertyValue('--header-height') || '72px'} 0px -60% 0px`,
    threshold: 0
  });

  sections.forEach(section => observer.observe(section));
};

/* ===================================
   SCROLL ANIMATIONS
=================================== */

/**
 * Animate elements into view using IntersectionObserver.
 * Elements with [data-animate] and [data-delay] attributes
 * will fade/slide in when they enter the viewport.
 */
const initScrollAnimations = () => {
  const animatables = $$('[data-animate]');
  if (!animatables.length) return;

  // Respect user's reduced-motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    animatables.forEach(el => el.classList.add('animated'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0, 10);
        setTimeout(() => {
          entry.target.classList.add('animated');
        }, delay);
        observer.unobserve(entry.target); // Animate only once
      }
    });
  }, {
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
  });

  animatables.forEach(el => observer.observe(el));
};

/* ===================================
   FAQ ACCORDION
=================================== */

/**
 * Toggle FAQ accordion items.
 * Only one item can be open at a time.
 */
const initFAQ = () => {
  const faqItems = $$('.faq__item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const question = $('.faq__question', item);
    const answer   = $('.faq__answer', item);

    if (!question || !answer) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all items first
      faqItems.forEach(other => {
        other.classList.remove('open');
        other.querySelector('.faq__question')?.setAttribute('aria-expanded', 'false');
      });

      // Toggle the clicked item
      if (!isOpen) {
        item.classList.add('open');
        question.setAttribute('aria-expanded', 'true');
        // Scroll into view smoothly if needed
        setTimeout(() => {
          const rect = item.getBoundingClientRect();
          if (rect.bottom > window.innerHeight) {
            item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }, 350);
      }
    });
  });
};

/* ===================================
   CONTACT FORM
=================================== */

/**
 * Handle contact form validation and submission.
 * Validates required fields and shows a success toast on submit.
 */
const initContactForm = () => {
  const form = $('#contactForm');
  if (!form) return;

  /**
   * Show an error message on a form field
   * @param {HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement} field
   * @param {string} message
   */
  const showError = (field, message) => {
    const errorEl = field.closest('.form-group')?.querySelector('.form-error');
    if (errorEl) errorEl.textContent = message;
    field.style.borderColor = '#ef4444';
  };

  /**
   * Clear error message from a form field
   * @param {HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement} field
   */
  const clearError = (field) => {
    const errorEl = field.closest('.form-group')?.querySelector('.form-error');
    if (errorEl) errorEl.textContent = '';
    field.style.borderColor = '';
  };

  /**
   * Validate a single form field
   * @param {HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement} field
   * @returns {boolean}
   */
  const validateField = (field) => {
    const value = field.value.trim();
    clearError(field);

    if (field.required && !value) {
      showError(field, 'هذا الحقل مطلوب');
      return false;
    }

    if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      showError(field, 'يرجى إدخال بريد إلكتروني صحيح');
      return false;
    }

    if (field.type === 'tel' && value && !/^\+?[\d\s\-()]{8,20}$/.test(value)) {
      showError(field, 'يرجى إدخال رقم هاتف صحيح');
      return false;
    }

    return true;
  };

  // Real-time validation on blur (when user leaves a field)
  $$('input, select, textarea', form).forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => clearError(field));
  });

  // Form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fields = $$('input, select, textarea', form);
    let isValid  = true;

    fields.forEach(field => {
      if (!validateField(field)) isValid = false;
    });

    if (!isValid) return;

    // Simulate form submission (replace with actual backend call)
    const submitBtn = $('#submitBtn');
    const originalText = submitBtn.innerHTML;

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> جاري الإرسال...';

    // Simulate API call delay
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      form.reset();

      // Show success toast
      showToast('تم إرسال طلبك بنجاح! سيتواصل معك فريقنا قريباً. 🎉');
    }, 1800);
  });
};

/* ===================================
   TOAST NOTIFICATION
=================================== */

/**
 * Show a toast notification message.
 * Auto-dismisses after 4 seconds.
 * @param {string} [message] - Custom message to display
 */
const showToast = (message) => {
  const toast   = $('#toast');
  const msgSpan = toast?.querySelector('.toast__message');

  if (!toast) return;

  if (message && msgSpan) msgSpan.textContent = message;

  toast.classList.add('show');

  // Auto-hide after 4 seconds
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
};

/* ===================================
   SCROLL TO TOP
=================================== */

/**
 * Show/hide the scroll-to-top button based on scroll position.
 * Clicking it smoothly scrolls the page to the top.
 */
const initScrollToTop = () => {
  const btn = $('#scrollTop');
  if (!btn) return;

  const toggleVisibility = debounce(() => {
    const isVisible = window.scrollY > 400;
    btn.classList.toggle('visible', isVisible);
    btn.style.display = isVisible ? 'flex' : 'none';
  }, 100);

  window.addEventListener('scroll', toggleVisibility, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
};

/* ===================================
   SMOOTH SCROLL FOR ANCHOR LINKS
=================================== */

/**
 * Override default anchor link behavior to enable smooth scrolling
 * with offset correction for the sticky header.
 */
const initSmoothScroll = () => {
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return; // Skip empty hashes

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();

      const headerHeight = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--header-height') || '72',
        10
      );

      const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });
};

/* ===================================
   DYNAMIC YEAR IN FOOTER
=================================== */

/**
 * Set the current year in the footer copyright text.
 */
const initDynamicYear = () => {
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
};

/* ===================================
   PERFORMANCE: LAZY LOAD IMAGES
=================================== */

/**
 * Enable native lazy loading for all images.
 * Falls back to manual IntersectionObserver for older browsers.
 */
const initLazyLoading = () => {
  const images = $$('img[loading="lazy"]');

  // Modern browsers support native lazy loading natively
  // For older browsers, use IntersectionObserver as fallback
  if ('loading' in HTMLImageElement.prototype) return; // Native support — done

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          delete img.dataset.src;
        }
        observer.unobserve(img);
      }
    });
  }, { rootMargin: '200px 0px' });

  images.forEach(img => {
    if (img.dataset.src) observer.observe(img);
  });
};

/* ===================================
   WHATSAPP FLOATING HINT (optional)
=================================== */

/**
 * Add a subtle WhatsApp pulsing badge after 8 seconds
 * to encourage users to reach out.
 */
const initWhatsAppHint = () => {
  // Only show after 8 seconds of inactivity
  setTimeout(() => {
    const whatsappLinks = $$('.btn--whatsapp');
    whatsappLinks.forEach(link => {
      if (!link.querySelector('.wa-pulse')) {
        const pulse = document.createElement('span');
        pulse.className = 'wa-pulse';
        pulse.style.cssText = `
          position:absolute;
          top:-4px;
          right:-4px;
          width:12px;
          height:12px;
          background:#ef4444;
          border-radius:50%;
          border:2px solid white;
          animation:waPulse 1.5s infinite;
        `;
        link.style.position = 'relative';
        link.appendChild(pulse);
      }
    });

    // Add keyframe animation
    if (!document.querySelector('#waPulseStyle')) {
      const style = document.createElement('style');
      style.id = 'waPulseStyle';
      style.textContent = `
        @keyframes waPulse {
          0%,100% { transform:scale(1);opacity:1; }
          50%      { transform:scale(1.4);opacity:0.7; }
        }
      `;
      document.head.appendChild(style);
    }
  }, 8000);
};

/* ===================================
   CARD HOVER EFFECTS (Touch devices)
=================================== */

/**
 * On touch devices, toggle hover-like active states on cards.
 * This improves interactivity on mobile.
 */
const initTouchCards = () => {
  if (!('ontouchstart' in window)) return; // Desktop only uses CSS :hover

  const cards = $$('.service-card, .why-card');
  cards.forEach(card => {
    card.addEventListener('touchstart', () => card.classList.add('touch-hover'), { passive: true });
    card.addEventListener('touchend',   () => {
      setTimeout(() => card.classList.remove('touch-hover'), 300);
    }, { passive: true });
  });
};

/* ===================================
   INITIALIZE ALL MODULES
=================================== */

/**
 * Main initialization function.
 * Runs all modules when the DOM is ready.
 */
const init = () => {
  initLoader();
  initStickyHeader();
  initMobileNav();
  initActiveNavLinks();
  initScrollAnimations();
  initFAQ();
  initContactForm();
  initScrollToTop();
  initSmoothScroll();
  initDynamicYear();
  initLazyLoading();
  initWhatsAppHint();
  initTouchCards();
};

// Run when DOM is fully parsed
document.addEventListener('DOMContentLoaded', init);
