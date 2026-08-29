/**
 * HAVEN Real Estate Marketplace - Account Settings & Seller Listings Controller
 */

window.HavenAccountController = (function () {
  'use strict';

  function init() {
    window.HavenComponents.renderHeader('account');
    window.HavenComponents.renderFooter();

    renderAccountPage();
  }

  function renderAccountPage() {
    const user = window.HavenStorage ? window.HavenStorage.getUserProfile() : {};
    const theme = window.HavenStorage ? window.HavenStorage.getTheme() : 'light';
    const favs = window.HavenStorage ? window.HavenStorage.getFavorites() : [];
    const inqs = window.HavenStorage ? window.HavenStorage.getInquiries() : [];
    const listings = window.HavenStorage ? window.HavenStorage.getListings() : [];

    const container = document.getElementById('account-page-container');
    if (!container) return;

    container.innerHTML = `
      <div style="max-width: 900px; margin-left: auto; margin-right: auto;">
        <div class="section-header">
          <span class="eyebrow">MY HAVEN DASHBOARD</span>
          <h1>Account & Preferences</h1>
        </div>

        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 2rem;">
          <a href="saved.html" style="background-color: var(--bg-surface); border: 1px solid var(--border-color); padding: 1.25rem; border-radius: var(--radius-sm); display: flex; align-items: center; gap: 1rem;">
            <div style="width: 44px; height: 44px; border-radius: 50%; background-color: var(--accent-light); color: var(--accent-color); display: flex; align-items: center; justify-content: center;">
              <i data-lucide="heart"></i>
            </div>
            <div>
              <div style="font-family: var(--font-serif); font-size: 1.5rem; font-weight: 700;">${favs.length}</div>
              <div style="font-size: 0.85rem; color: var(--text-muted);">Saved Homes</div>
            </div>
          </a>

          <a href="inquiries.html" style="background-color: var(--bg-surface); border: 1px solid var(--border-color); padding: 1.25rem; border-radius: var(--radius-sm); display: flex; align-items: center; gap: 1rem;">
            <div style="width: 44px; height: 44px; border-radius: 50%; background-color: var(--accent-light); color: var(--accent-color); display: flex; align-items: center; justify-content: center;">
              <i data-lucide="calendar"></i>
            </div>
            <div>
              <div style="font-family: var(--font-serif); font-size: 1.5rem; font-weight: 700;">${inqs.length}</div>
              <div style="font-size: 0.85rem; color: var(--text-muted);">Viewing Inquiries</div>
            </div>
          </a>

          <div style="background-color: var(--bg-surface); border: 1px solid var(--border-color); padding: 1.25rem; border-radius: var(--radius-sm); display: flex; align-items: center; gap: 1rem;">
            <div style="width: 44px; height: 44px; border-radius: 50%; background-color: var(--accent-light); color: var(--accent-color); display: flex; align-items: center; justify-content: center;">
              <i data-lucide="home"></i>
            </div>
            <div>
              <div style="font-family: var(--font-serif); font-size: 1.5rem; font-weight: 700;">${listings.length}</div>
              <div style="font-size: 0.85rem; color: var(--text-muted);">Seller Listings</div>
            </div>
          </div>
        </div>

        <!-- Profile Settings Form -->
        <div style="background-color: var(--bg-surface); border: 1px solid var(--border-color); border-radius: var(--radius-sm); padding: 2rem; margin-bottom: 2rem;">
          <h3 style="font-size: 1.5rem; margin-bottom: 1.25rem;">Personal Profile</h3>
          
          <form id="account-profile-form" style="display: flex; flex-direction: column; gap: 1.25rem;">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Full Name</label>
                <input type="text" id="acc-name" class="form-input" value="${user.name || ''}" required>
              </div>
              <div class="form-group">
                <label class="form-label">Email Address</label>
                <input type="email" id="acc-email" class="form-input" value="${user.email || ''}" required>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Phone Number</label>
                <input type="tel" id="acc-phone" class="form-input" value="${user.phone || ''}">
              </div>
              <div class="form-group">
                <label class="form-label">Primary Preferred City</label>
                <select id="acc-city" class="form-select">
                  <option value="Islamabad" ${user.city === 'Islamabad' ? 'selected' : ''}>Islamabad</option>
                  <option value="Lahore" ${user.city === 'Lahore' ? 'selected' : ''}>Lahore</option>
                  <option value="Karachi" ${user.city === 'Karachi' ? 'selected' : ''}>Karachi</option>
                  <option value="Rawalpindi" ${user.city === 'Rawalpindi' ? 'selected' : ''}>Rawalpindi</option>
                  <option value="Peshawar" ${user.city === 'Peshawar' ? 'selected' : ''}>Peshawar</option>
                </select>
              </div>
            </div>

            <div style="display: flex; align-items: center; justify-content: space-between; border-top: 1px solid var(--border-light); padding-top: 1rem;">
              <div>
                <strong style="display: block; font-size: 0.95rem;">Dark Mode Theme</strong>
                <span style="font-size: 0.8rem; color: var(--text-muted);">Switch interface color scheme</span>
              </div>
              <button type="button" class="btn btn-outline btn-sm" id="acc-theme-toggle">
                Theme: ${theme.toUpperCase()}
              </button>
            </div>

            <div style="display: flex; justify-content: flex-end; margin-top: 1rem;">
              <button type="submit" class="btn btn-primary">Save Profile Settings</button>
            </div>
          </form>
        </div>

        <!-- Custom Seller Listings Section -->
        <div style="background-color: var(--bg-surface); border: 1px solid var(--border-color); border-radius: var(--radius-sm); padding: 2rem;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.25rem;">
            <h3 style="font-size: 1.5rem;">My Listed Properties</h3>
            <button class="btn btn-secondary btn-sm" id="acc-list-new-btn">+ List New Property</button>
          </div>

          ${listings.length === 0 ? `
            <div style="text-align: center; padding: 2rem 0; color: var(--text-muted); font-size: 0.9rem;">
              You have not listed any custom seller properties yet. Click "+ List New Property" to create one.
            </div>
          ` : `
            <div style="display: flex; flex-direction: column; gap: 1rem;">
              ${listings.map(item => `
                <div style="display: flex; items-center; justify-content: space-between; padding: 1rem; border: 1px solid var(--border-light); border-radius: 4px;">
                  <div>
                    <strong style="display: block; font-size: 1.05rem;">${item.title}</strong>
                    <span style="font-size: 0.85rem; color: var(--text-muted);">${item.location} • ${item.priceDisplay}</span>
                  </div>
                  <a href="property.html?id=${item.id}" class="btn btn-outline btn-sm">View Listing</a>
                </div>
              `).join('')}
            </div>
          `}
        </div>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons({ props: {}, nameAttr: 'data-lucide' });

    // Profile form submit
    document.getElementById('account-profile-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const updated = {
        name: document.getElementById('acc-name').value,
        email: document.getElementById('acc-email').value,
        phone: document.getElementById('acc-phone').value,
        city: document.getElementById('acc-city').value
      };
      if (window.HavenStorage) {
        window.HavenStorage.saveUserProfile(updated);
        window.HavenUtils.createToast('Profile preferences saved successfully!', 'success');
      }
    });

    // Theme toggle in account
    document.getElementById('acc-theme-toggle').addEventListener('click', () => {
      const current = window.HavenStorage.getTheme();
      const next = current === 'dark' ? 'light' : 'dark';
      window.HavenStorage.setTheme(next);
      document.getElementById('acc-theme-toggle').textContent = `Theme: ${next.toUpperCase()}`;
      window.HavenUtils.createToast(`Theme updated to ${next}`, 'info');
    });

    // List new property CTA
    document.getElementById('acc-list-new-btn').addEventListener('click', () => {
      window.HavenComponents.openSellerModal();
    });
  }

  return {
    init
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('account-settings-page')) {
    window.HavenAccountController.init();
  }
});
