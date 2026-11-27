import { BRANDS } from './data/brands.js';
import { renderHomeView, bindHomeEvents } from './views/homeView.js';
import { renderEditView, bindEditEvents } from './views/editView.js';
import { renderBrandsView, bindBrandsEvents } from './views/brandsView.js';
import { renderSocialForkView, bindSocialForkEvents } from './views/socialForkView.js';
import { renderLocateUsView, bindLocateUsEvents } from './views/locateUsView.js';
import { renderJoinUsView, bindJoinUsEvents } from './views/joinUsView.js';
import { openBookingModal, openEditorialInfoModal, showToast } from './components/modals.js';

const NAV_ITEMS = [
  { label: 'ABNAH Edit', path: 'abnah-edit' },
  { label: 'Brands', path: 'brands' },
  { label: 'Social Fork', path: 'social-fork' },
  { label: 'Locate Us', path: 'locate-us' },
  { label: 'Join Us', path: 'join-us' }
];

function renderHeader(currentSection) {
  const header = document.getElementById('site-header');
  if (!header) return;

  header.innerHTML = `
    <div class="announcement-bar">
      <span>
        ABNAH launched New listening bar at Mumbai, Bandra Location.
        <a class="announcement-bar__link" href="#/brands/nami">Go Visit.</a>
      </span>
    </div>

    <div class="container header-inner">
      <div class="header-left">
        <button class="nav-drawer-btn" type="button" id="mobile-menu-toggle" aria-label="Toggle navigation menu" aria-expanded="false">
          <span></span>
          <span></span>
        </button>
        <a class="brand-lockup" href="#/home" aria-label="ABNAH Home">
          <img class="brand-logo-img" src="./assets/logos/abnah-mark.png" alt="ABNAH" />
        </a>
      </div>

      <nav class="primary-nav" aria-label="Primary navigation">
        ${NAV_ITEMS.map(
          (item) =>
            `<a class="nav-link ${currentSection === item.path ? 'is-active' : ''}" href="#/${item.path}">${item.label}</a>`
        ).join('')}
      </nav>

      <div class="header-actions">
        <button class="btn btn--primary btn--sm btn--reserve-desktop" type="button" id="header-book-toggle">
          Book a Table
        </button>
        <div class="reserve-dropdown" id="reserve-dropdown" role="menu">
          <div class="reserve-dropdown__head">
            <span class="eyebrow">Select Brand → EatApp</span>
            <button type="button" id="close-reserve-dd" style="background:none;border:none;cursor:pointer;font-size:1rem;" aria-label="Close">×</button>
          </div>
          <div class="reserve-dropdown__list">
            ${BRANDS.map(
              (b) => `<button type="button" class="reserve-dropdown__item" data-book-brand="${b.id}"><span>${b.name}</span><span>↗</span></button>`
            ).join('')}
          </div>
        </div>
      </div>
    </div>

    <div class="mobile-drawer" id="mobile-drawer">
      ${NAV_ITEMS.map(
        (item) =>
          `<a class="nav-link ${currentSection === item.path ? 'is-active' : ''}" style="font-size:1.1rem;" href="#/${item.path}">${item.label}</a>`
      ).join('')}
      <button class="btn btn--primary" type="button" id="mobile-book-btn" style="margin-top:0.5rem;">Book a Table (EatApp)</button>
    </div>
  `;

  const dd = document.getElementById('reserve-dropdown');
  const toggleBtn = document.getElementById('header-book-toggle');
  toggleBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    dd?.classList.toggle('is-open');
  });
  document.getElementById('close-reserve-dd')?.addEventListener('click', () => dd?.classList.remove('is-open'));
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#reserve-dropdown') && !e.target.closest('#header-book-toggle')) {
      dd?.classList.remove('is-open');
    }
  });

  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  mobileToggle?.addEventListener('click', () => {
    const open = mobileDrawer?.classList.toggle('is-open');
    mobileToggle.setAttribute('aria-expanded', String(Boolean(open)));
  });
  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('is-open');
      mobileToggle?.setAttribute('aria-expanded', 'false');
    });
  });
  document.getElementById('mobile-book-btn')?.addEventListener('click', () => {
    mobileDrawer?.classList.remove('is-open');
    openBookingModal('hakkasan');
  });
}

function renderFooter() {
  const footer = document.getElementById('site-footer');
  if (!footer) return;

  const fineDiningIds = ['hakkasan', 'jolies', 'ode', 'waarsa', 'yauatcha', 'flint'];
  const diningBrands = BRANDS.filter((b) => fineDiningIds.includes(b.id));
  const casualBars = BRANDS.filter((b) => !fineDiningIds.includes(b.id));

  footer.innerHTML = `
    <div class="container">
      <!-- Centered Crest with Flanking Hairlines & Tagline -->
      <div class="footer-masthead">
        <div class="footer-masthead__rule">
          <span class="footer-masthead__line"></span>
          <a href="#/home" aria-label="ABNAH Home">
            <img class="footer-masthead__logo" src="./assets/logos/abnah-logo-white.svg" alt="ABNAH" />
          </a>
          <span class="footer-masthead__line"></span>
        </div>
        <p class="footer-masthead__tagline">
          Enriching lives through culinary craft, community, and culture
        </p>
      </div>

      <!-- Architectural Multi-Column Footer Directory -->
      <div class="footer-editorial-grid">
        <!-- Column 1: Large Primary Navigation Stack -->
        <div class="footer-col--lead">
          <h4 class="footer-col__title">Discover ABNAH</h4>
          <ul class="footer-lead-links">
            ${NAV_ITEMS.map((item) => `<li><a href="#/${item.path}">${item.label}</a></li>`).join('')}
          </ul>
        </div>

        <!-- Column 2: Dining & Clubs + Kitchens & Bars -->
        <div class="footer-col-stack">
          <div>
            <h4 class="footer-col__title">Fine Dining &amp; Clubs</h4>
            <ul class="footer-links">
              ${diningBrands.map((b) => `<li><a href="#/brands/${b.id}">${b.name}</a></li>`).join('')}
            </ul>
          </div>
          <div>
            <h4 class="footer-col__title">Kitchens, Cafés &amp; Bars</h4>
            <ul class="footer-links">
              ${casualBars.map((b) => `<li><a href="#/brands/${b.id}">${b.name}</a></li>`).join('')}
            </ul>
          </div>
        </div>

        <!-- Column 3: ABNAH Edit & Social Fork -->
        <div class="footer-col-stack">
          <div>
            <h4 class="footer-col__title">ABNAH Edit</h4>
            <ul class="footer-links">
              <li><a href="#/abnah-edit?category=Culinary">Culinary</a></li>
              <li><a href="#/abnah-edit?category=Community">Community</a></li>
              <li><a href="#/abnah-edit?category=Culture">Culture</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer-col__title">Social Fork</h4>
            <ul class="footer-links">
              <li><a href="#/social-fork">Subscribe</a></li>
              <li><a href="#/social-fork#archive">Newsletter Archive</a></li>
              <li><a href="#/social-fork">Editor’s Letter</a></li>
            </ul>
          </div>
        </div>

        <!-- Column 4: About & Privileges -->
        <div class="footer-col-stack">
          <div>
            <h4 class="footer-col__title">About</h4>
            <ul class="footer-links">
              <li><button type="button" data-info-modal="philosophy">Our Philosophy</button></li>
              <li><button type="button" data-info-modal="founder">Founder Message</button></li>
              <li><a href="#/join-us">Vision &amp; Mission</a></li>
              <li><a href="#/join-us">Core Values</a></li>
              <li><a href="#/join-us">Our Team</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer-col__title">Privileges &amp; Legal</h4>
            <ul class="footer-links">
              <li><button type="button" data-info-modal="loyalty">Loyalty &amp; Rewards</button></li>
              <li><button type="button" data-info-modal="voucher">Gift Voucher</button></li>
              <li><button type="button" data-info-modal="privacy">Privacy Policy</button></li>
              <li><button type="button" data-info-modal="terms">Terms &amp; Conditions</button></li>
            </ul>
          </div>
        </div>

        <!-- Column 5: Join Us & Locate Us -->
        <div class="footer-col-stack">
          <div>
            <h4 class="footer-col__title">Join Us</h4>
            <ul class="footer-links">
              <li><a href="#/join-us?type=Full-Time">Current Openings</a></li>
              <li><a href="#/join-us">Life at ABNAH</a></li>
              <li><a href="#/join-us?type=Internship">Internships</a></li>
              <li><a href="#/join-us?type=Freelance">Freelance</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer-col__title">Locate Us</h4>
            <ul class="footer-links">
              <li><a href="#/locate-us">Store Locator</a></li>
              <li><button type="button" data-info-modal="feedback">Share a Feedback</button></li>
            </ul>
          </div>
        </div>

        <!-- Column 6: Find Us & Newsletter -->
        <div class="footer-col--find">
          <h4 class="footer-col__title">Find Us</h4>
          <p class="footer-find-meta">
            Birla Centurion, Worli,<br />
            Mumbai 400030, India
          </p>
          <p class="footer-find-meta">
            hospitality@abnah.in<br />
            t: +91 22 6137 8000
          </p>
          <button class="btn btn--inverse btn--sm" type="button" data-info-modal="feedback">Contact Us</button>
          <form class="footer-newsletter" id="footer-newsletter-form">
            <input type="email" name="email" placeholder="Social Fork email" required aria-label="Newsletter email" />
            <button type="submit">Join</button>
          </form>
        </div>
      </div>

      <!-- Bottom Utility & Copyright Bar -->
      <div class="footer-legal">
        <div class="footer-legal__links">
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
          <span>·</span>
          <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <span>·</span>
          <button type="button" data-info-modal="loyalty">Loyalty Program T&amp;Cs</button>
        </div>
        <div>© 2026 ABNAH · An Aditya Birla Group Company</div>
      </div>
    </div>
  `;

  document.getElementById('footer-newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    showToast('Thank you for subscribing to Social Fork.');
  });

  const infoMap = {
    philosophy: [
      'Our Motherhood Philosophy',
      'About ABNAH',
      [
        'Guided by the Aditya Birla Group’s Motherhood philosophy, ABNAH creates spaces rooted in genuine care—for our culinary teams, our sourcing partners, and every guest around the table.',
        'Rather than treating hospitality as transactions, we steward enduring brands defined by cultural curiosity and service integrity.'
      ]
    ],
    founder: [
      'Founder & Leadership Message',
      'About ABNAH',
      [
        '“Great dining rooms become cultural memory. Across twelve brands and five cities, our ambition is to build India’s most respected home for hospitality talent and culinary craft.”'
      ]
    ],
    loyalty: [
      'ABNAH Privileges · Loyalty & Rewards',
      'Privileges',
      [
        'Enjoy curated dining recognition, priority reservations via EatApp, and bespoke chef experiences across CinCin, Hakkasan, Nara Thai, Ode, Yauatcha, Supa San, Bay 21, Waarsa, Flint, ingoodco, and Nami.'
      ]
    ],
    voucher: [
      'ABNAH Gift Vouchers',
      'Privileges',
      [
        'Gift an unforgettable evening across ABNAH dining houses. Digital and physical gift vouchers are redeemable across participating Mumbai, Delhi NCR, Bengaluru, Kolkata, and Pune venues.'
      ]
    ],
    privacy: [
      'Privacy Policy',
      'Legal',
      [
        'Aditya Birla New Age Hospitality respects your privacy. Guest reservation, newsletter, and career application details are used strictly to deliver requested dining and recruitment services.'
      ]
    ],
    terms: [
      'Terms & Conditions',
      'Legal',
      [
        'Reservations, loyalty benefits, and digital gift vouchers are subject to respective restaurant seating availability and ABNAH hospitality terms.'
      ]
    ],
    feedback: [
      'Share Your Experience',
      'Guest Relations',
      [
        'Every note from our guests helps sharpen our craft. Reach our central guest relations desk directly at hospitality@abnah.in or +91 22 6137 8000.'
      ]
    ]
  };

  footer.querySelectorAll('[data-info-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const entry = infoMap[btn.dataset.infoModal];
      if (entry) openEditorialInfoModal(entry[0], entry[1], entry[2]);
    });
  });
}

function parseRoute() {
  const rawHash = window.location.hash.replace(/^#\/?/, '');
  const [pathPart, queryPart] = rawHash.split('?');
  const segments = (pathPart || 'home').split('/').filter(Boolean);
  const params = new URLSearchParams(queryPart || '');
  return {
    section: segments[0] || 'home',
    param: segments[1] || null,
    params
  };
}

function renderApp() {
  const { section, param, params } = parseRoute();
  const main = document.getElementById('main-content');
  if (!main) return;

  renderHeader(section);

  switch (section) {
    case 'abnah-edit': {
      const cat = params.get('category') || 'All';
      main.innerHTML = renderEditView(param, cat);
      bindEditEvents(cat);
      break;
    }
    case 'brands':
      main.innerHTML = renderBrandsView(param);
      bindBrandsEvents(param);
      break;
    case 'social-fork':
      main.innerHTML = renderSocialForkView();
      bindSocialForkEvents();
      break;
    case 'locate-us':
      main.innerHTML = renderLocateUsView(params.get('brand'));
      bindLocateUsEvents(params.get('brand'));
      break;
    case 'join-us': {
      const initialType = params.get('type') || 'All';
      main.innerHTML = renderJoinUsView(initialType);
      bindJoinUsEvents(initialType);
      break;
    }
    case 'home':
    default:
      main.innerHTML = renderHomeView();
      bindHomeEvents();
      break;
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
}

// Global delegation for any [data-book-brand] button across all views
document.addEventListener('click', (e) => {
  const bookBtn = e.target.closest('[data-book-brand]');
  if (bookBtn) {
    document.getElementById('reserve-dropdown')?.classList.remove('is-open');
    openBookingModal(bookBtn.dataset.bookBrand);
  }
});

window.addEventListener('hashchange', renderApp);
window.addEventListener('DOMContentLoaded', () => {
  renderFooter();
  renderApp();
});
