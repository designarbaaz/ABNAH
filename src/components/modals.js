import { BRANDS } from '../data/brands.js';

export function showToast(message) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  root.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 3600);
}

export function openModal(html) {
  const root = document.getElementById('modal-root');
  if (!root) return;
  root.innerHTML = `
    <div class="modal-dialog" role="dialog" aria-modal="true">
      <button class="modal-close" type="button" aria-label="Close dialog" data-close-modal>&times;</button>
      ${html}
    </div>
  `;
  root.classList.add('is-open');
  root.setAttribute('aria-hidden', 'false');
  root.querySelector('[data-close-modal]')?.addEventListener('click', closeModal);
  root.addEventListener('click', handleBackdropClick);
}

export function closeModal() {
  const root = document.getElementById('modal-root');
  if (!root) return;
  root.classList.remove('is-open');
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = '';
  root.removeEventListener('click', handleBackdropClick);
}

function handleBackdropClick(e) {
  if (e.target.id === 'modal-root') {
    closeModal();
  }
}

export function openBookingModal(preselectedBrandId = 'hakkasan') {
  const options = BRANDS.map(
    (b) => `<option value="${b.id}" ${b.id === preselectedBrandId ? 'selected' : ''}>${b.name} — ${b.primaryLocation}</option>`
  ).join('');

  const today = new Date().toISOString().split('T')[0];

  openModal(`
    <span class="eyebrow">EatApp Reservation Engine</span>
    <h2 class="section-title" style="font-size:1.9rem;margin-bottom:0.5rem;">Book a Table</h2>
    <p style="color:var(--ink-secondary);margin:0 0 1.5rem;font-size:0.92rem;">
      Select your preferred ABNAH destination. Reservations sync directly via EatApp.
    </p>
    <form id="eatapp-booking-form" style="display:grid;gap:1rem;">
      <div>
        <label style="display:block;font-size:0.72rem;font-weight:500;letter-spacing:0.04em;text-transform:uppercase;margin-bottom:0.35rem;">Restaurant</label>
        <select class="select" name="brandId" style="width:100%;">${options}</select>
      </div>
      <div class="grid-2" style="gap:0.85rem;">
        <div>
          <label style="display:block;font-size:0.72rem;font-weight:500;letter-spacing:0.04em;text-transform:uppercase;margin-bottom:0.35rem;">Date</label>
          <input class="input" type="date" name="date" value="${today}" min="${today}" required style="width:100%;" />
        </div>
        <div>
          <label style="display:block;font-size:0.72rem;font-weight:500;letter-spacing:0.04em;text-transform:uppercase;margin-bottom:0.35rem;">Time</label>
          <select class="select" name="time" style="width:100%;">
            <option>12:30 PM (Lunch)</option>
            <option>1:30 PM (Lunch)</option>
            <option selected>7:30 PM (Dinner)</option>
            <option>8:30 PM (Dinner)</option>
            <option>9:30 PM (Late Seating)</option>
          </select>
        </div>
      </div>
      <div class="grid-2" style="gap:0.85rem;">
        <div>
          <label style="display:block;font-size:0.72rem;font-weight:500;letter-spacing:0.04em;text-transform:uppercase;margin-bottom:0.35rem;">Guests</label>
          <select class="select" name="guests" style="width:100%;">
            <option>2 Guests</option>
            <option>4 Guests</option>
            <option>6 Guests</option>
            <option>8+ Private Dining</option>
          </select>
        </div>
        <div>
          <label style="display:block;font-size:0.72rem;font-weight:500;letter-spacing:0.04em;text-transform:uppercase;margin-bottom:0.35rem;">Guest Name</label>
          <input class="input" type="text" name="guestName" placeholder="Your full name" required style="width:100%;" />
        </div>
      </div>
      <div>
        <label style="display:block;font-size:0.72rem;font-weight:500;letter-spacing:0.04em;text-transform:uppercase;margin-bottom:0.35rem;">Email or Phone</label>
        <input class="input" type="text" name="contact" placeholder="name@domain.com or +91 ..." required style="width:100%;" />
      </div>
      <button class="btn btn--primary" type="submit" style="width:100%;margin-top:0.5rem;">Confirm Table via EatApp →</button>
    </form>
  `);

  document.getElementById('eatapp-booking-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const brand = BRANDS.find((b) => b.id === data.get('brandId'));
    const code = 'ABNAH-' + Math.floor(100000 + Math.random() * 900000);
    openModal(`
      <span class="eyebrow">Table Booking Confirmation</span>
      <h2 class="section-title" style="font-size:1.9rem;margin-bottom:0.6rem;">We look forward to hosting you.</h2>
      <p style="color:var(--ink-secondary);margin:0 0 1.25rem;">
        Your table request at <strong>${brand?.name || 'ABNAH'}</strong> has been confirmed via EatApp.
      </p>
      <div style="background:var(--bg-surface);padding:1.25rem;border:1px solid var(--border-subtle);display:grid;gap:0.45rem;font-size:0.9rem;margin-bottom:1.5rem;">
        <div><strong>Reference:</strong> ${code}</div>
        <div><strong>Venue:</strong> ${brand?.name} (${brand?.primaryLocation})</div>
        <div><strong>Seating:</strong> ${data.get('date')} at ${data.get('time')} · ${data.get('guests')}</div>
        <div><strong>Guest:</strong> ${data.get('guestName')}</div>
      </div>
      <button class="btn btn--primary" type="button" data-close-confirm>Done</button>
    `);
    document.querySelector('[data-close-confirm]')?.addEventListener('click', closeModal);
  });
}

export function openMenuPdfModal(brand) {
  const sectionsHtml = (brand.menuSections || [])
    .map(
      (sec) => `
      <div style="margin-bottom:1.35rem;">
        <h4 style="margin:0 0 0.6rem;font-size:0.78rem;letter-spacing:0.04em;text-transform:uppercase;border-bottom:1px solid var(--border-subtle);padding-bottom:0.35rem;">${sec.title}</h4>
        <ul style="list-style:none;margin:0;padding:0;display:grid;gap:0.4rem;font-size:0.92rem;">
          ${sec.items.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </div>
    `
    )
    .join('');

  openModal(`
    <span class="eyebrow">PDF Menu Preview · ${brand.name}</span>
    <h2 class="section-title" style="font-size:1.85rem;margin-bottom:0.35rem;">${brand.name} — Seasonal Menu</h2>
    <p style="color:var(--ink-muted);font-size:0.85rem;margin:0 0 1.5rem;">${brand.primaryLocation} · All prices exclude applicable taxes</p>
    <div style="background:var(--bg-surface);padding:1.5rem;border:1px solid var(--border-subtle);margin-bottom:1.5rem;">
      ${sectionsHtml}
    </div>
    <div style="display:flex;gap:0.75rem;flex-wrap:wrap;">
      <button class="btn btn--primary" type="button" id="modal-download-pdf">Download Full Menu PDF</button>
      <button class="btn" type="button" id="modal-book-from-menu">Book a Table</button>
    </div>
  `);

  document.getElementById('modal-download-pdf')?.addEventListener('click', () => {
    showToast(`Prepared ${brand.name} Seasonal Menu PDF.`);
  });
  document.getElementById('modal-book-from-menu')?.addEventListener('click', () => {
    openBookingModal(brand.id);
  });
}

export function openApplyJobModal(job) {
  openModal(`
    <span class="eyebrow">Join Us · ${job.brand}</span>
    <h2 class="section-title" style="font-size:1.75rem;margin-bottom:0.35rem;">Apply: ${job.title}</h2>
    <p style="color:var(--ink-muted);font-size:0.85rem;margin:0 0 1.25rem;">${job.location} · ${job.type}</p>
    <form id="job-apply-form" style="display:grid;gap:0.9rem;">
      <input class="input" type="text" name="name" placeholder="Full Name" required />
      <input class="input" type="email" name="email" placeholder="Email Address" required />
      <input class="input" type="tel" name="phone" placeholder="Phone Number" required />
      <div>
        <label style="display:block;font-size:0.72rem;font-weight:500;letter-spacing:0.04em;text-transform:uppercase;margin-bottom:0.35rem;">Portfolio / CV Link or File</label>
        <input class="input" type="file" name="cv" accept=".pdf,.doc,.docx" style="width:100%;" />
      </div>
      <textarea class="input" name="note" rows="3" placeholder="Brief note on your culinary or hospitality journey..."></textarea>
      <button class="btn btn--primary" type="submit">Submit Application →</button>
    </form>
  `);

  document.getElementById('job-apply-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    closeModal();
    showToast(`Application submitted for ${job.title}. Our People team will be in touch.`);
  });
}

export function openEditorialInfoModal(title, eyebrow, paragraphs) {
  openModal(`
    <span class="eyebrow">${eyebrow}</span>
    <h2 class="section-title" style="font-size:1.85rem;margin-bottom:1rem;">${title}</h2>
    ${paragraphs.map((p) => `<p style="color:var(--ink-secondary);line-height:1.65;margin:0 0 1rem;">${p}</p>`).join('')}
  `);
}
