/**
 * HAVEN Real Estate Marketplace - Inquiries Dashboard Controller
 */

window.HavenInquiriesController = (function () {
  'use strict';

  function init() {
    window.HavenComponents.renderHeader('account');
    window.HavenComponents.renderFooter();

    renderInquiries();
  }

  function renderInquiries() {
    const inquiries = window.HavenStorage ? window.HavenStorage.getInquiries() : [];
    const container = document.getElementById('inquiries-list-container');
    if (!container) return;

    if (inquiries.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon"><i data-lucide="calendar"></i></div>
          <h3 class="empty-state-title">No Inquiries Yet</h3>
          <p class="empty-state-text">Find a property worth calling home and schedule your first viewing request.</p>
          <a href="properties.html" class="btn btn-primary">Discover Properties</a>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons({ props: {}, nameAttr: 'data-lucide' });
      return;
    }

    container.innerHTML = `
      <div style="display: flex; flex-direction: column; gap: 1.25rem;">
        ${inquiries.map(inq => {
          let badgeClass = 'badge-gold';
          if (inq.status === 'Confirmed') badgeClass = 'badge-accent';
          if (inq.status === 'Completed') badgeClass = 'badge-outline';
          if (inq.status === 'Cancelled') badgeClass = 'badge-outline';

          return `
            <div style="background-color: var(--bg-surface); border: 1px solid var(--border-color); border-radius: var(--radius-sm); padding: 1.5rem; display: flex; gap: 1.5rem; align-items: center; flex-wrap: wrap;">
              <img src="${inq.propertyImage || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80'}" style="width: 100px; height: 80px; object-fit: cover; border-radius: 4px;">

              <div style="flex: 1; min-width: 220px;">
                <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.35rem;">
                  <span class="badge ${badgeClass}">${inq.status}</span>
                  <span style="font-size: 0.8rem; color: var(--text-muted);">Ref: ${inq.id}</span>
                </div>
                <h4 style="font-family: var(--font-sans); font-size: 1.15rem; font-weight: 700;">${inq.propertyTitle}</h4>
                <div style="font-size: 0.875rem; color: var(--text-muted);">${inq.propertyLocation}</div>
              </div>

              <div style="display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.875rem; min-width: 180px;">
                <div><strong>Requested Date:</strong> ${inq.preferredDate}</div>
                <div><strong>Time Slot:</strong> ${inq.preferredTime}</div>
                <div style="color: var(--text-muted); font-size: 0.8rem;">Agent: ${inq.agentName || 'HAVEN Advisor'}</div>
              </div>

              <div style="display: flex; gap: 0.5rem;">
                <a href="property.html?id=${inq.propertyId}" class="btn btn-outline btn-sm">View Home</a>
                ${inq.status !== 'Cancelled' ? `
                  <button class="btn btn-ghost btn-sm btn-cancel-inquiry" data-inq-id="${inq.id}" style="color: var(--danger-color);">Cancel</button>
                ` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    if (window.lucide) window.lucide.createIcons({ props: {}, nameAttr: 'data-lucide' });

    // Cancel event listeners
    container.querySelectorAll('.btn-cancel-inquiry').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-inq-id');
        if (window.HavenStorage && confirm('Are you sure you want to cancel this viewing request?')) {
          window.HavenStorage.updateInquiryStatus(id, 'Cancelled');
          window.HavenUtils.createToast('Viewing inquiry cancelled', 'info');
          renderInquiries();
        }
      });
    });
  }

  return {
    init,
    refresh: renderInquiries
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('inquiries-dashboard-page')) {
    window.HavenInquiriesController.init();
  }
});
