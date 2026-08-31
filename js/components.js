/**
 * HAVEN — Redesigned UI Components & Template Renderers
 * Editorial Identity: Cormorant Garamond Serif Logo Wordmark, Fluid Header, Accessible Luxury Mobile Drawer
 */

window.HavenComponents = (function () {
  'use strict';

  function renderHeader(activePage = 'home') {
    const favCount = window.HavenStorage ? window.HavenStorage.getFavorites().length : 0;
    const currentTheme = window.HavenStorage ? window.HavenStorage.getTheme() : 'light';
    const headerEl = document.getElementById('site-header');
    if (!headerEl) return;

    headerEl.className = 'site-header';
    headerEl.innerHTML = `
      <div class="header-inner">
        <a href="index.html" class="brand-logo" title="HAVEN Editorial Marketplace">
          HAVEN
        </a>

        <!-- Desktop Navigation Bar -->
        <nav class="nav-desktop" aria-label="Main Navigation">
          <a href="properties.html?type=buy" class="nav-link ${activePage === 'buy' ? 'active' : ''}">BUY</a>
          <a href="properties.html?type=rent" class="nav-link ${activePage === 'rent' ? 'active' : ''}">RENT</a>
          <a href="sell.html" class="nav-link ${activePage === 'sell' ? 'active' : ''}">SELL</a>
          <a href="agents.html" class="nav-link ${activePage === 'agents' ? 'active' : ''}">AGENTS</a>
          <a href="journal.html" class="nav-link ${activePage === 'journal' ? 'active' : ''}">JOURNAL</a>
        </nav>

        <!-- Desktop Action Controls -->
        <div class="header-desktop-actions">
          <button class="header-action-text" id="header-search-trigger" title="Search HAVEN" aria-label="Open Search">
            <i data-lucide="search" style="width: 16px; height: 16px;"></i> <span>SEARCH</span>
          </button>
          
          <a href="saved.html" class="header-action-text" title="Saved Collection" aria-label="Saved Properties" style="position: relative;">
            <span>SAVED</span>
            <span class="badge-count" id="header-fav-count" style="${favCount > 0 ? '' : 'display: none;'}">${favCount}</span>
          </a>

          <a href="account.html" class="header-action-text" title="Account" aria-label="Account Settings">
            <span>ACCOUNT</span>
          </a>

          <button id="header-theme-toggle" class="action-icon-btn" title="Toggle Theme" aria-label="Toggle Theme" style="width: 38px; height: 38px;">
            <i data-lucide="${currentTheme === 'dark' ? 'sun' : 'moon'}" style="width: 16px; height: 16px;"></i>
          </button>
        </div>

        <!-- Mobile Clean Hamburger Toggle -->
        <button class="mobile-nav-toggle" id="mobile-menu-btn" aria-label="Open Navigation Menu" aria-expanded="false">
          <i data-lucide="menu" style="width: 16px; height: 16px;"></i>
          <span>MENU</span>
        </button>
      </div>
    `;

    // Render Redesigned Luxury Mobile Menu Drawer
    let mobileMenu = document.getElementById('mobile-menu-drawer');
    if (!mobileMenu) {
      mobileMenu = document.createElement('div');
      mobileMenu.id = 'mobile-menu-drawer';
      mobileMenu.className = 'mobile-menu';
      mobileMenu.setAttribute('role', 'dialog');
      mobileMenu.setAttribute('aria-modal', 'true');
      mobileMenu.setAttribute('aria-label', 'Mobile Navigation');
      document.body.appendChild(mobileMenu);
    }

    mobileMenu.innerHTML = `
      <!-- Mobile Drawer Top Bar -->
      <div class="mobile-menu-topbar">
        <a href="index.html" class="brand-logo">HAVEN</a>
        <button id="mobile-menu-close" class="mobile-menu-close-btn" aria-label="Close Navigation Menu">
          <i data-lucide="x" style="width: 14px; height: 14px;"></i>
          <span>CLOSE</span>
        </button>
      </div>

      <!-- Mobile Drawer Body -->
      <div class="mobile-menu-body">
        
        <!-- Inline Search Bar inside Drawer -->
        <form id="mobile-drawer-search-form" class="mobile-menu-search-wrap">
          <i data-lucide="search" style="width: 16px; height: 16px; color: var(--text-muted);"></i>
          <input type="text" id="mobile-drawer-search-input" class="mobile-menu-search-input" placeholder="Search residences, cities, advisors..." autocomplete="off">
          <button type="submit" class="btn btn-primary btn-sm" style="padding: 0.35rem 0.85rem; font-size: 0.7rem; min-height: 32px;">GO</button>
        </form>

        <!-- Numbered Editorial Navigation Links -->
        <nav class="mobile-menu-nav" aria-label="Mobile Navigation">
          <a href="properties.html?type=buy" class="mobile-nav-row ${activePage === 'buy' ? 'active' : ''}">
            <span class="mobile-nav-num">01</span>
            <div class="mobile-nav-text-col">
              <span class="mobile-nav-title">BUY RESIDENCES</span>
              <span class="mobile-nav-sub">Villas, houses & prime land</span>
            </div>
            <i data-lucide="arrow-up-right" class="mobile-nav-arrow" style="width: 18px; height: 18px;"></i>
          </a>

          <a href="properties.html?type=rent" class="mobile-nav-row ${activePage === 'rent' ? 'active' : ''}">
            <span class="mobile-nav-num">02</span>
            <div class="mobile-nav-text-col">
              <span class="mobile-nav-title">RENT SPACES</span>
              <span class="mobile-nav-sub">Lofts, penthouses & apartments</span>
            </div>
            <i data-lucide="arrow-up-right" class="mobile-nav-arrow" style="width: 18px; height: 18px;"></i>
          </a>

          <a href="sell.html" class="mobile-nav-row ${activePage === 'sell' ? 'active' : ''}">
            <span class="mobile-nav-num">03</span>
            <div class="mobile-nav-text-col">
              <span class="mobile-nav-title">SELL WITH HAVEN</span>
              <span class="mobile-nav-sub">Valuation estimator & listing</span>
            </div>
            <i data-lucide="arrow-up-right" class="mobile-nav-arrow" style="width: 18px; height: 18px;"></i>
          </a>

          <a href="agents.html" class="mobile-nav-row ${activePage === 'agents' ? 'active' : ''}">
            <span class="mobile-nav-num">04</span>
            <div class="mobile-nav-text-col">
              <span class="mobile-nav-title">OUR ADVISORS</span>
              <span class="mobile-nav-sub">Licensed property specialists</span>
            </div>
            <i data-lucide="arrow-up-right" class="mobile-nav-arrow" style="width: 18px; height: 18px;"></i>
          </a>

          <a href="journal.html" class="mobile-nav-row ${activePage === 'journal' ? 'active' : ''}">
            <span class="mobile-nav-num">05</span>
            <div class="mobile-nav-text-col">
              <span class="mobile-nav-title">HAVEN JOURNAL</span>
              <span class="mobile-nav-sub">Architectural essays & culture</span>
            </div>
            <i data-lucide="arrow-up-right" class="mobile-nav-arrow" style="width: 18px; height: 18px;"></i>
          </a>
        </nav>

        <!-- User Hub Quick Action Cards (Saved, Inquiries, Account) -->
        <div class="mobile-menu-user-hub">
          <span class="eyebrow" style="margin-bottom: 0.75rem;">ACCOUNT & SAVED</span>
          <div class="mobile-user-grid">
            <a href="saved.html" class="mobile-user-card">
              <div style="display: flex; align-items: center; gap: 0.65rem;">
                <i data-lucide="heart" style="width: 16px; height: 16px; color: var(--accent-color);"></i>
                <span>Saved Collection</span>
              </div>
              <span class="mobile-user-badge">${favCount}</span>
            </a>

            <a href="inquiries.html" class="mobile-user-card">
              <div style="display: flex; align-items: center; gap: 0.65rem;">
                <i data-lucide="calendar" style="width: 16px; height: 16px; color: var(--accent-color);"></i>
                <span>Viewing Inquiries</span>
              </div>
              <i data-lucide="chevron-right" style="width: 14px; height: 14px; color: var(--text-muted);"></i>
            </a>

            <a href="account.html" class="mobile-user-card">
              <div style="display: flex; align-items: center; gap: 0.65rem;">
                <i data-lucide="user" style="width: 16px; height: 16px; color: var(--accent-color);"></i>
                <span>Preferences & Theme</span>
              </div>
              <i data-lucide="chevron-right" style="width: 14px; height: 14px; color: var(--text-muted);"></i>
            </a>
          </div>
        </div>
      </div>

      <!-- Mobile Drawer Footer & Theme Segment Switcher -->
      <div class="mobile-menu-footer">
        <div class="mobile-theme-switch-bar">
          <span style="font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.14em; color: var(--text-muted);">THEME</span>
          <div class="intent-segment-switcher">
            <button type="button" class="intent-tab-btn ${currentTheme === 'light' ? 'active' : ''}" id="mobile-theme-light-btn">☀️ LIGHT</button>
            <button type="button" class="intent-tab-btn ${currentTheme === 'dark' ? 'active' : ''}" id="mobile-theme-dark-btn">🌙 DARK</button>
          </div>
        </div>

        <div style="font-size: 0.78rem; color: var(--text-muted); font-style: italic; text-align: center; border-top: 1px solid var(--border-light); padding-top: 0.85rem;">
          "Homes with character. Spaces with a story."
        </div>
      </div>
    `;

    // Header scroll shrink effect
    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) {
        headerEl.classList.add('scrolled');
      } else {
        headerEl.classList.remove('scrolled');
      }
    }, { passive: true });

    // Mobile nav toggle events
    const menuBtn = document.getElementById('mobile-menu-btn');
    const closeBtn = document.getElementById('mobile-menu-close');

    const openDrawer = () => {
      mobileMenu.classList.add('open');
      document.body.classList.add('menu-open');
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    };

    const closeDrawer = () => {
      mobileMenu.classList.remove('open');
      document.body.classList.remove('menu-open');
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    };

    if (menuBtn) menuBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

    // Close on Escape key
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        closeDrawer();
      }
    });

    // Close mobile menu when clicking navigation links inside it
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeDrawer);
    });

    // Mobile inline search form submit
    const drawerSearchForm = document.getElementById('mobile-drawer-search-form');
    const drawerSearchInput = document.getElementById('mobile-drawer-search-input');
    if (drawerSearchForm && drawerSearchInput) {
      drawerSearchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = drawerSearchInput.value.trim();
        closeDrawer();
        if (query) {
          window.location.href = `properties.html?search=${encodeURIComponent(query)}`;
        } else {
          window.location.href = `properties.html`;
        }
      });
    }

    // Mobile theme switcher buttons
    const lightBtn = document.getElementById('mobile-theme-light-btn');
    const darkBtn = document.getElementById('mobile-theme-dark-btn');
    if (lightBtn && darkBtn && window.HavenStorage) {
      lightBtn.addEventListener('click', () => {
        window.HavenStorage.setTheme('light');
        document.documentElement.setAttribute('data-theme', 'light');
        renderHeader(activePage);
        if (window.HavenUtils) window.HavenUtils.createToast('Theme updated to light', 'info');
      });
      darkBtn.addEventListener('click', () => {
        window.HavenStorage.setTheme('dark');
        document.documentElement.setAttribute('data-theme', 'dark');
        renderHeader(activePage);
        if (window.HavenUtils) window.HavenUtils.createToast('Theme updated to dark', 'info');
      });
    }

    // Desktop theme toggle
    const themeBtn = document.getElementById('header-theme-toggle');
    if (themeBtn && window.HavenStorage) {
      themeBtn.addEventListener('click', () => {
        const current = window.HavenStorage.getTheme();
        const next = current === 'dark' ? 'light' : 'dark';
        window.HavenStorage.setTheme(next);
        document.documentElement.setAttribute('data-theme', next);
        renderHeader(activePage);
        if (window.HavenUtils) window.HavenUtils.createToast(`Theme updated to ${next}`, 'info');
      });
    }

    // Bind Search Trigger to open Expanded Search Modal
    const searchTrigger = document.getElementById('header-search-trigger');
    if (searchTrigger) {
      searchTrigger.addEventListener('click', () => openSearchModal());
    }

    if (window.lucide) {
      window.lucide.createIcons({ props: {}, nameAttr: 'data-lucide' });
    }
  }

  function renderFooter() {
    const footerEl = document.getElementById('site-footer');
    if (!footerEl) return;

    footerEl.className = 'site-footer';
    footerEl.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <a href="index.html" class="brand-logo">HAVEN</a>
            <p style="font-size: 0.9rem; max-width: 320px; color: var(--text-muted);">
              A curated property marketplace and architectural publication connecting buyers with remarkable spaces across Pakistan.
            </p>
            <span class="eyebrow" style="margin-top: 0.5rem; color: var(--text-primary);">"Homes with character. Spaces with a story."</span>
          </div>

          <div class="footer-col">
            <h5>BUY</h5>
            <div class="footer-links">
              <a href="properties.html?type=buy&category=Villa">Luxury Villas</a>
              <a href="properties.html?type=buy&category=House">Architectural Houses</a>
              <a href="properties.html?type=buy&category=Penthouse">Rooftop Penthouses</a>
              <a href="properties.html?type=buy&category=Plot">Prime Land</a>
            </div>
          </div>

          <div class="footer-col">
            <h5>RENT</h5>
            <div class="footer-links">
              <a href="properties.html?type=rent&category=Apartment">Lofts & Studios</a>
              <a href="properties.html?type=rent&category=House">Executive Residences</a>
              <a href="properties.html?type=rent&category=Commercial">Commercial Spaces</a>
            </div>
          </div>

          <div class="footer-col">
            <h5>SELL & ADVISORY</h5>
            <div class="footer-links">
              <a href="sell.html">Sell With HAVEN</a>
              <a href="agents.html">Licensed Advisors</a>
              <a href="journal.html">HAVEN Journal</a>
              <a href="properties.html?city=Islamabad">Islamabad Portfolio</a>
            </div>
          </div>

          <div class="footer-col">
            <h5>ACCOUNT</h5>
            <div class="footer-links">
              <a href="saved.html">Saved Collection</a>
              <a href="inquiries.html">Viewing Requests</a>
              <a href="account.html">Preferences</a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <div>&copy; 2026 HAVEN Real Estate Marketplace. All rights reserved.</div>
          <div style="display: flex; gap: 1.5rem; font-size: 0.8rem;">
            <span>Photography + Typography + Space</span>
          </div>
        </div>
      </div>
    `;

    if (window.lucide) {
      window.lucide.createIcons({ props: {}, nameAttr: 'data-lucide' });
    }
  }

  function renderPropertyCard(property, options = {}) {
    const isFav = window.HavenStorage ? window.HavenStorage.isFavorite(property.id) : false;
    const isCompared = window.HavenStorage ? window.HavenStorage.getComparison().includes(String(property.id)) : false;
    const mainImg = property.images && property.images[0] ? property.images[0] : 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80';
    const titleEsc = window.HavenUtils ? window.HavenUtils.escapeHTML(property.title) : property.title;
    const priceFormatted = property.priceDisplay || (window.HavenUtils ? window.HavenUtils.formatCurrency(property.price, property.listingType) : property.price);
    const sqftFormatted = window.HavenUtils ? window.HavenUtils.formatNumber(property.squareFeet) : property.squareFeet;

    return `
      <article class="property-card ${options.large ? 'card-large' : ''}" data-id="${property.id}">
        <div class="card-image-wrap">
          <img src="${mainImg}" alt="${titleEsc}" loading="lazy">
          <div class="card-badge-container">
            <span class="badge badge-outline" style="background: rgba(244,242,237,0.9); font-size: 0.7rem;">${property.listingType}</span>
          </div>

          <button class="card-fav-btn ${isFav ? 'active' : ''}" data-fav-id="${property.id}" aria-label="Save property to favorites">
            <i data-lucide="heart"></i>
          </button>
        </div>

        <div class="card-content">
          <div class="card-meta-top">
            <span>${property.type} • ${property.city}</span>
            <button class="btn-compare-toggle" data-compare-id="${property.id}" style="font-size: 0.72rem; color: ${isCompared ? 'var(--text-primary)' : 'var(--text-muted)'}; background: none; border: none; cursor: pointer; font-weight: 600; min-height: 28px;">
              ${isCompared ? '✓ COMPARED' : '+ COMPARE'}
            </button>
          </div>

          <h3 class="card-title">
            <a href="property.html?id=${property.id}">${titleEsc}</a>
          </h3>

          <div class="card-location">${property.location}</div>

          <div class="card-price-display price-text">
            ${priceFormatted}
          </div>

          <div class="card-specs-line">
            ${property.bedrooms > 0 ? `<span>${property.bedrooms} BEDS</span>` : ''}
            ${property.bathrooms > 0 ? `<span>${property.bathrooms} BATHS</span>` : ''}
            <span>${sqftFormatted} SQ FT</span>
          </div>
        </div>
      </article>
    `;
  }

  function openSearchModal() {
    let backdrop = document.getElementById('search-modal-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'search-modal-backdrop';
      backdrop.className = 'search-modal-backdrop';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.setAttribute('aria-label', 'Search Portfolio');
      document.body.appendChild(backdrop);
    }

    backdrop.innerHTML = `
      <div class="search-modal-card">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem;">
          <span class="eyebrow">SEARCH HAVEN PORTFOLIO</span>
          <button id="close-search-modal" class="action-icon-btn" aria-label="Close Search Modal"><i data-lucide="x"></i></button>
        </div>

        <h2 style="font-family: var(--font-serif); font-size: clamp(1.8rem, 3.5vw, 2.2rem); margin-bottom: 1.5rem;">What are you looking for?</h2>

        <form id="modal-search-form" style="display: flex; flex-direction: column; gap: 1.5rem;">
          <div style="display: flex; gap: 0.5rem; align-items: center;">
            <div class="intent-segment-switcher">
              <button type="button" class="intent-tab-btn active modal-tab-btn" data-intent="buy">BUY</button>
              <button type="button" class="intent-tab-btn modal-tab-btn" data-intent="rent">RENT</button>
              <button type="button" class="intent-tab-btn modal-tab-btn" data-intent="all">ALL</button>
            </div>
          </div>

          <div class="form-group search-input-wrap">
            <label class="form-label" for="modal-search-input">City or Neighborhood</label>
            <input type="text" id="modal-search-input" class="form-input" placeholder="e.g. Sector F-7 Islamabad or DHA Lahore..." autocomplete="off">
            <div id="modal-suggestions-dropdown" class="search-suggestions"></div>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.25rem;">
            <div class="form-group">
              <label class="form-label" for="modal-category-select">Property Category</label>
              <select id="modal-category-select" class="form-select">
                <option value="all">Any Category</option>
                <option value="Villa">Villa</option>
                <option value="House">House</option>
                <option value="Apartment">Apartment</option>
                <option value="Penthouse">Penthouse</option>
                <option value="Townhouse">Townhouse</option>
                <option value="Plot">Plot</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label" for="modal-beds-select">Bedrooms</label>
              <select id="modal-beds-select" class="form-select">
                <option value="any">Any Bedrooms</option>
                <option value="2">2+ Bedrooms</option>
                <option value="3">3+ Bedrooms</option>
                <option value="4">4+ Bedrooms</option>
                <option value="5">5+ Bedrooms</option>
              </select>
            </div>
          </div>

          <div style="display: flex; justify-content: flex-end; margin-top: 0.5rem;">
            <button type="submit" class="btn btn-primary btn-lg" style="width: 100%;">SEARCH PROPERTIES →</button>
          </div>
        </form>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons({ props: {}, nameAttr: 'data-lucide' });
    setTimeout(() => {
      backdrop.classList.add('active');
      document.body.classList.add('modal-open');
    }, 10);

    const inputEl = document.getElementById('modal-search-input');
    const suggEl = document.getElementById('modal-suggestions-dropdown');
    if (inputEl && suggEl && window.HavenSearch) {
      window.HavenSearch.bindAutocomplete(inputEl, suggEl);
    }

    let selectedIntent = 'buy';
    document.querySelectorAll('.modal-tab-btn').forEach(b => {
      b.addEventListener('click', () => {
        document.querySelectorAll('.modal-tab-btn').forEach(btn => btn.classList.remove('active'));
        b.classList.add('active');
        selectedIntent = b.getAttribute('data-intent');
      });
    });

    const closeModal = () => {
      backdrop.classList.remove('active');
      document.body.classList.remove('modal-open');
      setTimeout(() => backdrop.remove(), 300);
    };

    document.getElementById('close-search-modal').addEventListener('click', closeModal);

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });

    const escHandler = (e) => {
      if (e.key === 'Escape') {
        closeModal();
        window.removeEventListener('keydown', escHandler);
      }
    };
    window.addEventListener('keydown', escHandler);

    document.getElementById('modal-search-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const q = inputEl.value;
      const cat = document.getElementById('modal-category-select').value;
      const beds = document.getElementById('modal-beds-select').value;

      const params = new URLSearchParams();
      if (selectedIntent !== 'all') params.set('type', selectedIntent);
      if (q) params.set('search', q);
      if (cat !== 'all') params.set('category', cat);
      if (beds !== 'any') params.set('beds', beds);

      closeModal();
      window.location.href = `properties.html?${params.toString()}`;
    });
  }

  return {
    renderHeader,
    renderFooter,
    renderPropertyCard,
    openSearchModal
  };
})();
