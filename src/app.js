import { business, getProduct, isAvailable, products } from './catalog.js';
import { calculatorPage, makeBrief, quoteQuantityNote, quoteSummary } from './calculator-view.js';
import { addCartItem, persistCart, readCart, removeCartItem, updateCartQuantity } from './cart.js';
import { cartCopy, cartPage, updateCartEstimate } from './cart-view.js';
import { cataloguePage, catalogueParams, catalogueResults } from './catalogue-view.js';
import { copy } from './copy.js';
import { mountHeroCarousel } from './hero-carousel.js';
import { icon } from './icons.js';
import { mountPaperChase } from './paper-chase.js';
import { mountProductTape } from './product-tape.js';
import { getPricePresets, getStandardOrder, isSizeFieldRequired, normalizeDigits, parseCustomSizeValue } from './quote.js';
import { DEFAULT_LANGUAGE, categoryFromPath, categoryPath, categoryRoute, isPage, route, routeFromURL, routePath } from './routes.js';
import { renderHead } from './seo-head.js';
import { about, footer, gamePage, header, home, number, productDetail } from './views.js';

const app = document.querySelector('#app');
const notice = document.querySelector('#notice');
const skipLink = document.querySelector('.skip-link');
const updateProductTape = mountProductTape(document.querySelector('#product-tape'));
const siteBase = new URL(document.baseURI);
// Keep relative assets and links anchored to the site when History changes the path.
document.querySelector('base').href = siteBase.href;
const indexable = !document.documentElement.hasAttribute('data-site-private');
history.scrollRestoration = 'manual';
let language = DEFAULT_LANGUAGE;
let metadataKey;

let currentPage = null;
let catalogue = { category: 'all', query: '', order: '' };
let quote = emptyQuote('');
let cart = readCart();
let noticeTimer;
let unmountHeroCarousel = () => {};
let unmountPaperChase = () => {};
let galleryView;
let videoView;
let unmountPage;
let gameOverlay;
let paperChasePlayed = false;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let activePageTransition;
let navigationRequest = 0;

function emptyQuote(productId) {
  const found = getProduct(productId);
  const product = isAvailable(found) ? found : null;
  const standardOrder = getStandardOrder(product);
  return {
    productId: product?.id || '',
    quantity: standardOrder?.quantity ?? product?.minimum ?? '',
    preset: standardOrder?.presetIndex ?? 0,
    options: [],
    extraEnabled: false,
    extra: '',
  };
}

function readRoute() {
  const current = routeFromURL(new URL(location.href), siteBase) ??
    { path: 'not-found', lang: DEFAULT_LANGUAGE, params: new URLSearchParams() };
  const legacyHash = location.hash.startsWith('#/');
  if (legacyHash) {
    const [legacyPath, query = ''] = location.hash.slice(2).split('?');
    if (location.pathname === siteBase.pathname || location.pathname === siteBase.pathname + 'index.html') {
      try {
        const savedLanguage = localStorage.getItem('qaryatin-language');
        if (savedLanguage === 'en' || savedLanguage === 'ar') current.lang = savedLanguage;
      } catch { /* Local storage may be unavailable. */ }
    }
    current.path = isPage(legacyPath) ? legacyPath : 'not-found';
    current.params = new URLSearchParams(query);
  }
  const legacyCategory = current.path === 'catalogue' && current.params.has('category');
  if (legacyCategory) {
    const path = categoryPath(current.params.get('category'));
    if (categoryFromPath(path)) current.path = path;
    current.params.delete('category');
  }
  if (legacyHash || legacyCategory) {
    const url = routeURL(current.path, current.params, current.lang);
    if (!legacyHash) url.hash = location.hash;
    history.replaceState(history.state, '', url);
  }
  return current;
}

function routeURL(path, params, lang = language) {
  return new URL(route(path, params, lang), siteBase);
}

function readCatalogue(params, category) {
  return {
    category: category?.id || 'all',
    query: (params.get('q') || '').slice(0, 100),
    order: params.get('sort') === 'name' ? 'name' : '',
  };
}

function usePrerenderedDocument() {
  const page = app.dataset.prerenderedPage;
  if (!page || page === 'cart' || page === 'calculator' || page === 'not-found') return false;
  const { path, params, lang } = readRoute();
  if (routePath(path, lang) !== app.dataset.prerenderedRoute || (page === 'catalogue' && params.size)) return false;

  language = lang;
  currentPage = page;
  metadataKey = `${lang}/${path}`;
  if (page === 'catalogue') catalogue = readCatalogue(params, categoryFromPath(path));
  if (params.size) {
    app.querySelector('.language').href = routeURL(path, params, lang === 'ar' ? 'en' : 'ar');
    skipLink.href = routeURL(path, params).href + '#main';
  }
  if (cart.length) updateCartBadge();
  app.insertAdjacentHTML('beforeend', briefDialog(copy[lang]));
  mountPageControls();
  return true;
}

function render({ focusPage = false, animateEntry = false } = {}) {
  const { path, params, lang } = readRoute();
  language = lang;
  const t = copy[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  skipLink.textContent = t.skip;
  skipLink.href = routeURL(path, params).href + '#main';

  let content;
  const category = categoryFromPath(path);
  if (path === 'catalogue' || category) {
    currentPage = 'catalogue';
    catalogue = readCatalogue(params, category);
    content = cataloguePage(catalogue, t, language, params);
  } else if (path === 'image-catalogue') {
    currentPage = path;
    content = galleryView.galleryPage(language);
  } else if (path === 'game') {
    currentPage = 'game';
    content = gamePage(language);
  } else if (path === 'video-catalogue') {
    currentPage = path;
    content = videoView.videoCataloguePage(language);
  } else if (path.startsWith('product/')) {
    const found = getProduct(path.slice('product/'.length));
    const product = isAvailable(found) ? found : null;
    currentPage = product ? 'product' : 'not-found';
    const related = product ? products.filter(item => item.id !== product.id && item.category === product.category && isAvailable(item)).slice(0, 3) : [];
    content = productDetail(product, t, language, related);
  } else if (path === 'calculator') {
    const id = params.get('product') || '';
    if (currentPage !== 'calculator' || quote.productId !== id) {
      quote = emptyQuote(id);
    }
    currentPage = 'calculator';
    content = calculatorPage(quote, t, language);
  } else if (path === 'cart') {
    currentPage = 'cart';
    content = cartPage(cart, t, language);
  } else if (path === 'about') {
    currentPage = 'about';
    content = about(t, language);
  } else if (path === '') {
    currentPage = 'home';
    content = home(t, language);
  } else {
    currentPage = 'not-found';
    content = productDetail(null, t, language, []);
  }

  const pageKey = `${language}/${path}`;
  if (metadataKey !== pageKey) {
    document.head.querySelectorAll('[data-page-head]').forEach(node => node.remove());
    document.head.insertAdjacentHTML('beforeend', renderHead(path, language, { indexable }));
    metadataKey = pageKey;
  }
  const alternate = route(currentPage === 'not-found' ? '' : path, params, language === 'ar' ? 'en' : 'ar');
  unmountHeroCarousel();
  unmountPaperChase();
  unmountPage?.();
  unmountPage = undefined;
  app.innerHTML = header(currentPage, t, language, cart.length, alternate) +
    `<main id="main"${animateEntry ? ' class="page-enter"' : ''} tabindex="-1">${content}</main>` +
    footer(t, language) + briefDialog(t);
  mountPageControls();
  if (focusPage) {
    const restore = currentPage === 'catalogue' && history.state?.catalogueReturn;
    const card = restore && Array.from(document.querySelectorAll('.product-link'))
      .find(link => link.href === restore.productHref);
    window.scrollTo(0, restore ? restore.top : 0);
    (card || document.querySelector('#page-title'))?.focus({ preventScroll: true });
  }
}

// Keep the shop DOM (including unsaved dimensions and filters) intact behind the game route.
function openGame(link) {
  const from = location.href;
  const top = window.scrollY;
  const title = document.title;
  history.pushState(null, '', link.href);
  app.insertAdjacentHTML('beforeend', gamePage(language));
  const root = app.querySelector('#game-root');
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', root.querySelector('h1').textContent);
  const main = app.querySelector('#main');
  main.inert = true;
  document.title = root.querySelector('h1').textContent;
  root.querySelector('h1').focus({ preventScroll: true });
  const dispose = loadGame(root, language);
  gameOverlay = () => {
    dispose();
    root.remove();
    main.inert = false;
    document.title = title;
    window.scrollTo(0, top);
    link.focus({ preventScroll: true });
    gameOverlay = undefined;
    return location.href === from;
  };
}

function loadGame(root, lang) {
  const controller = new AbortController();
  let dispose;
  function fail(error) {
    if (controller.signal.aborted) return;
    controller.abort();
    dispose?.();
    const template = document.createElement('template');
    template.innerHTML = gamePage(lang);
    root.replaceChildren(...template.content.firstElementChild.childNodes);
    const support = error?.message === 'webgl2';
    root.querySelector('[role="status"]').textContent = lang === 'ar'
      ? (support ? 'اللعبة تتطلب متصفحًا يدعم الرسوم ثلاثية الأبعاد.' : 'تعذّر تحميل اللعبة.')
      : (support ? 'This game requires a browser with WebGL 2.' : 'The game could not load.');
    const retry = root.querySelector('button');
    retry.hidden = false;
    retry.onclick = () => location.reload();
    retry.focus();
  }
  const timeout = setTimeout(fail, 20000);
  import('./game/main.js').then(async ({ mount }) => {
    if (!controller.signal.aborted) dispose = await mount(root, lang, controller.signal, fail);
  }).catch(fail).finally(() => clearTimeout(timeout));
  return () => {
    clearTimeout(timeout);
    controller.abort();
    dispose?.();
  };
}

function mountPageControls() {
  if (currentPage === 'game') {
    unmountPage = loadGame(app.querySelector('#game-root'), language);
    return;
  }
  updateProductTape(language, document.querySelector('.footer-tape-controls'));
  unmountHeroCarousel = mountHeroCarousel(app.querySelector('[data-hero-carousel]'));
  unmountPaperChase = mountPaperChase(app.querySelector('#main'), {
    autoplay: !paperChasePlayed,
    onPlay() { paperChasePlayed = true; },
  });
  if (currentPage === 'catalogue') revealCatalogueCategory();
  if (currentPage === 'image-catalogue') unmountPage = galleryView.mountGallery(app.querySelector('#main'), language);
  if (currentPage === 'video-catalogue') unmountPage = videoView.mountVideoCatalogue(app.querySelector('#main'), language);
}

async function loadGalleryView(path) {
  if (path === 'image-catalogue') galleryView ??= await import('./gallery-view.js');
  if (path === 'video-catalogue') videoView ??= await import('./video-catalogue.js');
}

function renderNavigation({ path = readRoute().path, commit, switchLanguage = false, selectCategory = false } = {}) {
  const request = ++navigationRequest;
  activePageTransition?.skipTransition();

  async function update(animateEntry) {
    // A skipped native transition can still call its update after a newer navigation.
    if (request !== navigationRequest) return;
    if (path === 'image-catalogue' || path === 'video-catalogue') {
      try {
        await loadGalleryView(path);
      } catch (error) {
        if (request === navigationRequest) {
          console.error(error);
          commit?.();
          location.reload();
        }
        return;
      }
      if (request !== navigationRequest) return;
    }
    commit?.();
    render({ focusPage: !switchLanguage && !selectCategory, animateEntry });
    if (switchLanguage) app.querySelector('.language').focus({ preventScroll: true });
    if (selectCategory) app.querySelector('.filter-chip[aria-current="page"]').focus({ preventScroll: true });
  }

  const root = document.documentElement;
  const main = app.querySelector('#main');
  const canAnimate = !reducedMotion.matches && !document.hidden;
  if (!canAnimate || !document.startViewTransition || !main) {
    root.removeAttribute('data-page-transition');
    update(canAnimate);
    return;
  }

  root.setAttribute('data-page-transition', '');
  main.classList.add('page-leaving');
  const transition = document.startViewTransition(() => update(false));
  activePageTransition = transition;
  function finish() {
    if (activePageTransition !== transition) return;
    activePageTransition = undefined;
    root.removeAttribute('data-page-transition');
    main.classList.remove('page-leaving');
  }
  void transition.ready.catch(() => {});
  void transition.finished.then(finish, error => {
    finish();
    console.error(error);
  });
}

function revealCatalogueCategory() {
  const filters = document.querySelector('.filters');
  if (filters.scrollWidth <= filters.clientWidth) return;
  const active = filters.querySelector('[aria-current="page"]').getBoundingClientRect();
  const bounds = filters.getBoundingClientRect();
  if (active.left < bounds.left) filters.scrollLeft += active.left - bounds.left;
  if (active.right > bounds.right) filters.scrollLeft += active.right - bounds.right;
}

function updateCatalogue({ animateCards = false } = {}) {
  const t = copy[language];
  const path = categoryPath(catalogue.category);
  const params = catalogueParams(catalogue, location.search);
  history.replaceState(null, '', routeURL(path, params));
  app.querySelector('.language').href = routeURL(path, params, language === 'ar' ? 'en' : 'ar');
  skipLink.href = location.href + '#main';
  app.querySelectorAll('.filter-chip').forEach(chip => {
    chip.href = categoryRoute(chip.dataset.category, language, params);
  });
  document.querySelector('.clear-search').hidden = catalogue.query === '';
  const searchQuery = app.querySelector('.catalogue-search-query');
  searchQuery.textContent = catalogue.query.trim();
  searchQuery.hidden = !searchQuery.textContent;
  revealCatalogueCategory();
  const { count, html } = catalogueResults(catalogue, t, language);
  document.querySelector('#result-count').textContent = count;
  const results = document.querySelector('#catalogue-results');
  results.innerHTML = html;
  if (animateCards) results.querySelector('.product-grid')?.classList.add('cards-enter');
}

function updateQuoteRoute() {
  const params = new URLSearchParams();
  if (quote.productId) params.set('product', quote.productId);
  history.replaceState(null, '', routeURL('calculator', params));
}

function updateSummary() {
  const summary = document.querySelector('#quote-summary');
  summary.innerHTML = quoteSummary(getProduct(quote.productId), quote, copy[language], language);
}

function updateSizeEstimate() {
  const product = getProduct(quote.productId);
  app.querySelector('#qty-note').innerHTML = quoteQuantityNote(product, quote.preset, copy[language], language, quote.customSize);
  updateSummary();
}

function selectQuoteSize(value) {
  const panel = app.querySelector('#quote-custom-size');
  if (value === 'custom' && panel) {
    quote.customSize = Object.fromEntries(Array.from(panel.querySelectorAll('[data-size-field]'), input => [input.dataset.sizeField, input.value]));
    panel.hidden = false;
    panel.disabled = false;
  } else {
    const index = Number(value);
    const preset = getPricePresets(getProduct(quote.productId))[index];
    if (!preset) return;
    quote.preset = index;
    quote.customSize = null;
    if (panel) {
      panel.disabled = true;
      panel.hidden = true;
      panel.querySelectorAll('[data-size-field]').forEach(input => {
        const key = input.dataset.sizeField;
        input.value = preset.dimensions?.[key] ?? '';
        input.required = isSizeFieldRequired(key, preset.dimensions);
        input.removeAttribute('aria-invalid');
      });
    }
  }
  updateSizeEstimate();
}

function saveCart(updated) {
  cart = updated;
  persistCart(undefined, cart);
  updateCartBadge();
}

function updateCartBadge() {
  const link = document.querySelector('#header-cart');
  const count = number(cart.length, language);
  const badge = link.querySelector('.cart-badge');
  link.setAttribute('aria-label', copy[language].cartTitle + ' (' + count + ')');
  badge.textContent = count;
  badge.hidden = cart.length === 0;
}

function addOrderItem(configuration) {
  const updated = addCartItem(cart, configuration);
  const t = copy[language];
  if (!updated) {
    showNotice(t.cartInvalid);
    return;
  }
  saveCart(updated);
  showNotice(t.cartAdded);
}

function invalidCartField() {
  return app.querySelector('input[name="cart-quantity"][aria-invalid="true"]');
}

function normalizeNumberInput(field) {
  let value = normalizeDigits(field.value);
  if (field.hasAttribute('data-size-field')) value = value.replace(/[٫,]/g, '.');
  if (value === field.value) return;
  const { selectionStart, selectionEnd, selectionDirection } = field;
  field.value = value;
  field.setSelectionRange(selectionStart, selectionEnd, selectionDirection);
}

function updateCartField(field) {
  const index = Number(field.dataset.cartIndex);
  const updated = updateCartQuantity(cart, index, field.value);
  const message = cartCopy[language].invalidQuantity;
  field.setCustomValidity(updated ? '' : message);
  field.setAttribute('aria-invalid', String(!updated));
  const error = app.querySelector('#cart-quantity-error-' + index);
  error.hidden = !!updated;
  if (updated) field.removeAttribute('aria-describedby');
  else field.setAttribute('aria-describedby', error.id);
  if (updated) {
    saveCart(updated);
    updateCartEstimate(app, cart, copy[language], language, index);
  }

  const action = app.querySelector('#cart-order');
  const invalid = Boolean(invalidCartField());
  app.querySelector('.cart-message').hidden = invalid;
  if (invalid) {
    action.removeAttribute('href');
    action.setAttribute('aria-disabled', 'true');
  } else {
    action.removeAttribute('aria-disabled');
  }
}

function briefDialog(t) {
  return `<dialog class="brief-dialog" id="brief-dialog" aria-labelledby="brief-title"><div class="dialog-content">
    <div class="dialog-heading"><h2 id="brief-title">${t.brief}</h2><form method="dialog"><button class="icon-button" aria-label="${language === 'ar' ? 'إغلاق' : 'Close'}">${icon('close')}</button></form></div>
    <textarea class="brief-text" id="brief-text" aria-label="${t.brief}" readonly rows="8"></textarea>
    <p class="brief-copy-status" id="brief-copy-status" role="status"></p>
    <div class="dialog-actions"><a class="button button-tonal" href="${business.mapsUrl}" target="_blank" rel="noopener">${icon('location')}${t.directions}</a><button type="button" class="button button-primary" data-action="copy">${icon('copy')}${t.prepBrief}</button></div>
  </div></dialog>`;
}

function showNotice(message) {
  notice.textContent = message;
  notice.classList.add('active');
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => notice.classList.remove('active'), 3500);
}

async function copyBrief() {
  const dialog = document.querySelector('#brief-dialog');
  const text = dialog.querySelector('#brief-text');
  const t = copy[language];
  try {
    await navigator.clipboard.writeText(text.value);
    dialog.close();
    showNotice(t.copied);
  } catch {
    if (dialog.open && dialog.isConnected) {
      dialog.querySelector('#brief-copy-status').textContent = t.copyFailed;
      text.focus();
      text.setSelectionRange(0, text.value.length);
    }
  }
}

function setSearchExpanded(button, expanded) {
  button.setAttribute('aria-expanded', String(expanded));
  app.querySelector('#catalogue-search-form').hidden = !expanded;
  (expanded ? app.querySelector('#catalogue-search') : button).focus();
}

function setMenuExpanded(button, expanded) {
  button.setAttribute('aria-expanded', String(expanded));
  document.querySelector('#main-navigation').classList.toggle('is-open', expanded);
  if (expanded) document.querySelector('#main-navigation a')?.focus({ preventScroll: true });
}

app.addEventListener('click', event => {
  if (event.target.closest('#cart-order')) {
    const invalid = invalidCartField();
    if (invalid) {
      event.preventDefault();
      invalid.reportValidity();
      return;
    }
  }
  const isPlainClick = event.button === 0 && !event.defaultPrevented &&
    !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  const link = isPlainClick && event.target.closest('a[href]:not([target], [download])');
  if (link) {
    const destination = new URL(link.href);
    const next = routeFromURL(destination, siteBase);
    if (next && !destination.hash && isPage(next.path)) {
      event.preventDefault();
      if (gameOverlay) {
        if (link.closest('.game-load') || link.dataset.fr === 'close') {
          history.back();
          return;
        }
        gameOverlay();
      }
      if (next.path === 'game' && currentPage !== 'game' && next.lang === language) {
        openGame(link);
        return;
      }
      if (destination.href === location.href) {
        const expanded = document.querySelector('.menu-toggle[aria-expanded="true"]');
        if (expanded) {
          setMenuExpanded(expanded, false);
          expanded.focus({ preventScroll: true });
        }
        return;
      }
      const switchLanguage = link.dataset.action === 'language';
      renderNavigation({
        path: next.path,
        switchLanguage,
        selectCategory: link.classList.contains('filter-chip'),
        commit() {
          if (currentPage === 'catalogue' && link.classList.contains('product-link')) {
            history.replaceState({ catalogueReturn: { top: window.scrollY, productHref: destination.href } }, '');
          }
          if (switchLanguage) {
            try { localStorage.setItem('qaryatin-language', next.lang); } catch { /* Legacy link preference. */ }
          }
          history.pushState(null, '', destination);
        },
      });
      return;
    }
  }

  const button = event.target.closest('button');
  if (!button) return;
  switch (button.dataset.action) {
    case 'menu': {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      setMenuExpanded(button, !expanded);
      break;
    }
    case 'toggle-search':
      setSearchExpanded(button, button.getAttribute('aria-expanded') === 'false');
      break;
    case 'clear-search':
    case 'clear-filters': {
      const resetCategory = button.dataset.action === 'clear-filters';
      catalogue.query = '';
      if (resetCategory && catalogue.category !== 'all') {
        const params = catalogueParams(catalogue, location.search);
        renderNavigation({ selectCategory: true, commit: () => history.pushState(null, '', routeURL('catalogue', params)) });
        break;
      }
      const field = document.querySelector('#catalogue-search');
      field.value = '';
      updateCatalogue({ animateCards: true });
      (resetCategory ? document.querySelector('[data-category="all"]') : field).focus();
      break;
    }
    case 'brief': {
      const dialog = document.querySelector('#brief-dialog');
      const text = makeBrief(getProduct(quote.productId), quote, copy[language], language);
      if (text) {
        document.querySelector('#brief-text').value = text;
        dialog.querySelector('#brief-copy-status').textContent = '';
        dialog.showModal();
      }
      break;
    }
    case 'copy':
      void copyBrief();
      break;
    case 'add-product-to-cart':
      addOrderItem(emptyQuote(button.dataset.productId));
      break;
    case 'add-quote-to-cart':
      addOrderItem(quote);
      break;
    case 'remove-cart-item': {
      const index = Number(button.dataset.cartIndex);
      saveCart(removeCartItem(cart, index));
      render();
      const replacement = document.querySelector('#cart-quantity-' + Math.min(index, cart.length - 1));
      (replacement || document.querySelector('#page-title')).focus();
      showNotice(cartCopy[language].removed);
      break;
    }
  }
});

app.addEventListener('input', event => {
  const field = event.target;
  if (field.id === 'catalogue-search') {
    catalogue.query = field.value;
    updateCatalogue();
  }
  if (field.name === 'quantity' || field.name === 'cart-quantity' || field.hasAttribute('data-size-field')) {
    if (event.isComposing) return;
    normalizeNumberInput(field);
  }
  if (field.hasAttribute('data-size-field') && quote.customSize) {
    const key = field.dataset.sizeField;
    quote.customSize[key] = field.value;
    for (const input of field.closest('fieldset').querySelectorAll('[data-size-field]')) {
      const name = input.dataset.sizeField;
      input.required = isSizeFieldRequired(name, quote.customSize);
      input.setAttribute('aria-invalid', String(input.required && parseCustomSizeValue(name, input.value) === null));
    }
    updateSizeEstimate();
  }
  if (field.name === 'quantity') {
    quote.quantity = field.value;
    updateSummary();
  }
  if (field.name === 'extra') quote.extra = field.value;
  if (field.name === 'cart-quantity') updateCartField(field);
});

app.addEventListener('change', event => {
  const field = event.target;
  if (field.id === 'catalogue-order') {
    catalogue.order = field.value;
    updateCatalogue({ animateCards: true });
  }
  if (field.id === 'quote-product') {
    quote = emptyQuote(field.value);
    updateQuoteRoute();
    render();
    document.querySelector('#quote-product')?.focus({ preventScroll: true });
  }
  if (field.name === 'preset' && field.checked) {
    selectQuoteSize(field.value);
  }
  if (field.name === 'option' || field.name?.startsWith('group-')) {
    quote.options = Array.from(document.querySelectorAll('#quote-form input[name="option"]:checked, #quote-form select[name^="group-"]')).map(item => item.value).filter(Boolean);
    updateSummary();
  }
  if (field.name === 'extra-enabled') {
    quote.extraEnabled = field.checked;
    document.querySelector('.extra-field').hidden = !field.checked;
    updateSummary();
  }
});

app.addEventListener('submit', event => {
  if (event.target.id === 'quote-form') event.preventDefault();
  if (event.target.id === 'catalogue-search-form') {
    event.preventDefault();
    document.querySelector('#catalogue-search').blur();
  }
});

skipLink.addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('#main')?.focus();
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || event.isComposing) return;
  const search = app.querySelector('.catalogue-search-toggle[aria-expanded="true"]');
  if (search && event.target.closest?.('.catalogue-search-toggle, #catalogue-search-form')) {
    event.preventDefault();
    setSearchExpanded(search, false);
    return;
  }
  const expanded = document.querySelector('.menu-toggle[aria-expanded="true"]');
  if (expanded) {
    setMenuExpanded(expanded, false);
    expanded.focus();
  }
});
document.addEventListener('pointerdown', event => {
  const expanded = document.querySelector('.menu-toggle[aria-expanded="true"]');
  if (expanded && !event.target.closest('#main-navigation, .menu-toggle')) setMenuExpanded(expanded, false);
});
matchMedia('(max-width: 1020px)').addEventListener('change', () => {
  const expanded = document.querySelector('.menu-toggle[aria-expanded="true"]');
  if (expanded) setMenuExpanded(expanded, false);
});
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) activePageTransition?.skipTransition();
});
window.addEventListener('popstate', () => {
  if (!gameOverlay?.()) renderNavigation();
});
window.addEventListener('hashchange', () => {
  if (location.hash.startsWith('#/')) renderNavigation();
});
await loadGalleryView(readRoute().path);
if (navigationRequest === 0 && !usePrerenderedDocument()) render();
