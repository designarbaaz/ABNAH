import { BRANDS } from '../data/brands.js';
import { CAREERS_DATA } from '../data/socialForkAndCareers.js';
import { openApplyJobModal, showToast } from '../components/modals.js';

export function renderJoinUsView(initialType = 'All') {
  const { philosophy, lifeStories, growthAndLearning, credibility, benefits, openings } = CAREERS_DATA;
  const brandNames = ['All Brands', ...new Set(openings.map((o) => o.brand))];

  return `
    <!-- 1. About ABNAH & Motherhood Philosophy -->
    <section class="section">
      <div class="container">
        <div class="grid-2" style="align-items:center;">
          <div>
            <span class="eyebrow">${philosophy.eyebrow}</span>
            <h1 class="section-title" style="margin-bottom:1.1rem;">${philosophy.title}</h1>
            <p style="font-size:1.08rem;color:var(--ink-secondary);margin:0 0 1.75rem;max-width:52ch;">
              ${philosophy.description}
            </p>
            <a class="btn btn--primary" href="#open-roles-anchor" id="jump-openings-btn">View Current Openings ↓</a>
          </div>
          <div style="border:1px solid var(--border-subtle);overflow:hidden;">
            <img src="./assets/media/life-at-abnah.png" alt="ABNAH team culture" style="width:100%;aspect-ratio:4/3;object-fit:cover;" />
          </div>
        </div>

        <div class="grid-4" style="margin-top:3rem;">
          ${philosophy.pillars
            .map(
              (p) => `
            <div style="background:var(--bg-surface);border:1px solid var(--border-subtle);padding:1.4rem;">
              <span class="eyebrow eyebrow-dark">${p.label}</span>
              <p style="margin:0.65rem 0 0;font-size:0.92rem;color:var(--ink-secondary);">${p.text}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- 2. Our Brands Strip -->
    <section class="section section--grey">
      <div class="container">
        <div class="section-header" style="margin-bottom:2rem;">
          <div>
            <span class="eyebrow">Where You’ll Grow</span>
            <h2 class="section-title">Careers Across 12 Distinct Houses</h2>
          </div>
          <a class="link-arrow" href="#/brands">Explore Every Brand →</a>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">
          ${BRANDS.map((b) => `<a class="pill" href="#/brands/${b.id}">${b.name}</a>`).join('')}
        </div>
      </div>
    </section>

    <!-- 3. Life at ABNAH -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">Life at ABNAH</span>
            <h2 class="section-title">People, Voices & Daily Craft</h2>
          </div>
          <p class="section-lead">Hear from chefs, acoustic directors, and floor leaders shaping our dining rooms every day.</p>
        </div>
        <div class="grid-3">
          ${lifeStories
            .map(
              (s) => `
            <article class="editorial-card">
              <div class="editorial-card__media">
                <img src="${s.image}" alt="${s.name}" loading="lazy" />
              </div>
              <div class="editorial-card__body">
                <div class="editorial-card__meta"><span>${s.role}</span></div>
                <h3 class="editorial-card__title">${s.name}</h3>
                <p class="editorial-card__excerpt" style="margin-bottom:0;">“${s.quote}”</p>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- 4. Career Growth, Credibility & Benefits -->
    <section class="section section--grey">
      <div class="container">
        <div class="grid-4" style="margin-bottom:3.5rem;">
          ${credibility
            .map(
              (c) => `
            <div style="background:var(--color-white);border:1px solid var(--border-subtle);padding:1.65rem;">
              <div style="font-size:2.5rem;font-weight:300;line-height:1;margin-bottom:0.45rem;">${c.metric}</div>
              <div style="font-size:0.78rem;font-weight:500;letter-spacing:0.04em;text-transform:uppercase;color:var(--ink-muted);">${c.label}</div>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="grid-2">
          <div>
            <span class="eyebrow">Career Growth & Learning</span>
            <h2 class="section-title" style="font-size:2rem;margin-bottom:1.25rem;">Structured Mastery & Mobility</h2>
            <div style="display:grid;gap:0.9rem;">
              ${growthAndLearning
                .map(
                  (g) => `
                <div style="background:var(--color-white);border:1px solid var(--border-subtle);padding:1.25rem;">
                  <h3 style="margin:0 0 0.35rem;font-size:1.05rem;font-weight:600;">${g.title}</h3>
                  <p style="margin:0;font-size:0.9rem;color:var(--ink-secondary);">${g.detail}</p>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <div>
            <span class="eyebrow">Benefits & Wellbeing</span>
            <h2 class="section-title" style="font-size:2rem;margin-bottom:1.25rem;">Care Beyond the Shift</h2>
            <div style="background:var(--color-white);border:1px solid var(--border-subtle);padding:1.65rem;">
              <ul style="list-style:none;margin:0;padding:0;display:grid;gap:0.85rem;">
                ${benefits.map((b) => `<li style="padding-bottom:0.65rem;border-bottom:1px solid var(--border-subtle);font-size:0.95rem;">— ${b}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. Current Openings (Filter by Brand, Type: Full-Time / Freelance / Internship) -->
    <section class="section" id="open-roles-anchor">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">Current Openings</span>
            <h2 class="section-title">Open Roles, Freelance & Internships</h2>
          </div>
          <p class="section-lead">Filter opportunities across our kitchens, bars, editorial desk, and corporate offices.</p>
        </div>

        <div class="filter-bar">
          <div class="pill-group" role="tablist">
            ${['All', 'Full-Time', 'Freelance', 'Internship']
              .map(
                (t) =>
                  `<button class="pill ${t === initialType ? 'is-active' : ''}" type="button" data-job-type="${t}">${t}</button>`
              )
              .join('')}
          </div>
          <select class="select" id="job-brand-filter" aria-label="Filter openings by brand">
            ${brandNames.map((bn) => `<option value="${bn}">${bn}</option>`).join('')}
          </select>
        </div>

        <div id="jobs-list-container"></div>
      </div>
    </section>

    <!-- 6. Employer Branding Hub & HR Contact -->
    <section class="section section--grey">
      <div class="container grid-2" style="align-items:start;">
        <div>
          <span class="eyebrow">Employer Branding Hub</span>
          <h2 class="section-title" style="font-size:2rem;margin-bottom:0.85rem;">Connect With Our Culture</h2>
          <p style="color:var(--ink-secondary);margin:0 0 1.35rem;max-width:46ch;">
            Follow behind-the-pass stories, leadership reflections, and culinary residencies across our official channels.
          </p>
          <div style="display:flex;gap:0.65rem;flex-wrap:wrap;">
            <a class="btn btn--sm" href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a class="btn btn--sm" href="#/abnah-edit">ABNAH Edit Stories</a>
            <a class="btn btn--sm" href="#/social-fork">Social Fork Dispatch</a>
          </div>
        </div>

        <div style="background:var(--color-white);border:1px solid var(--border-subtle);padding:1.75rem;">
          <span class="eyebrow">Contact People & Talent</span>
          <h3 style="margin:0.4rem 0 0.75rem;font-size:1.4rem;">Have a General Inquiry?</h3>
          <form id="hr-contact-form" style="display:grid;gap:0.85rem;">
            <input class="input" type="text" name="name" placeholder="Full Name" required />
            <input class="input" type="email" name="email" placeholder="Email Address" required />
            <textarea class="input" name="message" rows="2" placeholder="Role of interest or partnership inquiry..." required></textarea>
            <button class="btn btn--primary btn--sm" type="submit">Contact Talent Desk →</button>
          </form>
        </div>
      </div>
    </section>
  `;
}

export function bindJoinUsEvents(initialType = 'All') {
  document.getElementById('jump-openings-btn')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('open-roles-anchor')?.scrollIntoView({ behavior: 'smooth' });
  });

  const container = document.getElementById('jobs-list-container');
  const brandSelect = document.getElementById('job-brand-filter');
  if (!container) return;

  let activeType = initialType;
  let activeBrand = 'All Brands';

  const renderJobs = () => {
    const filtered = CAREERS_DATA.openings.filter((j) => {
      const typeOk = activeType === 'All' || j.type === activeType;
      const brandOk = activeBrand === 'All Brands' || j.brand === activeBrand;
      return typeOk && brandOk;
    });

    container.innerHTML = filtered.length
      ? filtered
          .map(
            (job) => `
          <article class="job-card" data-job-id="${job.id}">
            <div class="job-card__top">
              <div>
                <span class="eyebrow">${job.brand} · ${job.type} · ${job.department}</span>
                <h3 style="margin:0.3rem 0 0.25rem;font-size:1.25rem;font-weight:600;">${job.title}</h3>
                <div style="font-size:0.85rem;color:var(--ink-muted);">${job.location} — ${job.summary}</div>
              </div>
              <div style="display:flex;gap:0.55rem;flex-wrap:wrap;">
                <button class="btn btn--sm" type="button" data-toggle-jd="${job.id}">View JD</button>
                <button class="btn btn--sm btn--primary" type="button" data-apply-job="${job.id}">Apply Now</button>
              </div>
            </div>
            <div class="job-card__jd">
              <strong style="display:block;font-size:0.75rem;letter-spacing:0.04em;text-transform:uppercase;margin-bottom:0.5rem;">Key Responsibilities</strong>
              <ul style="margin:0;padding-left:1.25rem;display:grid;gap:0.35rem;font-size:0.92rem;color:var(--ink-secondary);">
                ${job.jd.map((line) => `<li>${line}</li>`).join('')}
              </ul>
            </div>
          </article>
        `
          )
          .join('')
      : `<div class="job-card">No open roles match the selected brand and role type.</div>`;

    container.querySelectorAll('[data-toggle-jd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = container.querySelector(`[data-job-id="${btn.dataset.toggleJd}"]`);
        const expanded = card?.classList.toggle('is-expanded');
        btn.textContent = expanded ? 'Hide JD' : 'View JD';
      });
    });

    container.querySelectorAll('[data-apply-job]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const job = CAREERS_DATA.openings.find((j) => j.id === btn.dataset.applyJob);
        if (job) openApplyJobModal(job);
      });
    });
  };

  document.querySelectorAll('[data-job-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeType = btn.dataset.jobType;
      document.querySelectorAll('[data-job-type]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderJobs();
    });
  });

  brandSelect?.addEventListener('change', (e) => {
    activeBrand = e.target.value;
    renderJobs();
  });

  document.getElementById('hr-contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    showToast('Your message has been routed to the ABNAH Talent Desk.');
  });

  renderJobs();
}
