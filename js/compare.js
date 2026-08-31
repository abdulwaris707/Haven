/**
 * HAVEN Real Estate Marketplace - Property Comparison Engine
 */

window.HavenCompare = (function () {
  'use strict';

  function initCompare() {
    // Listen for comparison toggle clicks
    document.addEventListener('click', (e) => {
      const compareBtn = e.target.closest('.btn-compare-toggle');
      if (!compareBtn) return;

      e.preventDefault();
      e.stopPropagation();

      const propertyId = compareBtn.getAttribute('data-compare-id');
      if (!propertyId || !window.HavenStorage) return;

      const isAdded = window.HavenStorage.toggleComparison(propertyId);
      const prop = window.HavenUtils ? window.HavenUtils.getPropertyById(propertyId) : null;
      const title = prop ? prop.title : 'Property';

      if (isAdded) {
        compareBtn.textContent = '✓ Compared';
        compareBtn.style.color = 'var(--accent-gold)';
        if (window.HavenUtils) window.HavenUtils.createToast(`Added "${title}" to comparison`, 'info');
      } else {
        compareBtn.textContent = '+ Compare';
        compareBtn.style.color = 'var(--text-muted)';
        if (window.HavenUtils) window.HavenUtils.createToast(`Removed "${title}" from comparison`, 'info');
      }
    });

    // Listen for storage change event to render floating bar
    window.addEventListener('haven:comparison-changed', () => {
      renderCompareBar();
    });

    renderCompareBar();
  }

  function renderCompareBar() {
    if (!window.HavenStorage) return;

    const list = window.HavenStorage.getComparison();
    let barEl = document.getElementById('floating-compare-bar');

    if (list.length === 0) {
      if (barEl) barEl.classList.remove('active');
      return;
    }

    if (!barEl) {
      barEl = document.createElement('div');
      barEl.id = 'floating-compare-bar';
      barEl.className = 'compare-bar';
      document.body.appendChild(barEl);
    }

    const properties = list.map(id => window.HavenUtils ? window.HavenUtils.getPropertyById(id) : null).filter(Boolean);

    barEl.innerHTML = `
      <div style="display: flex; align-items: center; gap: 0.75rem;">
        <span style="font-size: 0.85rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">Compare Homes (${properties.length}/3)</span>
        <div class="compare-thumbs">
          ${properties.map(p => `<img src="${p.images && p.images[0] ? p.images[0] : ''}" class="compare-thumb" title="${p.title}">`).join('')}
        </div>
      </div>
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <button class="btn btn-primary btn-sm" id="btn-open-compare-modal">View Table</button>
        <button class="action-icon-btn" id="btn-clear-compare" title="Clear comparison" style="width: 32px; height: 32px;"><i data-lucide="x"></i></button>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons({ props: {}, nameAttr: 'data-lucide' });
    barEl.classList.add('active');

    const openBtn = document.getElementById('btn-open-compare-modal');
    const clearBtn = document.getElementById('btn-clear-compare');

    if (openBtn) openBtn.addEventListener('click', openCompareModal);
    if (clearBtn) clearBtn.addEventListener('click', () => window.HavenStorage.clearComparison());
  }

  function openCompareModal() {
    if (!window.HavenStorage) return;

    const list = window.HavenStorage.getComparison();
    const properties = list.map(id => window.HavenUtils ? window.HavenUtils.getPropertyById(id) : null).filter(Boolean);

    if (properties.length === 0) return;

    let backdrop = document.getElementById('compare-modal-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'compare-modal-backdrop';
      backdrop.className = 'modal-backdrop';
      document.body.appendChild(backdrop);
    }

    // Helper to check if values differ across properties
    const isDifferent = (key) => {
      if (properties.length < 2) return false;
      const first = properties[0][key];
      return properties.some(p => p[key] !== first);
    };

    backdrop.innerHTML = `
      <div class="modal-card" style="max-width: 900px;">
        <div class="modal-header">
          <h3 style="font-family: var(--font-sans); font-size: 1.35rem; font-weight: 700;">Property Specs Comparison</h3>
          <button id="close-compare-modal" class="action-icon-btn"><i data-lucide="x"></i></button>
        </div>
        <div class="modal-body" style="overflow-x: auto;">
          <table class="compare-table">
            <thead>
              <tr>
                <th style="width: 180px;">Feature</th>
                ${properties.map(p => `
                  <th>
                    <img src="${p.images[0]}" style="width: 100%; height: 110px; object-fit: cover; border-radius: 4px; margin-bottom: 6px;">
                    <a href="property.html?id=${p.id}" style="color: var(--text-primary); font-weight: 700;">${p.title}</a>
                  </th>
                `).join('')}
              </tr>
            </thead>
            <tbody>
              <tr class="${isDifferent('price') ? 'highlight-diff' : ''}">
                <td><strong>Price</strong></td>
                ${properties.map(p => `<td><strong>${p.priceDisplay || window.HavenUtils.formatCurrency(p.price, p.listingType)}</strong></td>`).join('')}
              </tr>
              <tr class="${isDifferent('type') ? 'highlight-diff' : ''}">
                <td><strong>Type</strong></td>
                ${properties.map(p => `<td>${p.type} (${p.listingType})</td>`).join('')}
              </tr>
              <tr class="${isDifferent('city') ? 'highlight-diff' : ''}">
                <td><strong>City / Location</strong></td>
                ${properties.map(p => `<td>${p.location}</td>`).join('')}
              </tr>
              <tr class="${isDifferent('bedrooms') ? 'highlight-diff' : ''}">
                <td><strong>Bedrooms</strong></td>
                ${properties.map(p => `<td>${p.bedrooms} Beds</td>`).join('')}
              </tr>
              <tr class="${isDifferent('bathrooms') ? 'highlight-diff' : ''}">
                <td><strong>Bathrooms</strong></td>
                ${properties.map(p => `<td>${p.bathrooms} Baths</td>`).join('')}
              </tr>
              <tr class="${isDifferent('squareFeet') ? 'highlight-diff' : ''}">
                <td><strong>Area</strong></td>
                ${properties.map(p => `<td>${window.HavenUtils.formatNumber(p.squareFeet)} sq ft</td>`).join('')}
              </tr>
              <tr class="${isDifferent('parking') ? 'highlight-diff' : ''}">
                <td><strong>Parking Bays</strong></td>
                ${properties.map(p => `<td>${p.parking || 0}</td>`).join('')}
              </tr>
              <tr class="${isDifferent('yearBuilt') ? 'highlight-diff' : ''}">
                <td><strong>Year Built</strong></td>
                ${properties.map(p => `<td>${p.yearBuilt || 'N/A'}</td>`).join('')}
              </tr>
              <tr>
                <td><strong>Amenities</strong></td>
                ${properties.map(p => `<td>${(p.amenities || []).join(', ')}</td>`).join('')}
              </tr>
              <tr>
                <td><strong>Action</strong></td>
                ${properties.map(p => `<td><a href="property.html?id=${p.id}" class="btn btn-primary btn-sm" style="width: 100%; text-align: center;">View Details</a></td>`).join('')}
              </tr>
            </tbody>
          </table>
        </div>
        <div class="modal-footer">
          <button class="btn btn-outline" id="btn-modal-clear">Clear Comparison</button>
          <button class="btn btn-primary" id="btn-close-compare">Done</button>
        </div>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons({ props: {}, nameAttr: 'data-lucide' });
    setTimeout(() => backdrop.classList.add('active'), 10);

    const closeModal = () => {
      backdrop.classList.remove('active');
      setTimeout(() => backdrop.remove(), 300);
    };

    document.getElementById('close-compare-modal').addEventListener('click', closeModal);
    document.getElementById('btn-close-compare').addEventListener('click', closeModal);
    document.getElementById('btn-modal-clear').addEventListener('click', () => {
      window.HavenStorage.clearComparison();
      closeModal();
    });
  }

  return {
    init: initCompare,
    openCompareModal
  };
})();
