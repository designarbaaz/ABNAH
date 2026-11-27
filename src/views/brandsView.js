import { BRANDS } from '../data/brands.js';
import { openMenuPdfModal, openBookingModal } from '../components/modals.js';

export function renderBrandsView(brandId = null) {
  if (brandId) {
    return renderBrandDetail(brandId);
  }

  const cities = ['All Cities', ...new Set(BRANDS.flatMap((b) => b.cities))];

  return `
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">ABNAH Brand Portfolio</span>
            <h1 class="section-title">Twelve Houses of Craft.</h1>
          </div>
          <p class="section-lead">
            Explore our portfolio spanning Mumbai, Delhi NCR, Bengaluru, Kolkata, and Pune—including neighborhood cafés, heritage kitchens, and listening rooms.
          </p>
        </div>

        <div class="filter-bar">
          <div class="pill-group" id="brand-city-pills">
            ${cities
              .map((c, idx) => `<button class="pill ${idx === 0 ? 'is-active' : ''}" type="button" data-brand-city="${c}">${c}</button>`)
              .join('')}
          </div>
          <input class="input" id="brand-search-input" type="search" placeholder="Search brands or cuisines..." aria-label="Search brands" />
        </div>

        <div class="brands-grid" id="brands-directory-grid">
          ${renderBrandTiles(BRANDS)}
        </div>
      </div>
    </section>
  `;
}

function renderBrandTiles(list) {
  if (!list.length) {
    return `<div style="grid-column:1/-1;padding:3rem;background:#fff;">No brands match your search.</div>`;
  }
  return list
    .map(
      (brand) => `
    <article class="brand-tile">
      <div>
        <div class="brand-tile__logo-wrap">
          ${
            brand.logoBlack
              ? `<img class="brand-tile__logo" src="${brand.logoBlack}" alt="${brand.name} logo" loading="lazy" />`
              : `<div class="brand-wordmark-badge">${brand.name.toUpperCase()}<span>LISTENING BAR</span></div>`
          }
        </div>
        <div class="brand-tile__meta">${brand.cities.join(' · ')} — ${brand.type}</div>
        <h3 class="brand-tile__title">${brand.name}</h3>
        <p class="brand-tile__desc">${brand.shortDesc}</p>
      </div>
      <div class="brand-tile__actions">
        <a class="btn btn--sm" href="#/brands/${brand.id}">View Details</a>
        <button class="btn btn--sm btn--primary" type="button" data-book-brand="${brand.id}">Book a Table</button>
      </div>
    </article>
  `
    )
    .join('');
}

function renderBrandDetail(brandId) {
  const brand = BRANDS.find((b) => b.id === brandId) || BRANDS[0];

  return `
    <!-- Brand Hero -->
    <section class="hero-editorial" style="min-height:clamp(460px,62vh,640px);">
      <div class="hero-editorial__media-col">
        <div class="hero-editorial__media">
          ${
            brand.heroVideo
              ? `<video autoplay muted loop playsinline poster="${brand.heroImage}"><source src="${brand.heroVideo}" type="video/mp4" /></video>`
              : `<img src="${brand.heroImage}" alt="${brand.name}" />`
          }
        </div>
        <div class="hero-editorial__media-tag">${brand.primaryLocation}</div>
      </div>
      <div class="hero-editorial__content">
        <div>
          <a class="link-arrow" href="#/brands" style="margin-bottom:1.5rem;">← All 12 Brands</a>
          <div style="margin:1.25rem 0;">
            ${
              brand.logoBlack
                ? `<img src="${brand.logoBlack}" alt="${brand.name}" style="max-height:74px;width:auto;" />
                   <h1 style="margin:0.85rem 0 0.35rem;font-size:clamp(1.75rem,3vw,2.5rem);font-weight:300;letter-spacing:-0.02em;">${brand.name}</h1>`
                : `<h1 class="brand-wordmark-badge" style="font-size:1.6rem;margin:0;">${brand.name.toUpperCase()}<span>LISTENING BAR</span></h1>`
            }
          </div>
          <span class="eyebrow eyebrow-dark">${brand.type}</span>
          <p class="hero-editorial__desc" style="margin-top:0.85rem;">${brand.shortDesc}</p>
        </div>
        <div style="font-size:0.82rem;color:var(--ink-muted);border-top:1px solid var(--border-subtle);padding-top:1rem;">
          Available in: <strong style="color:var(--ink-primary);">${brand.cities.join(' · ')}</strong>
          ${brand.isStreamlined ? ' · Streamlined Listening Room Edition' : ''}
        </div>
      </div>
    </section>

    <!-- Sticky CTAs (Book a Table -> EatApp, Order Online -> Zomato, Visit Website) -->
    <div class="sticky-cta-bar">
      <div class="container sticky-cta-bar__inner">
        <div style="font-size:0.82rem;font-weight:500;letter-spacing:0.04em;text-transform:uppercase;">
          ${brand.name} · ${brand.primaryLocation}
        </div>
        <div style="display:flex;gap:0.65rem;flex-wrap:wrap;">
          <button class="btn btn--sm btn--primary" type="button" data-book-brand="${brand.id}">Book a Table (EatApp)</button>
          ${
            brand.zomatoUrl
              ? `<a class="btn btn--sm" href="${brand.zomatoUrl}" target="_blank" rel="noopener noreferrer">Order Online (Zomato) ↗</a>`
              : ''
          }
          <a class="btn btn--sm" href="${brand.website}" target="_blank" rel="noopener noreferrer">Visit Website ↗</a>
        </div>
      </div>
    </div>

    <!-- About Brand & Head Chef -->
    <section class="section">
      <div class="container grid-2" style="align-items:start;">
        <div>
          <span class="eyebrow">About ${brand.name}</span>
          <h2 class="section-title" style="margin-bottom:1.1rem;">Story & Culinary Point of View</h2>
          <p style="font-size:1.08rem;color:var(--ink-secondary);line-height:1.7;margin:0 0 1.5rem;">
            ${brand.overview}
          </p>
          <div style="display:flex;gap:0.75rem;flex-wrap:wrap;">
            <button class="btn" type="button" id="brand-view-menu-btn" data-menu-brand="${brand.id}">View Full Menu (PDF)</button>
            <a class="btn" href="#/locate-us?brand=${brand.id}">Store Locator →</a>
          </div>
        </div>

        <div style="background:var(--bg-surface);border:1px solid var(--border-subtle);padding:1.75rem;display:grid;grid-template-columns:120px 1fr;gap:1.35rem;align-items:center;">
          <img src="${brand.chef.photo}" alt="${brand.chef.name}" style="width:120px;height:145px;object-fit:cover;border:1px solid var(--border-subtle);" />
          <div>
            <span class="eyebrow">Head Chef & Stewardship</span>
            <h3 style="margin:0.35rem 0 0.2rem;font-size:1.3rem;">${brand.chef.name}</h3>
            <div style="font-size:0.8rem;color:var(--ink-muted);margin-bottom:0.75rem;">${brand.chef.role}</div>
            <p style="margin:0;font-size:0.94rem;color:var(--ink-secondary);">“${brand.chef.quote}”</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Signature Dishes -->
    <section class="section section--grey">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">Signature Dishes</span>
            <h2 class="section-title">From the ${brand.name} Table</h2>
          </div>
          <button class="btn btn--sm" type="button" id="brand-view-menu-btn-2" data-menu-brand="${brand.id}">View Full Menu PDF</button>
        </div>
        <div class="grid-3">
          ${brand.dishes
            .map(
              (d) => `
            <article class="editorial-card">
              <div class="editorial-card__media">
                <img src="${d.img}" alt="${d.title}" loading="lazy" />
              </div>
              <div class="editorial-card__body">
                <h3 class="editorial-card__title">${d.title}</h3>
                <p class="editorial-card__excerpt" style="margin-bottom:0;">${d.desc}</p>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- Testimonials & Gallery (Interiors / Food) -->
    <section class="section">
      <div class="container">
        <div class="grid-2" style="align-items:start;">
          <div>
            <span class="eyebrow">Press & Testimonials</span>
            <h2 class="section-title" style="margin-bottom:1.5rem;">Critical Reception</h2>
            <div style="display:grid;gap:1rem;">
              ${brand.testimonials
                .map(
                  (t) => `
                <blockquote style="margin:0;padding:1.35rem;background:var(--bg-surface);border-left:2px solid var(--color-black);">
                  <p style="margin:0 0 0.5rem;font-size:1.05rem;">“${t.quote}”</p>
                  <footer style="font-size:0.75rem;font-weight:500;letter-spacing:0.04em;text-transform:uppercase;color:var(--ink-muted);">— ${t.source}</footer>
                </blockquote>
              `
                )
                .join('')}
            </div>
          </div>

          <div>
            <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:1.25rem;">
              <div>
                <span class="eyebrow">Gallery</span>
                <h2 class="section-title" style="font-size:1.85rem;">Interiors & Food</h2>
              </div>
              <div class="pill-group">
                <button class="pill is-active" type="button" data-gallery-tab="interiors">Interiors</button>
                <button class="pill" type="button" data-gallery-tab="food">Food</button>
              </div>
            </div>
            <div id="brand-gallery-frame" style="border:1px solid var(--border-subtle);overflow:hidden;">
              <img src="${brand.heroImage}" alt="${brand.name} interior" style="width:100%;aspect-ratio:16/10;object-fit:cover;" />
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function bindBrandsEvents(brandId = null) {
  if (brandId) {
    const brand = BRANDS.find((b) => b.id === brandId) || BRANDS[0];
    document.querySelectorAll('[data-menu-brand]').forEach((btn) => {
      btn.addEventListener('click', () => openMenuPdfModal(brand));
    });

    const galleryFrame = document.getElementById('brand-gallery-frame');
    document.querySelectorAll('[data-gallery-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-gallery-tab]').forEach((b) => b.classList.toggle('is-active', b === btn));
        const mode = btn.dataset.galleryTab;
        const imgSrc = mode === 'interiors' ? brand.heroImage : brand.dishes[0]?.img || brand.heroImage;
        if (galleryFrame) {
          galleryFrame.innerHTML = `<img src="${imgSrc}" alt="${brand.name} ${mode}" style="width:100%;aspect-ratio:16/10;object-fit:cover;" />`;
        }
      });
    });
    return;
  }

  const grid = document.getElementById('brands-directory-grid');
  if (!grid) return;

  let activeCity = 'All Cities';
  let query = '';

  const update = () => {
    const filtered = BRANDS.filter((b) => {
      const cityOk = activeCity === 'All Cities' || b.cities.includes(activeCity);
      const q = query.trim().toLowerCase();
      const queryOk = !q || b.name.toLowerCase().includes(q) || b.type.toLowerCase().includes(q) || b.cities.join(' ').toLowerCase().includes(q);
      return cityOk && queryOk;
    });
    grid.innerHTML = renderBrandTiles(filtered);
  };

  document.querySelectorAll('[data-brand-city]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCity = btn.dataset.brandCity;
      document.querySelectorAll('[data-brand-city]').forEach((b) => b.classList.toggle('is-active', b === btn));
      update();
    });
  });

  document.getElementById('brand-search-input')?.addEventListener('input', (e) => {
    query = e.target.value;
    update();
  });
}
