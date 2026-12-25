/* ==========================================================================
   Portfolio — main.js
   Each feature lives in its own small init function. No dependencies beyond
   the optional Typed.js CDN global (`window.Typed`).
   ========================================================================== */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsObserver = 'IntersectionObserver' in window;

  /* ------------------------------------------------------------------------
     Module: Navigation
     Mobile menu toggle, close on link click / Escape / desktop resize,
     and a subtle shadow on the header once the page is scrolled.
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.querySelector('.site-header');
    const toggle = document.querySelector('.nav__toggle');
    const menu = document.getElementById('nav-menu');
    if (!header || !toggle || !menu) return;

    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

    const setMenu = (open) => {
      toggle.classList.toggle('is-active', open);
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    };

    toggle.addEventListener('click', () => setMenu(!isOpen()));

    menu.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) {
        setMenu(false);
        toggle.focus();
      }
    });

    // Close the mobile menu if the viewport grows to desktop width
    const desktopQuery = window.matchMedia('(min-width: 769px)');
    desktopQuery.addEventListener('change', (event) => {
      if (event.matches) setMenu(false);
    });

    // Header elevation on scroll
    const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Module: Hero typing effect
     Cycles through roles with Typed.js; falls back to the first role when
     the CDN is unavailable or the user prefers reduced motion.
     ------------------------------------------------------------------------ */
  function initTyping() {
    const el = document.querySelector('[data-typed-items]');
    if (!el) return;

    const items = (el.dataset.typedItems || '')
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    if (!items.length) return;

    if (reduceMotion || typeof window.Typed !== 'function') {
      el.textContent = items[0];
      return;
    }

    new window.Typed(el, {
      strings: items,
      typeSpeed: 65,
      backSpeed: 35,
      backDelay: 1800,
      startDelay: 350,
      loop: true,
      smartBackspace: true
    });
  }

  /* ------------------------------------------------------------------------
     Module: Scroll-reveal
     Adds .is-visible to [data-reveal] elements as they enter the viewport.
     ------------------------------------------------------------------------ */
  function initReveal() {
    const elements = document.querySelectorAll('[data-reveal]');
    if (!elements.length) return;

    if (reduceMotion || !supportsObserver) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    elements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Module: Active nav link
     Watches a thin band in the middle of the viewport and highlights the
     nav link for whichever section is currently passing through it.
     ------------------------------------------------------------------------ */
  function initActiveNav() {
    const links = Array.from(document.querySelectorAll('.nav__link[href^="#"]'));
    if (!links.length || !supportsObserver) return;

    const sectionToLink = new Map();
    links.forEach((link) => {
      const section = document.querySelector(link.getAttribute('href'));
      if (section) sectionToLink.set(section, link);
    });
    if (!sectionToLink.size) return;

    const setActive = (activeLink) => {
      links.forEach((link) => {
        const active = link === activeLink;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(sectionToLink.get(entry.target));
      });
    }, {
      rootMargin: '-40% 0px -55% 0px',
      threshold: 0
    });

    sectionToLink.forEach((link, section) => observer.observe(section));
  }

  /* ------------------------------------------------------------------------
     Module: Misc
     Keeps the copyright year in the footer current.
     ------------------------------------------------------------------------ */
  function initMisc() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function init() {
    initNavigation();
    initTyping();
    initReveal();
    initActiveNav();
    initMisc();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
