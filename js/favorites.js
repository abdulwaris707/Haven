/**
 * HAVEN Real Estate Marketplace - Favorites & Saved Properties Manager
 */

window.HavenFavorites = (function () {
  'use strict';

  function initFavorites() {
    // Global click listener for favorite buttons
    document.addEventListener('click', (e) => {
      const favBtn = e.target.closest('.card-fav-btn');
      if (!favBtn) return;

      e.preventDefault();
      e.stopPropagation();

      const propertyId = favBtn.getAttribute('data-fav-id');
      if (!propertyId || !window.HavenStorage) return;

      const isNowFav = window.HavenStorage.toggleFavorite(propertyId);

      // Update button styling
      favBtn.classList.toggle('active', isNowFav);

      const prop = window.HavenUtils ? window.HavenUtils.getPropertyById(propertyId) : null;
      const propTitle = prop ? prop.title : 'Property';

      if (window.HavenUtils) {
        if (isNowFav) {
          window.HavenUtils.createToast(`Saved "${propTitle}" to your favorites`, 'success');
        } else {
          window.HavenUtils.createToast(`Removed "${propTitle}" from favorites`, 'info');
        }
      }
    });

    // Listen for custom event to update badge counter across tabs/pages
    window.addEventListener('haven:favorites-changed', (e) => {
      const count = e.detail.favorites ? e.detail.favorites.length : 0;
      const countBadge = document.getElementById('header-fav-count');
      if (countBadge) {
        countBadge.textContent = count;
        countBadge.style.display = count > 0 ? 'flex' : 'none';
      }

      // If currently on saved.html, refresh list view!
      if (window.location.pathname.includes('saved.html') && window.HavenSavedController) {
        window.HavenSavedController.refresh();
      }
    });
  }

  return {
    init: initFavorites
  };
})();
