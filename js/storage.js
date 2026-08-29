/**
 * HAVEN Real Estate Marketplace - LocalStorage Persistence Wrapper
 */

window.HavenStorage = (function () {
  'use strict';

  const KEYS = {
    FAVORITES: 'haven_favorites',
    INQUIRIES: 'haven_inquiries',
    LISTINGS: 'haven_listings',
    COMPARISON: 'haven_comparison',
    THEME: 'haven_theme',
    USER: 'haven_user',
    SEARCH: 'haven_search'
  };

  function getJSON(key, fallback = []) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch (err) {
      console.warn(`LocalStorage read error for key "${key}":`, err);
      return fallback;
    }
  }

  function setJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn(`LocalStorage write error for key "${key}":`, err);
    }
  }

  // --- FAVORITES ---
  function getFavorites() {
    return getJSON(KEYS.FAVORITES, []);
  }

  function isFavorite(propertyId) {
    const favs = getFavorites();
    return favs.includes(String(propertyId));
  }

  function toggleFavorite(propertyId) {
    let favs = getFavorites();
    const idStr = String(propertyId);
    let isAdded = false;

    if (favs.includes(idStr)) {
      favs = favs.filter(id => id !== idStr);
      isAdded = false;
    } else {
      favs.push(idStr);
      isAdded = true;
    }

    setJSON(KEYS.FAVORITES, favs);
    window.dispatchEvent(new CustomEvent('haven:favorites-changed', { detail: { propertyId, isAdded, favorites: favs } }));
    return isAdded;
  }

  // --- INQUIRIES ---
  function getInquiries() {
    return getJSON(KEYS.INQUIRIES, []);
  }

  function addInquiry(inquiryData) {
    const inquiries = getInquiries();
    const newInquiry = {
      id: `inq-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'Pending',
      ...inquiryData
    };
    inquiries.unshift(newInquiry);
    setJSON(KEYS.INQUIRIES, inquiries);
    window.dispatchEvent(new CustomEvent('haven:inquiries-changed', { detail: { inquiry: newInquiry } }));
    return newInquiry;
  }

  function updateInquiryStatus(inquiryId, status) {
    const inquiries = getInquiries();
    const target = inquiries.find(i => i.id === inquiryId);
    if (target) {
      target.status = status;
      setJSON(KEYS.INQUIRIES, inquiries);
      window.dispatchEvent(new CustomEvent('haven:inquiries-changed', { detail: { inquiry: target } }));
    }
  }

  // --- CUSTOM LISTINGS (Seller Form) ---
  function getListings() {
    return getJSON(KEYS.LISTINGS, []);
  }

  function addListing(listingData) {
    const listings = getListings();
    const newListing = {
      id: `prop-custom-${Date.now()}`,
      featured: false,
      rating: 5.0,
      yearBuilt: new Date().getFullYear(),
      latitude: 33.6844 + (Math.random() - 0.5) * 0.05,
      longitude: 73.0479 + (Math.random() - 0.5) * 0.05,
      status: 'Available',
      agentId: 'agent-1',
      images: [
        listingData.image || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"
      ],
      amenities: ["Security System", "Parking", "Modern Kitchen"],
      ...listingData
    };

    listings.unshift(newListing);
    setJSON(KEYS.LISTINGS, listings);
    window.dispatchEvent(new CustomEvent('haven:listings-changed', { detail: { listing: newListing } }));
    return newListing;
  }

  // --- PROPERTY COMPARISON ---
  function getComparison() {
    return getJSON(KEYS.COMPARISON, []);
  }

  function toggleComparison(propertyId) {
    let list = getComparison();
    const idStr = String(propertyId);
    let isAdded = false;

    if (list.includes(idStr)) {
      list = list.filter(id => id !== idStr);
      isAdded = false;
    } else {
      if (list.length >= 3) {
        if (window.HavenUtils) {
          window.HavenUtils.createToast('You can compare a maximum of 3 properties.', 'danger');
        }
        return false;
      }
      list.push(idStr);
      isAdded = true;
    }

    setJSON(KEYS.COMPARISON, list);
    window.dispatchEvent(new CustomEvent('haven:comparison-changed', { detail: { propertyId, isAdded, list } }));
    return isAdded;
  }

  function clearComparison() {
    setJSON(KEYS.COMPARISON, []);
    window.dispatchEvent(new CustomEvent('haven:comparison-changed', { detail: { list: [] } }));
  }

  // --- THEME ---
  function getTheme() {
    return localStorage.getItem(KEYS.THEME) || 'light';
  }

  function setTheme(theme) {
    localStorage.setItem(KEYS.THEME, theme);
    document.documentElement.setAttribute('data-theme', theme);
  }

  // --- USER PROFILE & PREFERENCES ---
  function getUserProfile() {
    return getJSON(KEYS.USER, {
      name: 'Professional Developer',
      email: 'dev@havenproperties.pk',
      phone: '+92 300 123 4567',
      city: 'Islamabad',
      preferredCurrency: 'PKR',
      emailAlerts: true
    });
  }

  function saveUserProfile(profile) {
    setJSON(KEYS.USER, profile);
  }

  return {
    getFavorites,
    isFavorite,
    toggleFavorite,
    getInquiries,
    addInquiry,
    updateInquiryStatus,
    getListings,
    addListing,
    getComparison,
    toggleComparison,
    clearComparison,
    getTheme,
    setTheme,
    getUserProfile,
    saveUserProfile
  };
})();
