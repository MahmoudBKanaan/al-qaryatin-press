import { normalizeCatalogueSearch } from './catalogue-view.js';
import { copy } from './copy.js';
import { icon } from './icons.js';
import { route } from './routes.js';
import { featuredVideoId, videoCategories, videos } from './video-data.js';
import { escapeHtml } from './views.js';

const categories = new Map(videoCategories.map(category => [category.id, category]));
const byId = new Map(videos.map(video => [video.id, video]));
const searchIndex = new Map(videos.map(video => {
  const group = categories.get(video.category);
  return [video.id, normalizeCatalogueSearch([video.en, video.ar, group.en, group.ar].join(' '))];
}));

const text = {
  en: {
    intro: 'Step inside Al Qaryatin Press, from the print floor to our finished work.',
    browse: 'Browse videos', all: 'All videos', collections: 'Filter videos by collection', search: 'Search videos',
    count: n => n === 1 ? '1 video' : n + ' videos', collectionCount: n => n + ' collections',
    play: 'Play', featured: 'Featured videos', previous: 'Previous video', next: 'Next video',
    close: 'Close player', open: 'Open video file', download: 'Download video', failed: 'The video could not be played here. Try opening the video file.',
    empty: 'No matching videos', reset: 'Clear filters',
  },
  ar: {
    intro: 'جولة داخل مطابع القريتين، من مراحل الطباعة والتشطيب إلى أعمالنا النهائية.',
    browse: 'تصفّح الفيديوهات', all: 'كل الفيديوهات', collections: 'تصفية الفيديوهات حسب المجموعة', search: 'ابحث في الفيديوهات',
    count: n => n === 1 ? 'فيديو واحد' : n === 2 ? 'فيديوهان' : n >= 3 && n <= 10 ? n + ' فيديوهات' : n + ' فيديو',
    collectionCount: n => n + ' مجموعات', play: 'تشغيل', featured: 'فيديوهات مختارة', previous: 'الفيديو السابق', next: 'الفيديو التالي',
    close: 'إغلاق المشغّل', open: 'فتح ملف الفيديو', download: 'تنزيل الفيديو', failed: 'تعذّر تشغيل الفيديو هنا. يمكنك فتح ملف الفيديو مباشرة.',
    empty: 'لم نعثر على فيديوهات مطابقة', reset: 'مسح عوامل التصفية',
  },
};

function durationLabel(seconds) {
  const whole = Math.round(seconds);
  return Math.floor(whole / 60) + ':' + String(whole % 60).padStart(2, '0');
}

function videoLink(video, lang, feature = false) {
  const title = escapeHtml(video[lang]);
  const group = escapeHtml(categories.get(video.category)[lang]);
  const time = durationLabel(video.duration);
  const caption = feature
    ? `<span class="video-feature-caption"><span class="video-feature-title">${title}</span><span class="video-feature-time"><bdi dir="ltr">${time}</bdi></span></span>`
    : `<span class="video-card-caption"><small>${group}</small><strong>${title}</strong></span>`;
  const src = escapeHtml(video.src);
  const downloadLabel = text[lang].download + ' · ' + title;
  return `<div class="video-tile">
    <a class="${feature ? 'video-feature' : 'video-card'}" href="${src}" data-video-open="${video.id}" aria-label="${text[lang].play} · ${title}">
      <span class="video-still"><img ${feature ? 'loading="eager"' : 'loading="lazy"'} decoding="async" src="${escapeHtml(video.poster)}" width="${video.width}" height="${video.height}" alt="">
        <span class="video-play">${icon('play')}</span>${feature ? '' : `<bdi class="video-duration" dir="ltr">${time}</bdi>`}</span>
      ${caption}
    </a>
    <a class="video-tile-download" href="${src}" download="${video.id}.mp4" aria-label="${downloadLabel}" title="${downloadLabel}">${icon('download')}</a>
  </div>`;
}

export function videoCataloguePage(lang) {
  const t = text[lang];
  const featured = byId.get(featuredVideoId);
  const features = [featured, videos.find(video => video.category === 'packaging' && video.id !== featured.id)].filter(Boolean);
  const filters = [{ id: 'all', [lang]: t.all }, ...videoCategories].map(group =>
    `<button type="button" class="gallery-filter" data-video-filter="${group.id}" aria-pressed="${group.id === 'all'}">${escapeHtml(group[lang])}</button>`).join('');
  return `<div class="wrap video-catalogue">
    <section class="video-cover" aria-labelledby="page-title">
      <div class="video-cover-copy">
        <p class="video-edition"><span>${t.count(videos.length)}</span><i aria-hidden="true"></i><span>${t.collectionCount(videoCategories.length)}</span></p>
        <h1 id="page-title" tabindex="-1">${copy[lang].videoCatalogue}</h1>
        <p class="video-lead">${t.intro}</p>
      </div>
      <div class="video-features" role="group" aria-label="${t.featured}">${features.map(video => videoLink(video, lang, true)).join('')}</div>
    </section>
    <section class="video-library" aria-labelledby="video-heading">
      <div class="gallery-toolbar"><h2 id="video-heading">${t.browse}</h2>
        <label class="gallery-search" data-video-control hidden>${icon('search')}<span class="sr-only">${t.search}</span><input data-video-search type="search" maxlength="100" placeholder="${t.search}" autocomplete="off" dir="auto"></label>
      </div>
      <div class="gallery-filters" role="group" aria-label="${t.collections}" data-video-control hidden>${filters}</div>
      <p class="gallery-result-line"><span role="status" aria-atomic="true" data-video-count>${t.count(videos.length)}</span></p>
      <ul class="video-grid" role="list" data-video-grid>${videos.map(video => `<li data-video-item="${video.id}">${videoLink(video, lang)}</li>`).join('')}</ul>
      <div class="gallery-empty" data-video-empty hidden><strong>${t.empty}</strong><button type="button" class="button button-tonal" data-video-reset>${t.reset}</button></div>
    </section>
    <dialog class="video-player" aria-labelledby="video-player-title">
      <div class="video-player-bar">
        <div aria-live="polite" aria-atomic="true"><small data-video-category></small><h2 id="video-player-title"></h2></div>
        <button type="button" class="gallery-round" data-video-close autofocus aria-label="${t.close}">${icon('close')}</button>
      </div>
      <div class="video-stage"><video controls playsinline preload="none" aria-labelledby="video-player-title"></video></div>
      <p class="video-error" data-video-error role="status" hidden>${t.failed}</p>
      <div class="video-player-actions">
        <a class="button button-tonal video-player-download" download>${icon('download')}${t.download}</a>
        <a data-video-direct class="gallery-original" target="_blank" rel="noopener">${t.open} ${icon('diagonal')}</a>
        <button type="button" class="gallery-round gallery-prev" data-video-step="-1" aria-label="${t.previous}">${icon('chevron')}</button>
        <button type="button" class="gallery-round gallery-next" data-video-step="1" aria-label="${t.next}">${icon('chevron')}</button>
      </div>
    </dialog>
  </div>`;
}

export function mountVideoCatalogue(root, lang) {
  const gallery = root.querySelector('.video-catalogue');
  const t = text[lang];
  const search = gallery.querySelector('[data-video-search]');
  const items = Array.from(gallery.querySelectorAll('[data-video-item]'));
  const filters = Array.from(gallery.querySelectorAll('[data-video-filter]'));
  const dialog = gallery.querySelector('.video-player');
  const player = dialog.querySelector('video');
  const downloadLink = dialog.querySelector('a[download]');
  const errorText = dialog.querySelector('[data-video-error]');
  const params = new URLSearchParams(location.search);
  let category = categories.has(params.get('collection')) ? params.get('collection') : 'all';
  let results = videos;
  let playlist = videos;
  let current = 0;
  let opener;

  function filter() {
    const tokens = normalizeCatalogueSearch(search.value).split(/\s+/).filter(Boolean);
    results = videos.filter(video => (category === 'all' || category === video.category) &&
      tokens.every(token => searchIndex.get(video.id).includes(token)));
    const visible = new Set(results.map(video => video.id));
    for (const item of items) item.hidden = !visible.has(item.dataset.videoItem);
    for (const button of filters) button.setAttribute('aria-pressed', String(category === button.dataset.videoFilter));
    gallery.querySelector('[data-video-count]').textContent = t.count(results.length);
    gallery.querySelector('[data-video-empty]').hidden = results.length > 0;
    const url = new URL(location.href);
    for (const [key, value] of [['collection', category === 'all' ? '' : category], ['q', search.value]]) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== location.href) history.replaceState(history.state, '', url);
    document.querySelector('.language').href = route('video-catalogue', url.searchParams, lang === 'ar' ? 'en' : 'ar');
    url.hash = 'main';
    document.querySelector('.skip-link').href = url.href;
  }

  function playVideo(index) {
    current = (index + playlist.length) % playlist.length;
    const video = playlist[current];
    dialog.querySelector('#video-player-title').textContent = video[lang];
    dialog.querySelector('[data-video-category]').textContent = categories.get(video.category)[lang];
    dialog.querySelector('[data-video-direct]').href = video.src;
    downloadLink.href = video.src;
    downloadLink.download = video.id + '.mp4';
    for (const step of dialog.querySelectorAll('[data-video-step]')) step.disabled = playlist.length < 2;
    errorText.hidden = true;
    player.poster = video.poster;
    player.src = video.src;
    // Native controls remain available when a browser requires another tap to play.
    player.play().catch(() => {});
  }

  function clearPlayer() {
    if (!player.hasAttribute('src')) return;
    player.pause();
    player.removeAttribute('src');
    player.removeAttribute('poster');
    player.load();
  }

  const events = new AbortController();
  const options = { signal: events.signal };
  search.value = (params.get('q') || '').slice(0, search.maxLength);
  filter();
  gallery.querySelectorAll('[data-video-control]').forEach(control => { control.hidden = false; });
  search.addEventListener('input', filter, options);
  gallery.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const link = event.target.closest('[data-video-open]');
    if (link && typeof dialog.showModal === 'function') {
      event.preventDefault();
      opener = link;
      playlist = link.closest('[data-video-grid]') ? results : videos;
      dialog.showModal();
      playVideo(playlist.findIndex(video => video.id === link.dataset.videoOpen));
      return;
    }
    const button = event.target.closest('button');
    if (button?.hasAttribute('data-video-filter') || button?.hasAttribute('data-video-reset')) {
      category = button.dataset.videoFilter || 'all';
      if (button.hasAttribute('data-video-reset')) { search.value = ''; search.focus(); }
      filter();
    } else if (button?.hasAttribute('data-video-step')) {
      playVideo(current + Number(button.dataset.videoStep));
    } else if (button?.hasAttribute('data-video-close') || event.target === dialog) {
      dialog.close();
    }
  }, options);
  dialog.addEventListener('close', () => {
    clearPlayer();
    opener?.focus({ preventScroll: true });
  }, options);
  player.addEventListener('error', () => { errorText.hidden = !player.hasAttribute('src'); }, options);

  return () => {
    events.abort();
    clearPlayer();
    if (dialog.open) dialog.close();
  };
}
