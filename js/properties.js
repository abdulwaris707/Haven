/**
 * HAVEN — Redesigned Discovery & Properties Controller
 * Features: Live BUY/RENT/ALL Segment Switcher, Leaflet Map Sync, Multi-Filter Engine
 */

window.HavenPropertiesController = (function () {
  'use strict';

  let currentType = 'all'; // 'all', 'buy', 'rent'
  let currentCity = 'all';
  let currentCategory = 'all';
  let currentBeds = 'any';
  let currentSort = 'featured';

  function init() {
    window.HavenComponents.renderHeader(getInitialActiveTab());
    window.HavenComponents.renderFooter();

    // Read initial URL params
    const typeParam = window.HavenUtils.getQueryParam('type');
    const cityParam = window.HavenUtils.getQueryParam('city');
    const catParam = window.HavenUtils.getQueryParam('category');
    const bedsParam = window.HavenUtils.getQueryParam('beds');

    if (typeParam) currentType = typeParam.toLowerCase();
    if (cityParam) currentCity = cityParam;
    if (catParam) currentCategory = catParam;
    if (bedsParam) currentBeds = bedsParam;

    updateIntentButtonsUI();
    bindEvents();
    initMapAndFilter();
  }

  function getInitialActiveTab() {
    const typeParam = window.HavenUtils.getQueryParam('type');
    if (typeParam === 'buy') return 'buy';
    if (typeParam === 'rent') return 'rent';
    return 'buy';
  }

  function updateIntentButtonsUI() {
    document.querySelectorAll('.intent-segment-switcher .intent-tab-btn').forEach(btn => {
      const type = btn.getAttribute('data-type');
      if (type === currentType) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  function bindEvents() {
    // Intent segment switcher (ALL / FOR SALE / FOR RENT)
    document.querySelectorAll('.intent-segment-switcher .intent-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentType = btn.getAttribute('data-type');
        updateIntentButtonsUI();
        applyFiltersAndRender();
      });
    });

    // Filter drawer toggle
    const drawerBackdrop = document.getElementById('filter-drawer-backdrop');
    const drawer = document.getElementById('filter-drawer');
    const toggleBtn = document.getElementById('btn-toggle-filters');
    const closeBtn = document.getElementById('close-filter-drawer');

    if (toggleBtn && drawer && drawerBackdrop) {
      toggleBtn.addEventListener('click', () => {
        drawerBackdrop.classList.add('active');
        drawer.classList.add('active');
      });
    }

    const closeDrawer = () => {
      if (drawer && drawerBackdrop) {
        drawerBackdrop.classList.remove('active');
        drawer.classList.remove('active');
      }
    };

    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

    // City select inside drawer
    const citySelect = document.getElementById('filter-city');
    if (citySelect) {
      citySelect.value = currentCity;
      citySelect.addEventListener('change', (e) => {
        currentCity = e.target.value;
      });
    }

    // Category chips inside drawer
    document.querySelectorAll('#filter-category-chips .chip-btn').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('#filter-category-chips .chip-btn').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        currentCategory = chip.getAttribute('data-cat');
      });
    });

    // Beds chips inside drawer
    document.querySelectorAll('#filter-beds-chips .chip-btn').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('#filter-beds-chips .chip-btn').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        currentBeds = chip.getAttribute('data-beds');
      });
    });

    // Sort select
    const sortSelect = document.getElementById('discovery-sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        applyFiltersAndRender();
      });
    }

    // Apply & Reset buttons inside drawer
    const applyBtn = document.getElementById('btn-apply-filters');
    const resetBtn = document.getElementById('btn-reset-filters');

    if (applyBtn) {
      applyBtn.addEventListener('click', () => {
        closeDrawer();
        applyFiltersAndRender();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        currentType = 'all';
        currentCity = 'all';
        currentCategory = 'all';
        currentBeds = 'any';
        currentSort = 'featured';

        if (citySelect) citySelect.value = 'all';
        document.querySelectorAll('#filter-category-chips .chip-btn').forEach(c => c.classList.remove('active'));
        document.querySelector('#filter-category-chips .chip-btn[data-cat="all"]').classList.add('active');
        document.querySelectorAll('#filter-beds-chips .chip-btn').forEach(c => c.classList.remove('active'));
        document.querySelector('#filter-beds-chips .chip-btn[data-beds="any"]').classList.add('active');

        updateIntentButtonsUI();
        closeDrawer();
        applyFiltersAndRender();
      });
    }
  }

  function initMapAndFilter() {
    if (window.HavenMap) {
      window.HavenMap.initMap('discovery-map');
    }
    applyFiltersAndRender();
  }

  function applyFiltersAndRender() {
    let allProps = window.HavenUtils.getAllProperties();

    // 1. Filter by Intent (BUY / RENT / ALL)
    if (currentType === 'buy') {
      allProps = allProps.filter(p => p.listingType === 'For Sale');
    } else if (currentType === 'rent') {
      allProps = allProps.filter(p => p.listingType === 'For Rent');
    }

    // 2. Filter by City
    if (currentCity !== 'all') {
      allProps = allProps.filter(p => p.city.toLowerCase() === currentCity.toLowerCase());
    }

    // 3. Filter by Category
    if (currentCategory !== 'all') {
      allProps = allProps.filter(p => p.type.toLowerCase() === currentCategory.toLowerCase());
    }

    // 4. Filter by Bedrooms
    if (currentBeds !== 'any') {
      const minBeds = parseInt(currentBeds);
      allProps = allProps.filter(p => p.bedrooms >= minBeds);
    }

    // 5. Sort Properties
    if (window.HavenSearch) {
      allProps = window.HavenSearch.sortProperties(allProps, currentSort);
    }

    // Render Properties List & Update Map Pins
    renderPropertyList(allProps);
    if (window.HavenMap) {
      window.HavenMap.renderPropertyPins(allProps);
    }
  }

  function renderPropertyList(properties) {
    const gridContainer = document.getElementById('discovery-properties-grid');
    const countText = document.getElementById('results-count-text');

    if (countText) {
      countText.textContent = `SHOWING ${properties.length} ${properties.length === 1 ? 'PROPERTY' : 'PROPERTIES'}`;
    }

    if (!gridContainer) return;

    if (properties.length === 0) {
      gridContainer.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3 class="empty-state-title">No Residences Match Your Filter Criteria</h3>
          <p class="empty-state-text">Try switching between For Sale / For Rent or resetting location filters.</p>
        </div>
      `;
      return;
    }

    gridContainer.innerHTML = properties.map(p => 
      window.HavenComponents.renderPropertyCard(p)
    ).join('');

    if (window.lucide) window.lucide.createIcons({ props: {}, nameAttr: 'data-lucide' });
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('properties-discovery-page')) {
    window.HavenPropertiesController.init();
  }
});
