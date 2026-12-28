/**
 * Shadastera Stationary — Storefront Engine (Pure ES6+, Zero External Dependencies)
 *
 * Capabilities:
 * 1. Multi-Row Catalog Engine: Filter by Category, Sub-Category, Brand, Price Range, Wholesale, Stock
 * 2. Instant Sorting & Numbered Pagination (12 / 20 / 40 items per page)
 * 3. Grid View (4 cols) & Compact Row View (Wholesale B2B fast ordering)
 * 4. Inline Quantity Stepper (`- qty +`) directly inside Product Cards once added
 * 5. Automatic Wholesale Price Tier Calculation (Unit price drops at >= wholesale_min and >= 50)
 * 6. Debounced Live Search with Autocomplete Dropdown + "/" Keyboard Shortcut
 * 7. Quick View Modal with Interactive Variant Picker & Tier Pricing Table
 * 8. Digital Printing Price Calculator + File Attachment Name Integration
 * 9. Slide-Over Shopping Cart with Persistent LocalStorage & Formatted WhatsApp Checkout
 * 10. Break-UI Dev Stress-Test Toggle (`?data=worst` or `?breakui=1`)
 */

(function () {
  'use strict';

  const storeConfig = window.ShadasteraStore || {
    whatsappNumber: '081234567890',
    storeName: 'Sadhastera Stationery',
    categories: [],
    products: [],
  };

  const STORAGE_KEYS = {
    CART: 'sadhastera_cart_v1',
    LEGACY_CART: 'shadastera_cart_v2',
    ORDERS: 'sadhastera_orders_v1',
    USER: 'sadhastera_user_v1',
    ACCOUNTS: 'sadhastera_accounts_v1',
    CUSTOM_PRODUCTS: 'sadhastera_custom_products_v1',
    CHECKOUT_DRAFT: 'sadhastera_checkout_draft_v1',
    PREFS: 'sadhastera_prefs_v1',
  };

  function stripDangerousKeys(value) {
    if (Array.isArray(value)) {
      return value.map(stripDangerousKeys);
    }
    if (value && typeof value === 'object') {
      const clean = {};
      Object.keys(value).forEach((key) => {
        if (key === '__proto__' || key === 'constructor' || key === 'prototype') return;
        clean[key] = stripDangerousKeys(value[key]);
      });
      return clean;
    }
    return value;
  }

  function safeJsonParse(raw, fallback) {
    if (typeof raw !== 'string' || !raw.trim()) return fallback;
    try {
      const parsed = JSON.parse(raw);
      return stripDangerousKeys(parsed);
    } catch (e) {
      return fallback;
    }
  }

  function loadJsonStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? safeJsonParse(raw, fallback) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJsonStorage(key, val) {
    try {
      if (val === null || val === undefined) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, JSON.stringify(stripDangerousKeys(val)));
      }
    } catch (e) {
      // Ignore storage quota / privacy mode errors
    }
  }

  function clampInt(val, min, max, fallback) {
    const n = Math.round(Number(val));
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, n));
  }

  function sanitizeCssColor(val, fallback = '#5B4CFF') {
    const s = String(val ?? '').trim();
    if (/^#[0-9a-fA-F]{3,8}$/.test(s)) return s;
    if (/^(rgb|hsl)a?\(\s*\d{1,3}%?\s*(,\s*\d{1,3}(\.\d+)?%?\s*){2,3}\)$/.test(s)) return s;
    return fallback;
  }

  function sanitizeSafeUrl(url) {
    const s = String(url ?? '').trim();
    if (!s) return '';
    if (/^(assets\/|\/(?!\/)|#)/.test(s)) return s;
    try {
      const parsed = new URL(s, window.location.origin);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.href;
      }
    } catch (e) {
      return '';
    }
    return '';
  }

  function isValidIndoPhone(phone) {
    const digits = String(phone ?? '').replace(/[^0-9]/g, '');
    return digits.length >= 9 && digits.length <= 15 && /^(0|62)/.test(digits);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email ?? '').trim());
  }

  function hashClientCredential(identifier, secret) {
    const input = `sadhastera::${String(identifier).trim().toLowerCase()}::${String(secret)}`;
    let h1 = 0x811c9dc5;
    let h2 = 0x9e3779b9;
    for (let i = 0; i < input.length; i++) {
      const ch = input.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 0x01000193) >>> 0;
      h2 = Math.imul(h2 ^ ((ch << 5) - ch), 0x85ebca6b) >>> 0;
    }
    return `${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}`;
  }

  const ALLOWED_SVG_TAGS = new Set([
    'svg', 'g', 'rect', 'circle', 'ellipse', 'line', 'polygon', 'polyline',
    'path', 'defs', 'lineargradient', 'radialgradient', 'stop', 'text', 'tspan', 'title',
  ]);

  function sanitizeSvgMarkup(markup) {
    const raw = String(markup ?? '').trim();
    if (!raw) return '';
    if (typeof DOMParser === 'undefined') {
      return /<script|on\w+\s*=|javascript:|<foreignObject/i.test(raw) ? '' : raw;
    }
    try {
      const doc = new DOMParser().parseFromString(raw, 'text/html');
      const svgEl = doc.body.querySelector('svg');
      if (!svgEl) return '';

      const walkAndClean = (node) => {
        Array.from(node.children).forEach((child) => {
          const tag = child.tagName.toLowerCase();
          if (!ALLOWED_SVG_TAGS.has(tag)) {
            child.remove();
            return;
          }
          Array.from(child.attributes).forEach((attr) => {
            const name = attr.name.toLowerCase();
            const val = attr.value.trim();
            if (name.startsWith('on') || /javascript:|vbscript:|data:text\/html/i.test(val)) {
              child.removeAttribute(attr.name);
            } else if ((name === 'href' || name === 'xlink:href') && !val.startsWith('#')) {
              child.removeAttribute(attr.name);
            }
          });
          walkAndClean(child);
        });
      };

      Array.from(svgEl.attributes).forEach((attr) => {
        const name = attr.name.toLowerCase();
        if (name.startsWith('on') || /javascript:|vbscript:/i.test(attr.value)) {
          svgEl.removeAttribute(attr.name);
        }
      });
      walkAndClean(svgEl);
      return svgEl.outerHTML;
    } catch (e) {
      return '';
    }
  }

  const DEMO_PRODUCTS = (Array.isArray(storeConfig.products) ? storeConfig.products : []).map((p) => {
    const clean = stripDangerousKeys(p);
    clean.svg_markup = sanitizeSvgMarkup(clean.svg_markup || '');
    return clean;
  });

  function sanitizeProductRecord(cp) {
    if (!cp || typeof cp !== 'object') return null;
    const id = clampInt(cp.id, 1, 9999999999999, 0);
    const title = String(cp.title ?? '').trim().slice(0, 180);
    const price = clampInt(cp.price, 500, 100000000, 0);
    if (!id || !title || !price) return null;
    const fallbackSvg = (DEMO_PRODUCTS[0] && DEMO_PRODUCTS[0].svg_markup) || '';
    const safeSvg = sanitizeSvgMarkup(cp.svg_markup || '') || fallbackSvg;
    return {
      id,
      sku: String(cp.sku ?? `ADM-${String(id).slice(-4)}`).trim().slice(0, 48),
      slug: String(cp.slug ?? `produk-${id}`).trim().slice(0, 96),
      title,
      category: String(cp.category ?? 'alat-tulis-pensil').trim(),
      category_label: String(cp.category_label ?? 'Alat Tulis & Pensil').trim().slice(0, 64),
      subcategory: String(cp.subcategory ?? 'Umum').trim().slice(0, 64),
      brand: String(cp.brand ?? 'Sadhastera Stationery').trim().slice(0, 64),
      price,
      wholesale_min: clampInt(cp.wholesale_min, 2, 1000, 12),
      wholesale_price: clampInt(cp.wholesale_price, 100, price, Math.round(price * 0.85)),
      tier_50_price: clampInt(cp.tier_50_price, 100, price, Math.round(price * 0.78)),
      unit: String(cp.unit ?? 'Pcs').trim().slice(0, 32),
      stock: clampInt(cp.stock, 0, 999999, 100),
      sold: clampInt(cp.sold, 0, 999999, 10),
      badge: String(cp.badge ?? 'Baru').trim().slice(0, 32),
      is_printing: Boolean(cp.is_printing || cp.category === 'digital-printing'),
      variants: Array.isArray(cp.variants) && cp.variants.length > 0
        ? cp.variants.slice(0, 6).map((v) => ({
            label: String(v && v.label ? v.label : 'Standar').trim().slice(0, 40),
            color: sanitizeCssColor(v && v.color),
          }))
        : [{ label: 'Standar', color: '#5B4CFF' }],
      specs: Array.isArray(cp.specs)
        ? cp.specs.slice(0, 6).map((s) => String(s ?? '').trim().slice(0, 120))
        : ['Produk Resmi Sadhastera Stationery'],
      description: String(cp.description ?? '').trim().slice(0, 600),
      svg_markup: safeSvg,
    };
  }

  // Load any Admin-added products from localStorage safely
  (function hydrateCustomProducts() {
    const savedCustom = loadJsonStorage(STORAGE_KEYS.CUSTOM_PRODUCTS, []);
    if (!Array.isArray(savedCustom)) return;
    savedCustom.forEach((rawCp) => {
      const cp = sanitizeProductRecord(rawCp);
      if (cp && !DEMO_PRODUCTS.some((p) => Number(p.id) === Number(cp.id))) {
        DEMO_PRODUCTS.unshift(cp);
      }
    });
  })();

  // Worst-case fixture dataset for `break-ui` stress testing (long titles, huge prices, 1-char brand, 0 stock)
  function buildWorstCaseProducts(baseProducts) {
    return baseProducts.map((item, idx) => {
      const clone = JSON.parse(JSON.stringify(item));
      if (idx === 0) {
        clone.title =
          'Pensil Kayu Ujian Standar Komputer Internasional Super Panjang Anti-Patah Edisi Khusus Laboratorium Pendidikan Nasional 2B/HB/4B/6B ( Kemasan Karton Induk Grosir Isi 144 Batang Tanpa Sambungan )';
        clone.brand = 'Faber-Castell-International-Stationery-Manufacturing-GmbH';
        clone.sku = 'ATK-SUPER-LONG-SKU-998877665544';
        clone.price = 14850000;
        clone.wholesale_min = 12;
        clone.wholesale_price = 12450000;
        clone.tier_50_price = 11200000;
        clone.badge = 'Grosir Ekstra Hemat -24%';
      } else if (idx === 1) {
        clone.title = 'X';
        clone.brand = 'K';
        clone.unit = 'Unit';
        clone.stock = 0;
        clone.badge = 'Stok Habis';
      } else if (idx === 2) {
        clone.title =
          'Cetak_Stiker_Vinyl_A3+_Tanpa_Spasi_Sama_Sekali_Untuk_Menguji_Overflow_Wrap_Anywhere_Pada_Kartu_Grid_Dan_Compact_Row_2400DPI_Waterproof.pdf';
        clone.price = 99500;
        clone.wholesale_min = 100;
        clone.wholesale_price = 74500;
      }
      return clone;
    });
  }

  const WORST_PRODUCTS = buildWorstCaseProducts(DEMO_PRODUCTS);

  const FEATURED_PRODUCT_IDS = [101, 102, 104, 201, 204, 301, 402, 501];

  function loadOrdersFromStorage() {
    const raw = loadJsonStorage(STORAGE_KEYS.ORDERS, []);
    if (!Array.isArray(raw)) return [];
    const allowedStatuses = new Set(['Menunggu Konfirmasi', 'Diproses Toko', 'Siap Diambil / Dikirim', 'Selesai']);
    return raw
      .filter((o) => o && typeof o === 'object' && o.code && o.customerName)
      .slice(0, 100)
      .map((o) => ({
        code: String(o.code).slice(0, 32),
        date: String(o.date || '').slice(0, 64),
        customerName: String(o.customerName).slice(0, 120),
        phone: String(o.phone || '').slice(0, 24),
        method: String(o.method || 'Ambil di Toko').slice(0, 120),
        address: String(o.address || '').slice(0, 500),
        items: Array.isArray(o.items)
          ? o.items.slice(0, 50).map((it) => ({
              title: String(it && it.title ? it.title : 'Produk').slice(0, 180),
              qty: clampInt(it && it.qty, 1, 9999, 1),
              unitPrice: clampInt(it && it.unitPrice, 0, 1000000000, 0),
            }))
          : [],
        total: clampInt(o.total, 0, 1000000000, 0),
        status: allowedStatuses.has(o.status) ? o.status : 'Menunggu Konfirmasi',
      }));
  }

  function loadUserFromStorage() {
    const raw = loadJsonStorage(STORAGE_KEYS.USER, null);
    if (!raw || typeof raw !== 'object' || Array.isArray(raw) || !raw.email) return null;
    return {
      name: String(raw.name || 'Pelanggan').trim().slice(0, 80),
      email: String(raw.email).trim().slice(0, 120),
      phone: String(raw.phone || '081234567890').trim().slice(0, 20),
    };
  }

  function loadPrefsFromStorage() {
    const raw = loadJsonStorage(STORAGE_KEYS.PREFS, {});
    const p = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
    return {
      viewMode: p.viewMode === 'compact' ? 'compact' : 'grid',
      perPage: [12, 20, 40].includes(Number(p.perPage)) ? Number(p.perPage) : 20,
      printProduct: p.printProduct ? String(p.printProduct) : '',
      printFinishing: p.printFinishing ? String(p.printFinishing) : '',
      printQty: p.printQty ? clampInt(p.printQty, 1, 100000, 100) : null,
    };
  }

  function loadCartFromStorage() {
    let rawCart = loadJsonStorage(STORAGE_KEYS.CART, null);
    let migratedFromLegacy = false;
    if (!rawCart || typeof rawCart !== 'object' || Array.isArray(rawCart)) {
      const legacy = loadJsonStorage(STORAGE_KEYS.LEGACY_CART, null);
      if (legacy && typeof legacy === 'object' && !Array.isArray(legacy)) {
        rawCart = legacy;
        migratedFromLegacy = true;
      } else {
        return {};
      }
    }

    const cleanCart = {};
    let changed = false;
    Object.keys(rawCart).forEach((key) => {
      const entry = rawCart[key];
      if (!entry || typeof entry !== 'object') {
        changed = true;
        return;
      }
      const idNum = clampInt(entry.productId || key, 1, 9999999999999, 0);
      const prod = DEMO_PRODUCTS.find((p) => Number(p.id) === idNum);
      if (!prod) {
        changed = true;
        return;
      }
      const qty = clampInt(entry.qty, 0, 9999, 0);
      if (qty <= 0) {
        changed = true;
        return;
      }
      const defaultVariant =
        Array.isArray(prod.variants) && prod.variants[0] ? prod.variants[0].label : 'Standar';
      cleanCart[String(prod.id)] = {
        productId: prod.id,
        qty,
        variant: String(entry.variant || defaultVariant).trim().slice(0, 80) || defaultVariant,
        customNote: String(entry.customNote || '').trim().slice(0, 300),
      };
    });

    if (migratedFromLegacy || changed) {
      saveJsonStorage(STORAGE_KEYS.CART, cleanCart);
    }
    return cleanCart;
  }

  function saveCartToStorage() {
    saveJsonStorage(STORAGE_KEYS.CART, state.cart);
  }

  const savedPrefs = loadPrefsFromStorage();

  // Store Reactive State (persisted for both guests and logged-in customers)
  const state = {
    activePage: 'home', // 'home' | 'produk' | 'checkout' | 'akun'
    accountTab: 'profile', // 'profile' | 'orders' | 'admin'
    featuredCategory: 'all',
    datasetMode: 'demo', // 'demo' | 'worst' | 'empty' | 'one'
    category: 'all',
    subcategory: 'all',
    brands: new Set(),
    minPrice: null,
    maxPrice: null,
    wholesaleOnly: false,
    readyStockOnly: true,
    searchQuery: '',
    sortBy: 'popular',
    perPage: savedPrefs.perPage,
    currentPage: 1,
    viewMode: savedPrefs.viewMode, // 'grid' | 'compact'
    cart: loadCartFromStorage(), // { [productId]: { productId, qty, variant, customNote } }
    orders: loadOrdersFromStorage(),
    user: loadUserFromStorage(),
    modalProductId: null,
    modalSelectedVariant: 0,
    modalQty: 1,
    uploadedDesignFileName: '',
  };

  function formatRupiah(num) {
    const n = Math.round(Number(num) || 0);
    return 'Rp' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function getActiveProductPool() {
    if (state.datasetMode === 'worst') return WORST_PRODUCTS;
    if (state.datasetMode === 'empty') return [];
    if (state.datasetMode === 'one') return DEMO_PRODUCTS.slice(0, 1);
    return DEMO_PRODUCTS;
  }

  function findProductById(id) {
    const numId = Number(id);
    return (
      getActiveProductPool().find((p) => Number(p.id) === numId) ||
      DEMO_PRODUCTS.find((p) => Number(p.id) === numId) ||
      null
    );
  }

  /**
   * Calculates unit price based on quantity & automatic wholesale tiers
   */
  function getEffectiveUnitPrice(product, qty) {
    const q = Number(qty) || 1;
    if (product.tier_50_price && q >= 50) {
      return Number(product.tier_50_price);
    }
    if (product.wholesale_price && q >= Number(product.wholesale_min || 12)) {
      return Number(product.wholesale_price);
    }
    return Number(product.price);
  }

  /**
   * Filter & Sort Engine
   */
  function getFilteredProducts() {
    const pool = getActiveProductPool();
    const q = state.searchQuery.trim().toLowerCase();

    const filtered = pool.filter((p) => {
      if (state.category !== 'all' && p.category !== state.category) {
        return false;
      }
      if (state.subcategory !== 'all' && p.subcategory !== state.subcategory) {
        return false;
      }
      if (state.brands.size > 0 && !state.brands.has(p.brand)) {
        return false;
      }
      if (state.minPrice !== null && Number(p.price) < state.minPrice) {
        return false;
      }
      if (state.maxPrice !== null && Number(p.price) > state.maxPrice) {
        return false;
      }
      if (state.wholesaleOnly && (!p.wholesale_price || p.wholesale_price >= p.price)) {
        return false;
      }
      if (state.readyStockOnly && Number(p.stock) <= 0) {
        return false;
      }
      if (q) {
        const hay = `${p.title} ${p.brand} ${p.sku} ${p.subcategory} ${p.category_label}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (state.sortBy === 'price-asc') return a.price - b.price;
      if (state.sortBy === 'price-desc') return b.price - a.price;
      if (state.sortBy === 'discount') {
        const discA = (a.price - a.wholesale_price) / a.price;
        const discB = (b.price - b.wholesale_price) / b.price;
        return discB - discA;
      }
      if (state.sortBy === 'newest') return b.id - a.id;
      return (b.sold || 0) - (a.sold || 0);
    });

    return filtered;
  }

  /**
   * Renders the Subcategory `<select>` options based on current Category
   */
  function updateSubcategoryOptions() {
    const select = document.getElementById('shdSubcategorySelect');
    if (!select) return;

    const pool = getActiveProductPool();
    const subcats = new Set();
    pool.forEach((p) => {
      if (state.category === 'all' || p.category === state.category) {
        if (p.subcategory) subcats.add(p.subcategory);
      }
    });

    let html = '<option value="all">Semua Sub-Kategori</option>';
    Array.from(subcats).forEach((sub) => {
      const sel = state.subcategory === sub ? ' selected' : '';
      html += `<option value="${escapeHtml(sub)}"${sel}>${escapeHtml(sub)}</option>`;
    });
    select.innerHTML = html;
  }

  /**
   * SPA Sub-Page Navigation (`home` | `produk` | `checkout` | `akun`)
   */
  function navigateToPage(pageName, options) {
    const opts = options || {};
    const homeEl = document.getElementById('shdPageHome');
    const prodEl = document.getElementById('shdPageProducts');
    const chkEl = document.getElementById('shdPageCheckout');
    const accEl = document.getElementById('shdPageAccount');
    const allowed = ['home', 'produk', 'checkout', 'akun'];
    const targetPage = allowed.includes(pageName) ? pageName : 'home';

    state.activePage = targetPage;

    if (homeEl) homeEl.classList.toggle('is-hidden', targetPage !== 'home');
    if (prodEl) prodEl.classList.toggle('is-hidden', targetPage !== 'produk');
    if (chkEl) chkEl.classList.toggle('is-hidden', targetPage !== 'checkout');
    if (accEl) accEl.classList.toggle('is-hidden', targetPage !== 'akun');

    document.querySelectorAll('[data-nav-page]').forEach((el) => {
      const p = el.getAttribute('data-nav-page');
      el.classList.toggle('is-active', p === targetPage);
    });

    if (targetPage === 'produk') {
      document.title = 'Belanja Produk ATK & Percetakan — Sadhastera Stationery';
      if (!opts.skipHash && window.location.hash !== '#/produk') history.pushState(null, '', '#/produk');
      renderCatalog();
    } else if (targetPage === 'checkout') {
      document.title = 'Checkout Pesanan — Sadhastera Stationery';
      if (!opts.skipHash && window.location.hash !== '#/checkout') history.pushState(null, '', '#/checkout');
      renderCheckoutPage();
    } else if (targetPage === 'akun') {
      document.title = 'Akun & Manajemen Toko — Sadhastera Stationery';
      if (!opts.skipHash && window.location.hash !== '#/akun') history.pushState(null, '', '#/akun');
      if (opts.accountTab) state.accountTab = opts.accountTab;
      renderAccountPage();
    } else {
      document.title = 'Sadhastera Stationery — Alat Tulis Lengkap & Jasa Percetakan Purworejo';
      if (!opts.skipHash && ['#\/produk', '#\/checkout', '#\/akun'].some((h) => window.location.hash.startsWith(h.replace('\\', '')))) {
        history.pushState(null, '', '#/');
      }
      renderFeaturedProducts();
    }

    if (opts.scrollTarget) {
      setTimeout(() => {
        const targetEl = document.getElementById(opts.scrollTarget);
        if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    } else if (!opts.preserveScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /**
   * Renders 8-10 Curated Products (9 items in 3-col grid) on the Landing Page
   */
  function renderFeaturedProducts() {
    const grid = document.getElementById('shdFeaturedGrid');
    if (!grid) return;

    const pool = getActiveProductPool();
    let items = [];

    if (state.featuredCategory === 'all') {
      items = FEATURED_PRODUCT_IDS.map((id) => pool.find((p) => Number(p.id) === id)).filter(Boolean);
      if (items.length === 0) items = pool.slice(0, 8);
    } else {
      items = pool.filter((p) => p.category === state.featuredCategory).slice(0, 8);
    }

    document.querySelectorAll('[data-featured-cat]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-featured-cat') === state.featuredCategory);
    });

    grid.innerHTML = items.map((prod) => renderProductCardHtml(prod)).join('');
  }

  /**
   * Renders the Catalog Header, Product Cards, and Numbered Pagination
   */
  function renderCatalog() {
    const grid = document.getElementById('shdProductGrid');
    const summaryEl = document.getElementById('shdPaginationSummary');
    const pageBtnsEl = document.getElementById('shdPaginationButtons');
    const breadcrumbEl = document.getElementById('shdActiveCategoryBreadcrumb');
    const headingEl = document.getElementById('shdCatalogHeading');

    if (!grid) return;

    // Update category cards active highlight
    document.querySelectorAll('.shd-cat-card').forEach((card) => {
      const slug = card.getAttribute('data-filter-cat');
      card.classList.toggle('is-active', slug === state.category);
    });

    // Update breadcrumb & title
    const catObj = (storeConfig.categories || []).find((c) => c.slug === state.category);
    const catTitle = catObj ? catObj.name : 'Semua Kategori ATK & Printing';
    if (breadcrumbEl) {
      breadcrumbEl.textContent =
        state.subcategory !== 'all' ? `${catTitle} / ${state.subcategory}` : catTitle;
    }
    if (headingEl) {
      headingEl.textContent =
        state.subcategory !== 'all'
          ? state.subcategory
          : catObj
          ? `Katalog ${catObj.name}`
          : 'Katalog Lengkap ATK & Digital Printing';
    }

    // View mode class
    grid.classList.toggle('is-compact-view', state.viewMode === 'compact');
    const gridBtn = document.getElementById('shdViewGridBtn');
    const compactBtn = document.getElementById('shdViewCompactBtn');
    if (gridBtn && compactBtn) {
      gridBtn.classList.toggle('is-active', state.viewMode === 'grid');
      compactBtn.classList.toggle('is-active', state.viewMode === 'compact');
    }

    const filtered = getFilteredProducts();
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / state.perPage));
    if (state.currentPage > totalPages) state.currentPage = totalPages;

    const startIdx = (state.currentPage - 1) * state.perPage;
    const pageItems = filtered.slice(startIdx, startIdx + state.perPage);

    if (total === 0) {
      grid.innerHTML = `
        <div style="grid-column:1 / -1;background:#FFFFFF;border:1px solid var(--shd-border-strong);border-radius:12px;padding:44px 24px;text-align:center;">
          <h3 style="font-size:18px;font-weight:800;margin-bottom:8px;">Tidak Ada SKU yang Cocok dengan Filter</h3>
          <p style="font-size:14px;color:var(--shd-text-secondary);margin:0 0 18px;">
            Coba hapus kata kunci pencarian atau longgarkan filter rentang harga dan merk.
          </p>
          <button type="button" class="shd-btn shd-btn--primary shd-btn--sm" id="shdEmptyResetBtn">
            Tampilkan Semua Produk
          </button>
        </div>
      `;
      const emptyBtn = document.getElementById('shdEmptyResetBtn');
      if (emptyBtn) emptyBtn.addEventListener('click', resetAllFilters);
    } else {
      grid.innerHTML = pageItems.map((prod) => renderProductCardHtml(prod)).join('');
    }

    // Update pagination summary
    if (summaryEl) {
      if (total === 0) {
        summaryEl.textContent = 'Menampilkan 0 produk';
      } else {
        const from = startIdx + 1;
        const to = Math.min(startIdx + state.perPage, total);
        summaryEl.textContent = `Menampilkan ${from}–${to} dari ${total} produk`;
      }
    }

    // Render numbered pagination buttons
    if (pageBtnsEl) {
      let btnsHtml = `
        <button type="button" class="shd-page-btn" data-page="${state.currentPage - 1}" ${
        state.currentPage <= 1 ? 'disabled' : ''
      } aria-label="Halaman sebelumnya">&lt;</button>
      `;
      for (let p = 1; p <= totalPages; p++) {
        const activeClass = p === state.currentPage ? ' is-active' : '';
        btnsHtml += `<button type="button" class="shd-page-btn${activeClass}" data-page="${p}">${p}</button>`;
      }
      btnsHtml += `
        <button type="button" class="shd-page-btn" data-page="${state.currentPage + 1}" ${
        state.currentPage >= totalPages ? 'disabled' : ''
      } aria-label="Halaman berikutnya">&gt;</button>
      `;
      pageBtnsEl.innerHTML = btnsHtml;
    }
  }

  /**
   * Builds uniform Product Card HTML with automatic wholesale tier price highlight
   * and inline `- qty +` control when item is in cart.
   */
  function renderProductCardHtml(prod) {
    const cartEntry = state.cart[prod.id];
    const inCartQty = cartEntry ? Number(cartEntry.qty) : 0;
    const activeUnitPrice = inCartQty > 0 ? getEffectiveUnitPrice(prod, inCartQty) : prod.price;
    const isWholesaleReached = inCartQty >= Number(prod.wholesale_min || 12);
    const outOfStock = Number(prod.stock) <= 0;

    // Max 1 corner badge
    let badgeHtml = '';
    if (outOfStock) {
      badgeHtml = `<span class="shd-product-card__badge" style="background:#DC2626;">Stok Habis</span>`;
    } else if (prod.badge) {
      const badgeTone = prod.is_printing
        ? ' shd-product-card__badge--indigo'
        : prod.badge.toLowerCase().includes('grosir')
        ? ' shd-product-card__badge--mint'
        : '';
      badgeHtml = `<span class="shd-product-card__badge${badgeTone}">${escapeHtml(prod.badge)}</span>`;
    }

    // Mini variant color dots (max 4 + overflow count)
    const variants = Array.isArray(prod.variants) ? prod.variants : [];
    const visibleDots = variants
      .slice(0, 4)
      .map(
        (v) =>
          `<span class="shd-variant-dot" style="background-color:${sanitizeCssColor(
            v && v.color
          )};" title="${escapeHtml(v && v.label ? v.label : 'Standar')}"></span>`
      )
      .join('');
    const extraCount =
      variants.length > 4 ? `<span class="shd-variant-more">+${variants.length - 4}</span>` : '';

    // Inline Action: Either "+ Keranjang" OR inline `- qty +` stepper
    let actionHtml = '';
    if (outOfStock) {
      actionHtml = `
        <button type="button" class="shd-add-btn is-out-of-stock" disabled>
          <span>Stok Habis</span>
        </button>
      `;
    } else if (inCartQty > 0) {
      actionHtml = `
        <div class="shd-qty-stepper" aria-label="Atur jumlah ${escapeHtml(prod.title)}">
          <button type="button" class="shd-qty-stepper__btn" data-step-id="${prod.id}" data-step-delta="-1" aria-label="Kurangi jumlah">−</button>
          <input type="number" class="shd-qty-stepper__input" data-qty-input-id="${prod.id}" value="${inCartQty}" min="1" max="9999" aria-label="Kuantitas">
          <button type="button" class="shd-qty-stepper__btn" data-step-id="${prod.id}" data-step-delta="1" aria-label="Tambah jumlah">+</button>
        </div>
      `;
    } else {
      actionHtml = `
        <button type="button" class="shd-add-btn" data-add-cart="${prod.id}">
          <span>+ Keranjang</span>
        </button>
      `;
    }

    return `
      <article class="shd-product-card" data-product-id="${prod.id}">
        <div class="shd-product-card__media">
          ${badgeHtml}
          <button type="button" class="shd-product-card__quickview" data-quickview-id="${prod.id}" aria-label="Pratinjau cepat ${escapeHtml(prod.title)}" title="Quick View & Tabel Grosir">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          </button>
          <div data-quickview-id="${prod.id}" style="width:100%;height:100%;cursor:pointer;">
            ${prod.svg_markup || ''}
          </div>
        </div>
        <div class="shd-product-card__body">
          <div class="shd-product-card__info-col">
            <div class="shd-product-card__meta">
              <span class="shd-product-card__brand">${escapeHtml(prod.brand)}</span>
              <span class="shd-product-card__sku">${escapeHtml(prod.sku)}</span>
            </div>
            <h3 class="shd-product-card__title" data-quickview-id="${prod.id}" title="${escapeHtml(prod.title)}">
              ${escapeHtml(prod.title)}
            </h3>
            <div class="shd-product-card__variants">
              ${visibleDots}${extraCount}
            </div>
          </div>

          <div class="shd-product-card__pricing">
            <div class="shd-product-card__price-row">
              <span class="shd-product-card__price${isWholesaleReached ? ' is-wholesale-active' : ''}">
                ${formatRupiah(activeUnitPrice)}
              </span>
              <span class="shd-product-card__unit">/ ${escapeHtml(prod.unit)}</span>
            </div>
            <div class="shd-product-card__wholesale-pill">
              ${
                isWholesaleReached
                  ? `✓ Grosir Aktif (${inCartQty} unit)`
                  : `Grosir ≥${prod.wholesale_min} pcs: ${formatRupiah(prod.wholesale_price)}`
              }
            </div>
          </div>

          <div class="shd-product-card__actions">
            ${actionHtml}
          </div>
        </div>
      </article>
    `;
  }

  /**
   * Persist UI & Calculator preferences for repeat guest visits
   */
  function savePrefsToStorage() {
    const prodSelect = document.getElementById('shdPrintProduct');
    const finSelect = document.getElementById('shdPrintFinishing');
    const qtyInput = document.getElementById('shdPrintQty');
    saveJsonStorage(STORAGE_KEYS.PREFS, {
      viewMode: state.viewMode,
      perPage: state.perPage,
      printProduct: prodSelect ? prodSelect.value : savedPrefs.printProduct,
      printFinishing: finSelect ? finSelect.value : savedPrefs.printFinishing,
      printQty: qtyInput ? clampInt(qtyInput.value, 1, 100000, 100) : savedPrefs.printQty,
    });
  }

  function saveCheckoutDraftFromDom() {
    const nameEl = document.getElementById('shdChkName');
    const phoneEl = document.getElementById('shdChkPhone');
    const methodEl = document.getElementById('shdChkMethod');
    const addrEl = document.getElementById('shdChkAddress');
    if (!nameEl && !phoneEl && !addrEl) return;
    saveJsonStorage(STORAGE_KEYS.CHECKOUT_DRAFT, {
      name: nameEl ? nameEl.value.slice(0, 120) : '',
      phone: phoneEl ? phoneEl.value.slice(0, 24) : '',
      method: methodEl ? methodEl.value.slice(0, 120) : '',
      address: addrEl ? addrEl.value.slice(0, 500) : '',
    });
  }

  /**
   * Cart Operations & Wholesale Tier Recalculation
   */
  function setCartQuantity(productId, newQty, variantLabel, customNote) {
    const prod = findProductById(productId);
    if (!prod) return;

    const key = String(prod.id);
    const cleanQty = clampInt(newQty, 0, 9999, 0);
    const prevQty = state.cart[key] ? state.cart[key].qty : 0;

    if (cleanQty <= 0) {
      delete state.cart[key];
    } else {
      const defaultVariant =
        Array.isArray(prod.variants) && prod.variants[0] ? prod.variants[0].label : 'Standar';
      state.cart[key] = {
        productId: prod.id,
        qty: cleanQty,
        variant: String(variantLabel || (state.cart[key] && state.cart[key].variant) || defaultVariant).slice(0, 80),
        customNote: String(customNote || (state.cart[key] && state.cart[key].customNote) || '').slice(0, 300),
      };
    }

    saveCartToStorage();
    renderFeaturedProducts();
    renderCatalog();
    renderCartDrawer();
    if (state.activePage === 'checkout') {
      renderCheckoutPage();
    }

    if (cleanQty > prevQty) {
      triggerCartBadgeBounce();
      const unitPrice = getEffectiveUnitPrice(prod, cleanQty);
      const isWholesale = cleanQty >= Number(prod.wholesale_min || 12);
      showToast(
        isWholesale
          ? `${prod.title.slice(0, 34)}… (${cleanQty}x — Harga Grosir ${formatRupiah(unitPrice)} aktif!)`
          : `Ditambahkan ke keranjang (${cleanQty}x ${prod.unit})`
      );
    }
  }

  function triggerCartBadgeBounce() {
    const badge = document.getElementById('shdCartCountBadge');
    if (!badge) return;
    badge.classList.remove('is-bouncing');
    void badge.offsetWidth;
    badge.classList.add('is-bouncing');
  }

  function renderCartDrawer() {
    const badgeEl = document.getElementById('shdCartCountBadge');
    const listEl = document.getElementById('shdCartItemsList');
    const rawSubEl = document.getElementById('shdCartRawSubtotal');
    const saveEl = document.getElementById('shdCartWholesaleSave');
    const finalEl = document.getElementById('shdCartFinalTotal');

    const entries = Object.values(state.cart);
    let totalItemsCount = 0;
    let rawSubtotal = 0;
    let finalSubtotal = 0;

    entries.forEach((entry) => {
      const prod = findProductById(entry.productId);
      if (!prod) return;
      totalItemsCount += entry.qty;
      rawSubtotal += prod.price * entry.qty;
      finalSubtotal += getEffectiveUnitPrice(prod, entry.qty) * entry.qty;
    });

    if (badgeEl) badgeEl.textContent = String(totalItemsCount);
    if (rawSubEl) rawSubEl.textContent = formatRupiah(rawSubtotal);
    if (saveEl) saveEl.textContent = '-' + formatRupiah(Math.max(0, rawSubtotal - finalSubtotal));
    if (finalEl) finalEl.textContent = formatRupiah(finalSubtotal);

    if (!listEl) return;

    if (entries.length === 0) {
      listEl.innerHTML = `
        <div style="text-align:center;padding:48px 16px;color:var(--shd-text-muted);">
          <div style="font-weight:700;font-size:15px;color:var(--shd-text-main);margin-bottom:6px;">
            Keranjang Belanja Masih Kosong
          </div>
          <p style="font-size:13px;margin:0 0 18px;">
            Pilih produk alat tulis atau gunakan kalkulator digital printing. Beli ≥12 pcs otomatis dapat harga grosir.
          </p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = entries
      .map((entry) => {
        const prod = findProductById(entry.productId);
        if (!prod) return '';
        const unitPrice = getEffectiveUnitPrice(prod, entry.qty);
        const lineTotal = unitPrice * entry.qty;
        const isWholesale = unitPrice < prod.price;

        return `
          <div class="shd-cart-item">
            <div class="shd-cart-item__thumb">
              ${prod.svg_markup || ''}
            </div>
            <div class="shd-cart-item__info">
              <div class="shd-cart-item__title">${escapeHtml(prod.title)}</div>
              <div class="shd-cart-item__meta">
                SKU: ${escapeHtml(prod.sku)} • Varian: ${escapeHtml(entry.variant)}
                ${entry.customNote ? `<br>Catatan: ${escapeHtml(entry.customNote)}` : ''}
              </div>
              <div class="shd-cart-item__bottom">
                <div class="shd-qty-stepper" style="width:112px;height:30px;">
                  <button type="button" class="shd-qty-stepper__btn" style="width:28px;font-size:14px;" data-step-id="${prod.id}" data-step-delta="-1">−</button>
                  <input type="number" class="shd-qty-stepper__input" style="font-size:12.5px;" data-qty-input-id="${prod.id}" value="${entry.qty}" min="1">
                  <button type="button" class="shd-qty-stepper__btn" style="width:28px;font-size:14px;" data-step-id="${prod.id}" data-step-delta="1">+</button>
                </div>
                <div style="text-align:right;" class="tabular-nums">
                  <div style="font-weight:800;font-size:13.5px;color:var(--shd-text-main);">${formatRupiah(lineTotal)}</div>
                  <div style="font-size:11px;color:${isWholesale ? 'var(--shd-indigo)' : 'var(--shd-text-muted)'};">
                    ${formatRupiah(unitPrice)} / ${escapeHtml(prod.unit)} ${isWholesale ? '(Grosir)' : ''}
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  /**
   * Checkout Page Renderer & Order Submission (#/checkout)
   */
  function renderCheckoutPage() {
    const listEl = document.getElementById('shdCheckoutItemsList');
    const rawEl = document.getElementById('shdChkRawSub');
    const saveEl = document.getElementById('shdChkSave');
    const totalEl = document.getElementById('shdChkTotal');
    const nameInput = document.getElementById('shdChkName');
    const phoneInput = document.getElementById('shdChkPhone');
    const methodInput = document.getElementById('shdChkMethod');
    const addressInput = document.getElementById('shdChkAddress');
    if (!listEl) return;

    const draft = loadJsonStorage(STORAGE_KEYS.CHECKOUT_DRAFT, null);
    if (draft && typeof draft === 'object' && !Array.isArray(draft)) {
      if (nameInput && !nameInput.value && draft.name) nameInput.value = String(draft.name);
      if (phoneInput && !phoneInput.value && draft.phone) phoneInput.value = String(draft.phone);
      if (methodInput && draft.method) methodInput.value = String(draft.method);
      if (addressInput && !addressInput.value && draft.address) addressInput.value = String(draft.address);
    }

    if (state.user) {
      if (nameInput && !nameInput.value) nameInput.value = state.user.name || '';
      if (phoneInput && !phoneInput.value) phoneInput.value = state.user.phone || '';
    }

    const entries = Object.values(state.cart);
    let rawSubtotal = 0;
    let finalTotal = 0;

    if (entries.length === 0) {
      listEl.innerHTML = `<div style="padding:18px;background:var(--shd-bg-paper);border-radius:10px;font-size:13px;color:var(--shd-text-muted);text-align:center;">Keranjang masih kosong. Silakan pilih produk di halaman Belanja terlebih dahulu.</div>`;
    } else {
      listEl.innerHTML = entries
        .map((entry) => {
          const prod = findProductById(entry.productId);
          if (!prod) return '';
          const unitPrice = getEffectiveUnitPrice(prod, entry.qty);
          const sub = unitPrice * entry.qty;
          rawSubtotal += prod.price * entry.qty;
          finalTotal += sub;
          return `
            <div style="display:flex;justify-content:space-between;gap:12px;padding-bottom:10px;border-bottom:1px dashed var(--shd-border);font-size:13px;">
              <div>
                <div style="font-weight:700;color:var(--shd-text-main);">${escapeHtml(prod.title)}</div>
                <div style="font-size:11.5px;color:var(--shd-text-muted);">${entry.qty} × ${formatRupiah(unitPrice)} (${escapeHtml(entry.variant)})</div>
              </div>
              <div style="font-weight:800;white-space:nowrap;" class="tabular-nums">${formatRupiah(sub)}</div>
            </div>
          `;
        })
        .join('');
    }

    if (rawEl) rawEl.textContent = formatRupiah(rawSubtotal);
    if (saveEl) saveEl.textContent = '-' + formatRupiah(Math.max(0, rawSubtotal - finalTotal));
    if (totalEl) totalEl.textContent = formatRupiah(finalTotal);
  }

  /**
   * Account, Order History & Admin Dashboard Renderer (#/akun)
   */
  function renderAccountPage() {
    const container = document.getElementById('shdAccountTabContent');
    if (!container) return;

    document.querySelectorAll('[data-account-tab-btn]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-account-tab-btn') === state.accountTab);
    });

    if (state.accountTab === 'orders') {
      const orders = state.orders || [];
      container.innerHTML = `
        <div class="shd-panel-card">
          <h2 class="shd-panel-card__title">Riwayat Pesanan Anda</h2>
          <p class="shd-panel-card__sub">Daftar pemesanan produk ATK dan jasa percetakan yang dikirim melalui halaman Checkout.</p>
          ${
            orders.length === 0
              ? `<div style="padding:28px;text-align:center;background:var(--shd-bg-paper);border-radius:12px;color:var(--shd-text-muted);">Belum ada riwayat pesanan. Mulai belanja produk di menu Belanja.</div>`
              : `<div class="shd-order-list">${orders
                  .map(
                    (o) => `
                  <div class="shd-order-card">
                    <div class="shd-order-card__head">
                      <strong>${escapeHtml(o.code)} &bull; ${escapeHtml(o.customerName)}</strong>
                      <span class="shd-order-status">${escapeHtml(o.status)}</span>
                    </div>
                    <div style="font-size:12px;color:var(--shd-text-muted);margin-bottom:6px;">${escapeHtml(o.date)} &bull; ${escapeHtml(o.method)}</div>
                    <div style="font-size:13px;color:var(--shd-text-secondary);">${o.items.map((i) => `${i.qty}× ${escapeHtml(i.title)}`).join(', ')}</div>
                    <div style="margin-top:8px;font-weight:800;color:var(--shd-indigo);">Total: ${formatRupiah(o.total)}</div>
                  </div>`
                  )
                  .join('')}</div>`
          }
        </div>
      `;
      return;
    }

    if (state.accountTab === 'admin') {
      const orders = state.orders || [];
      container.innerHTML = `
        <div class="shd-account-grid">
          <form class="shd-panel-card shd-form-stack" id="shdAdminAddProdForm" onsubmit="return false;">
            <h2 class="shd-panel-card__title">Dashboard Admin — Tambah Produk</h2>
            <p class="shd-panel-card__sub">Tambahkan atau perbarui daftar produk katalog Sadhastera Stationery.</p>
            <div class="shd-form-field">
              <label for="shdAdmTitle">Nama Produk *</label>
              <input type="text" id="shdAdmTitle" required placeholder="Contoh: Buku Tulis Sinar Dunia 38 Lembar (Pak 10)">
            </div>
            <div class="shd-form-row-2">
              <div class="shd-form-field">
                <label for="shdAdmCat">Kategori Produk</label>
                <select id="shdAdmCat">
                  <option value="alat-tulis-pensil">Alat Tulis &amp; Pensil</option>
                  <option value="buku-kertas">Buku &amp; Kertas</option>
                  <option value="perlengkapan-kantor">Perlengkapan Kantor (ATK)</option>
                  <option value="alat-gambar-kreatif">Alat Gambar &amp; Kreatif</option>
                  <option value="digital-printing">Digital Printing &amp; Custom</option>
                </select>
              </div>
              <div class="shd-form-field">
                <label for="shdAdmPrice">Harga Satuan (Rp) *</label>
                <input type="number" id="shdAdmPrice" required min="500" step="500" placeholder="32000">
              </div>
            </div>
            <div class="shd-form-field">
              <label for="shdAdmDesc">Deskripsi Singkat</label>
              <textarea id="shdAdmDesc" rows="2" placeholder="Keterangan singkat produk, ukuran, atau bahan..."></textarea>
            </div>
            <button type="submit" class="shd-btn shd-btn--primary">Simpan Produk ke Katalog</button>
          </form>

          <div class="shd-panel-card">
            <h2 class="shd-panel-card__title">Pesanan Masuk (${orders.length})</h2>
            <p class="shd-panel-card__sub">Kelola status pesanan pelanggan yang masuk dari halaman Checkout.</p>
            ${
              orders.length === 0
                ? `<div style="padding:20px;background:var(--shd-bg-paper);border-radius:10px;font-size:13px;color:var(--shd-text-muted);">Belum ada pesanan masuk saat ini.</div>`
                : `<div class="shd-order-list">${orders
                    .map(
                      (o, idx) => `
                    <div class="shd-order-card">
                      <div class="shd-order-card__head">
                        <strong>${escapeHtml(o.code)} — ${escapeHtml(o.customerName)}</strong>
                        <select data-admin-order-status="${idx}" class="shd-select" style="height:30px;font-size:12px;">
                          <option ${o.status === 'Menunggu Konfirmasi' ? 'selected' : ''}>Menunggu Konfirmasi</option>
                          <option ${o.status === 'Diproses Toko' ? 'selected' : ''}>Diproses Toko</option>
                          <option ${o.status === 'Siap Diambil / Dikirim' ? 'selected' : ''}>Siap Diambil / Dikirim</option>
                          <option ${o.status === 'Selesai' ? 'selected' : ''}>Selesai</option>
                        </select>
                      </div>
                      <div style="font-size:12px;color:var(--shd-text-muted);">WA: ${escapeHtml(o.phone)} &bull; ${escapeHtml(o.address)}</div>
                      <div style="font-size:12.5px;margin-top:4px;font-weight:700;color:var(--shd-indigo);">Total: ${formatRupiah(o.total)}</div>
                    </div>`
                    )
                    .join('')}</div>`
            }
          </div>
        </div>
      `;
      return;
    }

    // Default: Profile / Login / Register Tab
    if (state.user) {
      container.innerHTML = `
        <div class="shd-panel-card" style="max-width:560px;">
          <h2 class="shd-panel-card__title">Halo, ${escapeHtml(state.user.name)}</h2>
          <p class="shd-panel-card__sub">Informasi akun pelanggan aktif Sadhastera Stationery.</p>
          <div style="display:flex;flex-direction:column;gap:8px;padding:14px;background:var(--shd-bg-paper);border-radius:10px;font-size:13.5px;margin-bottom:18px;">
            <div><strong>Email:</strong> ${escapeHtml(state.user.email)}</div>
            <div><strong>No. WhatsApp:</strong> ${escapeHtml(state.user.phone)}</div>
            <div><strong>Total Pesanan:</strong> ${(state.orders || []).length} pesanan</div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="shd-btn shd-btn--primary shd-btn--sm" data-account-tab-btn="orders">Lihat Riwayat Pesanan</button>
            <button type="button" class="shd-btn shd-btn--secondary shd-btn--sm" id="shdLogoutBtn">Keluar Akun</button>
          </div>
        </div>
      `;
    } else {
      container.innerHTML = `
        <div class="shd-account-grid">
          <form class="shd-panel-card shd-form-stack" id="shdLoginForm" onsubmit="return false;">
            <h2 class="shd-panel-card__title">Masuk Akun Pelanggan</h2>
            <p class="shd-panel-card__sub">Masuk untuk menyimpan data kontak dan melihat riwayat pesanan Anda.</p>
            <div class="shd-form-field">
              <label for="shdLoginEmail">Email / Username *</label>
              <input type="text" id="shdLoginEmail" required placeholder="nama@email.com">
            </div>
            <div class="shd-form-field">
              <label for="shdLoginPass">Kata Sandi *</label>
              <input type="password" id="shdLoginPass" required minlength="6" autocomplete="current-password" placeholder="••••••••">
            </div>
            <button type="submit" class="shd-btn shd-btn--primary">Masuk</button>
          </form>

          <form class="shd-panel-card shd-form-stack" id="shdRegisterForm" onsubmit="return false;">
            <h2 class="shd-panel-card__title">Daftar Akun Baru</h2>
            <p class="shd-panel-card__sub">Buat akun baru untuk kemudahan pemesanan ulang ATK &amp; cetak.</p>
            <div class="shd-form-field">
              <label for="shdRegName">Nama Lengkap *</label>
              <input type="text" id="shdRegName" required minlength="2" placeholder="Nama Anda">
            </div>
            <div class="shd-form-row-2">
              <div class="shd-form-field">
                <label for="shdRegEmail">Email *</label>
                <input type="email" id="shdRegEmail" required autocomplete="email" placeholder="nama@email.com">
              </div>
              <div class="shd-form-field">
                <label for="shdRegPhone">No. WhatsApp *</label>
                <input type="tel" id="shdRegPhone" required placeholder="081234567890">
              </div>
            </div>
            <div class="shd-form-field">
              <label for="shdRegPass">Buat Kata Sandi *</label>
              <input type="password" id="shdRegPass" required minlength="6" autocomplete="new-password" placeholder="Minimal 6 karakter">
            </div>
            <button type="submit" class="shd-btn shd-btn--secondary">Daftar Akun</button>
          </form>
        </div>
      `;
    }
  }

  /**
   * Quick View Modal with Interactive Variant Picker & Tier Pricing Table
   */
  function openQuickViewModal(productId) {
    const prod = findProductById(productId);
    const modal = document.getElementById('shdQuickViewModal');
    const content = document.getElementById('shdModalContent');
    if (!prod || !modal || !content) return;

    state.modalProductId = prod.id;
    state.modalSelectedVariant = 0;
    state.modalQty = state.cart[prod.id] ? state.cart[prod.id].qty : 1;

    renderQuickViewModalContent(prod);
    modal.classList.add('is-open');
  }

  function renderQuickViewModalContent(prod) {
    const content = document.getElementById('shdModalContent');
    if (!content) return;

    const qty = state.modalQty;
    const unitPrice = getEffectiveUnitPrice(prod, qty);
    const total = unitPrice * qty;
    const variants = Array.isArray(prod.variants) ? prod.variants : [];
    const specs = Array.isArray(prod.specs) ? prod.specs : [];

    const tier1Active = qty < prod.wholesale_min;
    const tier2Active = qty >= prod.wholesale_min && qty < 50;
    const tier3Active = qty >= 50;

    content.innerHTML = `
      <div>
        <div class="shd-modal__art">
          ${prod.svg_markup || ''}
        </div>
        <div style="margin-top:14px;display:flex;flex-direction:column;gap:6px;">
          ${specs
            .map(
              (s) =>
                `<div style="font-size:12.5px;color:var(--shd-text-secondary);display:flex;align-items:center;gap:6px;">
                  <span style="color:var(--shd-indigo);font-weight:800;">✓</span> ${escapeHtml(s)}
                </div>`
            )
            .join('')}
        </div>
      </div>

      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <span style="font-size:12px;font-weight:700;background:var(--shd-indigo-soft);color:var(--shd-indigo);padding:3px 10px;border-radius:999px;">
            ${escapeHtml(prod.category_label || prod.brand)}
          </span>
          <span style="font-size:12px;font-weight:600;color:var(--shd-text-secondary);">
            ${escapeHtml(prod.brand)}
          </span>
          <span style="font-size:12px;color:var(--shd-text-muted);" class="tabular-nums">
            • SKU: ${escapeHtml(prod.sku)} • Stok: ${prod.stock}
          </span>
        </div>

        <h2 id="shdModalTitle" style="font-size:20px;font-weight:800;line-height:1.25;margin-bottom:10px;">
          ${escapeHtml(prod.title)}
        </h2>

        <p style="font-size:13.5px;color:var(--shd-text-secondary);margin:0 0 16px;">
          ${escapeHtml(prod.description)}
        </p>

        <div style="margin-bottom:14px;">
          <div style="font-size:12.5px;font-weight:700;margin-bottom:6px;">Pilih Varian:</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            ${variants
              .map(
                (v, idx) => `
                <button type="button" data-modal-variant="${idx}" style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:8px;font-size:12.5px;font-weight:600;border:1.5px solid ${
                  idx === state.modalSelectedVariant ? 'var(--shd-indigo)' : 'var(--shd-border-strong)'
                };background:${
                  idx === state.modalSelectedVariant ? 'var(--shd-indigo-soft)' : '#FFFFFF'
                };color:var(--shd-text-main);">
                  <span style="width:11px;height:11px;border-radius:50%;background:${sanitizeCssColor(
                    v && v.color
                  )};border:1px solid rgba(0,0,0,0.2);"></span>
                  <span>${escapeHtml(v && v.label ? v.label : 'Standar')}</span>
                </button>
              `
              )
              .join('')}
          </div>
        </div>

        <div style="font-size:12.5px;font-weight:700;margin-bottom:4px;">
          Tabel Tier Harga Grosir Otomatis (Klik baris untuk pilih kuantitas):
        </div>
        <table class="shd-tier-table">
          <thead>
            <tr>
              <th>Kuantitas (${escapeHtml(prod.unit)})</th>
              <th>Harga Satuan</th>
              <th>Hemat</th>
            </tr>
          </thead>
          <tbody>
            <tr class="${tier1Active ? 'is-active-tier' : ''}" data-set-modal-qty="1" style="cursor:pointer;">
              <td>1 – ${prod.wholesale_min - 1}</td>
              <td>${formatRupiah(prod.price)}</td>
              <td>Reguler</td>
            </tr>
            <tr class="${tier2Active ? 'is-active-tier' : ''}" data-set-modal-qty="${prod.wholesale_min}" style="cursor:pointer;">
              <td>≥ ${prod.wholesale_min} (Grosir)</td>
              <td>${formatRupiah(prod.wholesale_price)}</td>
              <td>Hemat ${Math.round(((prod.price - prod.wholesale_price) / prod.price) * 100)}%</td>
            </tr>
            <tr class="${tier3Active ? 'is-active-tier' : ''}" data-set-modal-qty="50" style="cursor:pointer;">
              <td>≥ 50 (Partai)</td>
              <td>${formatRupiah(prod.tier_50_price || prod.wholesale_price)}</td>
              <td>Hemat ${Math.round(
                ((prod.price - (prod.tier_50_price || prod.wholesale_price)) / prod.price) * 100
              )}%</td>
            </tr>
          </tbody>
        </table>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;background:var(--shd-bg-paper);padding:12px 14px;border-radius:10px;margin-bottom:16px;">
          <div>
            <div style="font-size:11.5px;color:var(--shd-text-muted);">Jumlah Beli</div>
            <div style="display:flex;align-items:center;gap:8px;margin-top:4px;">
              <button type="button" class="shd-page-btn" data-modal-qty-delta="-1">−</button>
              <input type="number" id="shdModalQtyInput" value="${qty}" min="1" max="9999" style="width:72px;height:36px;text-align:center;border:1px solid var(--shd-border-strong);border-radius:8px;font-weight:700;" class="tabular-nums">
              <button type="button" class="shd-page-btn" data-modal-qty-delta="1">+</button>
            </div>
          </div>
          <div style="text-align:right;" class="tabular-nums">
            <div style="font-size:12px;color:var(--shd-text-muted);">${formatRupiah(unitPrice)} × ${qty}</div>
            <div style="font-family:var(--shd-font-display);font-size:21px;font-weight:800;color:var(--shd-indigo);">
              ${formatRupiah(total)}
            </div>
          </div>
        </div>

        <button type="button" class="shd-btn shd-btn--primary" id="shdModalCommitCartBtn" style="width:100%;">
          Simpan ke Keranjang Belanja (${qty} ${escapeHtml(prod.unit)})
        </button>
      </div>
    `;
  }

  /**
   * Digital Printing Price Calculator Engine
   */
  function updatePrintingCalculator() {
    const prodSelect = document.getElementById('shdPrintProduct');
    const finSelect = document.getElementById('shdPrintFinishing');
    const qtyInput = document.getElementById('shdPrintQty');
    const totalOut = document.getElementById('shdCalcTotalOutput');
    const unitOut = document.getElementById('shdCalcUnitOutput');
    const badgeOut = document.getElementById('shdCalcTierBadge');

    if (!prodSelect || !finSelect || !qtyInput || !totalOut || !unitOut) return;

    const opt = prodSelect.options[prodSelect.selectedIndex];
    const basePrice = Number(opt.getAttribute('data-base') || 14500);
    const wMin = Number(opt.getAttribute('data-wmin') || 25);
    const wPrice = Number(opt.getAttribute('data-wprice') || 10500);
    const t50Price = Number(opt.getAttribute('data-t50') || 8500);
    const unitLabel = opt.getAttribute('data-unit') || 'Unit';
    const finAdd = Number(finSelect.value || 0);
    const qty = Math.max(1, Number(qtyInput.value || 1));

    let tierPrice = basePrice;
    let tierLabel = `Harga Satuan (Grosir mulai ≥${wMin} ${unitLabel})`;
    if (qty >= 50) {
      tierPrice = t50Price;
      tierLabel = '✓ Tier Partai Besar (≥50) Aktif!';
    } else if (qty >= wMin) {
      tierPrice = wPrice;
      tierLabel = `✓ Tier Grosir (≥${wMin}) Aktif!`;
    }

    const finalUnit = tierPrice + finAdd;
    const finalTotal = finalUnit * qty;

    if (badgeOut) badgeOut.textContent = tierLabel;
    totalOut.textContent = formatRupiah(finalTotal);
    unitOut.textContent = `${formatRupiah(finalUnit)} / ${unitLabel} (${qty}×)`;
  }

  /**
   * Toast Notification Helper (Anti-alert() rule)
   */
  function showToast(message) {
    const container = document.getElementById('shdToastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'shd-toast';
    toast.innerHTML = `
      <span style="color:var(--shd-mint);font-weight:800;">●</span>
      <span>${escapeHtml(message)}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 3000);
  }

  function resetAllFilters() {
    state.category = 'all';
    state.subcategory = 'all';
    state.brands.clear();
    state.minPrice = null;
    state.maxPrice = null;
    state.wholesaleOnly = false;
    state.readyStockOnly = false;
    state.searchQuery = '';
    state.currentPage = 1;

    const catRadioAll = document.querySelector('input[name="shd_cat_filter"][value="all"]');
    if (catRadioAll) catRadioAll.checked = true;
    document.querySelectorAll('input[name="shd_brand_filter"]').forEach((cb) => {
      cb.checked = false;
    });
    const minEl = document.getElementById('shdMinPriceInput');
    const maxEl = document.getElementById('shdMaxPriceInput');
    const searchEl = document.getElementById('shdCatalogSearchInput');
    const globalSearchEl = document.getElementById('shdGlobalSearch');
    const wsEl = document.getElementById('shdFilterWholesaleOnly');
    const rsEl = document.getElementById('shdFilterReadyStock');
    if (minEl) minEl.value = '';
    if (maxEl) maxEl.value = '';
    if (searchEl) searchEl.value = '';
    if (globalSearchEl) globalSearchEl.value = '';
    if (wsEl) wsEl.checked = false;
    if (rsEl) rsEl.checked = false;

    updateSubcategoryOptions();
    renderCatalog();
  }

  /**
   * Formats WhatsApp Order Message with SKUs, Variants, Wholesale Tiers & Totals
   */
  function handleWhatsAppCheckout() {
    const entries = Object.values(state.cart);
    if (entries.length === 0) {
      showToast('Keranjang belanja Anda masih kosong.');
      return;
    }

    const chkNameInput = document.getElementById('shdChkName');
    const customerNameInput = document.getElementById('shdCustomerName');
    const customerName =
      chkNameInput && chkNameInput.value.trim()
        ? chkNameInput.value.trim()
        : customerNameInput && customerNameInput.value.trim()
        ? customerNameInput.value.trim()
        : state.user && state.user.name
        ? state.user.name
        : 'Pelanggan Web Sadhastera Stationery';

    let lines = [];
    lines.push(`Halo Admin *${storeConfig.storeName}*, saya ingin memesan produk berikut:`);
    lines.push(`Pemesan: *${customerName}*`);
    lines.push('----------------------------------------');

    let grandTotal = 0;
    let itemCount = 0;
    entries.forEach((entry) => {
      const prod = findProductById(entry.productId);
      if (!prod) return;
      itemCount += 1;
      const unitPrice = getEffectiveUnitPrice(prod, entry.qty);
      const sub = unitPrice * entry.qty;
      grandTotal += sub;
      const tierTag = unitPrice < prod.price ? ' [HARGA GROSIR]' : '';
      lines.push(
        `${itemCount}. *${prod.title}*\n   SKU: ${prod.sku} | Varian: ${entry.variant}\n   Qty: ${entry.qty} ${
          prod.unit
        } × ${formatRupiah(unitPrice)}${tierTag} = *${formatRupiah(sub)}*${
          entry.customNote ? `\n   Catatan Cetak: ${entry.customNote}` : ''
        }`
      );
    });

    if (itemCount === 0) {
      showToast('Keranjang belanja Anda masih kosong.');
      return;
    }

    lines.push('----------------------------------------');
    lines.push(`*TOTAL ESTIMASI: ${formatRupiah(grandTotal)}*`);
    lines.push('Mohon informasi ketersediaan stok dan ongkos kirim. Terima kasih!');

    let waNumber = String(storeConfig.whatsappNumber || '081234567890').replace(/[^0-9]/g, '');
    if (waNumber.startsWith('0')) waNumber = '62' + waNumber.slice(1);
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  /**
   * Break-UI Dev Stress-Test Segmented Bar (`?data=worst` or `?breakui=1`)
   */
  function initBreakUiToolbar(forceShow) {
    const params = new URLSearchParams(window.location.search);
    const dataParam = params.get('data');
    const showBar = Boolean(forceShow) || params.has('breakui') || dataParam !== null;

    if (dataParam && ['demo', 'worst', 'empty', 'one'].includes(dataParam)) {
      state.datasetMode = dataParam;
      if (dataParam === 'worst') state.readyStockOnly = false;
    }

    if (!showBar) return;
    if (document.querySelector('.shd-breakui-bar')) return;

    const bar = document.createElement('div');
    bar.className = 'shd-breakui-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Break-UI Dataset Stress Test Toggle');
    bar.innerHTML = `
      <span class="shd-breakui-bar__label">UI Stress Test:</span>
      <button type="button" class="shd-breakui-bar__btn ${
        state.datasetMode === 'demo' ? 'is-active' : ''
      }" data-breakui-mode="demo">Demo data (32 SKU)</button>
      <button type="button" class="shd-breakui-bar__btn ${
        state.datasetMode === 'worst' ? 'is-active' : ''
      }" data-breakui-mode="worst">Worst case</button>
      <button type="button" class="shd-breakui-bar__btn ${
        state.datasetMode === 'empty' ? 'is-active' : ''
      }" data-breakui-mode="empty">Empty</button>
      <button type="button" class="shd-breakui-bar__btn ${
        state.datasetMode === 'one' ? 'is-active' : ''
      }" data-breakui-mode="one">1 Item</button>
      <button type="button" class="shd-breakui-bar__btn" data-breakui-close aria-label="Tutup bar uji">✕</button>
    `;
    document.body.appendChild(bar);

    bar.addEventListener('click', (e) => {
      if (e.target.closest('[data-breakui-close]')) {
        bar.remove();
        return;
      }
      const btn = e.target.closest('[data-breakui-mode]');
      if (!btn) return;
      const mode = btn.getAttribute('data-breakui-mode');
      state.datasetMode = mode;
      if (mode === 'worst') state.readyStockOnly = false;
      bar.querySelectorAll('.shd-breakui-bar__btn[data-breakui-mode]').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      renderFeaturedProducts();
      renderCatalog();
    });
  }

  /**
   * Wire Event Listeners
   */
  function initEventListeners() {
    // Hash routing support (Back/Forward browser buttons)
    window.addEventListener('hashchange', () => {
      const h = window.location.hash;
      const target = h.startsWith('#/produk')
        ? 'produk'
        : h.startsWith('#/checkout')
        ? 'checkout'
        : h.startsWith('#/akun')
        ? 'akun'
        : 'home';
      navigateToPage(target, { skipHash: true, preserveScroll: true });
    });

    // Sticky header elevation on scroll
    const header = document.getElementById('shdHeader');
    window.addEventListener(
      'scroll',
      () => {
        if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
      },
      { passive: true }
    );

    // Mega menu seamless hover-intent (open on hover, slight grace delay on leave)
    const megaItem = document.getElementById('shdMegaItem');
    const megaTrigger = document.getElementById('shdMegaTrigger');
    let megaCloseTimer = null;
    if (megaItem && megaTrigger) {
      megaItem.addEventListener('mouseenter', () => {
        clearTimeout(megaCloseTimer);
        megaItem.classList.add('is-open');
        megaTrigger.setAttribute('aria-expanded', 'true');
      });
      megaItem.addEventListener('mouseleave', () => {
        clearTimeout(megaCloseTimer);
        megaCloseTimer = setTimeout(() => {
          megaItem.classList.remove('is-open');
          megaTrigger.setAttribute('aria-expanded', 'false');
        }, 180);
      });
      document.addEventListener('click', (e) => {
        if (!megaItem.contains(e.target)) {
          megaItem.classList.remove('is-open');
          megaTrigger.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Mobile Navigation Drawer
    const mobileNavBackdrop = document.getElementById('shdMobileNavBackdrop');
    const mobileMenuBtn = document.getElementById('shdMobileMenuBtn');
    const mobileNavCloseBtn = document.getElementById('shdMobileNavCloseBtn');
    if (mobileNavBackdrop && mobileMenuBtn) {
      mobileMenuBtn.addEventListener('click', () => mobileNavBackdrop.classList.add('is-open'));
      if (mobileNavCloseBtn) {
        mobileNavCloseBtn.addEventListener('click', () => mobileNavBackdrop.classList.remove('is-open'));
      }
      mobileNavBackdrop.addEventListener('click', (e) => {
        if (e.target === mobileNavBackdrop) mobileNavBackdrop.classList.remove('is-open');
      });
    }

    // Delegated clicks for Page Navigation, Scroll Targets, Category links, Add to Cart, Steppers, Quick View, Pagination
    document.addEventListener('click', (e) => {
      // Sub-Page Navigation (`home` | `produk` | `checkout` | `akun`)
      const navPageTrigger = e.target.closest('[data-nav-page]');
      if (navPageTrigger) {
        e.preventDefault();
        const targetPage = navPageTrigger.getAttribute('data-nav-page');
        const accountTab = navPageTrigger.getAttribute('data-account-tab');
        if (megaItem) megaItem.classList.remove('is-open');
        if (mobileNavBackdrop) mobileNavBackdrop.classList.remove('is-open');
        navigateToPage(targetPage, accountTab ? { accountTab } : undefined);
        return;
      }

      // Account tab switcher
      const accTabBtn = e.target.closest('[data-account-tab-btn]');
      if (accTabBtn) {
        state.accountTab = accTabBtn.getAttribute('data-account-tab-btn') || 'profile';
        renderAccountPage();
        return;
      }

      // Logout Account
      if (e.target.closest('#shdLogoutBtn')) {
        state.user = null;
        saveJsonStorage('sadhastera_user_v1', null);
        renderAccountPage();
        showToast('Anda telah keluar dari akun.');
        return;
      }

      // Smooth Scroll Target on Home Landing Page
      const scrollTrigger = e.target.closest('[data-scroll-target]');
      if (scrollTrigger) {
        e.preventDefault();
        const targetId = scrollTrigger.getAttribute('data-scroll-target');
        if (megaItem) megaItem.classList.remove('is-open');
        if (mobileNavBackdrop) mobileNavBackdrop.classList.remove('is-open');
        if (state.activePage !== 'home') {
          navigateToPage('home', { scrollTarget: targetId });
        } else {
          const el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }

      // Landing Page Featured Showcase Tabs
      const featuredTab = e.target.closest('[data-featured-cat]');
      if (featuredTab) {
        state.featuredCategory = featuredTab.getAttribute('data-featured-cat') || 'all';
        renderFeaturedProducts();
        return;
      }

      // Gallery Lightbox Preview
      const galleryTile = e.target.closest('[data-gallery-img]');
      if (galleryTile) {
        const imgSrc = sanitizeSafeUrl(galleryTile.getAttribute('data-gallery-img'));
        const imgTitle = galleryTile.getAttribute('data-gallery-title') || 'Galeri Sadhastera Stationery';
        const imgDesc = galleryTile.getAttribute('data-gallery-desc') || '';
        const modal = document.getElementById('shdQuickViewModal');
        const content = document.getElementById('shdModalContent');
        if (modal && content && imgSrc) {
          content.innerHTML = `
            <div style="grid-column:1 / -1;">
              <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(imgTitle)}" class="shd-lightbox-img">
              <div style="margin-top:14px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;">
                <div>
                  <h3 style="font-size:18px;font-weight:800;margin-bottom:4px;">${escapeHtml(imgTitle)}</h3>
                  <p style="font-size:13.5px;color:var(--shd-text-secondary);margin:0;">${escapeHtml(imgDesc)}</p>
                </div>
                <a href="https://maps.google.com/?q=Jl.+WR.+Supratman+Utara,+Bangjo+Pasar+Mati,+Cangkrep+Lor,+Purworejo" target="_blank" rel="noopener noreferrer" class="shd-btn shd-btn--primary shd-btn--sm">Lihat di Google Maps ↗</a>
              </div>
            </div>
          `;
          modal.classList.add('is-open');
        }
        return;
      }

      // Copy Store Address to Clipboard
      const copyAddrBtn = e.target.closest('[data-copy-address]');
      if (copyAddrBtn) {
        const addr =
          copyAddrBtn.getAttribute('data-copy-address') ||
          'Jl. WR. Supratman Utara, Bangjo Pasar Mati, Cangkrep Lor, Purworejo';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(addr).then(() => {
            showToast('Alamat toko berhasil disalin ke clipboard!');
          });
        } else {
          showToast(addr);
        }
        return;
      }

      // Toggle Break-UI Bar on demand
      if (e.target.closest('[data-toggle-breakui]')) {
        e.preventDefault();
        const existing = document.querySelector('.shd-breakui-bar');
        if (existing) existing.remove();
        else initBreakUiToolbar(true);
        return;
      }

      // Category / Subcategory jump links (Mega Menu, Solution Cards, Category Cards, Footer) -> Opens Produk Sub-Page
      const catTrigger = e.target.closest('[data-filter-cat]');
      if (catTrigger) {
        e.preventDefault();
        const catSlug = catTrigger.getAttribute('data-filter-cat') || 'all';
        const subName = catTrigger.getAttribute('data-filter-sub') || 'all';
        state.category = catSlug;
        state.subcategory = subName;
        state.currentPage = 1;

        const radio = Array.from(document.querySelectorAll('input[name="shd_cat_filter"]')).find(
          (el) => el.value === catSlug
        );
        if (radio) radio.checked = true;
        if (megaItem) megaItem.classList.remove('is-open');
        if (mobileNavBackdrop) mobileNavBackdrop.classList.remove('is-open');

        updateSubcategoryOptions();
        navigateToPage('produk', { scrollTarget: 'katalog-produk' });
        return;
      }

      // Switch to Compact Wholesale view shortcut -> Opens Produk Sub-Page in Compact Row view
      const viewShortcut = e.target.closest('[data-switch-view]');
      if (viewShortcut) {
        e.preventDefault();
        state.viewMode = viewShortcut.getAttribute('data-switch-view') === 'compact' ? 'compact' : 'grid';
        savePrefsToStorage();
        if (mobileNavBackdrop) mobileNavBackdrop.classList.remove('is-open');
        navigateToPage('produk', { scrollTarget: 'katalog-produk' });
        return;
      }

      // View mode buttons (Grid vs Compact Row)
      const viewBtn = e.target.closest('[data-view-mode]');
      if (viewBtn) {
        state.viewMode = viewBtn.getAttribute('data-view-mode') === 'compact' ? 'compact' : 'grid';
        savePrefsToStorage();
        renderCatalog();
        return;
      }

      // Add to cart button on Product Card or Single template
      const addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) {
        const prodId = Number(addBtn.getAttribute('data-add-cart'));
        const curr = state.cart[prodId] ? state.cart[prodId].qty : 0;
        setCartQuantity(prodId, curr + 1);
        return;
      }

      // Inline Quantity Stepper `-` and `+` buttons
      const stepBtn = e.target.closest('[data-step-id]');
      if (stepBtn) {
        const prodId = Number(stepBtn.getAttribute('data-step-id'));
        const delta = Number(stepBtn.getAttribute('data-step-delta'));
        const curr = state.cart[prodId] ? state.cart[prodId].qty : 0;
        setCartQuantity(prodId, curr + delta);
        return;
      }

      // Quick View Modal trigger
      const qvTrigger = e.target.closest('[data-quickview-id]');
      if (qvTrigger) {
        const prodId = Number(qvTrigger.getAttribute('data-quickview-id'));
        openQuickViewModal(prodId);
        return;
      }

      // Modal variant selection
      const modalVarBtn = e.target.closest('[data-modal-variant]');
      if (modalVarBtn && state.modalProductId) {
        state.modalSelectedVariant = Number(modalVarBtn.getAttribute('data-modal-variant'));
        const prod = findProductById(state.modalProductId);
        if (prod) renderQuickViewModalContent(prod);
        return;
      }

      // Modal tier row click to jump quantity
      const modalTierRow = e.target.closest('[data-set-modal-qty]');
      if (modalTierRow && state.modalProductId) {
        state.modalQty = Number(modalTierRow.getAttribute('data-set-modal-qty'));
        const prod = findProductById(state.modalProductId);
        if (prod) renderQuickViewModalContent(prod);
        return;
      }

      // Modal quantity +/- buttons
      const modalDeltaBtn = e.target.closest('[data-modal-qty-delta]');
      if (modalDeltaBtn && state.modalProductId) {
        const delta = Number(modalDeltaBtn.getAttribute('data-modal-qty-delta'));
        state.modalQty = Math.max(1, state.modalQty + delta);
        const prod = findProductById(state.modalProductId);
        if (prod) renderQuickViewModalContent(prod);
        return;
      }

      // Modal commit to cart button
      if (e.target.closest('#shdModalCommitCartBtn') && state.modalProductId) {
        const prod = findProductById(state.modalProductId);
        if (prod) {
          const variants = Array.isArray(prod.variants) ? prod.variants : [];
          const chosenVar =
            variants[state.modalSelectedVariant] && variants[state.modalSelectedVariant].label
              ? variants[state.modalSelectedVariant].label
              : 'Standar';
          setCartQuantity(prod.id, state.modalQty, chosenVar);
          document.getElementById('shdQuickViewModal').classList.remove('is-open');
        }
        return;
      }

      // Pagination buttons
      const pageBtn = e.target.closest('.shd-page-btn[data-page]');
      if (pageBtn && !pageBtn.disabled) {
        state.currentPage = Number(pageBtn.getAttribute('data-page'));
        renderCatalog();
        const catalogEl = document.getElementById('katalog-produk');
        if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    });

    // Direct quantity input typing on cards or cart
    document.addEventListener('change', (e) => {
      const qtyInput = e.target.closest('[data-qty-input-id]');
      if (qtyInput) {
        const prodId = Number(qtyInput.getAttribute('data-qty-input-id'));
        setCartQuantity(prodId, Number(qtyInput.value));
        return;
      }

      const modalQtyInput = e.target.closest('#shdModalQtyInput');
      if (modalQtyInput && state.modalProductId) {
        state.modalQty = Math.max(1, Number(modalQtyInput.value) || 1);
        const prod = findProductById(state.modalProductId);
        if (prod) renderQuickViewModalContent(prod);
        return;
      }

      // Category radio in sidebar
      if (e.target.name === 'shd_cat_filter') {
        state.category = e.target.value;
        state.subcategory = 'all';
        state.currentPage = 1;
        updateSubcategoryOptions();
        renderCatalog();
        return;
      }

      // Brand checkboxes in sidebar
      if (e.target.name === 'shd_brand_filter') {
        if (e.target.checked) {
          state.brands.add(e.target.value);
        } else {
          state.brands.delete(e.target.value);
        }
        state.currentPage = 1;
        renderCatalog();
      }
    });

    // Toolbar controls (Subcategory, Sort, PerPage, Price Range, Toggles)
    const subSelect = document.getElementById('shdSubcategorySelect');
    if (subSelect) {
      subSelect.addEventListener('change', () => {
        state.subcategory = subSelect.value;
        state.currentPage = 1;
        renderCatalog();
      });
    }

    const sortSelect = document.getElementById('shdSortSelect');
    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        state.sortBy = sortSelect.value;
        state.currentPage = 1;
        renderCatalog();
      });
    }

    const perPageSelect = document.getElementById('shdPerPageSelect');
    if (perPageSelect) {
      perPageSelect.addEventListener('change', () => {
        state.perPage = [12, 20, 40].includes(Number(perPageSelect.value)) ? Number(perPageSelect.value) : 20;
        state.currentPage = 1;
        savePrefsToStorage();
        renderCatalog();
      });
    }

    const minPriceEl = document.getElementById('shdMinPriceInput');
    const maxPriceEl = document.getElementById('shdMaxPriceInput');
    [minPriceEl, maxPriceEl].forEach((el) => {
      if (!el) return;
      el.addEventListener('input', () => {
        state.minPrice = minPriceEl && minPriceEl.value !== '' ? Number(minPriceEl.value) : null;
        state.maxPrice = maxPriceEl && maxPriceEl.value !== '' ? Number(maxPriceEl.value) : null;
        state.currentPage = 1;
        renderCatalog();
      });
    });

    const wsCheck = document.getElementById('shdFilterWholesaleOnly');
    if (wsCheck) {
      wsCheck.addEventListener('change', () => {
        state.wholesaleOnly = wsCheck.checked;
        state.currentPage = 1;
        renderCatalog();
      });
    }

    const rsCheck = document.getElementById('shdFilterReadyStock');
    if (rsCheck) {
      rsCheck.addEventListener('change', () => {
        state.readyStockOnly = rsCheck.checked;
        state.currentPage = 1;
        renderCatalog();
      });
    }

    const resetBtn = document.getElementById('shdResetFiltersBtn');
    if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);

    // Catalog Search Input (Debounced)
    const catalogSearch = document.getElementById('shdCatalogSearchInput');
    if (catalogSearch) {
      let timer = null;
      catalogSearch.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          state.searchQuery = catalogSearch.value;
          state.currentPage = 1;
          renderCatalog();
        }, 120);
      });
    }

    // Header Global Live Search with Autocomplete Dropdown & "/" Shortcut
    const globalSearch = document.getElementById('shdGlobalSearch');
    const suggestBox = document.getElementById('shdSearchSuggest');
    if (globalSearch && suggestBox) {
      globalSearch.addEventListener('input', () => {
        const q = globalSearch.value.trim().toLowerCase();
        state.searchQuery = globalSearch.value;
        if (catalogSearch) catalogSearch.value = globalSearch.value;
        state.currentPage = 1;
        renderCatalog();

        if (q.length < 1) {
          suggestBox.classList.remove('is-open');
          return;
        }

        const matches = getActiveProductPool()
          .filter((p) =>
            `${p.title} ${p.brand} ${p.sku} ${p.subcategory}`.toLowerCase().includes(q)
          )
          .slice(0, 6);

        if (matches.length === 0) {
          suggestBox.innerHTML = `<div style="padding:12px 14px;font-size:12.5px;color:var(--shd-text-muted);">Tidak ditemukan SKU untuk "${escapeHtml(
            globalSearch.value
          )}"</div>`;
        } else {
          suggestBox.innerHTML = matches
            .map(
              (m) => `
              <div class="shd-suggest-item" data-quickview-id="${m.id}">
                <div class="shd-suggest-item__info">
                  <div class="shd-suggest-item__title">${escapeHtml(m.title)}</div>
                  <div class="shd-suggest-item__meta">${escapeHtml(m.brand)} • SKU: ${escapeHtml(
                m.sku
              )} • Grosir ≥${m.wholesale_min}: ${formatRupiah(m.wholesale_price)}</div>
                </div>
                <div class="shd-suggest-item__price">${formatRupiah(m.price)}</div>
              </div>
            `
            )
            .join('');
        }
        suggestBox.classList.add('is-open');
      });

      document.addEventListener('click', (e) => {
        if (!globalSearch.contains(e.target) && !suggestBox.contains(e.target)) {
          suggestBox.classList.remove('is-open');
        }
      });

      globalSearch.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          suggestBox.classList.remove('is-open');
          navigateToPage('produk', { scrollTarget: 'katalog-produk' });
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === '/' && document.activeElement !== globalSearch && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
          e.preventDefault();
          globalSearch.focus();
        }
      });
    }

    // Modal & Cart Drawer Open/Close
    const qvModal = document.getElementById('shdQuickViewModal');
    const qvClose = document.getElementById('shdModalCloseBtn');
    if (qvModal && qvClose) {
      qvClose.addEventListener('click', () => qvModal.classList.remove('is-open'));
      qvModal.addEventListener('click', (e) => {
        if (e.target === qvModal) qvModal.classList.remove('is-open');
      });
    }

    const cartBackdrop = document.getElementById('shdCartDrawerBackdrop');
    const cartOpenBtn = document.getElementById('shdCartOpenBtn');
    const cartCloseBtn = document.getElementById('shdCartCloseBtn');
    if (cartBackdrop && cartOpenBtn && cartCloseBtn) {
      cartOpenBtn.addEventListener('click', () => cartBackdrop.classList.add('is-open'));
      cartCloseBtn.addEventListener('click', () => cartBackdrop.classList.remove('is-open'));
      cartBackdrop.addEventListener('click', (e) => {
        if (e.target === cartBackdrop) cartBackdrop.classList.remove('is-open');
      });
    }

    // Mobile Filter Drawer Toggle & Close
    const mobileFilterBtn = document.getElementById('shdMobileFilterBtn');
    const mobileFilterCloseBtn = document.getElementById('shdMobileFilterCloseBtn');
    const mobileFilterApplyBtn = document.getElementById('shdMobileFilterApplyBtn');
    const filterSidebar = document.getElementById('shdFilterSidebar');
    if (mobileFilterBtn && filterSidebar) {
      mobileFilterBtn.addEventListener('click', () => {
        filterSidebar.classList.toggle('is-mobile-open');
      });
    }
    [mobileFilterCloseBtn, mobileFilterApplyBtn].forEach((btn) => {
      if (btn && filterSidebar) {
        btn.addEventListener('click', () => filterSidebar.classList.remove('is-mobile-open'));
      }
    });

    // Mobile Drawer Quick Search (Enter jumps to Produk Sub-Page)
    const mobileDrawerSearch = document.getElementById('shdMobileDrawerSearch');
    if (mobileDrawerSearch) {
      mobileDrawerSearch.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          state.searchQuery = mobileDrawerSearch.value;
          state.currentPage = 1;
          if (catalogSearch) catalogSearch.value = mobileDrawerSearch.value;
          if (globalSearch) globalSearch.value = mobileDrawerSearch.value;
          if (mobileNavBackdrop) mobileNavBackdrop.classList.remove('is-open');
          navigateToPage('produk', { scrollTarget: 'katalog-produk' });
        }
      });
    }

    // Digital Printing Calculator Inputs & Add to Cart
    ['shdPrintProduct', 'shdPrintFinishing', 'shdPrintQty'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', updatePrintingCalculator);
        el.addEventListener('change', updatePrintingCalculator);
      }
    });

    const fileInput = document.getElementById('shdPrintFileInput');
    const fileNameLabel = document.getElementById('shdPrintFileName');
    if (fileInput && fileNameLabel) {
      fileInput.addEventListener('change', () => {
        if (fileInput.files && fileInput.files[0]) {
          state.uploadedDesignFileName = fileInput.files[0].name;
          fileNameLabel.textContent = `✓ File Terpilih: ${state.uploadedDesignFileName}`;
          fileNameLabel.style.color = 'var(--shd-mint)';
        }
      });
    }

    const calcAddBtn = document.getElementById('shdCalcAddToCartBtn');
    if (calcAddBtn) {
      calcAddBtn.addEventListener('click', () => {
        const prodSelect = document.getElementById('shdPrintProduct');
        const finSelect = document.getElementById('shdPrintFinishing');
        const qtyInput = document.getElementById('shdPrintQty');
        const notesInput = document.getElementById('shdPrintNotes');
        if (!prodSelect || !qtyInput) return;

        const prodId = Number(prodSelect.value);
        const qty = Math.max(1, Number(qtyInput.value) || 1);
        const finText = finSelect ? finSelect.options[finSelect.selectedIndex].text : 'Standar';
        const noteParts = [];
        if (notesInput && notesInput.value.trim()) noteParts.push(notesInput.value.trim());
        if (state.uploadedDesignFileName) noteParts.push(`File: ${state.uploadedDesignFileName}`);

        setCartQuantity(prodId, qty, finText, noteParts.join(' | '));
        if (cartBackdrop) cartBackdrop.classList.add('is-open');
      });
    }

    // Cart Drawer -> Lanjutkan ke Checkout Page
    const proceedCheckoutBtn = document.getElementById('shdProceedCheckoutBtn');
    if (proceedCheckoutBtn) {
      proceedCheckoutBtn.addEventListener('click', () => {
        const hasValidItems = Object.values(state.cart).some((entry) => findProductById(entry.productId));
        if (!hasValidItems) {
          showToast('Keranjang masih kosong. Pilih produk terlebih dahulu.');
          return;
        }
        if (cartBackdrop) cartBackdrop.classList.remove('is-open');
        navigateToPage('checkout');
      });
    }

    // Persist Guest Checkout Draft automatically while typing
    ['shdChkName', 'shdChkPhone', 'shdChkMethod', 'shdChkAddress'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', saveCheckoutDraftFromDom);
        el.addEventListener('change', saveCheckoutDraftFromDom);
      }
    });

    // Persist Printing Calculator selections automatically for guests
    ['shdPrintProduct', 'shdPrintFinishing', 'shdPrintQty'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', savePrefsToStorage);
    });

    // Checkout Form Submit & Send WA
    const checkoutForm = document.getElementById('shdCheckoutForm');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const validEntries = Object.values(state.cart).filter((entry) => findProductById(entry.productId));
        if (validEntries.length === 0) {
          showToast('Keranjang belanja Anda masih kosong.');
          return;
        }
        const name = (document.getElementById('shdChkName')?.value || '').trim().slice(0, 120);
        const phone = (document.getElementById('shdChkPhone')?.value || '').trim().slice(0, 24);
        const method = (document.getElementById('shdChkMethod')?.value || 'Ambil di Toko').trim().slice(0, 120);
        const address = (document.getElementById('shdChkAddress')?.value || '').trim().slice(0, 500);

        if (name.length < 2) {
          showToast('Masukkan nama lengkap minimal 2 karakter.');
          return;
        }
        if (!isValidIndoPhone(phone)) {
          showToast('Masukkan nomor WhatsApp/telepon yang valid (contoh: 081234567890).');
          return;
        }
        if (address.length < 5) {
          showToast('Lengkapi alamat pengiriman atau catatan pengambilan di toko.');
          return;
        }

        let total = 0;
        const items = validEntries.map((entry) => {
          const prod = findProductById(entry.productId);
          const qty = clampInt(entry.qty, 1, 9999, 1);
          const unitPrice = prod ? getEffectiveUnitPrice(prod, qty) : 0;
          total += unitPrice * qty;
          return { title: prod ? prod.title : 'Produk', qty, unitPrice };
        });

        const order = {
          code: 'ORD-' + String(Date.now()).slice(-6),
          date: new Date().toLocaleString('id-ID'),
          customerName: name,
          phone,
          method,
          address,
          items,
          total,
          status: 'Menunggu Konfirmasi',
        };

        state.orders.unshift(order);
        saveJsonStorage(STORAGE_KEYS.ORDERS, state.orders);
        saveJsonStorage(STORAGE_KEYS.CHECKOUT_DRAFT, null);
        state.cart = {};
        saveCartToStorage();
        renderCartDrawer();
        renderFeaturedProducts();
        renderCatalog();
        renderCheckoutPage();

        const conf = document.getElementById('shdCheckoutConfirmation');
        if (conf) {
          conf.style.display = 'block';
          conf.innerHTML = `
            <strong style="color:#065F46;">✓ Pesanan ${escapeHtml(order.code)} Berhasil Dibuat!</strong>
            <div style="font-size:13px;color:#047857;margin-top:4px;">
              Terima kasih, ${escapeHtml(name)}. Pesanan telah tersimpan di Riwayat Pesanan &amp; Dashboard Admin (${formatRupiah(total)}).
            </div>
          `;
        }
        showToast(`Pesanan ${order.code} berhasil dibuat!`);
      });
    }

    const chkSendWa = document.getElementById('shdCheckoutSendWaBtn');
    if (chkSendWa) chkSendWa.addEventListener('click', handleWhatsAppCheckout);

    // Account Login / Register / Admin Forms (delegated submit & status change)
    document.addEventListener('submit', (e) => {
      if (e.target.id === 'shdLoginForm') {
        e.preventDefault();
        const identifier = (document.getElementById('shdLoginEmail')?.value || '').trim().slice(0, 120);
        const pass = document.getElementById('shdLoginPass')?.value || '';
        if (!identifier || pass.length < 6) {
          showToast('Masukkan email/username dan kata sandi minimal 6 karakter.');
          return;
        }
        const accounts = loadJsonStorage(STORAGE_KEYS.ACCOUNTS, {});
        const normKey = identifier.toLowerCase();
        const existingAcc = accounts && typeof accounts === 'object' ? accounts[normKey] : null;
        const passDigest = hashClientCredential(normKey, pass);

        if (existingAcc) {
          if (existingAcc.passDigest !== passDigest) {
            showToast('Kata sandi tidak sesuai dengan akun terdaftar.');
            return;
          }
          state.user = {
            name: String(existingAcc.name || 'Pelanggan').slice(0, 80),
            email: String(existingAcc.email || identifier).slice(0, 120),
            phone: String(existingAcc.phone || '081234567890').slice(0, 20),
          };
        } else {
          state.user = {
            name: (identifier.split('@')[0] || 'Pelanggan').slice(0, 80),
            email: identifier,
            phone: '081234567890',
          };
        }
        saveJsonStorage(STORAGE_KEYS.USER, state.user);
        renderAccountPage();
        showToast('Berhasil masuk ke akun Sadhastera Stationery.');
      } else if (e.target.id === 'shdRegisterForm') {
        e.preventDefault();
        const name = (document.getElementById('shdRegName')?.value || '').trim().slice(0, 80);
        const email = (document.getElementById('shdRegEmail')?.value || '').trim().slice(0, 120);
        const phone = (document.getElementById('shdRegPhone')?.value || '').trim().slice(0, 20);
        const pass = document.getElementById('shdRegPass')?.value || '';
        if (name.length < 2 || !isValidEmail(email)) {
          showToast('Masukkan nama lengkap dan alamat email yang valid.');
          return;
        }
        if (!isValidIndoPhone(phone)) {
          showToast('Masukkan nomor WhatsApp aktif yang valid (contoh: 081234567890).');
          return;
        }
        if (pass.length < 6) {
          showToast('Kata sandi minimal 6 karakter.');
          return;
        }
        const normEmail = email.toLowerCase();
        const accounts = loadJsonStorage(STORAGE_KEYS.ACCOUNTS, {});
        const safeAccounts = accounts && typeof accounts === 'object' && !Array.isArray(accounts) ? accounts : {};
        safeAccounts[normEmail] = {
          name,
          email,
          phone,
          passDigest: hashClientCredential(normEmail, pass),
        };
        saveJsonStorage(STORAGE_KEYS.ACCOUNTS, safeAccounts);

        state.user = { name, email, phone };
        saveJsonStorage(STORAGE_KEYS.USER, state.user);
        renderAccountPage();
        showToast('Pendaftaran akun berhasil!');
      } else if (e.target.id === 'shdAdminAddProdForm') {
        e.preventDefault();
        const title = (document.getElementById('shdAdmTitle')?.value || '').trim().slice(0, 180);
        const catSlug = document.getElementById('shdAdmCat')?.value || 'alat-tulis-pensil';
        const price = clampInt(document.getElementById('shdAdmPrice')?.value, 500, 100000000, 10000);
        const desc = (document.getElementById('shdAdmDesc')?.value || '').trim().slice(0, 600);
        if (title.length < 2) {
          showToast('Masukkan nama produk minimal 2 karakter.');
          return;
        }
        const catObj = (storeConfig.categories || []).find((c) => c.slug === catSlug);
        const rawProd = {
          id: Date.now(),
          sku: 'ADM-' + String(Date.now()).slice(-4),
          slug: 'produk-' + Date.now(),
          title,
          category: catObj ? catObj.slug : 'alat-tulis-pensil',
          category_label: catObj ? catObj.name : 'Alat Tulis & Pensil',
          subcategory: (catObj && catObj.subitems && catObj.subitems[0]) || 'Umum',
          brand: 'Sadhastera Stationery',
          price,
          wholesale_min: 12,
          wholesale_price: Math.round(price * 0.85),
          tier_50_price: Math.round(price * 0.78),
          unit: 'Pcs',
          stock: 100,
          sold: 10,
          badge: 'Baru',
          is_printing: catSlug === 'digital-printing',
          variants: [{ label: 'Standar', color: '#5B4CFF' }],
          specs: ['Produk Resmi Sadhastera Stationery'],
          description: desc || 'Produk alat tulis berkualitas tersedia di Sadhastera Stationery Purworejo.',
          svg_markup: (DEMO_PRODUCTS[0] && DEMO_PRODUCTS[0].svg_markup) || '',
        };
        const newProd = sanitizeProductRecord(rawProd);
        if (!newProd) return;
        DEMO_PRODUCTS.unshift(newProd);
        const saved = loadJsonStorage(STORAGE_KEYS.CUSTOM_PRODUCTS, []);
        const safeSaved = Array.isArray(saved) ? saved : [];
        safeSaved.unshift(newProd);
        saveJsonStorage(STORAGE_KEYS.CUSTOM_PRODUCTS, safeSaved);
        renderCatalog();
        renderFeaturedProducts();
        e.target.reset();
        showToast(`Produk "${title}" ditambahkan ke katalog!`);
      }
    });

    document.addEventListener('change', (e) => {
      const ordSel = e.target.closest('[data-admin-order-status]');
      if (ordSel) {
        const idx = Number(ordSel.getAttribute('data-admin-order-status'));
        const allowed = ['Menunggu Konfirmasi', 'Diproses Toko', 'Siap Diambil / Dikirim', 'Selesai'];
        if (state.orders[idx] && allowed.includes(ordSel.value)) {
          state.orders[idx].status = ordSel.value;
          saveJsonStorage(STORAGE_KEYS.ORDERS, state.orders);
          showToast(`Status ${state.orders[idx].code} diperbarui menjadi "${ordSel.value}".`);
        }
      }
    });

    // Global Escape key closes modals, drawers & dropdowns (Accessibility & UX)
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (qvModal) qvModal.classList.remove('is-open');
      if (cartBackdrop) cartBackdrop.classList.remove('is-open');
      if (mobileNavBackdrop) mobileNavBackdrop.classList.remove('is-open');
      if (filterSidebar) filterSidebar.classList.remove('is-mobile-open');
      if (suggestBox) suggestBox.classList.remove('is-open');
      if (megaItem && megaTrigger) {
        megaItem.classList.remove('is-open');
        megaTrigger.setAttribute('aria-expanded', 'false');
      }
    });

    // Cross-tab synchronization for guest cart, orders & account
    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEYS.CART || e.key === STORAGE_KEYS.LEGACY_CART) {
        state.cart = loadCartFromStorage();
        renderCartDrawer();
        renderFeaturedProducts();
        renderCatalog();
        if (state.activePage === 'checkout') renderCheckoutPage();
      } else if (e.key === STORAGE_KEYS.ORDERS) {
        state.orders = loadOrdersFromStorage();
        if (state.activePage === 'akun') renderAccountPage();
      } else if (e.key === STORAGE_KEYS.USER) {
        state.user = loadUserFromStorage();
        if (state.activePage === 'akun') renderAccountPage();
      }
    });

    // WhatsApp Checkout Button
    const waBtn = document.getElementById('shdCheckoutWaBtn');
    if (waBtn) waBtn.addEventListener('click', handleWhatsAppCheckout);

    // Floating WhatsApp Bubble: stay visible for first 5s, hide 2.5s after scrolling, reappear after 5.5s idle
    const waBubble = document.querySelector('.shd-wa-fab__bubble');
    if (waBubble) {
      const initialGraceUntil = Date.now() + 5000;
      let waHideTimer = null;
      let waIdleTimer = null;

      window.addEventListener(
        'scroll',
        () => {
          clearTimeout(waIdleTimer);
          const remainingGrace = Math.max(0, initialGraceUntil - Date.now());
          const hideDelay = Math.max(2500, remainingGrace);

          if (!waBubble.classList.contains('is-hidden') && !waHideTimer) {
            waHideTimer = setTimeout(() => {
              waBubble.classList.add('is-hidden');
              waHideTimer = null;
            }, hideDelay);
          }

          waIdleTimer = setTimeout(() => {
            clearTimeout(waHideTimer);
            waHideTimer = null;
            waBubble.classList.remove('is-hidden');
          }, 5500);
        },
        { passive: true }
      );
    }
  }

  // Initialize on DOMContentLoaded
  document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const h = window.location.hash;
    const initialPage =
      h.startsWith('#/produk') || params.get('page') === 'produk'
        ? 'produk'
        : h.startsWith('#/checkout')
        ? 'checkout'
        : h.startsWith('#/akun')
        ? 'akun'
        : 'home';

    // Restore persisted guest UI & calculator selections
    const perPageEl = document.getElementById('shdPerPageSelect');
    if (perPageEl && [12, 20, 40].includes(state.perPage)) {
      perPageEl.value = String(state.perPage);
    }
    const calcProdEl = document.getElementById('shdPrintProduct');
    if (calcProdEl && savedPrefs.printProduct) {
      const hasOpt = Array.from(calcProdEl.options).some((o) => o.value === savedPrefs.printProduct);
      if (hasOpt) calcProdEl.value = savedPrefs.printProduct;
    }
    const calcFinEl = document.getElementById('shdPrintFinishing');
    if (calcFinEl && savedPrefs.printFinishing) {
      const hasOpt = Array.from(calcFinEl.options).some((o) => o.value === savedPrefs.printFinishing);
      if (hasOpt) calcFinEl.value = savedPrefs.printFinishing;
    }
    const calcQtyEl = document.getElementById('shdPrintQty');
    if (calcQtyEl && savedPrefs.printQty) {
      calcQtyEl.value = String(savedPrefs.printQty);
    }

    updateSubcategoryOptions();
    initBreakUiToolbar();
    renderFeaturedProducts();
    renderCatalog();
    renderCartDrawer();
    updatePrintingCalculator();
    initEventListeners();
    navigateToPage(initialPage, { skipHash: true, preserveScroll: true });
  });
})();
