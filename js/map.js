/**
 * HAVEN Real Estate Marketplace - Leaflet.js Map Manager
 * Handles interactive map rendering, custom price pin markers, popups, and card-pin synchronization.
 */

window.HavenMap = (function () {
  'use strict';

  let mapInstance = null;
  let markersGroup = null;
  let activeMarkerId = null;
  const markerMap = new Map();

  function initMap(containerId, options = {}) {
    const container = document.getElementById(containerId);
    if (!container) return null;

    // Default center (Islamabad) if no initial pins
    const defaultCenter = options.center || [33.6844, 73.0479];
    const defaultZoom = options.zoom || 11;

    // Destroy existing instance if any
    if (mapInstance) {
      mapInstance.remove();
      mapInstance = null;
      markerMap.clear();
    }

    try {
      mapInstance = L.map(containerId, {
        center: defaultCenter,
        zoom: defaultZoom,
        zoomControl: true,
        scrollWheelZoom: false
      });

      // Tile layer: CartoDB Positron for warm clean modern map look
      const isDark = window.HavenStorage && window.HavenStorage.getTheme() === 'dark';
      const tileUrl = isDark
        ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
        : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

      L.tileLayer(tileUrl, {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
      }).addTo(mapInstance);

      markersGroup = L.layerGroup().addTo(mapInstance);
      return mapInstance;
    } catch (err) {
      console.warn('Leaflet map initialization warning:', err);
      container.innerHTML = '<div style="padding: 2rem; text-align: center; color: var(--text-muted);">Interactive map loading...</div>';
      return null;
    }
  }

  function renderPropertyPins(properties = []) {
    if (!mapInstance || !markersGroup) return;

    markersGroup.clearLayers();
    markerMap.clear();

    if (!properties || properties.length === 0) return;

    const bounds = [];

    properties.forEach(prop => {
      if (!prop.latitude || !prop.longitude) return;

      const latLng = [prop.latitude, prop.longitude];
      bounds.push(latLng);

      const priceShort = prop.priceDisplay || (window.HavenUtils ? window.HavenUtils.formatCurrency(prop.price, prop.listingType) : prop.price);

      // Custom DivIcon marker with price tag styling
      const customIcon = L.divIcon({
        className: 'haven-custom-pin-wrap',
        html: `
          <div class="haven-marker-pin" id="pin-${prop.id}">
            <span class="pin-price">${priceShort}</span>
          </div>
        `,
        iconSize: [85, 32],
        iconAnchor: [42, 32]
      });

      const marker = L.marker(latLng, { icon: customIcon });

      const popupContent = `
        <div class="haven-map-popup" style="width: 220px; font-family: var(--font-sans);">
          <img src="${prop.images && prop.images[0] ? prop.images[0] : ''}" style="width: 100%; height: 110px; object-fit: cover; border-radius: 4px; margin-bottom: 6px;" alt="${prop.title}">
          <div style="font-weight: 700; font-size: 0.95rem; color: #181818; line-height: 1.2; margin-bottom: 4px;">${prop.title}</div>
          <div style="font-size: 0.78rem; color: #6D6A65; margin-bottom: 6px;">${prop.location}</div>
          <div style="font-weight: 700; font-size: 0.9rem; color: #2C3E35; margin-bottom: 8px;">${priceShort}</div>
          <a href="property.html?id=${prop.id}" class="btn btn-primary btn-sm" style="width: 100%; text-align: center; display: block;">View Home</a>
        </div>
      `;

      marker.bindPopup(popupContent, { maxWidth: 240, offset: [0, -25] });

      marker.on('click', () => {
        highlightPin(prop.id);
        // Scroll card into view if list exists
        const cardEl = document.querySelector(`.property-card[data-id="${prop.id}"]`);
        if (cardEl) {
          cardEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          cardEl.style.borderColor = 'var(--accent-gold)';
          setTimeout(() => cardEl.style.borderColor = '', 1800);
        }
      });

      markersGroup.addLayer(marker);
      markerMap.set(String(prop.id), marker);
    });

    if (bounds.length > 0) {
      mapInstance.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
    }
  }

  function highlightPin(propertyId) {
    const idStr = String(propertyId);
    if (activeMarkerId && activeMarkerId !== idStr) {
      const prevEl = document.getElementById(`pin-${activeMarkerId}`);
      if (prevEl) prevEl.classList.remove('active-pin');
    }

    activeMarkerId = idStr;
    const currentEl = document.getElementById(`pin-${idStr}`);
    if (currentEl) {
      currentEl.classList.add('active-pin');
    }

    const marker = markerMap.get(idStr);
    if (marker && mapInstance) {
      mapInstance.panTo(marker.getLatLng(), { animate: true, duration: 0.5 });
    }
  }

  return {
    initMap,
    renderPropertyPins,
    highlightPin
  };
})();

// Inject Leaflet Pin CSS into head
(function injectMapPinCSS() {
  const style = document.createElement('style');
  style.textContent = `
    .haven-custom-pin-wrap {
      background: transparent;
      border: none;
    }
    .haven-marker-pin {
      background-color: var(--bg-surface, #FFFFFF);
      color: var(--text-primary, #181818);
      border: 1px solid var(--border-dark, #181818);
      border-radius: 9999px;
      padding: 4px 10px;
      font-family: var(--font-sans);
      font-size: 0.75rem;
      font-weight: 700;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      cursor: pointer;
      white-space: nowrap;
      transition: all 200ms ease-out;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .haven-marker-pin:hover, .haven-marker-pin.active-pin {
      background-color: var(--accent-color, #2C3E35);
      color: #FFFFFF;
      border-color: var(--accent-color, #2C3E35);
      transform: scale(1.12);
      z-index: 9999;
    }
  `;
  document.head.appendChild(style);
})();
