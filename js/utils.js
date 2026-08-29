/**
 * HAVEN Real Estate Marketplace - Utility & Helper Functions
 */

window.HavenUtils = (function () {
  'use strict';

  function formatCurrency(amount, listingType = 'For Sale') {
    if (!amount || isNaN(amount)) return 'PKR 0';

    if (listingType === 'For Rent') {
      const lakh = amount / 100000;
      if (lakh >= 1) {
        return `PKR ${lakh.toFixed(lakh % 1 === 0 ? 0 : 1)} Lakh / mo`;
      }
      return `PKR ${amount.toLocaleString()} / mo`;
    }

    const crore = amount / 10000000;
    if (crore >= 1) {
      return `PKR ${crore.toFixed(crore % 1 === 0 ? 0 : 2)} Crore`;
    }
    
    const lakh = amount / 100000;
    if (lakh >= 1) {
      return `PKR ${lakh.toFixed(lakh % 1 === 0 ? 0 : 1)} Lakh`;
    }

    return `PKR ${amount.toLocaleString()}`;
  }

  function formatNumber(num) {
    if (num === null || num === undefined) return '0';
    return Number(num).toLocaleString();
  }

  function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
  }

  function setQueryParam(param, value) {
    const url = new URL(window.location.href);
    if (value) {
      url.searchParams.set(param, value);
    } else {
      url.searchParams.delete(param);
    }
    window.history.replaceState({}, '', url);
  }

  function escapeHTML(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function debounce(fn, delay = 250) {
    let timeoutId;
    return function (...args) {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  function createToast(message, type = 'info', duration = 3200) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast-item toast-${type}`;
    
    let iconName = 'info';
    if (type === 'success') iconName = 'check-circle';
    if (type === 'danger') iconName = 'alert-circle';

    toast.innerHTML = `
      <div style="display: flex; align-items: center; gap: 0.6rem;">
        <i data-lucide="${iconName}" style="width: 18px; height: 18px; flex-shrink: 0;"></i>
        <span style="font-size: 0.875rem; font-weight: 500;">${escapeHTML(message)}</span>
      </div>
      <button class="toast-close" style="background: none; border: none; cursor: pointer; opacity: 0.6;" onclick="this.parentElement.remove()">
        <i data-lucide="x" style="width: 14px; height: 14px;"></i>
      </button>
    `;

    container.appendChild(toast);
    
    if (window.lucide) {
      window.lucide.createIcons({ props: {}, nameAttr: 'data-lucide' });
    }

    setTimeout(() => toast.classList.add('show'), 10);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  function getAllProperties() {
    const defaultProps = window.HAVEN_PROPERTIES || [];
    const customListings = window.HavenStorage ? window.HavenStorage.getListings() : [];
    return [...customListings, ...defaultProps];
  }

  function getPropertyById(id) {
    const all = getAllProperties();
    return all.find(p => String(p.id) === String(id)) || null;
  }

  function getAgentById(id) {
    const agents = window.HAVEN_AGENTS || [];
    return agents.find(a => String(a.id) === String(id)) || agents[0];
  }

  return {
    formatCurrency,
    formatNumber,
    formatDate,
    getQueryParam,
    setQueryParam,
    escapeHTML,
    debounce,
    createToast,
    getAllProperties,
    getPropertyById,
    getAgentById
  };
})();
