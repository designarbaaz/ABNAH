import { NEWSLETTERS } from '../data/socialForkAndCareers.js';
import { openModal, closeModal, showToast } from '../components/modals.js';

export function renderSocialForkView() {
  const years = ['All Years', ...new Set(NEWSLETTERS.map((n) => n.year))];

  return `
    <section class="section">
      <div class="container">
        <div class="grid-2" style="align-items:start;">
          <div>
            <span class="eyebrow">Social Fork · Newsletter & Dispatch</span>
            <h1 class="section-title" style="margin-bottom:1rem;">Notes From Our Kitchens, Cellars & Listening Rooms.</h1>
            <p style="font-size:1.08rem;color:var(--ink-secondary);max-width:50ch;margin:0 0 1.75rem;">
              Subscribe to ABNAH’s monthly editorial dispatch—featuring seasonal ingredient essays, chef notes, cultural gatherings, and first access to table announcements.
            </p>
            <button class="btn" type="button" id="scroll-to-collection-btn">View Our Newsletter Collection ↓</button>
          </div>

          <div style="background:var(--bg-surface);border:1px solid var(--color-black);padding:clamp(1.5rem,3vw,2.5rem);" id="social-fork-form-box">
            <span class="eyebrow eyebrow-dark">Subscribe</span>
            <h2 style="margin:0.4rem 0 0.5rem;font-size:1.6rem;font-weight:500;">Join Social Fork</h2>
            <p style="color:var(--ink-secondary);font-size:0.9rem;margin:0 0 1.35rem;">One curated dispatch each month. Never cluttered.</p>
            <form id="social-fork-subscribe-form" style="display:grid;gap:0.9rem;">
              <input class="input" type="text" name="name" placeholder="Your Name" required />
              <input class="input" type="email" name="email" placeholder="Email Address" required />
              <button class="btn btn--primary" type="submit">Submit →</button>
            </form>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--grey" id="sf-collection-section">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">Newsletter Archive</span>
            <h2 class="section-title">Newsletters Collection</h2>
          </div>
          <div class="pill-group">
            ${years
              .map((y, idx) => `<button class="pill ${idx === 0 ? 'is-active' : ''}" type="button" data-sf-year="${y}">${y}</button>`)
              .join('')}
          </div>
        </div>

        <div class="grid-2" id="sf-archive-grid">
          ${renderNewsletterCards(NEWSLETTERS)}
        </div>
      </div>
    </section>
  `;
}

function renderNewsletterCards(list) {
  return list
    .map(
      (n) => `
    <article class="editorial-card" style="padding:1.75rem;">
      <div class="editorial-card__meta">
        <span>${n.tag}</span>
        <span>${n.month}</span>
      </div>
      <h3 class="editorial-card__title" style="font-size:1.45rem;">${n.title}</h3>
      <p class="editorial-card__excerpt">${n.summary}</p>
      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:1rem;border-top:1px solid var(--border-subtle);">
        <span style="font-size:0.75rem;color:var(--ink-muted);">${n.highlights.length} Features Included</span>
        <button class="btn btn--sm btn--primary" type="button" data-view-dispatch="${n.id}">View Now →</button>
      </div>
    </article>
  `
    )
    .join('');
}

export function bindSocialForkEvents() {
  document.getElementById('scroll-to-collection-btn')?.addEventListener('click', () => {
    document.getElementById('sf-collection-section')?.scrollIntoView({ behavior: 'smooth' });
  });

  const form = document.getElementById('social-fork-subscribe-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const box = document.getElementById('social-fork-form-box');
    if (box) {
      box.innerHTML = `
        <span class="eyebrow eyebrow-dark">Newsletter Subscription · Thank You</span>
        <h2 style="margin:0.5rem 0 0.65rem;font-size:1.75rem;font-weight:500;">You’re on the list, ${data.get('name')}.</h2>
        <p style="color:var(--ink-secondary);margin:0 0 1.25rem;">
          Thank you for subscribing to <strong>Social Fork</strong>. Your next monthly edition will arrive at <strong>${data.get('email')}</strong>.
        </p>
        <button class="btn btn--sm" type="button" id="sf-reset-form">Add Another Address</button>
      `;
      document.getElementById('sf-reset-form')?.addEventListener('click', () => {
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      });
    }
    showToast('Subscribed to Social Fork.');
  });

  const grid = document.getElementById('sf-archive-grid');
  document.querySelectorAll('[data-sf-year]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const year = btn.dataset.sfYear;
      document.querySelectorAll('[data-sf-year]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const list = year === 'All Years' ? NEWSLETTERS : NEWSLETTERS.filter((n) => n.year === year);
      if (grid) {
        grid.innerHTML = renderNewsletterCards(list);
        bindDispatchModalButtons();
      }
    });
  });

  bindDispatchModalButtons();
}

function bindDispatchModalButtons() {
  document.querySelectorAll('[data-view-dispatch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dispatch = NEWSLETTERS.find((n) => n.id === btn.dataset.viewDispatch);
      if (!dispatch) return;
      openModal(`
        <span class="eyebrow">Social Fork · ${dispatch.tag} · ${dispatch.month}</span>
        <h2 class="section-title" style="font-size:1.85rem;margin-bottom:0.85rem;">${dispatch.title}</h2>
        <div style="background:var(--bg-surface);padding:1.35rem;border-left:2px solid var(--color-black);margin-bottom:1.35rem;">
          <span class="eyebrow" style="margin-bottom:0.4rem;">Editor’s Letter</span>
          <p style="margin:0;color:var(--ink-secondary);line-height:1.65;">${dispatch.editorsLetter}</p>
        </div>
        <h4 style="margin:0 0 0.6rem;font-size:0.75rem;letter-spacing:0.04em;text-transform:uppercase;">In This Dispatch</h4>
        <ul style="margin:0 0 1.5rem;padding-left:1.25rem;display:grid;gap:0.4rem;color:var(--ink-secondary);">
          ${dispatch.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
        <button class="btn btn--primary" type="button" id="close-sf-dispatch">Close</button>
      `);
      document.getElementById('close-sf-dispatch')?.addEventListener('click', closeModal);
    });
  });
}
