import { LOCATIONS } from '../data/locations.js';
import { showToast } from '../components/modals.js';

export function renderLocateUsView(queryBrand = null) {
  const cities = ['All Cities', ...new Set(LOCATIONS.map((l) => l.city))];

  return `
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">Store Locator</span>
            <h1 class="section-title">Locate Us Across India</h1>
          </div>
          <p class="section-lead">
            Find your nearest ABNAH dining room, patisserie, café, or listening bar across Mumbai, Delhi NCR, Bengaluru, Kolkata, and Pune.
          </p>
        </div>

        <div class="filter-bar">
          <div style="display:flex;gap:0.65rem;flex-wrap:wrap;align-items:center;">
            <select class="select" id="locator-city" aria-label="Filter by city">
              ${cities.map((c) => `<option value="${c}">${c}</option>`).join('')}
            </select>
            <input class="input" id="locator-search" type="search" value="${queryBrand ? queryBrand.replace(/-/g, ' ') : ''}" placeholder="Search our restaurants..." aria-label="Search restaurants" />
            <select class="select" id="locator-radius" aria-label="Location radius">
              <option value="all">Radius: Any Distance</option>
              <option value="5">Within 5 km</option>
              <option value="15">Within 15 km</option>
              <option value="30">Within 30 km</option>
            </select>
          </div>
          <button class="btn btn--sm" type="button" id="use-my-location-btn">Use My Location</button>
        </div>

        <div class="locator-grid">
          <div class="map-panel" id="locator-map-panel">
            <div class="map-toolbar">
              <span style="font-size:0.72rem;font-weight:500;letter-spacing:0.04em;text-transform:uppercase;">ABNAH Restaurant Map</span>
              <div style="display:flex;gap:0.35rem;">
                <button class="btn btn--sm" type="button" id="map-zoom-in" aria-label="Zoom in">+</button>
                <button class="btn btn--sm" type="button" id="map-zoom-out" aria-label="Zoom out">−</button>
                <button class="btn btn--sm" type="button" id="map-fullscreen-btn">Full Screen</button>
              </div>
            </div>
            <div class="map-canvas">
              <svg class="map-svg-layer" id="locator-map-svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
                <!-- Stylized Monochrome India Coastline & City Grid -->
                <path d="M 38 10 L 55 15 L 68 28 L 82 40 L 80 54 L 62 66 L 52 88 L 44 92 L 34 76 L 22 65 L 18 46 L 26 24 Z" fill="#FFFFFF" stroke="#000000" stroke-width="0.45" />
                <text x="2.5" y="58" font-size="2.5" font-weight="500" letter-spacing="0.04" fill="#6E6E73">MUMBAI</text>
                <text x="50" y="21" font-size="2.4" font-weight="500" letter-spacing="0.04" fill="#6E6E73">DELHI NCR</text>
                <text x="52" y="83" font-size="2.4" font-weight="500" letter-spacing="0.04" fill="#6E6E73">BENGALURU</text>
                <text x="72" y="42" font-size="2.4" font-weight="500" letter-spacing="0.04" fill="#6E6E73">KOLKATA</text>
                <text x="41" y="68" font-size="2.4" font-weight="500" letter-spacing="0.04" fill="#6E6E73">PUNE</text>
                <g id="map-pins-group"></g>
              </svg>
            </div>
          </div>

          <div class="restaurant-list" id="locator-cards-list"></div>
        </div>
      </div>
    </section>
  `;
}

function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function bindLocateUsEvents(initialBrand = null) {
  const listEl = document.getElementById('locator-cards-list');
  const pinsGroup = document.getElementById('map-pins-group');
  const mapSvg = document.getElementById('locator-map-svg');
  const mapPanel = document.getElementById('locator-map-panel');
  if (!listEl || !pinsGroup || !mapSvg) return;

  let userCoords = null; // { lat, lng }
  let selectedLocId = null;
  let zoom = 1;

  const citySelect = document.getElementById('locator-city');
  const searchInput = document.getElementById('locator-search');
  const radiusSelect = document.getElementById('locator-radius');

  if (initialBrand && searchInput) {
    searchInput.value = initialBrand.replace(/-/g, ' ');
  }

  const render = () => {
    const city = citySelect.value;
    const q = searchInput.value.trim().toLowerCase();
    const maxRadius = radiusSelect.value === 'all' ? null : Number(radiusSelect.value);

    const filtered = LOCATIONS.map((loc) => ({
      ...loc,
      distanceKm: userCoords ? haversineKm(userCoords.lat, userCoords.lng, loc.lat, loc.lng) : null
    })).filter((loc) => {
      const cityOk = city === 'All Cities' || loc.city === city;
      const qOk =
        !q ||
        loc.brandName.toLowerCase().includes(q) ||
        loc.area.toLowerCase().includes(q) ||
        loc.city.toLowerCase().includes(q) ||
        loc.brandId.toLowerCase().includes(q);
      const radiusOk = maxRadius === null || loc.distanceKm === null || loc.distanceKm <= maxRadius;
      return cityOk && qOk && radiusOk;
    });

    pinsGroup.innerHTML = filtered
      .map((loc) => {
        const active = loc.id === selectedLocId;
        const size = active ? 3.8 : 2.6;
        return `
        <g class="map-pin" data-pin-id="${loc.id}">
          <rect x="${loc.mapX - size / 2}" y="${loc.mapY - size / 2}" width="${size}" height="${size}" fill="${active ? '#000' : '#fff'}" stroke="#000" stroke-width="0.55" />
          ${
            active
              ? `<text x="${loc.mapX + 2.8}" y="${loc.mapY + 0.8}" font-size="2.6" font-weight="700" fill="#000">${loc.brandName}</text>`
              : ''
          }
        </g>
      `;
      })
      .join('');

    listEl.innerHTML = filtered.length
      ? filtered
          .map(
            (loc) => `
          <article class="restaurant-card ${loc.id === selectedLocId ? 'is-highlighted' : ''}" data-loc-card="${loc.id}">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.75rem;">
              <div>
                <span class="eyebrow">${loc.city} · ${loc.area}</span>
                <h3 style="margin:0.25rem 0 0.5rem;font-size:1.25rem;font-weight:600;">${loc.brandName}</h3>
              </div>
              ${
                loc.distanceKm !== null
                  ? `<span style="font-size:0.75rem;font-weight:600;background:var(--bg-surface);padding:0.25rem 0.55rem;border:1px solid var(--border-subtle);">${loc.distanceKm.toFixed(1)} km away</span>`
                  : ''
              }
            </div>
            <p style="margin:0 0 0.5rem;font-size:0.9rem;color:var(--ink-secondary);">${loc.address}</p>
            <div style="font-size:0.82rem;color:var(--ink-muted);display:grid;gap:0.25rem;margin-bottom:1rem;">
              <div><strong>Hours:</strong> ${loc.hours}</div>
              <div><strong>Email:</strong> ${loc.email} · <strong>Tel:</strong> ${loc.phone}</div>
            </div>
            <div style="display:flex;gap:0.55rem;flex-wrap:wrap;">
              <a class="btn btn--sm" href="https://maps.google.com/?q=${encodeURIComponent(loc.address)}" target="_blank" rel="noopener noreferrer">Get Direction ↗</a>
              <button class="btn btn--sm btn--primary" type="button" data-book-brand="${loc.brandId}">Book a Table</button>
            </div>
          </article>
        `
          )
          .join('')
      : `<div class="restaurant-card">No ABNAH restaurants match your current filters or radius.</div>`;

    pinsGroup.querySelectorAll('[data-pin-id]').forEach((pin) => {
      pin.addEventListener('click', () => {
        selectedLocId = pin.dataset.pinId;
        render();
        document.querySelector(`[data-loc-card="${selectedLocId}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });

    listEl.querySelectorAll('[data-loc-card]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a,button')) return;
        selectedLocId = card.dataset.locCard;
        render();
      });
    });
  };

  citySelect?.addEventListener('change', render);
  searchInput?.addEventListener('input', render);
  radiusSelect?.addEventListener('change', render);

  document.getElementById('use-my-location-btn')?.addEventListener('click', () => {
    if (!navigator.geolocation) {
      userCoords = { lat: 19.0176, lng: 72.83 };
      showToast('Using Mumbai Central reference coordinates for distance.');
      render();
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        userCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        showToast('Distances updated from your current location.');
        render();
      },
      () => {
        userCoords = { lat: 19.0176, lng: 72.83 };
        showToast('Location permission declined — showing distances from Worli, Mumbai.');
        render();
      }
    );
  });

  document.getElementById('map-zoom-in')?.addEventListener('click', () => {
    zoom = Math.min(2.2, zoom + 0.25);
    mapSvg.style.transform = `scale(${zoom})`;
  });

  document.getElementById('map-zoom-out')?.addEventListener('click', () => {
    zoom = Math.max(1, zoom - 0.25);
    mapSvg.style.transform = `scale(${zoom})`;
  });

  document.getElementById('map-fullscreen-btn')?.addEventListener('click', (e) => {
    mapPanel?.classList.toggle('is-fullscreen');
    e.target.textContent = mapPanel?.classList.contains('is-fullscreen') ? 'Exit Full Screen' : 'Full Screen';
  });

  render();
}
