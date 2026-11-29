import { normalizeCatalogueSearch } from './catalogue-view.js';
import { galleryCategories, galleryImages } from './gallery-data.js';
import { icon } from './icons.js';
import { route } from './routes.js';
import { escapeHtml } from './views.js';

const pageSize = 24;
const featured = galleryImages.find(image => image.id === '3b48548a79b5');
const categories = new Map(galleryCategories.map(category => [category.id, category]));
const searchIndex = new Map(galleryImages.map(image => {
  const category = categories.get(image.category);
  return [image.id, normalizeCatalogueSearch([image.en, image.ar, category.en, category.ar].join(' '))];
}));

const text = {
  en: {
    title: 'Image catalogue', intro: 'Explore print, packaging, signage and gifts from Al Qaryatin Press.',
    images: n => n === 1 ? '1 image' : n + ' images', collections: n => n + ' collections',
    browse: 'Browse the collection', all: 'All images', filter: 'Filter by collection',
    search: 'Search images', open: 'Open image', original: 'View full size', close: 'Close viewer',
    previous: 'Previous image', next: 'Next image', prevPage: 'Previous page', nextPage: 'Next page',
    page: (n, total) => 'Page ' + n + ' of ' + total, position: (n, total) => 'Image ' + n + ' of ' + total,
    empty: 'No images found', reset: 'Clear filters', prices: 'View current prices',
  },
  ar: {
    title: 'كتالوج الصور', intro: 'اكتشف المطبوعات والعبوات واللوحات والهدايا من مطابع القريتين.',
    images: n => n === 1 ? 'صورة واحدة' : n === 2 ? 'صورتان' : n >= 3 && n <= 10 ? n + ' صور' : n + ' صورة',
    collections: n => n + ' مجموعات', browse: 'تصفّح المجموعة', all: 'كل الصور', filter: 'تصفية حسب المجموعة',
    search: 'ابحث في الصور', open: 'فتح الصورة', original: 'عرض بالحجم الكامل', close: 'إغلاق عارض الصور',
    previous: 'الصورة السابقة', next: 'الصورة التالية', prevPage: 'الصفحة السابقة', nextPage: 'الصفحة التالية',
    page: (n, total) => 'صفحة ' + n + ' من ' + total, position: (n, total) => 'صورة ' + n + ' من ' + total,
    empty: 'لم نعثر على صور', reset: 'مسح عوامل التصفية', prices: 'عرض الأسعار الحالية',
  },
};

const asset = (image, size) => './media/gallery/' + size + '/' + image.id + '.webp';

function card(image, lang) {
  const title = escapeHtml(image[lang]);
  return `<li><a class="gallery-card" data-gallery-image="${image.id}" href="${asset(image, 'full')}">
    <span class="gallery-print"><img loading="lazy" decoding="async" src="${asset(image, 'thumb')}" width="${image.width}" height="${image.height}" alt=""></span>
    <span class="gallery-card-caption"><span><small>${escapeHtml(categories.get(image.category)[lang])}</small><strong>${title}</strong></span>${icon('diagonal')}</span>
  </a></li>`;
}

function filters(lang, t) {
  return [{ id: 'all', [lang]: t.all }, ...galleryCategories].map(category =>
    `<button type="button" class="gallery-filter" data-gallery-filter="${category.id}" aria-pressed="${category.id === 'all'}">${escapeHtml(category[lang])}</button>`
  ).join('');
}

export function galleryPage(lang) {
  const t = text[lang];
  const featuredTitle = escapeHtml(featured[lang]);
  return `<div class="wrap image-catalogue">
    <section class="gallery-cover" aria-labelledby="page-title">
      <div class="gallery-intro">
        <p class="gallery-edition">${icon('layers')}<span>${t.images(galleryImages.length)}</span><i aria-hidden="true"></i><span>${t.collections(categories.size)}</span></p>
        <h1 id="page-title" tabindex="-1">${t.title}</h1><p class="gallery-lead">${t.intro}</p>
      </div>
      <a class="gallery-cover-image" data-gallery-image="${featured.id}" href="${asset(featured, 'full')}" aria-label="${t.open} · ${featuredTitle}">
        <img src="${asset(featured, 'thumb')}" srcset="${asset(featured, 'thumb')} 600w, ${asset(featured, 'full')} ${featured.width}w" sizes="(max-width: 600px) 94vw, (max-width: 1400px) 51vw, 700px" width="${featured.width}" height="${featured.height}" fetchpriority="high" alt="">
        <span class="gallery-cover-label">${featuredTitle} ${icon('diagonal')}</span>
      </a>
    </section>
    <section class="gallery-browser" aria-labelledby="gallery-heading">
      <div class="gallery-toolbar">
        <h2 id="gallery-heading" tabindex="-1">${t.browse}</h2>
        <label class="gallery-search" data-gallery-control hidden>${icon('search')}<span class="sr-only">${t.search}</span><input type="search" placeholder="${t.search}" maxlength="100" autocomplete="off" dir="auto"></label>
      </div>
      <div class="gallery-filters" data-gallery-control hidden role="group" aria-label="${t.filter}">${filters(lang, t)}</div>
      <div class="gallery-result-line"><span role="status" aria-atomic="true" data-gallery-count>${t.images(galleryImages.length)}</span><a data-gallery-prices hidden href="${route('catalogue', undefined, lang)}">${t.prices} ${icon('arrow')}</a></div>
      <ul class="gallery-grid" role="list" data-gallery-grid>${galleryImages.slice(0, pageSize).map(image => card(image, lang)).join('')}</ul>
      <noscript><ul class="gallery-grid gallery-continuation" role="list">${galleryImages.slice(pageSize).map(image => card(image, lang)).join('')}</ul></noscript>
      <div class="gallery-empty" data-gallery-empty hidden><strong>${t.empty}</strong><button type="button" class="button button-tonal" data-gallery-reset>${t.reset}</button></div>
      <div class="gallery-pagination" hidden>
        <button type="button" class="gallery-round gallery-prev" data-gallery-page="-1" aria-label="${t.prevPage}">${icon('chevron')}</button>
        <span></span>
        <button type="button" class="gallery-round gallery-next" data-gallery-page="1" aria-label="${t.nextPage}">${icon('chevron')}</button>
      </div>
    </section>
    <dialog class="gallery-viewer" aria-labelledby="gallery-viewer-title">
      <div class="gallery-viewer-stage"><img data-gallery-enlarged alt="">
        <button type="button" class="gallery-round gallery-dismiss" data-gallery-close aria-label="${t.close}" autofocus>${icon('close')}</button>
      </div>
      <div class="gallery-viewer-footer">
        <div class="gallery-viewer-caption"><div aria-live="polite" aria-atomic="true"><small data-gallery-position></small><h2 id="gallery-viewer-title"></h2></div>
          <a class="gallery-viewer-prices" data-gallery-sheet-prices hidden href="${route('catalogue', undefined, lang)}">${t.prices}</a>
        </div>
        <div class="gallery-viewer-actions">
          <a class="gallery-original" target="_blank" rel="noopener" aria-label="${t.original}"><span>${t.original}</span>${icon('diagonal')}</a>
          <button type="button" class="gallery-round gallery-prev" data-gallery-step="-1" aria-label="${t.previous}">${icon('chevron')}</button>
          <button type="button" class="gallery-round gallery-next" data-gallery-step="1" aria-label="${t.next}">${icon('chevron')}</button>
        </div>
      </div>
    </dialog>
  </div>`;
}

export function mountGallery(root, lang) {
  const gallery = root?.querySelector('.image-catalogue');
  if (!gallery) return () => {};
  const t = text[lang];
  const search = gallery.querySelector('input[type=search]');
  const grid = gallery.querySelector('[data-gallery-grid]');
  const pager = gallery.querySelector('.gallery-pagination');
  const heading = gallery.querySelector('#gallery-heading');
  const dialog = gallery.querySelector('.gallery-viewer');
  const original = dialog.querySelector('.gallery-original');
  const enlarged = dialog.querySelector('[data-gallery-enlarged]');
  const params = new URLSearchParams(location.search);
  let category = categories.has(params.get('collection')) ? params.get('collection') : 'all';
  let page = Number(params.get('page')) || 1;
  let results = galleryImages;
  let viewerItems = galleryImages;
  let currentIndex = 0;
  let opener;
  const events = new AbortController();
  const options = { signal: events.signal };
  search.value = (params.get('q') || '').slice(0, search.maxLength);
  gallery.querySelectorAll('[data-gallery-control]').forEach(control => { control.hidden = false; });

  function updateLinks() {
    const url = new URL(location.href);
    for (const [key, value] of [['q', search.value], ['collection', category === 'all' ? '' : category], ['page', page > 1 ? page : '']]) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== location.href) history.replaceState(history.state, '', url);
    document.querySelector('.language').href = route('image-catalogue', url.searchParams, lang === 'ar' ? 'en' : 'ar');
    const skip = document.querySelector('.skip-link');
    if (skip) { url.hash = 'main'; skip.href = url.href; }
  }

  function showPage(replaceCards = true) {
    const tokens = normalizeCatalogueSearch(search.value).split(/\s+/).filter(Boolean);
    results = galleryImages.filter(image => (category === 'all' || image.category === category) &&
      tokens.every(token => searchIndex.get(image.id).includes(token)));
    const pages = Math.max(1, Math.ceil(results.length / pageSize));
    page = Math.min(pages, Math.max(1, Math.trunc(page)));
    const start = (page - 1) * pageSize;
    if (replaceCards) grid.innerHTML = results.slice(start, start + pageSize).map(image => card(image, lang)).join('');
    gallery.querySelector('[data-gallery-empty]').hidden = Boolean(results.length);
    gallery.querySelector('[data-gallery-prices]').hidden = category !== 'catalogue';
    gallery.querySelector('[data-gallery-count]').textContent = t.images(results.length);
    gallery.querySelectorAll('[data-gallery-filter]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.galleryFilter === category));
    });
    pager.hidden = pages === 1;
    pager.querySelector('span').textContent = t.page(page, pages);
    pager.querySelector('[data-gallery-page="-1"]').disabled = page === 1;
    pager.querySelector('[data-gallery-page="1"]').disabled = page === pages;
    updateLinks();
  }

  function showImage(index) {
    currentIndex = (index + viewerItems.length) % viewerItems.length;
    const image = viewerItems[currentIndex];
    enlarged.src = asset(image, 'full');
    enlarged.alt = image[lang];
    enlarged.width = image.width;
    enlarged.height = image.height;
    dialog.querySelector('#gallery-viewer-title').textContent = image[lang];
    dialog.querySelector('[data-gallery-position]').textContent = t.position(currentIndex + 1, viewerItems.length);
    dialog.querySelector('[data-gallery-sheet-prices]').hidden = image.category !== 'catalogue';
    original.href = enlarged.src;
    dialog.querySelectorAll('[data-gallery-step]').forEach(button => { button.disabled = viewerItems.length < 2; });
  }

  showPage(category !== 'all' || Boolean(search.value) || page !== 1);
  search.addEventListener('input', () => { page = 1; showPage(); }, options);
  gallery.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const link = event.target.closest('[data-gallery-image]');
    if (link && typeof dialog.showModal === 'function') {
      event.preventDefault();
      opener = link;
      viewerItems = link.closest('[data-gallery-grid]') ? results : galleryImages;
      showImage(viewerItems.findIndex(image => image.id === link.dataset.galleryImage));
      dialog.showModal();
      return;
    }
    const button = event.target.closest('button');
    if (!button) {
      if (event.target === dialog) dialog.close();
      return;
    }
    if (button.hasAttribute('data-gallery-filter') || button.hasAttribute('data-gallery-reset')) {
      category = button.dataset.galleryFilter || 'all';
      page = 1;
      if (button.hasAttribute('data-gallery-reset')) { search.value = ''; search.focus(); }
      showPage();
    } else if (button.hasAttribute('data-gallery-page')) {
      page += Number(button.dataset.galleryPage);
      showPage();
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({ block: 'start' });
    } else if (button.hasAttribute('data-gallery-step')) {
      showImage(currentIndex + Number(button.dataset.galleryStep));
    } else if (button.hasAttribute('data-gallery-close')) dialog.close();
  }, options);

  dialog.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const forward = event.key === (lang === 'ar' ? 'ArrowLeft' : 'ArrowRight');
    showImage(currentIndex + (forward ? 1 : -1));
  }, options);
  dialog.addEventListener('close', () => { opener?.focus({ preventScroll: true }); }, options);

  return () => {
    events.abort();
    if (dialog.open) dialog.close();
  };
}
