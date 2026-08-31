/**
 * HAVEN — Redesigned Agents Directory & Profile Controller
 * Editorial Identity: 4:5 Rectangular Portraits, Asymmetrical Hero, Specialty Filters & Profile Portfolios
 */

window.HavenAgentsController = (function () {
  'use strict';

  let activeSpecialty = 'all';
  let activeCity = 'all';
  let searchQuery = '';

  function initAgentsDirectory() {
    window.HavenComponents.renderHeader('agents');
    window.HavenComponents.renderFooter();

    bindDirectoryEvents();
    renderDirectory();
  }

  function bindDirectoryEvents() {
    // Specialty category tabs
    document.querySelectorAll('.specialty-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.specialty-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeSpecialty = btn.getAttribute('data-specialty');
        renderDirectory();
      });
    });

    // City filter
    const citySelect = document.getElementById('agent-city-filter');
    if (citySelect) {
      citySelect.addEventListener('change', (e) => {
        activeCity = e.target.value;
        renderDirectory();
      });
    }

    // Search input
    const searchInput = document.getElementById('agent-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderDirectory();
      });
    }
  }

  function renderDirectory() {
    const agents = window.HAVEN_AGENTS || [];
    let list = agents;

    // Filter by Specialty
    if (activeSpecialty !== 'all') {
      list = list.filter(a => 
        (a.specialties && a.specialties.some(s => s.toLowerCase().includes(activeSpecialty.toLowerCase()))) ||
        (a.title && a.title.toLowerCase().includes(activeSpecialty.toLowerCase()))
      );
    }

    // Filter by City
    if (activeCity !== 'all') {
      list = list.filter(a => a.city.toLowerCase() === activeCity.toLowerCase());
    }

    // Filter by Search Query
    if (searchQuery) {
      list = list.filter(a => 
        a.name.toLowerCase().includes(searchQuery) ||
        a.agency.toLowerCase().includes(searchQuery) ||
        a.title.toLowerCase().includes(searchQuery)
      );
    }

    // Render Featured Spotlight (Tariq Mahmood)
    const spotlightContainer = document.getElementById('featured-advisor-container');
    if (spotlightContainer) {
      const topAgent = agents.find(a => a.id === 'agent-1') || agents[0];
      if (topAgent) {
        spotlightContainer.innerHTML = `
          <div class="featured-advisor-spotlight reveal-on-scroll revealed">
            <div class="featured-advisor-portrait">
              <img src="${topAgent.photo}" alt="${topAgent.name}">
            </div>

            <div>
              <span class="eyebrow">FEATURED ADVISOR OF THE MONTH</span>
              <h2 style="font-size: clamp(2.4rem, 4.5vw, 3.8rem); line-height: 1.05; margin-top: 0.25rem; margin-bottom: 0.5rem;">${topAgent.name}</h2>
              <div style="font-size: 0.85rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.14em; color: var(--text-muted); margin-bottom: 1.25rem;">
                ${topAgent.title} • ${topAgent.agency}
              </div>

              <blockquote class="agent-quote-block">
                "HAVEN allows us to represent homes that have authentic architectural soul. We believe in curated spaces, not mass transactions."
              </blockquote>

              <p style="font-size: 1.05rem; line-height: 1.75; color: var(--text-secondary); margin-bottom: 1.75rem;">
                ${topAgent.bio}
              </p>

              <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                <a href="agent.html?id=${topAgent.id}" class="btn btn-primary btn-lg">VIEW PROFILE →</a>
              </div>
            </div>
          </div>
        `;
      }
    }

    // Render Editorial Portrait Grid
    const gridContainer = document.getElementById('agents-grid-container');
    const countHeader = document.getElementById('agents-count-header');

    if (countHeader) {
      countHeader.textContent = `${list.length} ${list.length === 1 ? 'Advisor' : 'Advisors'}`;
    }

    if (!gridContainer) return;

    if (list.length === 0) {
      gridContainer.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1; padding: 3rem 1.5rem; text-align: center;">
          <h3 class="empty-state-title" style="font-family: var(--font-sans); font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;">No Advisors Match Your Criteria</h3>
          <p class="empty-state-text" style="color: var(--text-muted);">Try selecting a different specialty or location filter.</p>
        </div>
      `;
      return;
    }

    gridContainer.innerHTML = list.map((agent) => `
      <article class="agent-editorial-card revealed">
        <a href="agent.html?id=${agent.id}" class="agent-portrait-wrap" aria-label="View profile of ${agent.name}">
          <img src="${agent.photo}" alt="${agent.name}" loading="lazy">
          <div class="agent-portrait-overlay">
            <span style="font-size: 0.82rem; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase;">
              VIEW PROFILE →
            </span>
          </div>
        </a>

        <div class="agent-editorial-info">
          <h3 class="agent-editorial-name">
            <a href="agent.html?id=${agent.id}">${agent.name}</a>
          </h3>
          <div class="agent-editorial-title">${agent.title}</div>
          <div class="agent-editorial-city">${agent.city} • ${agent.propertiesCount} Active Listings</div>
        </div>
      </article>
    `).join('');

    if (window.lucide) window.lucide.createIcons({ props: {}, nameAttr: 'data-lucide' });
  }

  function initAgentProfile() {
    window.HavenComponents.renderHeader('agents');
    window.HavenComponents.renderFooter();

    const id = window.HavenUtils.getQueryParam('id') || 'agent-1';
    const agent = window.HavenUtils.getAgentById(id);

    const container = document.getElementById('agent-profile-container');
    if (!container || !agent) return;

    document.title = `${agent.name} — HAVEN Advisor Profile`;

    const allProps = window.HavenUtils.getAllProperties();
    const agentProps = allProps.filter(p => String(p.agentId) === String(agent.id));

    container.innerHTML = `
      <div class="agent-profile-hero">
        <div class="agent-profile-portrait">
          <img src="${agent.photo}" alt="${agent.name}">
        </div>

        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          <div>
            <span class="eyebrow">LICENSED ADVISOR / ${agent.city.toUpperCase()}</span>
            <h1 style="font-size: clamp(2.8rem, 5.5vw, 4.8rem); margin-top: 0.2rem; margin-bottom: 0.4rem; line-height: 1.05;">${agent.name}</h1>
            <div style="font-size: 1.05rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.1em;">${agent.title} • ${agent.agency}</div>
          </div>

          <blockquote class="agent-quote-block">
            "Helping clients find spaces that feel like home, with complete legal transparency and market clarity."
          </blockquote>

          <p style="font-size: 1.1rem; line-height: 1.85; color: var(--text-secondary); max-width: 680px;">
            ${agent.bio}
          </p>

          <div class="hairline-divider" style="margin: 1.5rem 0;"></div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1.5rem;">
            <div>
              <span class="eyebrow">SPECIALIZATION</span>
              <div style="font-size: 1.05rem; font-weight: 500;">${agent.title}</div>
            </div>
            <div>
              <span class="eyebrow">CAREER EXPERIENCE</span>
              <div style="font-size: 1.05rem; font-weight: 500;">${agent.experienceYears} Years Active</div>
            </div>
          </div>

          <div style="display: flex; gap: 1rem; margin-top: 1.5rem; flex-wrap: wrap;">
            <a href="tel:${agent.phone}" class="btn btn-primary btn-lg" style="flex: 1; min-width: 200px;">CALL ${agent.phone}</a>
            <a href="mailto:${agent.email}?subject=Inquiry%20for%20${encodeURIComponent(agent.name)}" class="btn btn-outline btn-lg" style="flex: 1; min-width: 200px;">EMAIL ADVISOR</a>
          </div>
        </div>
      </div>

      <!-- Testimonial Section -->
      <div style="background-color: var(--bg-surface); border: 1px solid var(--border-color); padding: clamp(2rem, 5vw, 4rem); margin-bottom: clamp(3rem, 5vw, 5rem); text-align: center;">
        <span class="eyebrow">CLIENT VERIFIED TESTIMONIAL</span>
        <blockquote style="font-family: var(--font-sans); font-size: clamp(1.25rem, 2.5vw, 1.6rem); font-weight: 500; max-width: 820px; margin: 1rem auto 1.5rem; line-height: 1.45;">
          "${agent.name.split(' ')[0]} understood exactly what our family needed. The acquisition was executed with complete discretion and structural integrity."
        </blockquote>
        <div style="font-size: 0.85rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em; color: var(--text-muted);">
          — AYESHA R., VERIFIED CLIENT
        </div>
      </div>

      <!-- Agent Properties Section -->
      <div class="section-header">
        <span class="eyebrow">ACTIVE PORTFOLIO</span>
        <h2>${agent.name.split(' ')[0]}'s Listings</h2>
      </div>

      <div class="asymmetrical-properties-grid">
        ${agentProps.length > 0
          ? agentProps.map(p => window.HavenComponents.renderPropertyCard(p)).join('')
          : '<div class="empty-state" style="grid-column: 1/-1; text-align: center; padding: 3rem 1rem;"><p style="color: var(--text-muted);">No active properties currently listed for this advisor.</p></div>'}
      </div>
    `;

    if (window.lucide) window.lucide.createIcons({ props: {}, nameAttr: 'data-lucide' });
  }

  return {
    initDirectory: initAgentsDirectory,
    initProfile: initAgentProfile
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('agents-directory-page')) {
    window.HavenAgentsController.initDirectory();
  }
  if (document.getElementById('agent-profile-page')) {
    window.HavenAgentsController.initProfile();
  }
});
