/**
 * HAVEN — Global Initializer & Scroll Reveal Animations Helper
 */

(function () {
  'use strict';

  // Helper to reveal elements immediately or observe them
  window.HavenUtils = window.HavenUtils || {};
  window.HavenUtils.revealElements = function (scopeEl = document) {
    const revealElements = scopeEl.querySelectorAll ? scopeEl.querySelectorAll('.reveal-on-scroll') : [];
    revealElements.forEach(el => {
      el.classList.add('revealed');
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Theme
    if (window.HavenStorage) {
      const savedTheme = window.HavenStorage.getTheme();
      document.documentElement.setAttribute('data-theme', savedTheme);
    }

    // 2. Initialize Favorites & Comparison
    if (window.HavenFavorites) {
      window.HavenFavorites.init();
    }
    if (window.HavenCompare) {
      window.HavenCompare.init();
    }

    // 3. Scroll Reveal Animations Observer
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    if ('IntersectionObserver' in window && revealElements.length > 0) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05 });

      revealElements.forEach(el => observer.observe(el));
    } else {
      window.HavenUtils.revealElements();
    }

    // 4. Lucide icons fallback
    if (window.lucide) {
      window.lucide.createIcons({ props: {}, nameAttr: 'data-lucide' });
    }
  });

  // Global Safety Error Handler
  window.addEventListener('error', (event) => {
    console.warn('HAVEN Safety caught window error:', event.error || event.message);
  });
})();
