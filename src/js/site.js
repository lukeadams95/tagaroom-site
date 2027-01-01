// Shared behavior for every page: mobile menu, cart badge, Ecwid loader.
(() => {
  'use strict';

  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const CFG = window.TAR_CONFIG || {};
  const STORE_ID = CFG.ecwidStoreId || 1805034;
  const COUNT_KEY = 'tar_cart_count';

  /* ---------- Mobile menu ---------- */
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-mobile-menu]');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    });
    const subs = $$('[data-m-toggle]', menu);
    subs.forEach(t => t.addEventListener('click', e => {
      e.preventDefault();
      const willOpen = t.nextElementSibling.hidden;
      subs.forEach(o => { o.nextElementSibling.hidden = true; o.setAttribute('aria-expanded', 'false'); });
      t.nextElementSibling.hidden = !willOpen;
      t.setAttribute('aria-expanded', String(willOpen));
    }));
  }

  /* ---------- Review cards: Read more / Show less ---------- */
  $$('[data-more]').forEach(btn => btn.addEventListener('click', () => {
    const card = btn.closest('figure');
    const open = btn.getAttribute('aria-expanded') !== 'true';
    card.querySelector('[data-short]').hidden = open;
    card.querySelector('[data-full]').hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Show less' : 'Read more';
  }));

  /* ---------- Cart badge ----------
     Ecwid owns the cart. Pages that load Ecwid publish the count here so pages
     without the store can still show it. */
  const read = () => { try { return parseInt(localStorage.getItem(COUNT_KEY), 10) || 0; } catch (e) { return 0; } };
  const paint = n => $$('[data-cart-count]').forEach(el => { el.textContent = n; });
  const setCount = n => { try { localStorage.setItem(COUNT_KEY, String(n)); } catch (e) {} paint(n); };
  paint(read());
  window.addEventListener('storage', e => { if (e.key === COUNT_KEY) paint(read()); });

  /* ---------- Ecwid ---------- */
  let loading = null;
  // Load the Ecwid storefront script once.
  function loadEcwid() {
    if (loading) return loading;
    loading = new Promise((resolve, reject) => {
      if (window.xProductBrowser) return resolve();
      // Shop and cart pages start downloading Ecwid in <head> (see partials.mjs).
      const early = document.getElementById('ecwid-script');
      if (early) {
        early.addEventListener('load', () => resolve());
        early.addEventListener('error', () => reject(new Error('Ecwid failed to load')));
        return;
      }
      window.ec = window.ec || {};
      window.ec.config = Object.assign(window.ec.config || {}, CFG.ecwidConfig || {});
      const s = document.createElement('script');
      s.setAttribute('data-cfasync', 'false');
      s.charset = 'utf-8';
      s.src = `https://app.ecwid.com/script.js?${STORE_ID}&data_platform=code`;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error('Ecwid failed to load'));
      document.body.appendChild(s);
    });
    return loading;
  }

  // Resolves with window.Ecwid once its JS API is ready, and keeps the badge in sync.
  let api = null;
  function onApi() {
    if (api) return api;
    api = new Promise(resolve => {
      const ready = () => {
        window.Ecwid.OnCartChanged.add(cart => setCount(cart.productsQuantity || 0));
        window.Ecwid.Cart.get(cart => setCount(cart.productsQuantity || 0));
        resolve(window.Ecwid);
      };
      const wait = () => (window.Ecwid && window.Ecwid.OnAPILoaded ? window.Ecwid.OnAPILoaded.add(ready) : setTimeout(wait, 50));
      wait();
    });
    return api;
  }


  /* ---------- Back button on store pages ----------
     Ecwid can add a history entry by itself (e.g. rewriting a product URL right
     after opening it), which makes visitors press Back twice. Only navigation
     the visitor started gets a new entry; anything else replaces the current one. */
  function guardHistory() {
    if (guardHistory.done) return;
    guardHistory.done = true;
    let userNav = false;
    const mark = () => { userNav = true; };
    window.addEventListener('pointerdown', mark, true);
    window.addEventListener('keydown', mark, true);
    const push = history.pushState.bind(history);
    history.pushState = (state, title, url) => {
      if (!userNav) return history.replaceState(state, title, url);
      userNav = false;
      return push(state, title, url);
    };
  }

  // Mount the Ecwid product browser into `el` (same options as the designs).
  async function mountStore(el, { categoryId } = {}) {
    guardHistory();
    await loadEcwid();
    const args = ['categoriesPerRow=3', 'views=grid(20,3) list(60) table(60)', 'categoryView=grid', 'searchView=list'];
    if (categoryId) args.push('defaultCategoryId=' + categoryId);
    args.push('id=' + el.id);
    window.xProductBrowser.apply(null, args);
    return onApi();
  }

  // On store pages, Ecwid's own cart route opens the custom cart page instead.
  // cart.html links back with ?native-cart when it needs Ecwid's cart itself.
  function routeCartToCartPage() {
    const go = () => {
      if (/^#!\/~\/cart\b/.test(location.hash) && !/native-cart/.test(location.search)) {
        location.href = (window.TAR_ROOT || '') + 'cart.html';
      }
    };
    window.addEventListener('hashchange', go);
    go();
  }

  /* ---------- Ecwid ecommerce events -> GA4 ----------
     Purchase fires when Ecwid reports a placed order. generate_lead fires once
     per checkout when checkout has the shopper's email. Contact-form
     generate_lead stays in contact.js. */
  function sendGa(name, params) {
    if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
  }
  function orderItems(order) {
    const items = order && Array.isArray(order.items) ? order.items : [];
    return items.map(it => ({
      item_id: String(it.productId || it.id || ''),
      item_name: it.name || '',
      quantity: it.quantity || 1,
      price: typeof it.price === 'number' ? it.price : undefined,
    }));
  }
  function trackEcwidGa4() {
    if (trackEcwidGa4.done) return;
    if (!document.getElementById('ecwid-script')) return;
    trackEcwidGa4.done = true;
    onApi().then(Ecwid => {
      if (Ecwid.OnOrderPlaced && typeof Ecwid.OnOrderPlaced.add === 'function') {
        Ecwid.OnOrderPlaced.add(order => {
          if (!order) return;
          const id = String(order.orderNumber || order.vendorOrderNumber || order.id || '');
          try {
            if (id && sessionStorage.getItem('tar_purchase_' + id)) return;
            if (id) sessionStorage.setItem('tar_purchase_' + id, '1');
          } catch (e) {}
          sendGa('purchase', {
            transaction_id: id,
            value: typeof order.total === 'number' ? order.total : undefined,
            currency: order.currency || 'USD',
            items: orderItems(order),
          });
        });
      }
      const lead = (order) => {
        const email = order && (order.email || (order.customer && order.customer.email));
        if (!email) return;
        try {
          if (sessionStorage.getItem('tar_ecwid_lead')) return;
          sessionStorage.setItem('tar_ecwid_lead', '1');
        } catch (e) {}
        sendGa('generate_lead', { form_name: 'ecwid_checkout', method: 'ecwid' });
      };
      if (Ecwid.OnCheckoutStepChanged && typeof Ecwid.OnCheckoutStepChanged.add === 'function') {
        Ecwid.OnCheckoutStepChanged.add(() => {
          if (Ecwid.Cart && Ecwid.Cart.get) Ecwid.Cart.get(lead);
        });
      }
    }).catch(() => {});
  }
  trackEcwidGa4();

  window.TAR = { loadEcwid, mountStore, onApi, setCount, routeCartToCartPage, config: CFG };
})();
