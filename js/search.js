/**
 * HAVEN Real Estate Marketplace - Intelligent Search & Filter Engine
 */

window.HavenSearch = (function () {
  'use strict';

  // Popular location suggestions for autocomplete search
  const SUGGESTIONS = [
    { text: "Islamabad", category: "City" },
    { text: "Lahore", category: "City" },
    { text: "Karachi", category: "City" },
    { text: "Rawalpindi", category: "City" },
    { text: "Peshawar", category: "City" },
    { text: "Sector F-6, Islamabad", category: "Neighborhood" },
    { text: "Sector F-7, Islamabad", category: "Neighborhood" },
    { text: "Sector E-7, Islamabad", category: "Neighborhood" },
    { text: "Sector F-11, Islamabad", category: "Neighborhood" },
    { text: "Sector E-11, Islamabad", category: "Neighborhood" },
    { text: "DHA Phase 6, Lahore", category: "Neighborhood" },
    { text: "DHA Phase 5, Lahore", category: "Neighborhood" },
    { text: "Gulberg III, Lahore", category: "Neighborhood" },
    { text: "Emaar Oceanfront, Karachi", category: "Neighborhood" },
    { text: "Clifton Block 4, Karachi", category: "Neighborhood" },
    { text: "DHA Phase 8, Karachi", category: "Neighborhood" },
    { text: "Bahria Town, Rawalpindi", category: "Neighborhood" },
    { text: "Hayatabad, Peshawar", category: "Neighborhood" }
  ];

  function getSuggestions(query) {
    if (!query || query.trim().length < 1) return [];
    const q = query.toLowerCase().trim();
    return SUGGESTIONS.filter(item => item.text.toLowerCase().includes(q)).slice(0, 6);
  }

  function bindAutocomplete(inputEl, suggestionsContainerEl, onSelect) {
    if (!inputEl || !suggestionsContainerEl) return;

    const render = () => {
      const q = inputEl.value;
      const matches = getSuggestions(q);

      if (matches.length === 0) {
        suggestionsContainerEl.classList.remove('active');
        suggestionsContainerEl.innerHTML = '';
        return;
      }

      suggestionsContainerEl.innerHTML = matches.map(item => `
        <div class="suggestion-item" data-val="${window.HavenUtils ? window.HavenUtils.escapeHTML(item.text) : item.text}">
          <span><i data-lucide="map-pin" style="width: 14px; height: 14px; margin-right: 6px;"></i>${item.text}</span>
          <span style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase;">${item.category}</span>
        </div>
      `).join('');

      if (window.lucide) window.lucide.createIcons({ props: {}, nameAttr: 'data-lucide' });
      suggestionsContainerEl.classList.add('active');

      suggestionsContainerEl.querySelectorAll('.suggestion-item').forEach(el => {
        el.addEventListener('click', () => {
          const val = el.getAttribute('data-val');
          inputEl.value = val;
          suggestionsContainerEl.classList.remove('active');
          if (onSelect) onSelect(val);
        });
      });
    };

    inputEl.addEventListener('input', window.HavenUtils ? window.HavenUtils.debounce(render, 150) : render);

    document.addEventListener('click', (e) => {
      if (!inputEl.contains(e.target) && !suggestionsContainerEl.contains(e.target)) {
        suggestionsContainerEl.classList.remove('active');
      }
    });
  }

  function filterProperties(properties = [], filters = {}) {
    let result = [...properties];

    // Filter by Intent / Listing Type (Buy / Rent)
    if (filters.intent && filters.intent !== 'all') {
      const targetType = filters.intent.toLowerCase() === 'rent' ? 'for rent' : 'for sale';
      result = result.filter(p => p.listingType && p.listingType.toLowerCase() === targetType);
    }

    // Search Keyword
    if (filters.keyword && filters.keyword.trim() !== '') {
      const k = filters.keyword.toLowerCase().trim();
      result = result.filter(p => 
        (p.title && p.title.toLowerCase().includes(k)) ||
        (p.location && p.location.toLowerCase().includes(k)) ||
        (p.city && p.city.toLowerCase().includes(k)) ||
        (p.type && p.type.toLowerCase().includes(k)) ||
        (p.area && p.area.toLowerCase().includes(k)) ||
        (p.description && p.description.toLowerCase().includes(k))
      );
    }

    // City
    if (filters.city && filters.city !== 'all') {
      result = result.filter(p => p.city && p.city.toLowerCase() === filters.city.toLowerCase());
    }

    // Property Type
    if (filters.propertyType && filters.propertyType !== 'all') {
      result = result.filter(p => p.type && p.type.toLowerCase() === filters.propertyType.toLowerCase());
    }

    // Bedrooms
    if (filters.bedrooms && filters.bedrooms !== 'any') {
      const minBeds = parseInt(filters.bedrooms);
      result = result.filter(p => p.bedrooms >= minBeds);
    }

    // Bathrooms
    if (filters.bathrooms && filters.bathrooms !== 'any') {
      const minBaths = parseInt(filters.bathrooms);
      result = result.filter(p => p.bathrooms >= minBaths);
    }

    // Price Max
    if (filters.maxPrice && !isNaN(filters.maxPrice) && filters.maxPrice > 0) {
      result = result.filter(p => p.price <= filters.maxPrice);
    }

    // Amenities
    if (filters.amenities && filters.amenities.length > 0) {
      result = result.filter(p => {
        if (!p.amenities) return false;
        return filters.amenities.every(amenity => p.amenities.includes(amenity));
      });
    }

    return result;
  }

  function sortProperties(properties = [], sortKey = 'recommended') {
    const sorted = [...properties];

    switch (sortKey) {
      case 'price-low':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-high':
        return sorted.sort((a, b) => b.price - a.price);
      case 'newest':
        return sorted.sort((a, b) => (b.yearBuilt || 0) - (a.yearBuilt || 0));
      case 'largest':
        return sorted.sort((a, b) => (b.squareFeet || 0) - (a.squareFeet || 0));
      case 'popular':
        return sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      case 'recommended':
      default:
        return sorted.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
  }

  return {
    getSuggestions,
    bindAutocomplete,
    filterProperties,
    sortProperties
  };
})();
