import { BRANDS } from '../data/brands.js';
import { ARTICLES } from '../data/articles.js';
import { NEWSLETTERS } from '../data/socialForkAndCareers.js';

const HERO_SLIDES = [
  {
    key: 'mission',
    tabLabel: '01',
    title: 'ENRICHING LIVES THROUGH THE POWER OF FOOD',
    ctaText: 'Read Our Story',
    ctaHref: '#/abnah-edit/why-is-ube-so-popular',
    mediaType: 'video',
    mediaSrc: './assets/media/hero-walkthrough.mp4',
    posterSrc: './assets/media/hero-interior.png'
  },
  {
    key: 'edit',
    tabLabel: '02',
    title: 'WHY IS UBE SHAPING MUMBAI’S NEW TABLE?',
    ctaText: 'Read Feature',
    ctaHref: '#/abnah-edit/why-is-ube-so-popular',
    mediaType: 'image',
    mediaSrc: './assets/media/edit-ube.png'
  },
  {
    key: 'announce',
    tabLabel: '03',
    title: 'INTRODUCING NAMI: AN ANALOG LISTENING BAR IN MUMBAI',
    ctaText: 'Discover Nami',
    ctaHref: '#/brands/nami',
    mediaType: 'image',
    mediaSrc: './assets/media/edit-listening-bar.png'
  }
];

const EDIT_PILLARS = [
  {
    category: 'Culinary',
    image: './assets/media/edit-card-culinary.png',
    href: '#/abnah-edit?category=Culinary'
  },
  {
    category: 'Community',
    image: './assets/media/edit-card-community.png',
    href: '#/abnah-edit?category=Community'
  },
  {
    category: 'Culture',
    image: './assets/media/edit-card-culture.png',
    href: '#/abnah-edit?category=Culture'
  }
];

export function renderHomeView() {
  const latestIssue = NEWSLETTERS[0];

  return `
    <!-- 1. Full-Width Framed Video Hero (20px Space Around + Overlaid Headline) -->
    <section class="hero-banner" id="home-hero">
      <div class="hero-banner__frame">
        <div class="hero-banner__media" id="hero-media-slot">
          <video autoplay muted loop playsinline poster="${HERO_SLIDES[0].posterSrc}">
            <source src="${HERO_SLIDES[0].mediaSrc}" type="video/mp4" />
          </video>
        </div>
        <div class="hero-banner__scrim"></div>
        <div class="hero-banner__overlay">
          <h1 class="hero-banner__title" id="hero-title">${HERO_SLIDES[0].title}</h1>
          <div class="hero-banner__actions">
            <a class="hero-banner__cta" id="hero-cta" href="${HERO_SLIDES[0].ctaHref}">${HERO_SLIDES[0].ctaText} →</a>
          </div>
          <div class="hero-banner__dots" role="tablist" aria-label="Featured hero banners">
            ${HERO_SLIDES.map(
              (s, idx) =>
                `<button type="button" class="hero-banner__dot ${idx === 0 ? 'is-active' : ''}" data-hero-slide="${idx}">${s.tabLabel}</button>`
            ).join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- 2. ABNAH Edit — Clean Image-Heavy 3-Column Kinfolk Showcase -->
    <section class="edit-showcase" aria-label="ABNAH Edit Pillars">
      <div class="container">
        <div class="sf-magazine__bar">
          <span class="sf-magazine__label">ABNAH Edit</span>
          <a class="link-arrow" href="#/abnah-edit">View All →</a>
        </div>

        <div class="edit-showcase__grid">
          ${EDIT_PILLARS.map(
            (pillar) => `
            <a class="edit-poster" href="${pillar.href}">
              <img src="${pillar.image}" alt="${pillar.category}" loading="lazy" />
              <div class="edit-poster__scrim"></div>
              <div class="edit-poster__overlay">
                <h2 class="edit-poster__title">${pillar.category}</h2>
                <span class="edit-poster__link">See More</span>
              </div>
            </a>
          `
          ).join('')}
        </div>
      </div>
    </section>

    <!-- 3. Our Brands (All 12 Brands) -->
    <section class="section section--grey">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">Our Portfolio · 12 Brands</span>
            <h2 class="section-title">Distinct Voices, One Philosophy.</h2>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:0.75rem;">
            <p class="section-lead">
              From Michelin-pedigree Cantonese rooms and neighborhood cafés to an analog listening bar in Kala Ghoda.
            </p>
            <a class="link-arrow" href="#/brands">View Full Brand Directory →</a>
          </div>
        </div>

        <div class="brands-grid">
          ${BRANDS.map(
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
          ).join('')}
        </div>
      </div>
    </section>

    <!-- 4. Social Fork (Vogue-Inspired Asymmetric Editorial Dispatch + Progressive Gradient) -->
    <section class="sf-magazine" aria-label="Social Fork Monthly Dispatch">
      <div class="container">
        <div class="sf-magazine__bar">
          <span class="sf-magazine__label">Social Fork</span>
          <a class="link-arrow" href="#/social-fork">View All →</a>
        </div>

        <div class="sf-vogue-grid">
          <!-- Featured Left Poster Card with Progressive Gradient Overlay -->
          <a class="sf-featured-card" href="#/social-fork">
            <img src="./assets/media/hero-interior.png" alt="${latestIssue.title}" loading="lazy" />
            <div class="sf-featured-card__blur"></div>
            <div class="sf-featured-card__gradient"></div>
            <div class="sf-featured-card__overlay">
              <span class="sf-featured-card__kicker">Featured · Social Fork</span>
              <h2 class="sf-featured-card__title">${latestIssue.title}</h2>
              <span class="sf-featured-card__byline">By ABNAH Editorial Desk</span>
              <span class="sf-featured-card__date">${latestIssue.month}</span>
            </div>
          </a>

          <!-- Middle Column: 2 Stacked Editorial Cards -->
          <div class="sf-story-col">
            <a class="sf-story-card" href="#/social-fork">
              <div class="sf-story-card__media">
                <img src="./assets/media/edit-ube.png" alt="${NEWSLETTERS[1].title}" loading="lazy" />
              </div>
              <span class="sf-story-card__kicker">${NEWSLETTERS[1].tag}</span>
              <h3 class="sf-story-card__title">${NEWSLETTERS[1].title}</h3>
              <span class="sf-story-card__byline">By Ananya Sen</span>
              <span class="sf-story-card__date">${NEWSLETTERS[1].month}</span>
            </a>

            <a class="sf-story-card" href="#/social-fork">
              <div class="sf-story-card__media">
                <img src="./assets/media/edit-izakaya.png" alt="${NEWSLETTERS[2].title}" loading="lazy" />
              </div>
              <span class="sf-story-card__kicker">${NEWSLETTERS[2].tag}</span>
              <h3 class="sf-story-card__title">${NEWSLETTERS[2].title}</h3>
              <span class="sf-story-card__byline">By Rohan Kulkarni</span>
              <span class="sf-story-card__date">${NEWSLETTERS[2].month}</span>
            </a>
          </div>

          <!-- Right Column: 2 Stacked Editorial Cards -->
          <div class="sf-story-col">
            <a class="sf-story-card" href="#/abnah-edit/listening-bar-movement-nami">
              <div class="sf-story-card__media sf-story-card__media--tall">
                <img src="./assets/media/edit-listening-bar.png" alt="The Architecture of Silence & Sound: Inside Mumbai’s Listening Bar Shift" loading="lazy" />
              </div>
              <span class="sf-story-card__kicker">Spotlight · Nami</span>
              <h3 class="sf-story-card__title">The Architecture of Silence & Sound: Inside Mumbai’s Listening Bar Shift</h3>
              <span class="sf-story-card__byline">By Meera Kapoor</span>
              <span class="sf-story-card__date">September 24, 2026</span>
            </a>

            <a class="sf-story-card" href="#/social-fork">
              <div class="sf-story-card__media">
                <img src="./assets/media/chef-portrait.png" alt="${NEWSLETTERS[3].title}" loading="lazy" />
              </div>
              <span class="sf-story-card__kicker">${NEWSLETTERS[3].tag}</span>
              <h3 class="sf-story-card__title">${NEWSLETTERS[3].title}</h3>
              <span class="sf-story-card__byline">By Arjun Sengupta</span>
              <span class="sf-story-card__date">${NEWSLETTERS[3].month}</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. Join Us (Prominent Employer Branding Block) -->
    <section class="section section--black">
      <div class="container">
        <div class="grid-2" style="align-items:center;">
          <div>
            <span class="eyebrow" style="color:rgba(255,255,255,0.68);">Join Us · People & Culture</span>
            <h2 class="section-title" style="color:#fff;margin-bottom:1rem;">Build the Future of Indian Hospitality With Us.</h2>
            <p style="color:rgba(255,255,255,0.78);font-size:1.05rem;max-width:52ch;margin:0 0 2rem;">
              Guided by the Aditya Birla Motherhood philosophy, ABNAH brings together chefs, sommeliers, storytellers, and hospitality leaders across 12 iconic brands.
            </p>
            <div style="display:flex;gap:0.75rem;flex-wrap:wrap;margin-bottom:2rem;">
              <a class="btn btn--inverse-solid" href="#/join-us?type=Full-Time">Open Roles</a>
              <a class="btn btn--inverse" href="#/join-us?type=Freelance">Freelance</a>
              <a class="btn btn--inverse" href="#/join-us?type=Internship">Internships</a>
            </div>
            <a class="link-arrow" style="color:#fff;" href="#/join-us">Explore Life at ABNAH →</a>
          </div>
          <div style="border:1px solid rgba(255,255,255,0.22);overflow:hidden;">
            <img src="./assets/media/life-at-abnah.png" alt="ABNAH culinary and hospitality team gathered at pre-service table" style="width:100%;aspect-ratio:4/3;object-fit:cover;" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  `;
}

export function bindHomeEvents() {
  let activeSlide = 0;
  const tabs = document.querySelectorAll('[data-hero-slide]');
  if (!tabs.length) return;

  const setSlide = (index) => {
    activeSlide = index;
    const slide = HERO_SLIDES[index];
    tabs.forEach((t, i) => t.classList.toggle('is-active', i === index));

    const mediaSlot = document.getElementById('hero-media-slot');
    const title = document.getElementById('hero-title');
    const cta = document.getElementById('hero-cta');

    if (!mediaSlot || !title || !cta) return;

    if (slide.mediaType === 'video') {
      mediaSlot.innerHTML = `
        <video autoplay muted loop playsinline poster="${slide.posterSrc}">
          <source src="${slide.mediaSrc}" type="video/mp4" />
        </video>
      `;
    } else {
      mediaSlot.innerHTML = `
        <img src="${slide.mediaSrc}" alt="${slide.title}" />
      `;
    }

    title.textContent = slide.title;
    cta.textContent = `${slide.ctaText} →`;
    cta.setAttribute('href', slide.ctaHref);
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setSlide(Number(tab.dataset.heroSlide));
    });
  });

  const intervalId = setInterval(() => {
    if (!document.getElementById('home-hero')) {
      clearInterval(intervalId);
      return;
    }
    setSlide((activeSlide + 1) % HERO_SLIDES.length);
  }, 9000);
}
