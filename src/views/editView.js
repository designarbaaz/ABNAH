import { ARTICLES } from '../data/articles.js';
import { BRANDS } from '../data/brands.js';
import { showToast } from '../components/modals.js';

export function renderEditView(articleId = null, initialCategory = 'All') {
  if (articleId) {
    return renderArticleDetail(articleId);
  }

  const topics = ['All Topics', ...new Set(ARTICLES.map((a) => a.topic))];
  const cats = ['All', 'Culinary', 'Community', 'Culture'];
  const activeCat = cats.includes(initialCategory) ? initialCategory : 'All';
  const initialList = activeCat === 'All' ? ARTICLES : ARTICLES.filter((a) => a.category === activeCat);

  return `
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">Editorial Journal</span>
            <h1 class="section-title">ABNAH Edit</h1>
          </div>
          <p class="section-lead">
            Dispatches on Indian & global culinary movements, hospitality architecture, and the communities gathering around our tables.
          </p>
        </div>

        <div class="filter-bar">
          <div class="pill-group" role="tablist" aria-label="ABNAH Edit categories">
            ${cats
              .map(
                (c) => `<button class="pill ${c === activeCat ? 'is-active' : ''}" type="button" data-edit-cat="${c}">${c}</button>`
              )
              .join('')}
          </div>
          <div style="display:flex;gap:0.65rem;flex-wrap:wrap;">
            <select class="select" id="edit-topic-filter" aria-label="Filter by topic">
              ${topics.map((t) => `<option value="${t}">${t}</option>`).join('')}
            </select>
            <select class="select" id="edit-sort" aria-label="Sort by date">
              <option value="newest">Sort: Latest (Month / Year)</option>
              <option value="oldest">Sort: Oldest First</option>
            </select>
          </div>
        </div>

        <div class="grid-3" id="edit-articles-grid">
          ${renderArticleCards(initialList)}
        </div>
      </div>
    </section>
  `;
}

function renderArticleCards(list) {
  if (!list.length) {
    return `<p style="grid-column:1/-1;color:var(--ink-muted);">No stories match the selected filters.</p>`;
  }
  return list
    .map(
      (a) => `
    <article class="editorial-card">
      <a href="#/abnah-edit/${a.id}" class="editorial-card__media">
        <img src="${a.image}" alt="${a.title}" loading="lazy" />
      </a>
      <div class="editorial-card__body">
        <div class="editorial-card__meta">
          <span>${a.category} · ${a.topic}</span>
          <span>${a.displayDate}</span>
        </div>
        <h3 class="editorial-card__title"><a href="#/abnah-edit/${a.id}">${a.title}</a></h3>
        <p class="editorial-card__excerpt">${a.subtitle}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:0.75rem;border-top:1px solid var(--border-subtle);font-size:0.75rem;color:var(--ink-muted);">
          <span>By ${a.author}</span>
          <a class="link-arrow" href="#/abnah-edit/${a.id}">Read Story →</a>
        </div>
      </div>
    </article>
  `
    )
    .join('');
}

function renderArticleDetail(articleId) {
  const article = ARTICLES.find((a) => a.id === articleId) || ARTICLES[0];
  const relatedBrand = BRANDS.find((b) => b.id === article.featuredBrandId);
  const others = ARTICLES.filter((a) => a.id !== article.id).slice(0, 3);

  return `
    <article class="section">
      <div class="container">
        <div style="margin-bottom:2rem;">
          <a class="link-arrow" href="#/abnah-edit">← Back to ABNAH Edit</a>
        </div>

        <div class="article-prose">
          <span class="eyebrow">${article.category} · ${article.topic}</span>
          <h1 class="section-title" style="font-size:clamp(2.1rem,4vw,3.4rem);margin:0.75rem 0 1rem;">${article.title}</h1>
          <p style="font-size:1.18rem;color:var(--ink-secondary);margin:0 0 1.5rem;">${article.subtitle}</p>

          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;padding-block:1rem;border-block:1px solid var(--border-subtle);margin-bottom:2.25rem;font-size:0.82rem;color:var(--ink-muted);">
            <div><strong style="color:var(--ink-primary);">${article.author}</strong> · ${article.role} · ${article.displayDate} · ${article.readTime}</div>
            <button class="btn btn--sm" type="button" id="share-article-btn">Share Article</button>
          </div>
        </div>

        <div style="max-width:1040px;margin:0 auto 3rem;border:1px solid var(--border-subtle);overflow:hidden;">
          <img src="${article.image}" alt="${article.title}" style="width:100%;max-height:580px;object-fit:cover;" />
        </div>

        <div class="article-prose">
          <blockquote class="pull-quote">“${article.pullQuote}”</blockquote>
          ${article.body.map((para) => `<p>${para}</p>`).join('')}

          ${
            relatedBrand
              ? `
            <div style="margin-top:3rem;padding:1.75rem;background:var(--bg-surface);border:1px solid var(--border-strong);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1.25rem;">
              <div>
                <span class="eyebrow">Featured Brand in This Story</span>
                <h3 style="margin:0.35rem 0 0.25rem;font-size:1.35rem;">${relatedBrand.name}</h3>
                <p style="margin:0;font-size:0.9rem;color:var(--ink-secondary);">${relatedBrand.primaryLocation} · ${relatedBrand.type}</p>
              </div>
              <div style="display:flex;gap:0.65rem;flex-wrap:wrap;">
                <a class="btn btn--sm" href="#/brands/${relatedBrand.id}">Explore ${relatedBrand.name}</a>
                <button class="btn btn--sm btn--primary" type="button" data-book-brand="${relatedBrand.id}">Book a Table</button>
              </div>
            </div>
          `
              : ''
          }
        </div>
      </div>
    </article>

    <section class="section section--grey">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">Continue Reading</span>
            <h2 class="section-title">More From ABNAH Edit</h2>
          </div>
        </div>
        <div class="grid-3">
          ${renderArticleCards(others)}
        </div>
      </div>
    </section>
  `;
}

export function bindEditEvents(initialCategory = 'All') {
  const shareBtn = document.getElementById('share-article-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      navigator.clipboard?.writeText(window.location.href).catch(() => {});
      showToast('Story link copied to clipboard.');
    });
  }

  const grid = document.getElementById('edit-articles-grid');
  if (!grid) return;

  let activeCat = initialCategory || 'All';
  let activeTopic = 'All Topics';
  let sortDir = 'newest';

  const applyFilters = () => {
    const filtered = ARTICLES.filter((a) => {
      const catMatch = activeCat === 'All' || a.category === activeCat;
      const topicMatch = activeTopic === 'All Topics' || a.topic === activeTopic;
      return catMatch && topicMatch;
    }).sort((a, b) => (sortDir === 'newest' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));

    grid.innerHTML = renderArticleCards(filtered);
  };

  document.querySelectorAll('[data-edit-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.editCat;
      document.querySelectorAll('[data-edit-cat]').forEach((b) => b.classList.toggle('is-active', b === btn));
      applyFilters();
    });
  });

  document.getElementById('edit-topic-filter')?.addEventListener('change', (e) => {
    activeTopic = e.target.value;
    applyFilters();
  });

  document.getElementById('edit-sort')?.addEventListener('change', (e) => {
    sortDir = e.target.value;
    applyFilters();
  });
}
