import { MENU_ITEMS, MENU_META } from './menu-data.js';
import { initTiltCards } from './tilt-3d.js';
import {
  applyDocumentLanguage,
  formatLocaleNumber,
  getCategoryLocale,
  getDishLocale,
  getMenuNameLocale,
  getTagLocale,
  t,
  toggleLang,
} from './i18n.js';

const STORAGE_KEY = 'nafis_order_tray_v1';
const RESERVE_KEY = 'nafis_reservations_v1';
const DEMO_WHATSAPP_NUMBER = '989123456789';

const FALLBACK_SVG =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 375">
      <rect width="600" height="375" fill="#111d3b"/>
      <circle cx="300" cy="187" r="95" fill="none" stroke="#dfb658" stroke-opacity="0.45" stroke-width="2"/>
      <text x="300" y="196" text-anchor="middle" fill="#c4cce0" font-family="sans-serif" font-size="22">Nafis Restaurant</text>
    </svg>`
  );

export function formatPrice(amount) {
  return formatLocaleNumber(amount);
}

function formatCount(n) {
  return formatLocaleNumber(n);
}

// ============================================================================
// Order Tray State (shared across all 4 pages via localStorage)
// ============================================================================
function loadTray() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveTray(tray) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tray));
  } catch {
    // ignore storage quota errors
  }
}

let tray = loadTray();

function getTotalCount() {
  return Object.values(tray).reduce((sum, qty) => sum + qty, 0);
}

function getTrayDetails() {
  const rows = [];
  let subtotal = 0;

  for (const [id, qty] of Object.entries(tray)) {
    if (qty <= 0) continue;
    const item = MENU_ITEMS.find((d) => d.id === id);
    if (!item) continue;
    const lineTotal = item.price * qty;
    subtotal += lineTotal;
    rows.push({ item, qty, lineTotal });
  }

  const tax = Math.round(subtotal * 0.09);
  const total = subtotal + tax;
  return { rows, subtotal, tax, total };
}

function buildOrderSummaryText() {
  const { rows, subtotal, tax, total } = getTrayDetails();
  if (rows.length === 0) return '';
  const unit = t('unit.currency');
  const lines = [
    t('invoice.header'),
    '———————————————',
    ...rows.map(({ item, qty, lineTotal }) => {
      const loc = getDishLocale(item);
      return `• ${loc.name} × ${formatCount(qty)} — ${formatPrice(lineTotal)} ${unit}`;
    }),
    '———————————————',
    `${t('invoice.subtotal')}: ${formatPrice(subtotal)} ${unit}`,
    `${t('invoice.tax')}: ${formatPrice(tax)} ${unit}`,
    `${t('invoice.total')}: ${formatPrice(total)} ${unit}`,
    t('invoice.demoNote'),
  ];
  return lines.join('\n');
}

function updateQuantity(id, delta) {
  const current = tray[id] || 0;
  const next = current + delta;
  if (next <= 0) {
    delete tray[id];
  } else {
    tray[id] = next;
  }
  saveTray(tray);
  syncAllUI();

  if (delta > 0 && current === 0) {
    const item = MENU_ITEMS.find((d) => d.id === id);
    if (item) showToast(t('toast.added', { name: getDishLocale(item).name }));
  }
}

function clearTray() {
  tray = {};
  saveTray(tray);
  syncAllUI();
}

// ============================================================================
// Toast Notification
// ============================================================================
let toastTimer;
function showToast(message) {
  let toast = document.getElementById('order-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'order-toast';
    toast.className = 'order-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ============================================================================
// Dish Card Renderer (with Phase-2 data-3d-slot hook)
// ============================================================================
function renderDishCard(item) {
  const qty = tray[item.id] || 0;
  const loc = getDishLocale(item);
  const badgesHtml = item.tags
    .map((tag) => {
      const isHighlight = tag === 'پیشنهاد سرآشپز' || tag === 'پرفروش';
      return `<span class="dish-badge ${isHighlight ? 'highlight' : ''}">${getTagLocale(tag)}</span>`;
    })
    .join('');

  const actionHtml =
    qty > 0
      ? `<div class="qty-control" aria-label="${loc.name}">
           <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="+">+</button>
           <span class="qty-val">${formatCount(qty)}</span>
           <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="-">−</button>
         </div>`
      : `<button type="button" class="btn btn-outline btn-sm" data-action="inc" data-id="${item.id}">${t('card.add')}</button>`;

  return `
    <article class="dish-card" data-dish-id="${item.id}">
      <div class="dish-stage" data-3d-slot="${item.id}">
        <img src="${item.image}" alt="${loc.name}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_SVG}'" />
        <div class="dish-badges">${badgesHtml}</div>
        <button type="button" class="dish-3d-btn" data-open-3d="${item.id}" aria-label="${loc.name}">
          <span>◈</span>
          <span>${t('card.view')}</span>
        </button>
        <span class="dish-prep">${t('card.prep')} ${loc.prepTime}</span>
      </div>
      <div class="dish-body">
        <div class="dish-head">
          <h3 class="dish-title">${loc.name}</h3>
          <span class="dish-cat-label">${loc.category}</span>
        </div>
        <p class="dish-desc">${loc.description}</p>
        <div class="dish-footer">
          <div class="dish-price">
            <span class="price-num">${formatPrice(item.price)}</span>
            <span class="price-unit">${t('unit.currency')}</span>
          </div>
          ${actionHtml}
        </div>
      </div>
    </article>
  `;
}

// ============================================================================
// Order Calculator Drawer UI (with Copy Invoice & WhatsApp Share)
// ============================================================================
function renderDrawer() {
  const badge = document.getElementById('tray-count');
  if (badge) {
    badge.textContent = formatCount(getTotalCount());
  }

  const body = document.getElementById('drawer-items');
  const subtotalEl = document.getElementById('drawer-subtotal');
  const taxEl = document.getElementById('drawer-tax');
  const totalEl = document.getElementById('drawer-total');
  const submitBtn = document.getElementById('drawer-confirm');
  const clearBtn = document.getElementById('drawer-clear');
  const copyBtn = document.getElementById('drawer-copy');
  const waBtn = document.getElementById('drawer-whatsapp');

  if (!body) return;

  const { rows, subtotal, tax, total } = getTrayDetails();
  const unit = t('unit.currency');

  if (rows.length === 0) {
    body.innerHTML = `
      <div class="tray-empty">
        <p>${t('drawer.emptyTitle')}</p>
        <p style="font-size:0.84rem;color:var(--ink-muted)">${t('drawer.emptyDesc')}</p>
      </div>
    `;
    if (submitBtn) submitBtn.disabled = true;
    if (clearBtn) clearBtn.disabled = true;
    if (copyBtn) copyBtn.disabled = true;
    if (waBtn) waBtn.disabled = true;
  } else {
    body.innerHTML = rows
      .map(({ item, qty, lineTotal }) => {
        const loc = getDishLocale(item);
        const menuLabel = getMenuNameLocale(item.menu, MENU_META[item.menu].name);
        return `
        <div class="tray-item">
          <div class="tray-item-info">
            <strong>${loc.name}</strong>
            <div class="tray-item-meta">${menuLabel} — ${formatPrice(lineTotal)} ${unit}</div>
          </div>
          <div class="qty-control">
            <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="+">+</button>
            <span class="qty-val">${formatCount(qty)}</span>
            <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="-">−</button>
          </div>
        </div>
      `;
      })
      .join('');
    if (submitBtn) submitBtn.disabled = false;
    if (clearBtn) clearBtn.disabled = false;
    if (copyBtn) copyBtn.disabled = false;
    if (waBtn) waBtn.disabled = false;
  }

  if (subtotalEl) subtotalEl.textContent = `${formatPrice(subtotal)} ${unit}`;
  if (taxEl) taxEl.textContent = `${formatPrice(tax)} ${unit}`;
  if (totalEl) totalEl.textContent = `${formatPrice(total)} ${unit}`;
}

function setupDrawerEvents() {
  const openBtn = document.getElementById('open-tray');
  const closeBtn = document.getElementById('close-tray');
  const backdrop = document.getElementById('drawer-backdrop');
  const drawer = document.getElementById('order-drawer');
  const clearBtn = document.getElementById('drawer-clear');
  const confirmBtn = document.getElementById('drawer-confirm');
  const copyBtn = document.getElementById('drawer-copy');
  const waBtn = document.getElementById('drawer-whatsapp');

  const open = () => {
    drawer?.classList.add('open');
    backdrop?.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    drawer?.classList.remove('open');
    backdrop?.classList.remove('open');
    document.body.style.overflow = '';
  };

  openBtn?.addEventListener('click', open);
  closeBtn?.addEventListener('click', close);
  backdrop?.addEventListener('click', close);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer?.classList.contains('open')) close();
  });

  clearBtn?.addEventListener('click', () => {
    clearTray();
    showToast(t('toast.cleared'));
  });

  copyBtn?.addEventListener('click', async () => {
    const summary = buildOrderSummaryText();
    if (!summary) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(summary);
      } else {
        const ta = document.createElement('textarea');
        ta.value = summary;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(t('toast.copied'));
    } catch {
      showToast(t('toast.copyFail'));
    }
  });

  waBtn?.addEventListener('click', () => {
    const summary = buildOrderSummaryText();
    if (!summary) return;
    const url = `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(summary)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  confirmBtn?.addEventListener('click', () => {
    const { rows, total } = getTrayDetails();
    if (rows.length === 0) return;
    const code = `NF-${Math.floor(1000 + Math.random() * 9000)}`;
    clearTray();
    close();
    showToast(t('toast.confirmed', { code, total: formatPrice(total) }));
  });
}

// ============================================================================
// Menu Page Controller (iranian / international / fastfood)
// ============================================================================
let activeMenuKey = null;
let activeCategory = 'همه';
let activeTag = '';
let searchQuery = '';

function renderMenuPage() {
  const grid = document.getElementById('menu-grid');
  const countEl = document.getElementById('results-count');
  if (!grid || !activeMenuKey) return;

  const q = searchQuery.trim().toLowerCase();
  const filtered = MENU_ITEMS.filter((item) => {
    if (item.menu !== activeMenuKey) return false;
    if (activeCategory !== 'همه' && item.category !== activeCategory) return false;
    if (activeTag && !item.tags.includes(activeTag)) return false;
    if (q) {
      const loc = getDishLocale(item);
      const hay = `${item.name} ${item.description} ${item.category} ${loc.name} ${loc.description} ${loc.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (countEl) {
    countEl.textContent = `${t('results.prefix')} ${formatCount(filtered.length)} ${t('results.suffix')}`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>${t('empty.title')}</h3>
        <p>${t('empty.desc')}</p>
        <button type="button" class="btn btn-outline btn-sm" id="reset-filters">${t('empty.reset')}</button>
      </div>
    `;
    document.getElementById('reset-filters')?.addEventListener('click', () => {
      activeCategory = 'همه';
      activeTag = '';
      searchQuery = '';
      const searchInput = document.getElementById('menu-search');
      if (searchInput) searchInput.value = '';
      renderCategoryPills();
      syncTagChips();
      renderMenuPage();
    });
    return;
  }

  grid.innerHTML = filtered.map(renderDishCard).join('');
}

function renderCategoryPills() {
  const container = document.getElementById('category-pills');
  if (!container || !activeMenuKey) return;
  const categories = MENU_META[activeMenuKey].categories;
  container.innerHTML = categories
    .map(
      (cat) =>
        `<button type="button" class="filter-pill ${cat === activeCategory ? 'active' : ''}" data-category="${cat}">${getCategoryLocale(cat)}</button>`
    )
    .join('');
}

function syncTagChips() {
  document.querySelectorAll('[data-tag-filter]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tagFilter === activeTag);
  });
}

function initMenuPage(menuKey) {
  activeMenuKey = menuKey;
  renderCategoryPills();
  renderMenuPage();

  document.getElementById('category-pills')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    activeCategory = btn.dataset.category;
    renderCategoryPills();
    renderMenuPage();
  });

  document.getElementById('tag-filters')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tag-filter]');
    if (!btn) return;
    const tag = btn.dataset.tagFilter;
    activeTag = activeTag === tag ? '' : tag;
    syncTagChips();
    renderMenuPage();
  });

  document.getElementById('menu-search')?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderMenuPage();
  });
}

// ============================================================================
// Home Page Controller (Featured Picks + Reservation Form)
// ============================================================================
function renderFeaturedPicks() {
  const grid = document.getElementById('featured-grid');
  if (!grid) return;
  const picks = MENU_ITEMS.filter((item) => item.featured);
  grid.innerHTML = picks.map(renderDishCard).join('');
}

function setupReservationForm() {
  const form = document.getElementById('reservation-form');
  const feedback = document.getElementById('reserve-feedback');
  if (!form || !feedback) return;

  const dateInput = form.querySelector('#res-date');
  if (dateInput && !dateInput.value) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const guests = String(data.get('guests') || '4');
    const date = String(data.get('date') || '');
    const time = String(data.get('time') || '');
    const areaSelect = form.querySelector('#res-area');
    const area = areaSelect?.selectedOptions?.[0]?.textContent || String(data.get('area') || '');

    const record = {
      code: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
      name,
      phone,
      guests,
      date,
      time,
      area,
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem(RESERVE_KEY) || '[]');
      existing.unshift(record);
      localStorage.setItem(RESERVE_KEY, JSON.stringify(existing.slice(0, 10)));
    } catch {
      // ignore
    }

    feedback.innerHTML = t('reserve.feedback', {
      name,
      guests,
      date,
      time,
      area,
      code: record.code,
    });
    feedback.classList.add('visible');
    form.reset();
    if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];
  });
}

// ============================================================================
// Luxury 3D Parallax Depth Hero & Interactive Dish Showcase Modal
// ============================================================================
function attachParallaxLighting(container, imgEl, glareEl, strength = 14) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    const isZoomed = container.classList.contains('is-zoomed');
    const move = isZoomed ? strength * 2.6 : strength;
    const px = (0.5 - rx) * move;
    const py = (0.5 - ry) * move;

    imgEl.style.setProperty('--px', `${px.toFixed(1)}px`);
    imgEl.style.setProperty('--py', `${py.toFixed(1)}px`);
    if (glareEl) {
      glareEl.style.setProperty('--gx', `${(rx * 100).toFixed(1)}%`);
      glareEl.style.setProperty('--gy', `${(ry * 100).toFixed(1)}%`);
    }
  });

  container.addEventListener('mouseleave', () => {
    imgEl.style.setProperty('--px', '0px');
    imgEl.style.setProperty('--py', '0px');
    if (glareEl) {
      glareEl.style.setProperty('--gx', '50%');
      glareEl.style.setProperty('--gy', '40%');
    }
  });
}

let activeHeroDishId = 'ir-koobideh';

function initHero3DShowcase() {
  const slot = document.querySelector('[data-3d-slot="hero-showcase"]');
  if (!slot) return;

  const presets = [
    { id: 'ir-koobideh', label: t('hero.preset.ir') },
    { id: 'int-ribeye', label: t('hero.preset.int') },
    { id: 'ff-truffle-burger', label: t('hero.preset.ff') },
  ];

  const currentDish = MENU_ITEMS.find((d) => d.id === activeHeroDishId) || MENU_ITEMS[0];
  if (!currentDish) return;
  const loc = getDishLocale(currentDish);

  slot.innerHTML = `
    <div class="hero-showcase-media" id="hero-showcase-media">
      <img src="${currentDish.image}" alt="${loc.name}" class="hero-showcase-img" id="hero-showcase-img" />
      <div class="hero-showcase-glare" id="hero-showcase-glare"></div>
    </div>
    <div class="hero-3d-switcher" role="tablist">
      ${presets
        .map(
          (p) =>
            `<button type="button" class="stage-switch-btn ${p.id === currentDish.id ? 'active' : ''}" data-hero-preset="${p.id}">${p.label}</button>`
        )
        .join('')}
    </div>
    <div class="stage-overlay">
      <div class="stage-caption">
        <strong id="hero-3d-title">${loc.name}</strong>
        <span id="hero-3d-price">${formatPrice(currentDish.price)} ${t('hero.ready')}</span>
      </div>
      <button type="button" class="phase-pill" id="hero-open-detail" data-open-3d="${currentDish.id}" style="cursor:pointer">
        ${t('hero.detailBtn')}
      </button>
    </div>
  `;

  const media = document.getElementById('hero-showcase-media');
  const imgEl = document.getElementById('hero-showcase-img');
  const glareEl = document.getElementById('hero-showcase-glare');
  const titleEl = document.getElementById('hero-3d-title');
  const priceEl = document.getElementById('hero-3d-price');
  const detailBtn = document.getElementById('hero-open-detail');

  attachParallaxLighting(media, imgEl, glareEl, 16);

  slot.onclick = (e) => {
    const btn = e.target.closest('[data-hero-preset]');
    if (!btn) return;
    const dish = MENU_ITEMS.find((d) => d.id === btn.dataset.heroPreset);
    if (!dish) return;
    activeHeroDishId = dish.id;
    const dLoc = getDishLocale(dish);

    imgEl.style.opacity = '0.25';
    setTimeout(() => {
      imgEl.src = dish.image;
      imgEl.alt = dLoc.name;
      imgEl.style.opacity = '1';
    }, 120);

    if (titleEl) titleEl.textContent = dLoc.name;
    if (priceEl) priceEl.textContent = `${formatPrice(dish.price)} ${t('hero.ready')}`;
    if (detailBtn) detailBtn.setAttribute('data-open-3d', dish.id);

    slot
      .querySelectorAll('[data-hero-preset]')
      .forEach((b) => b.classList.toggle('active', b === btn));
  };
}

let activeViewerStage = null;
let activeViewerDishId = null;

function ensureViewerModal() {
  let backdrop = document.getElementById('viewer-backdrop');
  if (backdrop) return backdrop;

  backdrop = document.createElement('div');
  backdrop.id = 'viewer-backdrop';
  backdrop.className = 'viewer-backdrop';
  backdrop.innerHTML = `
    <div class="viewer-modal" role="dialog" aria-modal="true" aria-labelledby="viewer-title">
      <div class="viewer-stage-wrap">
        <div class="viewer-photo-stage" id="viewer-photo-stage">
          <img src="" alt="" class="viewer-photo-img" id="viewer-photo-img" />
          <div class="hero-showcase-glare" id="viewer-photo-glare"></div>
        </div>
        <div class="viewer-canvas" id="viewer-canvas" style="display:none"></div>
        <div class="viewer-tools">
          <div class="viewer-tools-group">
            <button type="button" class="stage-switch-btn" id="viewer-zoom-btn"></button>
          </div>
          <span class="phase-pill" id="viewer-mode-pill"></span>
        </div>
      </div>
      <div class="viewer-info">
        <div class="viewer-header">
          <div>
            <div class="viewer-cat" id="viewer-cat"></div>
            <h3 class="viewer-title" id="viewer-title"></h3>
          </div>
          <button type="button" class="icon-btn" id="viewer-close" aria-label="Close">✕</button>
        </div>
        <div class="viewer-tags" id="viewer-tags"></div>
        <p class="viewer-desc" id="viewer-desc"></p>
        <div class="viewer-meta">
          <span id="viewer-prep-label"></span>
          <strong id="viewer-prep"></strong>
        </div>
        <div class="viewer-meta">
          <span id="viewer-tip-label"></span>
          <strong id="viewer-tip-val"></strong>
        </div>
        <div class="viewer-price-box">
          <div class="dish-price">
            <span class="price-num" id="viewer-price"></span>
            <span class="price-unit" id="viewer-unit"></span>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="viewer-add-btn"></button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(backdrop);

  const photoStage = backdrop.querySelector('#viewer-photo-stage');
  const photoImg = backdrop.querySelector('#viewer-photo-img');
  const photoGlare = backdrop.querySelector('#viewer-photo-glare');
  const zoomBtn = backdrop.querySelector('#viewer-zoom-btn');

  attachParallaxLighting(photoStage, photoImg, photoGlare, 18);

  const setZoom = (zoomed) => {
    photoStage.classList.toggle('is-zoomed', zoomed);
    photoImg.style.setProperty('--z', zoomed ? '1.55' : '1.05');
    zoomBtn.classList.toggle('active', zoomed);
    zoomBtn.textContent = zoomed ? t('modal.zoomOut') : t('modal.zoomIn');
  };

  photoStage.addEventListener('click', () => setZoom(!photoStage.classList.contains('is-zoomed')));
  zoomBtn.addEventListener('click', () => setZoom(!photoStage.classList.contains('is-zoomed')));

  const closeViewer = () => {
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
    setZoom(false);
    if (activeViewerStage) {
      activeViewerStage.dispose();
      activeViewerStage = null;
    }
    activeViewerDishId = null;
  };

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeViewer();
  });
  backdrop.querySelector('#viewer-close')?.addEventListener('click', closeViewer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) closeViewer();
  });

  backdrop.querySelector('#viewer-add-btn')?.addEventListener('click', () => {
    if (!activeViewerDishId) return;
    updateQuantity(activeViewerDishId, 1);
  });

  return backdrop;
}

function openDishViewer(dishId) {
  const dish = MENU_ITEMS.find((d) => d.id === dishId);
  if (!dish) return;

  const backdrop = ensureViewerModal();
  activeViewerDishId = dish.id;
  const loc = getDishLocale(dish);
  const menuLabel = getMenuNameLocale(dish.menu, MENU_META[dish.menu].name);

  backdrop.querySelector('#viewer-cat').textContent = `${menuLabel} · ${loc.category}`;
  backdrop.querySelector('#viewer-title').textContent = loc.name;
  backdrop.querySelector('#viewer-desc').textContent = loc.description;
  backdrop.querySelector('#viewer-prep-label').textContent = t('modal.prepLabel');
  backdrop.querySelector('#viewer-prep').textContent = loc.prepTime;
  backdrop.querySelector('#viewer-tip-label').textContent = t('modal.tipLabel');
  backdrop.querySelector('#viewer-tip-val').textContent = t('modal.tipVal');
  backdrop.querySelector('#viewer-price').textContent = formatPrice(dish.price);
  backdrop.querySelector('#viewer-unit').textContent = t('unit.currency');
  backdrop.querySelector('#viewer-add-btn').textContent = t('modal.addBtn');
  backdrop.querySelector('#viewer-tags').innerHTML = dish.tags
    .map((tag) => `<span class="dish-badge highlight">${getTagLocale(tag)}</span>`)
    .join('');

  const photoStage = backdrop.querySelector('#viewer-photo-stage');
  const photoImg = backdrop.querySelector('#viewer-photo-img');
  const canvasWrap = backdrop.querySelector('#viewer-canvas');
  const zoomBtn = backdrop.querySelector('#viewer-zoom-btn');
  const modePill = backdrop.querySelector('#viewer-mode-pill');

  const isZoomed = photoStage.classList.contains('is-zoomed');
  zoomBtn.textContent = isZoomed ? t('modal.zoomOut') : t('modal.zoomIn');

  if (activeViewerStage) {
    activeViewerStage.dispose();
    activeViewerStage = null;
  }
  canvasWrap.innerHTML = '';

  photoImg.src = dish.image;
  photoImg.alt = loc.name;
  photoImg.onerror = () => {
    photoImg.src = FALLBACK_SVG;
  };

  if (dish.model3d) {
    photoStage.style.display = 'none';
    zoomBtn.style.display = 'none';
    canvasWrap.style.display = 'block';
    modePill.textContent = t('modal.mode3d');
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';

    import('./three-scenes.js').then(({ createInteractiveStage, createModelForDish }) => {
      activeViewerStage = createInteractiveStage(canvasWrap, createModelForDish(dish));
    });
  } else {
    canvasWrap.style.display = 'none';
    photoStage.style.display = 'block';
    zoomBtn.style.display = 'inline-flex';
    modePill.textContent = t('modal.modePhoto');
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

// ============================================================================
// Sync & Boot
// ============================================================================
function syncAllUI() {
  applyDocumentLanguage();
  renderDrawer();
  renderFeaturedPicks();
  if (activeMenuKey) {
    renderCategoryPills();
    renderMenuPage();
  }
  initHero3DShowcase();
  if (activeViewerDishId && document.getElementById('viewer-backdrop')?.classList.contains('open')) {
    openDishViewer(activeViewerDishId);
  }
  initTiltCards();
}

function setupMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('main-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
}

function setupLanguageToggle() {
  const btn = document.getElementById('lang-toggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    toggleLang();
    syncAllUI();
  });
}

document.addEventListener('click', (e) => {
  const open3dBtn = e.target.closest('[data-open-3d]');
  if (open3dBtn) {
    e.preventDefault();
    e.stopPropagation();
    const dishId = open3dBtn.getAttribute('data-open-3d');
    if (dishId) openDishViewer(dishId);
    return;
  }

  const btn = e.target.closest('[data-action][data-id]');
  if (!btn) return;
  const { action, id } = btn.dataset;
  if (action === 'inc') updateQuantity(id, 1);
  if (action === 'dec') updateQuantity(id, -1);
});

document.addEventListener('DOMContentLoaded', () => {
  applyDocumentLanguage();
  setupMobileMenu();
  setupLanguageToggle();
  setupDrawerEvents();
  setupReservationForm();

  const pageMenu = document.body.dataset.menuPage;
  if (pageMenu && MENU_META[pageMenu]) {
    initMenuPage(pageMenu);
  }

  syncAllUI();
});
