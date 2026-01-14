/**
 * NFCA Website - Main JavaScript
 * Handles navigation, accordions, modals, and animations
 */

(function() {
  'use strict';

  // ==========================================================================
  // Header Scroll Effect
  // ==========================================================================

  const header = document.getElementById('header');
  let lastScrollY = 0;

  function handleHeaderScroll() {
    const currentScrollY = window.scrollY;

    if (currentScrollY > 50) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }

    lastScrollY = currentScrollY;
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });

  // ==========================================================================
  // Mobile Navigation
  // ==========================================================================

  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileNavBackdrop = document.querySelector('.mobile-nav__backdrop');
  const mobileNavClose = document.querySelector('.mobile-nav__close');

  function openMobileNav() {
    mobileNav.setAttribute('data-state', 'open');
    mobileNavBackdrop.setAttribute('data-state', 'open');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    mobileNav.setAttribute('data-state', 'closed');
    mobileNavBackdrop.setAttribute('data-state', 'closed');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', openMobileNav);
  }

  if (mobileNavClose) {
    mobileNavClose.addEventListener('click', closeMobileNav);
  }

  if (mobileNavBackdrop) {
    mobileNavBackdrop.addEventListener('click', closeMobileNav);
  }

  // Close on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav?.getAttribute('data-state') === 'open') {
      closeMobileNav();
    }
  });

  // ==========================================================================
  // Accordion Component
  // ==========================================================================

  const accordions = document.querySelectorAll('.accordion');

  accordions.forEach(accordion => {
    const triggers = accordion.querySelectorAll('.accordion__trigger');

    triggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.accordion__item');
        const content = item.querySelector('.accordion__content');
        const isOpen = item.getAttribute('data-state') === 'open';

        // Close all items in this accordion (optional: remove for independent behavior)
        // accordion.querySelectorAll('.accordion__item').forEach(i => {
        //   i.setAttribute('data-state', 'closed');
        //   i.querySelector('.accordion__trigger').setAttribute('aria-expanded', 'false');
        //   i.querySelector('.accordion__content').setAttribute('data-state', 'closed');
        // });

        // Toggle current item
        if (isOpen) {
          item.setAttribute('data-state', 'closed');
          trigger.setAttribute('aria-expanded', 'false');
          content.setAttribute('data-state', 'closed');
        } else {
          item.setAttribute('data-state', 'open');
          trigger.setAttribute('aria-expanded', 'true');
          content.setAttribute('data-state', 'open');
        }
      });
    });
  });

  // ==========================================================================
  // Modal Component
  // ==========================================================================

  const modalBackdrop = document.querySelector('.modal-backdrop');
  const modal = document.getElementById('category-modal');

  function openModal(content) {
    if (!modal) return;

    modalBackdrop.setAttribute('data-state', 'open');
    modal.setAttribute('data-state', 'open');
    document.body.style.overflow = 'hidden';

    // Focus management
    const firstFocusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (firstFocusable) firstFocusable.focus();
  }

  function closeModal() {
    if (!modal) return;

    modalBackdrop.setAttribute('data-state', 'closed');
    modal.setAttribute('data-state', 'closed');
    document.body.style.overflow = '';
  }

  // Modal triggers
  document.querySelectorAll('[data-modal]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      openModal(trigger.getAttribute('data-modal'));
    });
  });

  // Modal close buttons
  document.querySelectorAll('.modal__close, [data-close-modal]').forEach(btn => {
    btn.addEventListener('click', closeModal);
  });

  // Close modal on backdrop click
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', closeModal);
  }

  // Close modal on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.getAttribute('data-state') === 'open') {
      closeModal();
    }
  });

  // ==========================================================================
  // Tabs Component (Categories page)
  // ==========================================================================

  const tabsList = document.querySelector('[role="tablist"]');

  if (tabsList) {
    const tabTriggers = tabsList.querySelectorAll('[role="tab"]');
    const categorySections = document.querySelectorAll('.category-section');

    tabTriggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const tabId = trigger.getAttribute('data-tab');

        // Update active tab
        tabTriggers.forEach(t => {
          t.setAttribute('aria-selected', 'false');
          t.setAttribute('data-state', '');
        });
        trigger.setAttribute('aria-selected', 'true');
        trigger.setAttribute('data-state', 'active');

        // Show/hide sections
        categorySections.forEach(section => {
          const sectionGroup = section.getAttribute('data-group');

          if (tabId === 'all') {
            section.removeAttribute('data-hidden');
          } else if (sectionGroup === tabId) {
            section.removeAttribute('data-hidden');
          } else {
            section.setAttribute('data-hidden', 'true');
          }
        });
      });
    });

    // Set initial active state
    tabTriggers[0]?.setAttribute('data-state', 'active');
  }

  // ==========================================================================
  // Smooth Scroll for Anchor Links
  // ==========================================================================

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');

      // Skip if it's just "#" or a modal trigger
      if (href === '#' || href === '#enter') return;

      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();

        const headerHeight = header?.offsetHeight || 80;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        // Update URL without scrolling
        history.pushState(null, '', href);
      }
    });
  });

  // ==========================================================================
  // Form Validation Enhancement
  // ==========================================================================

  const contactForm = document.querySelector('.contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // Basic validation is handled by HTML5 required attributes
      // This is where you'd add form submission logic

      // For demo purposes, show success state
      const formWrapper = this.closest('.contact-form-wrapper');

      formWrapper.innerHTML = `
        <div class="form-success">
          <svg class="form-success__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
          <h3 class="form-success__title">Message Sent!</h3>
          <p class="form-success__message">Thank you for getting in touch. We'll respond within 2 business days.</p>
        </div>
      `;
    });
  }

  // ==========================================================================
  // Intersection Observer for Animations
  // ==========================================================================

  const animatedElements = document.querySelectorAll('.card, .category-card, .judge-card, .case-study-card, .judging-step, .principle-card, .impact-stat, .benefit-list__item, .timeline__item');

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.6s cubic-bezier(0.19, 1, 0.22, 1), transform 0.6s cubic-bezier(0.19, 1, 0.22, 1)`;
    el.style.transitionDelay = `${index % 6 * 0.1}s`;
    observer.observe(el);
  });

  // ==========================================================================
  // Scroll-triggered Gold Glow Effects
  // ==========================================================================

  const glowElements = document.querySelectorAll('.hero__badge, .cta-card, .testimonial-feature');

  const glowObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('glow-active');
      }
    });
  }, { threshold: 0.3 });

  glowElements.forEach(el => glowObserver.observe(el));

  // ==========================================================================
  // Parallax Effect for Hero Section
  // ==========================================================================

  const heroSpotlight = document.querySelector('.hero__spotlight');
  const heroGlow = document.querySelector('.hero__glow');

  if (heroSpotlight || heroGlow) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const maxScroll = 600;

      if (scrollY < maxScroll) {
        const progress = scrollY / maxScroll;

        if (heroSpotlight) {
          heroSpotlight.style.transform = `translate(${-50 * progress}px, ${30 * progress}px) scale(${1 + 0.1 * progress})`;
        }

        if (heroGlow) {
          heroGlow.style.transform = `scale(${1 + 0.2 * progress})`;
          heroGlow.style.opacity = `${0.5 + 0.5 * progress}`;
        }
      }
    }, { passive: true });
  }

  // ==========================================================================
  // Counter Animation for Stats
  // ==========================================================================

  const statValues = document.querySelectorAll('.hero__stat-value, .stat-card__value, .impact-stat__value');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const finalValue = el.textContent;
        const numericValue = parseInt(finalValue.replace(/\D/g, ''));
        const suffix = finalValue.replace(/[\d]/g, '');

        if (!isNaN(numericValue)) {
          let current = 0;
          const increment = numericValue / 30;
          const duration = 1500;
          const stepTime = duration / 30;

          const counter = setInterval(() => {
            current += increment;
            if (current >= numericValue) {
              el.textContent = numericValue + suffix;
              clearInterval(counter);
            } else {
              el.textContent = Math.floor(current) + suffix;
            }
          }, stepTime);
        }

        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statValues.forEach(el => counterObserver.observe(el));

  // ==========================================================================
  // Rules Page - Sidebar Navigation Highlight
  // ==========================================================================

  const rulesNavLinks = document.querySelectorAll('.rules-nav__link');
  const ruleSections = document.querySelectorAll('.rules-section');

  if (rulesNavLinks.length > 0 && ruleSections.length > 0) {
    const rulesObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');

          rulesNavLinks.forEach(link => {
            link.classList.remove('rules-nav__link--active');
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('rules-nav__link--active');
            }
          });
        }
      });
    }, {
      threshold: 0.3,
      rootMargin: '-100px 0px -50% 0px'
    });

    ruleSections.forEach(section => {
      rulesObserver.observe(section);
    });
  }

  // ==========================================================================
  // Scoring Animation (Judging page)
  // ==========================================================================

  const scoringItems = document.querySelectorAll('.scoring-item__fill');

  if (scoringItems.length > 0) {
    const scoringObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Trigger the width transition by setting the width from inline style
          entry.target.style.width = entry.target.style.width;
        }
      });
    }, {
      threshold: 0.5
    });

    scoringItems.forEach(item => {
      const width = item.style.width;
      item.style.width = '0';

      setTimeout(() => {
        scoringObserver.observe(item);
        setTimeout(() => {
          item.style.width = width;
        }, 100);
      }, 500);
    });
  }

  // ==========================================================================
  // Initialize on DOM Ready
  // ==========================================================================

  console.log('NFCA Website initialized');

})();
