/**
 * HAVEN — Redesigned Architectural Property Details Controller
 */

window.HavenPropertyDetailController = (function () {
  'use strict';

  let currentProperty = null;

  function init() {
    window.HavenComponents.renderHeader('properties');
    window.HavenComponents.renderFooter();

    const id = window.HavenUtils.getQueryParam('id') || 'prop-101';
    currentProperty = window.HavenUtils.getPropertyById(id);

    if (!currentProperty) {
      document.getElementById('property-detail-main').innerHTML = `
        <div class="container section">
          <div class="empty-state">
            <h3 class="empty-state-title">Property Not Found</h3>
            <p class="empty-state-text">The requested residence could not be retrieved.</p>
            <a href="properties.html" class="btn btn-primary">Discover Properties</a>
          </div>
        </div>
      `;
      return;
    }

    document.title = `${currentProperty.title} — HAVEN Architecture`;

    renderPropertyPage();
  }

  function renderPropertyPage() {
    const prop = currentProperty;
    const agent = window.HavenUtils.getAgentById(prop.agentId);
    const isFav = window.HavenStorage ? window.HavenStorage.isFavorite(prop.id) : false;

    const mainEl = document.getElementById('property-detail-main');
    if (!mainEl) return;

    mainEl.innerHTML = `
      <div class="container" style="padding-top: 2rem; padding-bottom: 5rem;">
        <!-- Top Actions Bar -->
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">
          <div style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.14em;">
            <a href="index.html">HAVEN</a> / <a href="properties.html">PROPERTIES</a> / <span style="color: var(--text-primary); font-weight: 600;">${prop.city}</span>
          </div>

          <div style="display: flex; gap: 1rem;">
            <button class="btn btn-outline btn-sm card-fav-btn ${isFav ? 'active' : ''}" data-fav-id="${prop.id}" style="position: static; width: auto; height: auto; border-radius: var(--radius-sm); padding: 0.45rem 1rem; gap: 0.5rem;">
              <i data-lucide="heart" style="width: 14px; height: 14px;"></i>
              <span>${isFav ? 'SAVED' : 'SAVE HOME'}</span>
            </button>

            <button class="btn btn-outline btn-sm btn-compare-toggle" data-compare-id="${prop.id}">
              + COMPARE
            </button>
          </div>
        </div>

        <!-- Asymmetrical Editorial Photo Gallery -->
        <div class="details-gallery-asymmetrical">
          <div class="gallery-hero-photo" data-index="0">
            <img src="${prop.images[0]}" alt="${prop.title}">
          </div>

          <div class="gallery-side-photos">
            ${prop.images[1] ? `
              <div class="gallery-side-photo" data-index="1">
                <img src="${prop.images[1]}" alt="${prop.title}">
              </div>
            ` : ''}
            ${prop.images[2] ? `
              <div class="gallery-side-photo" data-index="2">
                <img src="${prop.images[2]}" alt="${prop.title}">
              </div>
            ` : ''}
          </div>
        </div>

        <!-- Oversized Typography Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 2rem; margin-bottom: 3.5rem;">
          <div>
            <span class="eyebrow">${prop.listingType} • ${prop.type}</span>
            <h1 style="font-size: clamp(2.8rem, 5vw, 4.5rem); margin-top: 0.2rem; margin-bottom: 0.4rem; line-height: 1.05;">${prop.title}</h1>
            <div style="font-size: 1.1rem; color: var(--text-muted);">${prop.location}</div>
          </div>

          <div style="text-align: right;">
            <span class="eyebrow">ASKING PRICE</span>
            <div class="detail-price-text price-text">
              ${prop.priceDisplay || window.HavenUtils.formatCurrency(prop.price, prop.listingType)}
            </div>
          </div>
        </div>

        <hr class="hairline-divider">

        <!-- Editorial Specs Line -->
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem; margin-bottom: 4rem;">
          <div>
            <span class="eyebrow">BEDROOMS</span>
            <div style="font-family: var(--font-serif); font-size: 2.5rem;">${prop.bedrooms || 'N/A'}</div>
          </div>
          <div>
            <span class="eyebrow">BATHROOMS</span>
            <div style="font-family: var(--font-serif); font-size: 2.5rem;">${prop.bathrooms || 'N/A'}</div>
          </div>
          <div>
            <span class="eyebrow">TOTAL AREA</span>
            <div style="font-family: var(--font-serif); font-size: 2.5rem;">${window.HavenUtils.formatNumber(prop.squareFeet)} SQ FT</div>
          </div>
          <div>
            <span class="eyebrow">PARKING BAYS</span>
            <div style="font-family: var(--font-serif); font-size: 2.5rem;">${prop.parking || 2}</div>
          </div>
        </div>

        <!-- Main Layout (Story + Sidebar) -->
        <div class="property-details-editorial-layout">
          <div style="display: flex; flex-direction: column; gap: 4rem;">
            <!-- About Section -->
            <div>
              <span class="eyebrow">THE RESIDENCE</span>
              <h2 style="font-size: 2.5rem; margin-top: 0.25rem; margin-bottom: 1.25rem;">About this home</h2>
              <p style="font-size: 1.15rem; line-height: 1.85; color: var(--text-secondary); max-width: 720px;">
                ${prop.description}
              </p>
            </div>

            <!-- Features & Amenities List -->
            <div>
              <span class="eyebrow">AMENITIES & FEATURES</span>
              <h3 style="font-size: 2rem; margin-top: 0.25rem; margin-bottom: 1.5rem;">Features</h3>

              <div style="display: flex; flex-direction: column;">
                ${(prop.amenities || ["Garden", "Security System", "Solar Backup", "Central AC"]).map(feature => `
                  <div class="spec-hairline-row">
                    <span style="font-weight: 500;">${feature}</span>
                    <span style="color: var(--text-muted); font-size: 0.85rem; text-transform: uppercase;">INCLUDED</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Interactive Location Map -->
            <div>
              <span class="eyebrow">LOCATION & AREA</span>
              <h3 style="font-size: 2rem; margin-top: 0.25rem; margin-bottom: 1rem;">Map & Neighborhood</h3>
              <p style="font-size: 0.95rem; color: var(--text-muted); margin-bottom: 1.5rem;">
                Situated in ${prop.location}. Explore surrounding landscape and road connections.
              </p>
              <div id="property-detail-map" style="width: 100%; height: 420px; border: 1px solid var(--border-color);"></div>
            </div>

            <!-- Integrated Mortgage Calculator -->
            <div style="border-top: 1px solid var(--border-color); padding-top: 3rem;" id="mortgage-calc-section">
              <span class="eyebrow">FINANCIAL ADVISORY</span>
              <h3 style="font-size: 2rem; margin-top: 0.25rem; margin-bottom: 1.5rem;">Estimate Your Monthly Payment</h3>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 2rem;">
                <div class="form-group">
                  <label class="form-label">Property Price (PKR)</label>
                  <input type="number" id="calc-price" class="form-input" value="${prop.price}">
                </div>
                <div class="form-group">
                  <label class="form-label">Down Payment (%)</label>
                  <input type="number" id="calc-down-percent" class="form-input" value="20" min="5" max="90">
                </div>
                <div class="form-group">
                  <label class="form-label">Interest Rate (% Annual)</label>
                  <input type="number" id="calc-interest" class="form-input" value="11.5" step="0.1">
                </div>
                <div class="form-group">
                  <label class="form-label">Tenure (Years)</label>
                  <select id="calc-tenure" class="form-select">
                    <option value="10">10 Years</option>
                    <option value="15">15 Years</option>
                    <option value="20" selected>20 Years</option>
                    <option value="25">25 Years</option>
                  </select>
                </div>
              </div>

              <div style="padding: 2rem; background-color: var(--bg-surface); border: 1px solid var(--border-color); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1.5rem;">
                <div>
                  <span class="eyebrow">ESTIMATED PAYMENT</span>
                  <div class="price-text" style="font-size: 2.5rem;" id="calc-monthly-output">PKR 0</div>
                </div>

                <div style="display: flex; gap: 2rem; font-size: 0.9rem;">
                  <div>
                    <span style="color: var(--text-muted); display: block;">Principal & Interest</span>
                    <strong id="calc-principal-interest" class="price-text">PKR 0</strong>
                  </div>
                  <div>
                    <span style="color: var(--text-muted); display: block;">Down Payment</span>
                    <strong id="calc-down-amount" class="price-text">PKR 0</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Sticky Editorial Agent Card -->
          <aside style="position: sticky; top: calc(var(--header-height) + 20px); border: 1px solid var(--border-color); padding: 2rem; background-color: var(--bg-surface); display: flex; flex-direction: column; gap: 1.5rem;">
            <span class="eyebrow">PROPERTY ADVISOR</span>

            <div style="display: flex; items-center; gap: 1rem;">
              <img src="${agent.photo}" alt="${agent.name}" style="width: 72px; height: 72px; object-fit: cover; border-radius: 50%;">
              <div>
                <h4 style="font-family: var(--font-serif); font-size: 1.5rem; margin-bottom: 0.1rem;">${agent.name}</h4>
                <div style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;">${agent.title}</div>
                <div style="font-size: 0.8rem; color: var(--text-primary); font-weight: 600;">${agent.agency}</div>
              </div>
            </div>

            <p style="font-size: 0.85rem; color: var(--text-muted); font-style: italic; border-top: 1px solid var(--border-light); border-bottom: 1px solid var(--border-light); padding: 0.85rem 0;">
              "${agent.bio}"
            </p>

            <div style="display: flex; flex-direction: column; gap: 0.75rem;">
              <button class="btn btn-primary" id="btn-open-inquiry-modal" style="width: 100%;">
                SCHEDULE VIEWING
              </button>
              
              <a href="tel:${agent.phone}" class="btn btn-outline" style="width: 100%;">
                CALL ${agent.phone}
              </a>
            </div>
          </aside>
        </div>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons({ props: {}, nameAttr: 'data-lucide' });

    // Initialize Map
    if (window.HavenMap && prop.latitude && prop.longitude) {
      setTimeout(() => {
        const detailMap = window.HavenMap.initMap('property-detail-map', {
          center: [prop.latitude, prop.longitude],
          zoom: 14
        });
        if (detailMap) window.HavenMap.renderPropertyPins([prop]);
      }, 100);
    }

    // Lightbox click on photos
    document.querySelectorAll('.gallery-hero-photo, .gallery-side-photo').forEach(el => {
      el.addEventListener('click', () => {
        const idx = parseInt(el.getAttribute('data-index')) || 0;
        openLightbox(prop.images, idx);
      });
    });

    initMortgageCalc();

    document.getElementById('btn-open-inquiry-modal').addEventListener('click', () => {
      openInquiryModal(prop, agent);
    });
  }

  function initMortgageCalc() {
    const priceInput = document.getElementById('calc-price');
    const downInput = document.getElementById('calc-down-percent');
    const interestInput = document.getElementById('calc-interest');
    const tenureSelect = document.getElementById('calc-tenure');

    const calculate = () => {
      const p = parseFloat(priceInput.value) || 0;
      const downPct = parseFloat(downInput.value) || 20;
      const annualRate = parseFloat(interestInput.value) || 11.5;
      const years = parseInt(tenureSelect.value) || 20;

      const downAmount = p * (downPct / 100);
      const principal = p - downAmount;
      const monthlyRate = (annualRate / 100) / 12;
      const totalPayments = years * 12;

      let monthlyPayment = 0;
      if (monthlyRate > 0) {
        monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
      } else {
        monthlyPayment = principal / totalPayments;
      }

      document.getElementById('calc-monthly-output').textContent = window.HavenUtils.formatCurrency(Math.round(monthlyPayment), 'For Rent').replace(' / mo', ' / month');
      document.getElementById('calc-principal-interest').textContent = window.HavenUtils.formatCurrency(Math.round(monthlyPayment), 'For Rent');
      document.getElementById('calc-down-amount').textContent = window.HavenUtils.formatCurrency(Math.round(downAmount), 'For Sale');
    };

    [priceInput, downInput, interestInput, tenureSelect].forEach(el => {
      if (el) el.addEventListener('input', calculate);
    });

    calculate();
  }

  function openLightbox(images, startIndex = 0) {
    let currentIndex = startIndex;
    let backdrop = document.getElementById('lightbox-backdrop');

    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'lightbox-backdrop';
      backdrop.className = 'modal-backdrop';
      backdrop.style.backgroundColor = 'rgba(0,0,0,0.96)';
      document.body.appendChild(backdrop);
    }

    const renderImg = () => {
      const imgEl = backdrop.querySelector('.lightbox-img');
      const counterEl = backdrop.querySelector('.lightbox-counter');
      if (imgEl) imgEl.src = images[currentIndex];
      if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${images.length}`;
    };

    backdrop.innerHTML = `
      <div style="position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; padding: 2rem;">
        <button id="close-lightbox" class="action-icon-btn" style="position: absolute; top: 20px; right: 20px; color: #FFFFFF; background: rgba(255,255,255,0.2);"><i data-lucide="x"></i></button>
        <button id="prev-lightbox" class="action-icon-btn" style="position: absolute; left: 20px; color: #FFFFFF; background: rgba(255,255,255,0.2); width: 48px; height: 48px;"><i data-lucide="chevron-left"></i></button>
        <img class="lightbox-img" src="${images[currentIndex]}" style="max-width: 90vw; max-height: 85vh; object-fit: contain;">
        <button id="next-lightbox" class="action-icon-btn" style="position: absolute; right: 20px; color: #FFFFFF; background: rgba(255,255,255,0.2); width: 48px; height: 48px;"><i data-lucide="chevron-right"></i></button>
        <div class="lightbox-counter" style="position: absolute; bottom: 25px; color: #FFFFFF; font-size: 0.9rem; background: rgba(0,0,0,0.6); padding: 4px 14px; border-radius: 9999px;">
          ${currentIndex + 1} / ${images.length}
        </div>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons({ props: {}, nameAttr: 'data-lucide' });
    setTimeout(() => backdrop.classList.add('active'), 10);

    const close = () => {
      backdrop.classList.remove('active');
      setTimeout(() => backdrop.remove(), 300);
    };

    document.getElementById('close-lightbox').addEventListener('click', close);
    document.getElementById('next-lightbox').addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % images.length;
      renderImg();
    });
    document.getElementById('prev-lightbox').addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      renderImg();
    });
  }

  function openInquiryModal(property, agent) {
    let backdrop = document.getElementById('inquiry-modal-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'inquiry-modal-backdrop';
      backdrop.className = 'modal-backdrop';
      document.body.appendChild(backdrop);
    }

    backdrop.innerHTML = `
      <div class="modal-card" style="padding: 2.5rem;">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem;">
          <h3 style="font-family: var(--font-serif); font-size: 1.8rem;">Schedule Private Viewing</h3>
          <button id="close-inquiry-modal" class="action-icon-btn"><i data-lucide="x"></i></button>
        </div>
        <form id="inquiry-form" style="display: flex; flex-direction: column; gap: 1.25rem;">
          <div class="form-group">
            <label class="form-label">Full Name *</label>
            <input type="text" id="inq-name" class="form-input" required>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem;">
            <div class="form-group">
              <label class="form-label">Email *</label>
              <input type="email" id="inq-email" class="form-input" required>
            </div>
            <div class="form-group">
              <label class="form-label">Phone *</label>
              <input type="tel" id="inq-phone" class="form-input" required>
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem;">
            <div class="form-group">
              <label class="form-label">Preferred Date *</label>
              <input type="date" id="inq-date" class="form-input" required>
            </div>
            <div class="form-group">
              <label class="form-label">Preferred Time *</label>
              <select id="inq-time" class="form-select" required>
                <option value="11:00 AM">11:00 AM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="04:30 PM">04:30 PM</option>
              </select>
            </div>
          </div>

          <div style="display: flex; justify-content: flex-end; gap: 1rem; margin-top: 1rem;">
            <button type="button" class="btn btn-outline" id="cancel-inquiry-modal">Cancel</button>
            <button type="submit" class="btn btn-primary">Confirm Viewing Request</button>
          </div>
        </form>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons({ props: {}, nameAttr: 'data-lucide' });
    setTimeout(() => backdrop.classList.add('active'), 10);

    const closeModal = () => {
      backdrop.classList.remove('active');
      setTimeout(() => backdrop.remove(), 300);
    };

    document.getElementById('close-inquiry-modal').addEventListener('click', closeModal);
    document.getElementById('cancel-inquiry-modal').addEventListener('click', closeModal);

    document.getElementById('inquiry-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const data = {
        propertyId: property.id,
        propertyTitle: property.title,
        propertyLocation: property.location,
        propertyImage: property.images[0],
        agentName: agent.name,
        userName: document.getElementById('inq-name').value,
        userEmail: document.getElementById('inq-email').value,
        userPhone: document.getElementById('inq-phone').value,
        preferredDate: document.getElementById('inq-date').value,
        preferredTime: document.getElementById('inq-time').value
      };

      if (window.HavenStorage) {
        window.HavenStorage.addInquiry(data);
        window.HavenUtils.createToast('Viewing request confirmed!', 'success');
        closeModal();
      }
    });
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('property-detail-page')) {
    window.HavenPropertyDetailController.init();
  }
});
