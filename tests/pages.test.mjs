import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { access, readFile, readdir } from 'node:fs/promises';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { categories, getProduct, getSmallOrderTier, products } from '../dist/src/catalog.js';
import { calculateQuote, getMeasurementMinimumQuantity, getPricePresets, getPriceRange, getStandardOrder, getUnitPriceRange, isStandardPreset } from '../dist/src/quote.js';
import { about, categoryChip, escapeHtml, footer, header, home, money, productDetail, productGrid, productRoute, quoteRoute } from '../dist/src/views.js';
import { calculatorPage, makeBrief } from '../dist/src/calculator-view.js';
import { cataloguePage, catalogueResults } from '../dist/src/catalogue-view.js';
import { cartPage } from '../dist/src/cart-view.js';
import { copy } from '../dist/src/copy.js';
import { galleryCategories, galleryImages } from '../dist/src/gallery-data.js';
import { videoCategories, videos } from '../dist/src/video-data.js';
import { addCartItem, describeCartItem, orderMessage, persistCart, readCart, removeCartItem, summarizeCart, updateCartQuantity, whatsappOrderUrl } from '../dist/src/cart.js';
import { paperFoot } from '../dist/src/paper-chase-art.js';
import { createPaperChaseRoute, paperChaseDuration, paperChaseFrame } from '../dist/src/paper-chase.js';
import { mountProductTape } from '../dist/src/product-tape.js';
import { route, routeFromURL } from '../dist/src/routes.js';
import { readPreview, verifyJpeg } from '../scripts/verify-link-preview.mjs';

const site = new URL('../dist/', import.meta.url);
const publishedSite = 'https://qaryatain.com/';
const mirrorSite = 'https://mahmoudbkanaan.github.io/al-qaryatin-press/';
async function listModules() {
  const files = await readdir(new URL('src/', site), { recursive: true });
  return files.filter(name => name.endsWith('.js')).map(name => name.replaceAll('\\', '/'));
}
const indexablePaths = [
  '', 'catalogue/', 'image-catalogue/', 'video-catalogue/', 'game/', 'calculator/', 'about/',
  ...categories.map(category => `catalogue/${category.id}/`),
  ...products.map(product => `product/${product.id}/`),
];

function documentMarkup(path) {
  return readFile(new URL(`${path}index.html`, site), 'utf8');
}

function alternateLinks(markup) {
  const links = [...markup.matchAll(/<(?:xhtml:)?link\b[^>]*\brel="alternate"[^>]*>/g)];
  return links.map(([tag]) => [tag.match(/\bhreflang="([^"]+)"/)[1], tag.match(/\bhref="([^"]+)"/)[1]]);
}

function schemaGraph(markup) {
  const json = markup.match(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)?.[1];
  assert.ok(json, 'The document includes structured data');
  const schema = JSON.parse(json);
  assert.equal(schema['@context'], 'https://schema.org');
  return schema['@graph'];
}

test('the site ships valid scripts, mockups, and bundled Arabic fonts', async () => {
  const favicon = await readFile(new URL('media/favicon.png', site));
  assert.equal(favicon.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(favicon.readUInt32BE(16), 96);
  assert.equal(favicon.readUInt32BE(20), 96);
  for (const path of ['', 'ar/', 'en/']) {
    assert.match(await documentMarkup(path), /rel="icon" type="image\/png" sizes="96x96" href="\.\/media\/favicon\.png"/);
  }
  const modules = await listModules();
  for (const module of modules) {
    const path = fileURLToPath(new URL('src/' + module, site));
    execFileSync(process.execPath, ['--check', path]);
  }
  for (const filename of [
    'index.html',
    'styles.css',
    'fonts/alexandria-arabic.woff2',
    'fonts/alexandria-latin.woff2',
    'fonts/rubik-arabic.woff2',
    'fonts/Rubik-OFL.txt',
  ]) {
    await access(new URL(filename, site));
  }
  for (const filename of ['fustat-arabic.woff2', 'fustat-latin.woff2']) {
    const file = await readFile(new URL('fonts/' + filename, site));
    assert.equal(file.toString('ascii', 0, 4), 'wOF2', filename);
  }
  await access(new URL('fonts/Fustat-OFL.txt', site));
  const arabicFont = await readFile(new URL('fonts/rubik-arabic.woff2', site));
  assert.equal(arabicFont.toString('ascii', 0, 4), 'wOF2');
  const styles = await readFile(new URL('styles.css', site), 'utf8');
  assert.match(styles, /font-family: "Fustat";[^}]*font-weight: 200 800;[^}]*url\("\.\/fonts\/fustat-arabic\.woff2"\)/);
  assert.match(styles, /:root\[lang="ar"\]\s*\{\s*--arabic:\s*"Fustat"/);
  assert.match(styles, /font-family: "Rubik";[^}]*font-weight: 500 700;[^}]*url\("\.\/fonts\/rubik-arabic\.woff2"\)/);

  assert.ok(products.length > 0);
  assert.equal(new Set(products.map(product => product.id)).size, products.length);
  for (const product of products) {
    assert.equal(product.available, true, product.id);
    assert.match(product.image, /^\.\/media\/product-\d+(?:-v\d+)?\.webp$/);
    await access(new URL(product.image, site));
    for (const option of product.options) {
      if (option.productId) assert.ok(getProduct(option.productId)?.available, option.productId);
    }
  }
  const variants = products.filter(product => product.code === 'A0022');
  assert.equal(variants.length, 2);
  assert.notEqual(productRoute(variants[0].id), productRoute(variants[1].id));
});

test('the public entry points to a single version of the module graph', async () => {
  const index = await readFile(new URL('index.html', site), 'utf8');
  const entry = index.match(/src="(\.\/app\/[a-f0-9]{16}\/app\.js)"/)?.[1];
  assert.ok(entry);
  assert.match(index, /href="\.\/styles\.css\?v=[a-f0-9]{16}"/);
  const directory = new URL('./', new URL(entry, site));
  for (const module of await listModules()) {
    assert.deepEqual(await readFile(new URL(module, directory)), await readFile(new URL('src/' + module, site)));
  }
});
test('published source and navigation use a single public catalogue', async () => {
  const filenames = ['index.html', 'styles.css', ...(await listModules()).map(name => 'src/' + name)];
  for (const filename of filenames) {
    const source = await readFile(new URL(filename, site), 'utf8');
    assert.doesNotMatch(source, /agency|agencies|الوكالات|قناة البيع|data-channel|(?<!\p{L})(?:m[²³]|م[²³]|متر مربع|متر مكعب)|square metr|cubic metr|catalogue pricing basis/iu, filename);
  }
  assert.equal(productRoute('business-cards'), './ar/product/business-cards/');
  assert.equal(quoteRoute('business-cards'), './ar/calculator/?product=business-cards');
});

test('unprefixed SPA routes default to Arabic and explicit locales survive deep links', () => {
  const query = new URLSearchParams({ q: 'A4' });
  assert.equal(route(), './ar/');
  assert.equal(route('catalogue', query), './ar/catalogue/?q=A4');
  assert.equal(route('catalogue', query, 'en'), './en/catalogue/?q=A4');
  for (const origin of [publishedSite, mirrorSite]) {
    const base = new URL(origin);
    for (const [pathname, lang] of [
      ['', 'ar'], ['catalogue/', 'ar'], ['ar/catalogue/', 'ar'], ['en/catalogue/', 'en'],
      ['en/catalogue/index.html', 'en'],
    ]) {
      const url = new URL(pathname + '?q=A4', base);
      const current = routeFromURL(url, base);
      assert.equal(current.lang, lang, url.href);
      assert.equal(current.path, pathname ? 'catalogue' : '', url.href);
      assert.equal(current.params.get('q'), 'A4');
    }
  }
});

test('the bilingual sitemap lists every public page with reciprocal language links and self-canonicals', async () => {
  const sitemap = await readFile(new URL('sitemap.xml', site), 'utf8');
  assert.match(sitemap, /xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"/);
  const blocks = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)];
  const byUrl = new Map(blocks.map(([, block]) => [block.match(/<loc>([^<]+)<\/loc>/)[1], block]));
  assert.equal(blocks.length, indexablePaths.length * 2);
  assert.equal(byUrl.size, blocks.length, 'The sitemap has no duplicate URLs');

  await Promise.all(indexablePaths.map(async path => {
    const en = publishedSite + 'en/' + path;
    const ar = publishedSite + 'ar/' + path;
    const alternates = { en, ar, 'x-default': ar };
    for (const [route, canonical] of [['en/' + path, en], ['ar/' + path, ar]]) {
      const entry = byUrl.get(canonical);
      assert.ok(entry, canonical);
      assert.deepEqual(Object.fromEntries(alternateLinks(entry)), alternates, canonical);
      const productId = path.match(/^product\/([^/]+)\/$/)?.[1];
      const primaryImage = path === '' ? 'media/hero-print.webp' : productId && getProduct(productId).image;
      if (primaryImage) {
        assert.ok(entry.includes(`<image:loc>${new URL(primaryImage, publishedSite).href}</image:loc>`), canonical);
      }

      const doc = await documentMarkup(route);
      assert.equal(doc.match(/<link\b[^>]*\brel="canonical"[^>]*\bhref="([^"]+)"/)[1], canonical);
      assert.deepEqual(Object.fromEntries(alternateLinks(doc)), alternates, route);
      assert.match(doc, /\bname="robots" content="index,follow,max-image-preview:large"/);
      const base = doc.match(/<base href="([^"]+)"/)[1];
      for (const origin of [publishedSite, mirrorSite]) {
        assert.equal(new URL(base, origin + route).href, origin, route);
      }
    }
  }));

  for (const route of ['cart/', 'ar/cart/', 'en/cart/']) {
    const cart = await documentMarkup(route);
    assert.ok(!byUrl.has(publishedSite + route), route);
    assert.match(cart, /\bname="robots" content="noindex,follow"/);
    assert.doesNotMatch(cart, /\brel="canonical"/);
  }
});

test('every unprefixed page serves Arabic before JavaScript, with working asset and English links', async () => {
  const paths = [...indexablePaths, 'cart/'];
  await Promise.all(paths.map(async path => {
    const [entry, arabic] = await Promise.all([documentMarkup(path), documentMarkup('ar/' + path)]);
    assert.match(entry, /<html lang="ar" dir="rtl"/);
    const main = /<main\b[^>]*>[\s\S]*?<\/main>/;
    assert.equal(entry.match(main)[0], arabic.match(main)[0], path);
    assert.ok(entry.includes(`data-action="language" href="./en/${path}" hreflang="en"`), path);
    if (path !== 'cart/') assert.ok(entry.includes(`rel="canonical" href="${publishedSite}ar/${path}"`), path);
    const baseHref = entry.match(/<base href="([^"]+)"/)[1];
    for (const origin of [publishedSite, mirrorSite]) {
      assert.equal(new URL(baseHref, origin + path).href, origin);
    }
  }));
});

test('localized home, catalogue and product content is crawlable without running scripts', async () => {
  const product = getProduct('business-cards');
  for (const lang of ['en', 'ar']) {
    const arabic = lang === 'ar';
    const prefix = lang + '/';
    const [homepage, catalogue, item] = await Promise.all([
      documentMarkup(prefix),
      documentMarkup(`${prefix}catalogue/`),
      documentMarkup(`${prefix}product/${product.id}/`),
    ]);
    assert.ok(homepage.includes(`<html lang="${lang}" dir="${arabic ? 'rtl' : 'ltr'}">`));
    assert.match(homepage, /<main\b[^>]*>[\s\S]*<h1\b/);
    assert.ok(homepage.includes(`href="./${prefix}catalogue/"`));
    assert.ok(homepage.includes(`href="./${prefix}product/${product.id}/"`));
    assert.ok(catalogue.includes(escapeHtml(copy[lang].catalogTitle)));
    assert.equal((catalogue.match(/class="product-link"/g) ?? []).length, products.length);
    assert.doesNotMatch(homepage + catalogue + item, /href="#\//);
    assert.ok(item.includes(`>${escapeHtml(arabic ? product.nameAr : product.name)}</h1>`));
    assert.ok(item.includes(`href="./${prefix}calculator/?product=${product.id}"`));
    const alternate = `./${arabic ? 'en' : 'ar'}/product/${product.id}/`;
    assert.ok(item.includes(`data-action="language" href="${alternate}" hreflang="${arabic ? 'en' : 'ar'}"`));
    assert.ok(item.includes(`href="./${prefix}product/${product.id}/#main"`));

    const homeSchema = schemaGraph(homepage);
    const website = homeSchema.find(node => node['@type'] === 'WebSite');
    const business = homeSchema.find(node => node['@type'] === 'LocalBusiness');
    assert.equal(website.url, publishedSite);
    assert.deepEqual(website.inLanguage.toSorted(), ['ar', 'en']);
    assert.equal(website.publisher['@id'], business['@id']);
    assert.equal(business.name, arabic ? 'مطابع القريتين' : 'Al Qaryatin Press');
    assert.equal(website.name, business.name);
    assert.ok(website.alternateName.includes('qaryatain.com'));
    assert.equal(business.areaServed.name, arabic ? 'حفر الباطن' : 'Hafr Al Batin');
    for (const entity of [website, business]) {
      assert.ok(Array.isArray(entity.alternateName));
      assert.ok(entity.alternateName.includes(arabic ? 'Al Qaryatin Press' : 'مطابع القريتين'));
      assert.ok(entity.alternateName.includes('مطبعة القريتين'));
    }
    if (arabic) assert.match(homepage.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1], /مطبعة القريتين/);
    assert.equal(business.address.addressCountry, 'SA');
    assert.deepEqual(business.geo, { '@type': 'GeoCoordinates', latitude: 28.4243072, longitude: 45.9528997 });
    assert.equal(business.telephone, '+966568080265');
    const collection = schemaGraph(catalogue).find(node => node['@type'] === 'CollectionPage');
    assert.equal(collection.mainEntity.numberOfItems, products.length);
    const entity = schemaGraph(item).find(node => node['@type'] === 'Product');
    assert.equal(entity.name, arabic ? product.nameAr : product.name);
    assert.equal(entity.description, arabic ? product.descriptionAr : product.description);
    assert.equal(entity.image, new URL(product.image, publishedSite).href);
    const breadcrumbs = schemaGraph(item).find(node => node['@type'] === 'BreadcrumbList');
    assert.deepEqual(breadcrumbs.itemListElement.map(crumb => crumb.item), [
      publishedSite + prefix, publishedSite + prefix + 'catalogue/', publishedSite + prefix + `catalogue/${product.category}/`, publishedSite + prefix + `product/${product.id}/`,
    ]);
  }
});

test('the bilingual image catalogue publishes a labelled thumbnail and full-size image for each entry', async () => {
  const ids = galleryImages.map(image => image.id);
  const groups = new Set(galleryCategories.map(category => category.id));
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(new Set(galleryImages.map(image => image.category)), groups);
  for (const size of ['thumb', 'full']) {
    const files = await readdir(new URL(`media/gallery/${size}/`, site));
    assert.deepEqual(files.sort(), ids.map(id => id + '.webp').sort());
  }

  const sitemap = await readFile(new URL('sitemap.xml', site), 'utf8');
  for (const lang of ['en', 'ar']) {
    const prefix = lang + '/';
    const path = prefix + 'image-catalogue/';
    const doc = await documentMarkup(path);
    const landing = await documentMarkup(prefix);
    const href = `href="./${path}"`;
    assert.ok(landing.includes(href));
    assert.ok(doc.includes(href + ' aria-current="page">' + copy[lang].imageCatalogue));
    assert.ok(doc.includes('media/share/image-catalogue.jpg'));
    assert.ok(schemaGraph(doc).some(node => node['@type'] === 'CollectionPage' && node.inLanguage === lang));
    const pageEntry = sitemap.split('<url>').find(entry => entry.includes(`<loc>${publishedSite + path}</loc>`));
    assert.ok(pageEntry);
    for (const image of galleryImages) {
      const fullPath = 'media/gallery/full/' + image.id + '.webp';
      assert.ok(doc.includes(fullPath) && doc.includes(escapeHtml(image[lang])), `${lang} ${image.id}`);
      assert.ok(pageEntry.includes(`<image:loc>${publishedSite + fullPath}</image:loc>`), image.id);
    }
  }
});

test('the bilingual video catalogue publishes every clip and poster with separate play and download links', async () => {
  assert.ok(videos.length > 0);
  assert.equal(new Set(videos.map(video => video.id)).size, videos.length);
  assert.deepEqual(new Set(videos.map(video => video.category)), new Set(videoCategories.map(category => category.id)));
  const mediaFiles = await readdir(new URL('media/videos/', site), { withFileTypes: true });
  const posters = await readdir(new URL('media/videos/posters/', site));
  assert.deepEqual(mediaFiles.filter(entry => entry.isFile()).map(entry => entry.name).sort(), videos.map(video => video.id + '.mp4').sort());
  assert.deepEqual(posters.sort(), videos.map(video => video.id + '.webp').sort());
  for (const video of videos) {
    assert.equal(new URL(video.src, site).href, new URL('media/videos/' + video.id + '.mp4', site).href);
    assert.equal(new URL(video.poster, site).href, new URL('media/videos/posters/' + video.id + '.webp', site).href);
    assert.ok(video.duration > 0 && video.width > 0 && video.height > 0, video.id);
    assert.match(video.ar, /[\u0600-\u06ff]/);
    assert.match(video.en, /[A-Za-z]/);
  }
  for (const [lang, prefix, alternate] of [['en', 'en/', 'ar/'], ['ar', 'ar/', 'en/']]) {
    const [homePage, doc] = await Promise.all([documentMarkup(prefix), documentMarkup(prefix + 'video-catalogue/')]);
    const href = `href="./${prefix}video-catalogue/"`;
    const t = copy[lang];
    assert.ok(homePage.includes(href));
    assert.ok(doc.includes(href + ' aria-current="page">' + t.videoCatalogue));
    assert.ok(doc.includes(`href="./${prefix}image-catalogue/">${t.imageCatalogue}</a>`));
    assert.ok(doc.includes(`data-action="language" href="./${alternate}video-catalogue/"`));
    const main = doc.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
    assert.ok(main.includes(`>${t.videoCatalogue}</h1>`));
    for (const video of videos) {
      assert.ok(main.includes(`href="${video.src}" data-video-open="${video.id}"`), video.id);
      assert.ok(main.includes(`href="${video.src}" download="${video.id}.mp4"`), video.id);
      assert.ok(main.includes('src="' + video.poster + '"'), video.id);
      assert.ok(main.includes(escapeHtml(video[lang])), video.id);
    }
    assert.doesNotMatch(main, /<(?:video|source)\b[^>]*\bsrc=|\bautoplay\b/i);
    assert.ok(schemaGraph(doc).some(node => node['@type'] === 'CollectionPage' && node.inLanguage === lang));
  }
});

test('each catalogue category has a linked bilingual landing page for its own products', async () => {
  for (const lang of ['en', 'ar']) {
    const prefix = lang + '/';
    const [homePage, catalogue] = await Promise.all([documentMarkup(prefix), documentMarkup(prefix + 'catalogue/')]);
    const categoryTitles = new Set();
    for (const category of categories) {
      const path = prefix + `catalogue/${category.id}/`;
      const title = lang === 'ar' ? category.titleAr : category.title;
      const intro = lang === 'ar' ? category.descriptionAr : category.description;
      const doc = await documentMarkup(path);
      assert.ok(homePage.includes(`href="./${path}"`) && catalogue.includes(`href="./${path}"`), path);
      assert.ok(doc.includes(`>${escapeHtml(title)}</h1>`), path);
      assert.ok(doc.includes(`>${escapeHtml(intro)}</p>`), path);
      const publishedTitle = doc.match(/<title\b[^>]*>([^<]+)<\/title>/)[1];
      assert.ok(publishedTitle.includes(escapeHtml(title)), path);
      categoryTitles.add(publishedTitle);
      const expected = products.filter(item => item.available && item.category === category.id);
      const links = [...doc.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*class="product-link"/g)].map(match => match[1]);
      assert.deepEqual(links, expected.map(item => productRoute(item.id, lang)), path);
      const graph = schemaGraph(doc);
      const listing = graph.find(node => node['@type'] === 'CollectionPage');
      const crumbs = graph.find(node => node['@type'] === 'BreadcrumbList');
      assert.equal(listing.breadcrumb['@id'], crumbs['@id']);
      assert.deepEqual(crumbs.itemListElement.map(item => item.item), [publishedSite + prefix, publishedSite + prefix + 'catalogue/', publishedSite + path]);
      assert.deepEqual(listing.mainEntity.itemListElement.map(item => item.url), expected.map(item => publishedSite + prefix + 'product/' + item.id + '/'));
      assert.equal(listing.mainEntity.numberOfItems, expected.length);
    }
    assert.equal(categoryTitles.size, categories.length);
  }
});

test('catalogue search finds products by the terminology used on their public pages', () => {
  const queries = [
    ['en', 'invoice pads', 'invoice-books'],
    ['en', 'foam board signs', 'foam-wall-panels'],
    ['en', 'pull-up banner', 'roll-up-display-stands'],
    ['ar', 'طباعة كروت عمل', 'business-cards'],
    ['ar', 'فوم بورد', 'foam-wall-panels'],
    ['ar', 'قوائم طعام', 'menu-printing'],
  ];
  for (const [lang, query, id] of queries) {
    const { html } = catalogueResults({ category: 'all', order: '', query }, copy[lang], lang);
    assert.ok(html.includes(`href="${productRoute(id, lang)}"`), query);
  }
});

test('the catalogue title has a search button that starts folded and opens for a shared query', async () => {
  for (const lang of ['en', 'ar']) {
    const catalogue = await documentMarkup(lang + '/catalogue/');
    assert.match(catalogue, /<div class="catalogue-title-row">\s*<h1 id="page-title"[^>]*>[^<]+<\/h1>\s*<button[^>]+data-action="toggle-search"\s+aria-expanded="false" aria-controls="catalogue-search-form"/);
    assert.match(catalogue, /id="catalogue-search-form" role="search" hidden>/);
    assert.ok(catalogue.includes('<span>' + copy[lang].searchToggle + '</span>'));
    const shared = cataloguePage({ category: 'all', query: 'A0022', order: '' }, copy[lang], lang);
    assert.match(shared, /data-action="toggle-search"\s+aria-expanded="true" aria-controls="catalogue-search-form"/);
    assert.match(shared, /id="catalogue-search-form" role="search">/);
    assert.match(shared, /<bdi class="catalogue-search-query">A0022<\/bdi>/);
    assert.match(shared, /id="catalogue-search"[^>]*\bvalue="A0022"/);
    assert.equal((shared.match(/class="product-link"/g) ?? []).length, 2);
  }
});

test('the homepage offers a localized replay control and the paper chase clears both screen edges', async () => {
  for (const lang of ['en', 'ar']) {
    const prefix = lang + '/';
    const homepage = await documentMarkup(prefix);
    const catalogue = await documentMarkup(prefix + 'catalogue/');
    assert.match(homepage, /<canvas[^>]*data-paper-chase-canvas[^>]*aria-hidden="true" hidden><\/canvas>/);
    assert.match(homepage, /<button[^>]*data-paper-chase-toggle[\s\S]*?hidden>/);
    assert.ok(homepage.includes('<span data-paper-chase-label>' + copy[lang].paperChasePlay + '</span>'));
    assert.doesNotMatch(catalogue, /data-paper-chase-canvas|data-paper-chase-toggle/);
  }

  const first = [0.1, 0.25, 0.8, 0.6, 0.5];
  const second = [0.9, 0.75, 0.15, 0.3, 0.5];
  const routes = [first, second].map(values => createPaperChaseRoute(() => values.shift()));
  assert.deepEqual(routes.map(route => route.direction), [1, -1]);
  assert.ok(routes[0].entry < routes[0].exit && routes[1].entry > routes[1].exit);
  for (const route of routes) {
    for (const [width, height] of [[320, 740], [840, 320], [1440, 900]]) {
      const start = paperChaseFrame(route, width, height, 0);
      const near = paperChaseFrame(route, width, height, route.reach);
      const end = paperChaseFrame(route, width, height, 1);
      for (const actor of ['box', 'runner']) {
        const from = route.direction === 1 ? start[actor].x : width - start[actor].x;
        const to = route.direction === 1 ? end[actor].x : width - end[actor].x;
        assert.ok(from < -72 * start.scale && to > width + 72 * end.scale, actor);
        assert.equal(Math.sign(end[actor].y - start[actor].y), Math.sign(route.exit - route.entry));
        assert.ok(near[actor].y > 80 + 116 * near.scale && near[actor].y < height, actor);
      }
      assert.ok((near.box.x - near.runner.x) * route.direction > 0);
      assert.ok(Math.abs(near.box.x - near.runner.x) < Math.abs(start.box.x - start.runner.x));
    }
  }
});

const curvedChase = { entry: 0.57, exit: 0.78, bend: 0.04, reach: 0.49 };
const chaseViewports = [[320, 740], [840, 320], [1440, 900]];

test('the paper chase crosses wider stages for longer and both actors advance smoothly', () => {
  const durations = [320, 840, 1440].map(width => paperChaseDuration(width, 740));
  assert.ok(durations.every(duration => Number.isFinite(duration) && duration > 0));
  assert.ok(durations[0] < durations[1] && durations[1] < durations[2]);

  for (const direction of [1, -1]) {
    const route = { ...curvedChase, direction };
    for (const [width, height] of chaseViewports) {
      const frames = Array.from({ length: 241 }, (_, index) => paperChaseFrame(route, width, height, index / 240));
      assert.ok(frames.every(({ box, runner }) => direction * (box.x - runner.x) > 0));
      for (const actor of ['box', 'runner']) {
        const steps = frames.slice(1).map((frame, index) => direction * (frame[actor].x - frames[index][actor].x));
        assert.ok(steps.every(step => step > 0), actor);
        const largestStep = Math.max(...steps);
        assert.ok(steps.slice(1).every((step, index) => Math.abs(step - steps[index]) < largestStep * 0.1), actor);
      }
    }
  }
});

test('the box makes one ballistic hop while its ground path stays beneath it', () => {
  for (const direction of [1, -1]) {
    const route = { ...curvedChase, direction };
    for (const [width, height] of chaseViewports) {
      const frames = Array.from({ length: 401 }, (_, index) => paperChaseFrame(route, width, height, index / 400));
      const airborne = frames.map((frame, index) => frame.box.hop > 0 ? index : -1).filter(index => index >= 0);
      const first = airborne[0];
      const last = airborne.at(-1);
      assert.equal(frames[0].box.hop, 0);
      assert.equal(frames.at(-1).box.hop, 0);
      assert.ok(first > 0 && last < frames.length - 1 && airborne.length > 5);
      assert.equal(airborne.length, last - first + 1);
      const hopAt = fraction => frames[Math.round(first + (last - first) * fraction)].box.hop;
      const peak = hopAt(0.5);
      assert.ok(peak > 0);
      // A ballistic arc has 3/4 of peak height at both quarter points.
      assert.ok(Math.abs(hopAt(0.25) / peak - 0.75) < 0.08);
      assert.ok(Math.abs(hopAt(0.75) / peak - 0.75) < 0.08);
      for (const index of airborne) {
        const { box, runner, scale } = frames[index];
        const localOffset = direction * (box.x - runner.x) / scale;
        assert.ok(Math.abs(box.y - (runner.y + scale * runner.groundOffset(localOffset))) < 1e-8);
      }
    }
  }
});

test('a planted paper foot stays fixed on a curved path while the recovery foot lifts', () => {
  const stride = 52;
  const peak = 13;
  assert.equal(paperFoot(0, stride, 0, peak).lift, 0);
  assert.equal(paperFoot(stride / 4, stride, 0, peak).lift, 0);
  assert.equal(paperFoot(stride / 4, stride, 0.5, peak).lift, peak);
  assert.deepEqual(paperFoot(0, stride, 0, peak), paperFoot(stride, stride, 0, peak));

  for (const direction of [1, -1]) {
    const route = { ...curvedChase, direction };
    const anchors = new Map();
    let contactChecks = 0;
    for (let index = 0; index <= 400; index++) {
      const { runner, scale } = paperChaseFrame(route, 840, 640, index / 400);
      const foot = paperFoot(runner.distance, stride, 0, peak);
      if (foot.lift !== 0 || runner.x < 10 || runner.x > 830) continue;
      const step = Math.floor(runner.distance / stride);
      const x = runner.x + direction * scale * foot.x;
      const y = runner.y + scale * runner.groundOffset(foot.x);
      const anchor = anchors.get(step);
      if (!anchor) {
        anchors.set(step, { x, y });
        continue;
      }
      assert.ok(Math.abs(x - anchor.x) < 1e-8);
      assert.ok(Math.abs(y - anchor.y) < 1e-8);
      contactChecks++;
    }
    assert.ok(contactChecks > 20);
    const contactHeights = [...anchors.values()].map(anchor => anchor.y);
    assert.ok(Math.max(...contactHeights) - Math.min(...contactHeights) > 20);
  }
});

test('both homepages ship five localized hero slides with an immediately visible lead image', async () => {
  const imagePaths = ['print', 'packaging', 'displays', 'labels', 'gifts']
    .map(name => './media/hero-' + name + '.webp');
  for (const path of imagePaths) {
    const asset = await readFile(new URL(path, site));
    assert.equal(asset.toString('ascii', 0, 4), 'RIFF', path);
    assert.equal(asset.toString('ascii', 8, 12), 'WEBP', path);
    for (const width of [768, 1152]) {
      const variant = await readFile(new URL(path.replace('.webp', `-${width}.webp`), site));
      assert.equal(variant.toString('ascii', 8, 12), 'WEBP', path);
      assert.ok(variant.length < asset.length, path);
    }
  }

  const attribute = (tag, name) => tag.match(new RegExp('\\s' + name + '="([^"]*)"'))?.[1];
  for (const path of ['en/', 'ar/']) {
    const markup = await documentMarkup(path);
    const language = path === 'ar/' ? /\p{Script=Arabic}/u : /\p{Script=Latin}/u;
    assert.match(markup, /<[^>]+\sdata-hero-carousel(?=\s|>)/);

    const slides = [...markup.matchAll(/(<figure\b[^>]*\sdata-hero-slide(?=\s|>)[^>]*>)([\s\S]*?)<\/figure>/g)];
    assert.equal(slides.length, imagePaths.length);
    for (const [index, [, tag, content]] of slides.entries()) {
      const lead = index === 0;
      const image = content.match(/<img\b[^>]*>/)?.[0];
      const caption = content.match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/)?.[1];
      assert.ok(image && caption, imagePaths[index]);
      assert.equal(attribute(tag, 'class')?.split(/\s+/).includes('is-active'), lead);
      assert.equal(attribute(tag, 'aria-hidden') === 'true', !lead);
      assert.equal(attribute(image, lead ? 'src' : 'data-src'), imagePaths[index]);
      assert.equal(attribute(image, lead ? 'data-src' : 'src'), undefined);
      const responsive = attribute(image, lead ? 'srcset' : 'data-srcset');
      assert.deepEqual(responsive.split(', '), [768, 1152, 1440].map(width =>
        (width === 1440 ? imagePaths[index] : imagePaths[index].replace('.webp', `-${width}.webp`)) + ` ${width}w`));
      assert.equal(attribute(image, lead ? 'data-srcset' : 'srcset'), undefined);
      assert.equal(attribute(image, 'fetchpriority') === 'high', lead);
      assert.equal(Number(attribute(image, 'width')) / Number(attribute(image, 'height')), 3 / 2);
      assert.match(caption.replace(/<[^>]+>/g, ''), language);
    }

    const controls = markup.match(/<[^>]+\sdata-hero-controls(?=\s|>)[^>]*>/)?.[0];
    assert.match(controls ?? '', /\shidden(?=\s|>)/);
    const selectors = [...markup.matchAll(/<button\b[^>]*\sdata-hero-select(?=\s|>)[^>]*>/g)].map(([tag]) => tag);
    assert.equal(selectors.length, imagePaths.length);
    const labels = selectors.map(tag => attribute(tag, 'aria-label'));
    assert.equal(new Set(labels).size, imagePaths.length);
    labels.forEach(label => assert.match(label ?? '', language));
    assert.deepEqual(selectors.map(tag => attribute(tag, 'aria-current') === 'true'), [true, false, false, false, false]);
  }
});

test('all sitemap routes publish readable social cards with the correct JPEG in the initial HTML', async () => {
  const sitemap = await readFile(new URL('sitemap.xml', site), 'utf8');
  const productImages = new Set();
  for (const [, canonical] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const { pathname } = new URL(canonical);
    const markup = await documentMarkup(pathname.slice(1));
    const preview = readPreview(markup, canonical);
    const localPath = preview.image.pathname.slice(1);
    const bytes = await readFile(new URL(localPath, site));
    verifyJpeg(bytes, preview);
    assert.deepEqual([preview.width, preview.height], [1200, 630]);
    const productId = pathname.match(/\/product\/([^/]+)\/$/)?.[1];
    if (productId) {
      const sourceImage = getProduct(productId).image.split('/').pop().replace(/\.webp$/, '.jpg');
      assert.equal(localPath, 'media/share/' + sourceImage, canonical);
      productImages.add(localPath);
    } else if (pathname === '/en/' || pathname === '/ar/') {
      assert.equal(localPath, 'media/share/hero-print.jpg');
    }
  }
  assert.equal(productImages.size, new Set(products.map(product => product.image)).size);
});

test('search crawlers can discover the sitemap and receive non-indexable error documents', async () => {
  const robots = await readFile(new URL('robots.txt', site), 'utf8');
  assert.match(robots, /^User-agent:\s*\*\s*$/im);
  assert.match(robots, /^Sitemap:\s*https:\/\/qaryatain\.com\/sitemap\.xml\s*$/im);
  assert.doesNotMatch(robots, /^Disallow:\s*\/\s*$/im);
  for (const [path, lang] of [['404.html', 'ar'], ['ar/404.html', 'ar'], ['en/404.html', 'en']]) {
    const page = await readFile(new URL(path, site), 'utf8');
    assert.ok(page.includes(`<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"`));
    assert.match(page, /name="robots" content="noindex/);
    assert.doesNotMatch(page, /rel="canonical"/);
  }
});

test('published pages and order controls use only the selected language', async () => {
  const paths = [...indexablePaths, 'cart/'];
  const brochure = getProduct('brochures-and-flyers');
  const garmentPrinting = getProduct('dtf-garment-printing');

  function assertPageText(text, lang, context) {
    assert.doesNotMatch(text, /[٠-٩۰-۹]/u, context);
    // Product IDs, paper size codes, and the currency code are shared across both locales.
    const content = text.replace(/\b(?:A[0-9]{4}|A[3-6]|DL|SAR)\b/g, '').replace(/&(?:amp|quot|apos|lt|gt|nbsp|copy);/g, '');
    const wrongScript = lang === 'ar' ? /\p{Script=Latin}+/gu : /\p{Script=Arabic}+/gu;
    const unexpected = [...new Set(content.match(wrongScript) ?? [])];
    assert.deepEqual(unexpected, [], context);
  }

  function assertPageMarkup(markup, lang, context) {
    const tags = /<(?:[^"'<>]|"[^"]*"|'[^']*')+>/g;
    const prose = markup.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|template)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
    const labels = [...prose.matchAll(tags)].flatMap(([tag]) => (
      [...tag.matchAll(/\s(?:alt|aria-label|aria-description|label|placeholder|title)="([^"]*)"/g)]
        .map(([, value]) => value)
    ));
    assertPageText([prose.replace(tags, ' '), ...labels].join(' '), lang, context);
  }

  function configuredOrder(product) {
    return {
      productId: product.id,
      preset: getPricePresets(product).length - 1,
      quantity: product.minimum,
      options: [],
      extraEnabled: false,
      extra: '',
    };
  }

  for (const lang of ['en', 'ar']) {
    const t = copy[lang];
    const arabic = lang === 'ar';
    const prefix = lang + '/';
    await Promise.all(paths.map(async path => {
      const route = prefix + path;
      assertPageMarkup(await documentMarkup(route), lang, route || '/');
    }));

    for (const product of products) {
      const state = configuredOrder(product);
      assertPageMarkup(calculatorPage(state, t, lang), lang, lang + ' calculator ' + product.id);
      const brief = makeBrief(product, state, t, lang);
      assert.ok(brief, product.id);
      assertPageText(brief, lang, lang + ' quote brief ' + product.id);
    }

    const cart = [brochure, garmentPrinting].reduce((items, product) => addCartItem(items, configuredOrder(product)), []);
    assert.equal(cart.length, 2);
    const message = orderMessage(cart, t, lang);
    assertPageText(message, lang, lang + ' WhatsApp order');
    assertPageMarkup(cartPage(cart, t, lang), lang, lang + ' populated cart');
    assert.ok(message.includes('A4'));
    assert.ok(message.includes(arabic ? 'دي تي إف' : 'DTF garment printing'));

    const nav = header('home', t, lang);
    const name = arabic ? 'مطابع القريتين' : 'Al Qaryatin Press';
    assert.ok(nav.includes(name) && footer(t, lang).includes(name));
    assert.match(nav, arabic
      ? /<span class="language-label"[^>]*>الإنجليزية<\/span>/
      : /<span class="language-label"[^>]*>Arabic<\/span>/);
  }
});

test('catalogue cards show localized unit prices or measurement-adjusted minimum-order totals', () => {
  const businessCards = getProduct('business-cards');
  const customCards = getProduct('custom-paper-cards');
  const unitProducts = [businessCards, customCards];
  const measuredProducts = [
    ['canvas-prints', ['73.50', '98.00']],
    ['perforated-vinyl-stickers', ['75.60', '134.40']],
    ['cut-out-vinyl-graphics', ['102.00', '120.00']],
    ['large-a4-nylon-stickers', ['53.01']],
    ['acrylic-desk-nameplate', ['202.50', '216.00']],
  ].map(([id, totals]) => [getProduct(id), totals]);
  const cardProducts = [...unitProducts, ...measuredProducts.map(([product]) => product)];

  assert.deepEqual(unitProducts.map(product => {
    const { minimum, maximum } = getUnitPriceRange(product);
    return [minimum, maximum];
  }), [[0.2, 0.2], [0.1125, 0.375]]);

  const priceText = markup => markup.replace(/<[^>]+>|\p{Cf}/gu, '').replace(/\s+/g, ' ').trim();
  const amounts = (markup, lang) => {
    const currency = lang === 'ar' ? /([\d,]+\.\d{2})\s+SAR\b/g : /\bSAR\s+([\d,]+\.\d{2})(?!\d)/g;
    return [...priceText(markup).matchAll(currency)].map(([, amount]) => amount);
  };
  for (const lang of ['en', 'ar']) {
    const t = copy[lang];
    const cards = productGrid(cardProducts, t, lang);
    const prices = [...cards.matchAll(/id="price-([^"]+)"><span>([^<]+)<\/span>([\s\S]*?)<\/span><span class="card-more"/g)];
    assert.deepEqual(prices.map(price => [price[1], price[2], amounts(price[3], lang)]), [
      [businessCards.id, t.unitPrice, ['0.20']],
      [customCards.id, t.unitPrice, ['0.11', '0.38']],
      ...measuredProducts.map(([product, totals]) => [product.id, t.priceRange, totals]),
    ]);
    const displayedPrices = prices.map(([, , , markup]) => priceText(markup));
    assert.deepEqual(displayedPrices.slice(0, unitProducts.length), lang === 'ar'
      ? ['0.20 SAR', '0.11 SAR إلى 0.38 SAR']
      : ['SAR 0.20', 'SAR 0.11 – SAR 0.38']);

    const orderAmounts = [['100.00'], ['11.25', '37.50'], ...measuredProducts.map(([, totals]) => totals)];
    for (const [index, product] of cardProducts.entries()) {
      const detail = productDetail(product, t, lang, []);
      assert.ok(detail.includes('<p class="price-caption">' + t.priceRange + '</p>'));
      const total = detail.match(/<bdi class="product-price"[^>]*>([\s\S]*?)<p class="range-note">/)?.[1];
      assert.ok(total, product.id);
      assert.deepEqual(amounts(total, lang), orderAmounts[index]);
      if (index >= unitProducts.length) assert.equal(displayedPrices[index], priceText(total), product.id);
    }
  }
});

function assertUnpricedReview(quote, context) {
  assert.equal(quote.status, 'review', context);
  assert.equal(quote.subtotal, null, context);
  assert.equal(quote.baseSubtotal, null, context);
  assert.equal(quote.quantityMultiplier, null, context);
}

test('published detail prices use each size’s standard minimum quantity', () => {
  const excluded = ['rate', 'unit', 'sellingUnit', 'formula', 'conversionValue', 'dimensions'];
  for (const product of products) {
    assert.ok(excluded.every(key => !Object.hasOwn(product, key)), product.id);
    const presets = getPricePresets(product);
    assert.equal(presets.length, 3, product.id);
    const standardOrders = [];
    for (const [presetIndex, preset] of presets.entries()) {
      const context = product.id + ' size ' + presetIndex;
      assert.ok(preset.size && preset.sizeAr, context);
      assert.ok(!Object.hasOwn(preset, 'quantity'), context);
      const areaMinimum = product.minimumOrderAreaCm2
        ? Math.ceil(product.minimumOrderAreaCm2 / preset.areaCm2)
        : 1;
      const volumeMinimum = product.minimumOrderVolumeCm3
        ? Math.ceil(product.minimumOrderVolumeCm3 / preset.volumeCm3)
        : 1;
      const measurementMinimum = Math.max(areaMinimum, volumeMinimum);
      const quantity = Math.max(product.minimum, measurementMinimum);
      const standardSize = !(preset.areaCm2 > product.maximumStandardAreaCm2);
      assert.equal(getMeasurementMinimumQuantity(product, preset), measurementMinimum, context);
      assert.equal(isStandardPreset(product, preset), standardSize, context);
      if (!standardSize || quantity > product.maximum) {
        assertUnpricedReview(calculateQuote(product, { preset: presetIndex, quantity: product.minimum }), context);
        continue;
      }
      const quote = calculateQuote(product, { preset: presetIndex });
      assert.equal(quote.status, 'estimate', context);
      assert.equal(quote.quantity, quantity, context);
      assert.equal(quote.quantityMultiplier, 1, context);
      assert.ok(quote.subtotal > 0, context);
      standardOrders.push({ presetIndex, quantity, subtotal: quote.subtotal });
    }
    const range = getPriceRange(product);
    const amounts = standardOrders.map(order => order.subtotal);
    assert.equal(range.minimum, Math.min(...amounts), product.id);
    assert.equal(range.maximum, Math.max(...amounts), product.id);
    assert.equal(range.small, presets[standardOrders[0].presetIndex], product.id);
    assert.equal(range.large, presets[standardOrders.at(-1).presetIndex], product.id);
    const { presetIndex, quantity } = standardOrders.sort((a, b) => a.quantity - b.quantity)[0];
    assert.deepEqual(getStandardOrder(product), { presetIndex, quantity }, product.id);
    assert.deepEqual(calculateQuote(product), calculateQuote(product, { preset: presetIndex, quantity }), product.id);
  }
});

test('catalogue small-order tiers apply at their exact quantity boundaries', () => {
  const tiers = new Map([
    [2, [20, 2, 100]], [6, [100, 2, 1000]], [7, [100, 2, 1000]], [8, [5, 2, 50]],
    [12, [1, 2, 10]], [13, [1, 2, 10]], [14, [2, 2, 10]],
    [22, [100, 2, 500]], [23, [100, 2, 500]], [24, [1, 1.5, 10]], [25, [1, 1.5, 10]],
    [26, [1, 1.2, 10]], [27, [1, 1.2, 10]], [43, [20, 3, 100]],
    [47, [100, 2, 1000]], [48, [100, 2, 1000]], [50, [1, 2, 20]],
    [54, [100, 2, 1000]], [57, [5, 1.5, 10]], [58, [1, 1.5, 10]], [72, [100, 2, 1000]], [73, [20, 2, 100]],
  ]);
  assert.deepEqual(products.filter(product => getSmallOrderTier(product)).map(product => product.row), [...tiers.keys()]);

  for (const product of products) {
    const expected = tiers.get(product.row);
    if (!expected) {
      assert.equal(getSmallOrderTier(product), null, product.id);
      continue;
    }

    const [minimum, multiplier, standardMinimum] = expected;
    assert.equal(product.minimum, standardMinimum, product.id);
    assert.equal(product.maximum, 100000, product.id);
    assert.deepEqual(getSmallOrderTier(product), { minimum, multiplier }, product.id);
    for (const [preset, specification] of getPricePresets(product).entries()) {
      const measurementMinimum = getMeasurementMinimumQuantity(product, specification);
      const standardSize = isStandardPreset(product, specification);
      const quantities = new Set([minimum, standardMinimum - 1, standardMinimum, product.maximum]);
      if (measurementMinimum > minimum && measurementMinimum <= product.maximum) {
        quantities.add(measurementMinimum - 1);
        quantities.add(measurementMinimum);
      }
      for (const quantity of quantities) {
        const quote = calculateQuote(product, { quantity, preset });
        const context = `${product.id} size ${preset} quantity ${quantity}`;
        assert.equal(quote.quantity, quantity, context);
        if (!standardSize || quantity < measurementMinimum) {
          assertUnpricedReview(quote, context);
          continue;
        }
        const expectedMultiplier = quantity < standardMinimum ? multiplier : 1;
        const subtotal = Math.round(specification.unitPrice * quantity * expectedMultiplier * 100 + 1e-9) / 100;
        assert.equal(quote.status, 'estimate', context);
        assert.equal(quote.quantityMultiplier, expectedMultiplier, context);
        assert.equal(quote.subtotal, subtotal, context);
      }
    }
    const belowTier = calculateQuote(product, { quantity: minimum - 1 });
    assert.equal(belowTier.status, minimum === 1 ? 'invalid' : 'review', product.id);
    assert.equal(belowTier.subtotal, null, product.id);
    assert.equal(belowTier.quantityMultiplier, null, product.id);
    assert.equal(calculateQuote(product, { quantity: product.maximum + 1 }).status, 'invalid', product.id);
  }

  const untiered = getProduct('business-cards');
  const belowRegular = calculateQuote(untiered, { quantity: 499 });
  assert.equal(belowRegular.status, 'review');
  assert.equal(belowRegular.subtotal, null);
  assert.equal(belowRegular.quantityMultiplier, null);
  const regular = calculateQuote(untiered);
  assert.equal(regular.quantity, 500);
  assert.equal(regular.quantityMultiplier, 1);
  assert.equal(regular.subtotal, 100);
});

test('small-order pricing accepts localized quantities and combines separate finish charges once', () => {
  const cards = getProduct('custom-paper-cards');
  const base = calculateQuote(cards, { preset: 0, quantity: 20 });
  assert.equal(base.quantityMultiplier, 2);
  assert.equal(base.subtotal, 4.50);
  for (const quantity of ['20', '٢٠', '۲۰']) {
    assert.deepEqual(calculateQuote(cards, { preset: 0, quantity }), base);
  }
  const doubleSided = calculateQuote(cards, { preset: 0, quantity: '٢٠', options: ['double-sided-printing'] });
  assert.equal(doubleSided.quantityMultiplier, 2);
  assert.equal(doubleSided.subtotal, 9);

  const stickers = getProduct('paper-cup-stickers');
  // The size option is already represented in the selected preset rate of SAR 0.48.
  const selectedSize = calculateQuote(stickers, { quantity: '١٠٠', options: ['cup-size-9'] });
  assert.equal(selectedSize.preset.unitPrice, 0.48);
  assert.equal(selectedSize.quantityMultiplier, 2);
  assert.equal(selectedSize.subtotal, 96);
  assert.deepEqual(calculateQuote(stickers, { preset: 1, quantity: 100 }), selectedSize);
});

test('volume-based specifications use the workbook conversion for every size', () => {
  const productRates = [
    ['paper-boxes', [0.65, 1.404, 3.6608], [650, 1404, 3660.8]],
    ['paper-bags', [3.168, 7.2, 13.824], [3168, 7200, 13824]],
    ['acrylic-desk-nameplate', [4.5, 16, 36], [202.5, 208, 216]],
    ['custom-acrylic-award', [15, 40, 75], [15, 40, 75]],
  ];
  for (const [id, rates, totals] of productRates) {
    const product = getProduct(id);
    const presets = getPricePresets(product);
    assert.deepEqual(presets.map(preset => preset.unitPrice), rates, id);
    assert.deepEqual(getUnitPriceRange(product), { minimum: rates[0], maximum: rates.at(-1) }, id);
    assert.deepEqual(presets.map((_, preset) => calculateQuote(product, { preset }).subtotal), totals, id);
  }
});

test('acrylic desk nameplates require whole pieces sufficient for the workbook order volume', () => {
  const product = getProduct('acrylic-desk-nameplate');
  const presets = getPricePresets(product);
  assert.equal(product.minimumOrderVolumeCm3, 1000);
  assert.deepEqual(presets.map(preset => preset.volumeCm3), [22.5, 80, 180]);
  assert.deepEqual(presets.map(preset => getMeasurementMinimumQuantity(product, preset)), [45, 13, 6]);
  assert.deepEqual(getStandardOrder(product), { presetIndex: 2, quantity: 6 });
  assert.equal(calculateQuote(product).subtotal, 216);

  const areaReview = calculateQuote(getProduct('large-a4-nylon-stickers'), { quantity: 16 });
  for (const [preset, minimum] of [45, 13, 6].entries()) {
    const review = calculateQuote(product, { preset, quantity: minimum - 1 });
    assertUnpricedReview(review, 'preset ' + preset);
    assert.equal(review.issues.length, 1);
    assert.equal(review.issuesAr.length, 1);
    assert.notDeepEqual(review.issues, areaReview.issues);
    assert.notDeepEqual(review.issuesAr, areaReview.issuesAr);
  }
});

test('every size preserves a supplied quantity, including quantities requiring review', () => {
  for (const product of products) {
    const quantity = Math.min(product.minimum + 7, product.maximum);
    for (const [preset, specification] of getPricePresets(product).entries()) {
      const quote = calculateQuote(product, { preset, quantity });
      const priced = isStandardPreset(product, specification) &&
        quantity >= getMeasurementMinimumQuantity(product, specification);
      assert.equal(quote.status, priced ? 'estimate' : 'review', product.id);
      assert.equal(quote.quantity, quantity, product.id);
      assert.deepEqual(quote.preset, specification, product.id);
    }
  }
});

test('large A4 stickers need 17 pieces to reach the workbook order-area minimum', () => {
  for (const [id, subtotal] of [
    ['large-a4-nylon-stickers', 53.01],
    ['large-a4-german-vinyl-stickers', 74.22],
  ]) {
    const product = getProduct(id);
    assert.equal(product.minimumOrderAreaCm2, 10000, id);
    assert.equal(product.maximumStandardAreaCm2, 1000000, id);
    assert.equal(getPricePresets(product)[0].areaCm2, 623.7, id);
    assert.deepEqual(getStandardOrder(product), { presetIndex: 0, quantity: 17 }, id);
    for (const quantity of [1, 9, 10, 16]) {
      assertUnpricedReview(calculateQuote(product, { quantity, preset: 0 }), id + ' quantity ' + quantity);
    }
    const atMinimum = calculateQuote(product, { preset: 0, quantity: 17 });
    assert.equal(atMinimum.status, 'estimate', id);
    assert.equal(atMinimum.quantityMultiplier, 1, id);
    assert.equal(atMinimum.subtotal, subtotal, id);
    assert.deepEqual(calculateQuote(product), atMinimum, id);
  }
});

test('panels and stands use their workbook order-area minimums per specification', () => {
  const foam = getProduct('foam-wall-panels');
  const canvas = getProduct('stretched-canvas-wall-art');
  const stand = getProduct('foam-floor-display-stands');
  for (const [product, area, minimums, defaultOrder, totals] of [
    [foam, 3500, [3, 1, 1], { presetIndex: 1, quantity: 1 }, [39.6, 38.5, 77]],
    [canvas, 7000, [6, 2, 1], { presetIndex: 2, quantity: 1 }, [129.6, 126, 126]],
    [stand, 10000, [5, 3, 2], { presetIndex: 2, quantity: 2 }, [168, 196.35, 215.6]],
  ]) {
    assert.equal(product.minimumOrderAreaCm2, area, product.id);
    assert.deepEqual(getStandardOrder(product), defaultOrder, product.id);
    for (const [preset, quantity] of minimums.entries()) {
      const estimate = calculateQuote(product, { preset });
      assert.equal(estimate.quantity, quantity, product.id);
      assert.equal(estimate.subtotal, totals[preset], product.id);
      if (quantity > 1) {
        assertUnpricedReview(calculateQuote(product, { preset, quantity: quantity - 1 }), product.id);
      }
    }
  }

  // The medium presets have the same 3,500 cm² face but different order minimums.
  assert.equal(getPricePresets(foam)[1].areaCm2, 3500);
  assert.equal(getPricePresets(canvas)[1].areaCm2, 3500);
  assert.equal(calculateQuote(foam, { preset: 1, quantity: 1 }).subtotal, 38.5);
  assertUnpricedReview(calculateQuote(canvas, { preset: 1, quantity: 1 }), canvas.id);
});

test('maximum standard area applies to each piece, and oversized presets stay outside price ranges', () => {
  const product = { ...getProduct('foam-wall-panels'), maximumStandardAreaCm2: 3500 };
  const [small, medium, large] = getPricePresets(product);
  assert.equal(isStandardPreset(product, medium), true);
  assert.equal(isStandardPreset(product, large), false);
  assert.deepEqual(getStandardOrder(product), { presetIndex: 1, quantity: 1 });
  assert.deepEqual(getUnitPriceRange(product), { minimum: 13.2, maximum: 38.5 });
  assert.deepEqual(getPriceRange(product), { minimum: 38.5, maximum: 39.6, small, large: medium });
  // Two medium panels exceed 3,500 cm² together without either piece exceeding it.
  assert.equal(calculateQuote(product, { quantity: 2, preset: 1 }).subtotal, 77);
  assertUnpricedReview(calculateQuote(product, { quantity: 1, preset: 2 }), product.id);
});

test('the bilingual calculator and detail pages show measurement-adjusted piece limits', () => {
  const product = getProduct('large-a4-nylon-stickers');
  const nameplate = getProduct('acrylic-desk-nameplate');
  const state = { productId: product.id, preset: 0, quantity: 17, options: [] };
  for (const lang of ['en', 'ar']) {
    const t = copy[lang];
    const calculator = calculatorPage(state, t, lang);
    const detail = productDetail(product, t, lang, []);
    assert.match(calculator, /id="quote-quantity"[^>]*\bvalue="17"/);
    assert.match(calculator, /id="qty-note">[^<]+<bdi dir="ltr">17–100,000<\/bdi>/);
    assert.ok(detail.includes(t.range + '</dt><dd><bdi dir="ltr">1–100,000</bdi>'));
    assert.ok(detail.includes(lang === 'ar' ? '10,000 سم²' : '10,000 cm²'));

    const canvas = calculatorPage({ ...state, productId: 'stretched-canvas-wall-art', preset: 1, quantity: 1 }, t, lang);
    assert.match(canvas, /id="quote-quantity"[^>]*\bvalue="1"/);
    assert.match(canvas, /id="qty-note">[^<]+<bdi dir="ltr">2–100,000<\/bdi>/);
    assert.ok(canvas.includes(t.review));

    const nameplateCalculator = calculatorPage({ ...state, productId: nameplate.id, preset: 1, quantity: 12 }, t, lang);
    assert.match(nameplateCalculator, /id="quote-quantity"[^>]*\bvalue="12"/);
    assert.match(nameplateCalculator, /id="qty-note">[^<]+<bdi dir="ltr">13–100,000<\/bdi>/);
    assert.ok(nameplateCalculator.includes(t.review));
    const nameplateDetail = productDetail(nameplate, t, lang, []);
    assert.ok(nameplateDetail.includes(t.range + '</dt><dd><bdi dir="ltr">1–100,000</bdi>'));
    assert.ok(nameplateDetail.includes(lang === 'ar' ? '1,000 سم³' : '1,000 cm³'));
  }
});

test('cart estimates and handoff reprice when a quantity falls below the area or volume minimum', () => {
  for (const [productId, preset, quantity, estimatedSubtotal, belowMinimum] of [
    ['large-a4-nylon-stickers', 0, 17, 53.01, '١٦'],
    ['acrylic-desk-nameplate', 2, 6, 216, '٥'],
  ]) {
    const cart = addCartItem([], { productId, preset, quantity });
    assert.deepEqual(summarizeCart(cart), { estimatedSubtotal, reviewCount: 0 }, productId);
    const revised = updateCartQuantity(cart, 0, belowMinimum);
    assert.equal(revised[0].quantity, quantity - 1, productId);
    assert.deepEqual(summarizeCart(revised), { estimatedSubtotal: null, reviewCount: 1 }, productId);
    for (const lang of ['en', 'ar']) {
      const t = copy[lang];
      const quote = describeCartItem(revised[0], t, lang).result;
      assertUnpricedReview(quote, productId + ' ' + lang);
      const message = new URL(whatsappOrderUrl(revised, t, lang)).searchParams.get('text');
      assert.ok(message.split('\n').includes(t.quantity + ' — ' + (quantity - 1)));
      assert.ok(message.includes(t.review));
      assert.ok(message.includes((lang === 'ar' ? quote.issuesAr : quote.issues)[0]));
      assert.ok(!message.includes(t.ready));
      assert.ok(!message.includes(t.baseSubtotal));
      assert.ok(!message.includes(t.smallOrderMultiplier));
    }
  }
});

test('the calculator rounds the order total and keeps custom quotes separate', () => {
  const businessCards = calculateQuote(getProduct('business-cards'), { quantity: 500 });
  const rollUp = calculateQuote(getProduct('roll-up-display-stands'), { quantity: 1, preset: 1, options: ['medium-size'] });
  const cards = calculateQuote(getProduct('custom-paper-cards'), { preset: 0, quantity: 100 });
  const paperBoxes = calculateQuote(getProduct('paper-boxes'), { quantity: 1000, preset: 0 });
  const customBoxes = calculateQuote(getProduct('paper-boxes'), { quantity: 1000, preset: 0, customRequirements: true });
  assert.equal(businessCards.subtotal, 100);
  assert.equal(rollUp.quantityMultiplier, 1);
  assert.equal(rollUp.subtotal, 182);
  assert.equal(cards.subtotal, 11.25);
  assert.equal(paperBoxes.subtotal, 650);
  assert.equal(customBoxes.baseSubtotal, 650);
  assert.equal(calculateQuote(getProduct('paper-boxes'), { quantity: 1000, preset: 0, options: ['matte-lamination'] }).subtotal, 975);
  const badges = getProduct('acrylic-badges');
  assert.deepEqual(getUnitPriceRange(badges), { minimum: 25, maximum: 25 });
  assert.equal(calculateQuote(badges).subtotal, 250);
  assert.equal(calculateQuote(badges, { quantity: 2 }).subtotal, 100);
  const documents = getProduct('black-and-white-document-printing');
  const order = { productId: documents.id, preset: 0, quantity: 12, options: [] };
  assert.equal(calculateQuote(documents, order).subtotal, 0.75);
  assert.equal(summarizeCart(addCartItem([], order)).estimatedSubtotal, 0.75);
  assert.match(money(0.027, 'en'), /^SAR\s+0\.03$/);
  assert.match(money(0.004, 'en'), /^SAR\s+0\.00$/);
  assert.match(money(0.995, 'en'), /^SAR\s+1\.00$/);
  assert.equal(customBoxes.status, 'review');
  assert.equal(customBoxes.subtotal, null);
});

test('the calculator accepts grouped quantities from Arabic and English keyboards', () => {
  const product = getProduct('business-cards');
  const expected = calculateQuote(product, { quantity: 1250 });
  assert.equal(expected.status, 'estimate');
  for (const quantity of ['1,250', '١٬٢٥٠', '۱٬۲۵۰']) {
    assert.deepEqual(calculateQuote(product, { quantity }), expected);
  }
  assert.equal(calculateQuote(product, { quantity: '12,50' }).status, 'invalid');
});

test('manual sizes use the catalogue conversion, quantity tier and finish on the unrounded order', () => {
  const formats = getPricePresets(getProduct('menu-printing'));
  assert.deepEqual(formats.map(preset => preset.size), ['A5 · 14.8 × 21 cm', 'A4 · 21 × 29.7 cm', 'A3 · 29.7 × 42 cm']);
  assert.deepEqual(formats.map(preset => preset.sizeAr), ['A5 · 14.8 × 21 سم', 'A4 · 21 × 29.7 سم', 'A3 · 29.7 × 42 سم']);
  const cases = [
    ['brochures-and-flyers', { width: '١٠٫٥', height: '٢٠' }, 100, 54.60],
    ['folded-leaflets', { width: 10, height: 20, folds: 2 }, 1000, 520],
    ['magazines', { width: 10, height: 20, pages: 12 }, 5, 31.20],
    ['magazines', { width: 10, height: 20, pages: 12 }, 49, 305.76],
    ['magazines', { width: 10, height: 20, pages: 12 }, 50, 156],
    ['premium-paper-printing', { width: 10, height: 20, pages: 2 }, 100, 104],
    ['payment-voucher-books', { width: 10, height: 20 }, 6, 54],
    ['paper-boxes', { width: 10, height: 20, depth: 5 }, 1000, 1300],
    ['paper-bags', { width: 10, height: 20, depth: 5 }, 1000, 1000],
    ['custom-acrylic-award', { width: 10, height: 20, depth: 0.5 }, 1, 10],
    ['acrylic-desk-nameplate', { width: 10, height: 20, depth: 0.5 }, 10, 200],
    ['business-cards', { width: 10, height: 20 }, 500, 100],
  ];
  for (const [id, customSize, quantity, subtotal] of cases) {
    const quote = calculateQuote(getProduct(id), { customSize, quantity });
    assert.equal(quote.status, 'estimate', id);
    assert.equal(quote.subtotal, subtotal, id);
  }
  const flyers = getProduct('brochures-and-flyers');
  assert.equal(calculateQuote(flyers, { customSize: { width: 10, height: 20 }, quantity: 100,
    options: ['gloss-lamination'] }).subtotal, 78);
  const nameplate = getProduct('acrylic-desk-nameplate');
  assertUnpricedReview(calculateQuote(nameplate, { customSize: { width: 10, height: 20, depth: 0.5 }, quantity: 9 }));
  assertUnpricedReview(calculateQuote(getProduct('business-cards'), { customSize: { width: 20, height: 16 }, quantity: 500 }));
  for (const customSize of [{ width: 0, height: 4 }, { width: '', height: 10 }, { width: '-1', height: 20 }]) {
    assert.equal(calculateQuote(flyers, { customSize, quantity: 100 }).status, 'invalid');
  }
  assert.equal(calculateQuote(getProduct('magazines'), { customSize: { width: 10, height: 20, pages: 1.5 }, quantity: 100 }).status, 'invalid');
});

test('garment print dimensions use the per-piece rate and keep rear-print sizes for review', () => {
  for (const [productId, rate] of [['garment-printing', 25], ['dtf-garment-printing', 40]]) {
    const product = getProduct(productId);
    const item = { productId, quantity: 3, options: [], customSize: { width: 12.5, height: 8 } };
    const front = calculateQuote(product, item);
    assert.equal(front.status, 'estimate');
    assert.equal(front.subtotal, 3 * rate);
    const withBack = { ...item, customSize: { ...item.customSize, backWidth: '١٨', backHeight: 20 } };
    const both = calculateQuote(product, withBack);
    assert.equal(both.status, 'review');
    assert.equal(both.baseSubtotal, front.subtotal);
    assert.equal(both.subtotal, null);
    for (const incomplete of [{ backWidth: 18 }, { backHeight: 20 }, { backWidth: 18, backHeight: 0 }]) {
      assert.equal(calculateQuote(product, { ...item, customSize: { ...item.customSize, ...incomplete } }).status, 'invalid');
    }
    const cart = addCartItem(addCartItem([], item), withBack);
    assert.equal(cart.length, 2);
    assert.deepEqual(readCart({ getItem: () => JSON.stringify(cart) }), cart);
    for (const lang of ['ar', 'en']) {
      const t = copy[lang];
      const body = orderMessage([cart[1]], t, lang);
      assert.match(body, /12\.5 × 8/);
      assert.match(body, /18 × 20/);
      assert.ok(body.includes(t.review));
    }
  }
});

test('custom dimensions survive cart storage, repricing, and the bilingual order handoff', () => {
  const item = { productId: 'paper-boxes', quantity: 1000, customSize: { width: '١٠', height: 20, depth: 5 }, options: [] };
  let cart = addCartItem([], item);
  cart = addCartItem(cart, { ...item, customSize: { width: 10, height: 20, depth: 5 } });
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2000);
  cart = addCartItem(cart, { ...item, customSize: { width: 20, height: 10, depth: 5 } });
  cart = addCartItem(cart, { productId: item.productId, preset: 0, quantity: 1000 });
  assert.equal(cart.length, 3);
  const saved = JSON.stringify(cart);
  const restored = readCart({ getItem: () => saved });
  assert.deepEqual(restored, cart);
  assert.equal(summarizeCart(restored).estimatedSubtotal, 4550);
  for (const lang of ['en', 'ar']) {
    const t = copy[lang];
    const detail = describeCartItem(restored[0], t, lang);
    assert.match(detail.presetLabel, /10 × 20 × 5/);
    assert.ok(makeBrief(detail.product, { ...restored[0], extra: '' }, t, lang).includes(detail.presetLabel));
    assert.ok(orderMessage(restored, t, lang).includes(detail.presetLabel));
    assert.ok(cartPage(restored, t, lang).includes('10 × 20 × 5'));
  }
});

test('the cart merges identical configurations and retains distinct lines', () => {
  const item = { productId: 'custom-paper-cards', preset: 1, options: ['double-sided-printing'] };
  const before = addCartItem([], { ...item, quantity: 99 });
  assert.deepEqual(summarizeCart(before), { estimatedSubtotal: 69.3, reviewCount: 0 });

  const merged = addCartItem(before, { ...item, quantity: '١' });
  assert.equal(before[0].quantity, 99);
  assert.equal(merged.length, 1);
  assert.equal(merged[0].quantity, 100);
  assert.deepEqual(summarizeCart(merged), { estimatedSubtotal: 35, reviewCount: 0 });

  let cart = addCartItem(merged, { ...item, preset: 2, quantity: 100 });
  cart = addCartItem(cart, { ...item, options: [], quantity: 100 });
  cart = addCartItem(cart, { productId: 'business-cards', preset: 0, quantity: 500 });
  assert.equal(cart.length, 4);
  assert.equal(updateCartQuantity(cart, 0, '١٬٢٥٠')[0].quantity, 1250);
  assert.equal(updateCartQuantity(cart, 0, '0'), null);
  assert.equal(updateCartQuantity(cart, 0, '12,50'), null);
  assert.equal(updateCartQuantity(cart, 0, 100001), null);
  assert.equal(addCartItem(cart, item), null);
  assert.equal(addCartItem(cart, { ...item, quantity: 100000 }), null);
  assert.equal(addCartItem(cart, { ...item, quantity: 100, options: ['gloss-lamination', 'matte-lamination'] }), null);
  assert.deepEqual(removeCartItem(cart, 1), [cart[0], cart[2], cart[3]]);
});

test('the cart persists selections and recovers from invalid or blocked storage', () => {
  const notes = 'Use the supplied artwork. Keep the back blank.';
  const item = { productId: 'paper-boxes', preset: 2, quantity: 1200, options: ['matte-lamination'], extraEnabled: true, extra: notes };
  const cart = addCartItem([], item);
  let stored;
  const storage = { getItem: () => stored, setItem: (_, value) => { stored = value; } };

  assert.deepEqual(readCart(storage), []);
  persistCart(storage, cart);
  assert.deepEqual(readCart(storage), cart);
  const legacy = { productId: 'business-cards', preset: 2, quantity: 2000, options: [], extraEnabled: false, extra: '' };
  stored = JSON.stringify([...cart, legacy]);
  assert.deepEqual(readCart(storage), [...cart, legacy]);
  stored = JSON.stringify([...cart, { productId: 'paper-boxes' }, null, { productId: 'not-a-product', quantity: 1 }]);
  assert.deepEqual(readCart(storage), cart);
  stored = '{';
  assert.deepEqual(readCart(storage), []);
  const blocked = {
    getItem() { throw Error('Storage blocked'); },
    setItem() { throw Error('Storage blocked'); },
  };
  assert.deepEqual(readCart(blocked), []);
  assert.doesNotThrow(() => persistCart(blocked, cart));
});

test('persisted cart items and bilingual briefs reprice when the quantity crosses a tier', () => {
  const product = getProduct('custom-paper-cards');
  const saved = [{
    productId: product.id, preset: 0, quantity: 20, options: [], extraEnabled: false, extra: '',
  }];
  const cart = readCart({ getItem: () => JSON.stringify(saved) });
  assert.deepEqual(cart, saved);
  assert.deepEqual(summarizeCart(cart), { estimatedSubtotal: 4.50, reviewCount: 0 });

  const regular = updateCartQuantity(cart, 0, '١٠٠');
  assert.deepEqual(summarizeCart(regular), { estimatedSubtotal: 11.25, reviewCount: 0 });
  const unsupported = updateCartQuantity(cart, 0, '١٩');
  assert.deepEqual(summarizeCart(unsupported), { estimatedSubtotal: null, reviewCount: 1 });

  for (const lang of ['en', 'ar']) {
    const t = copy[lang];
    const multiplier = '2×';
    const smallOrderLine = `${t.smallOrderMultiplier} — ${multiplier}`;
    const lowTotal = `${t.ready} — ${money(4.50, lang)}`;
    const briefLines = makeBrief(product, cart[0], t, lang).split('\n');
    const orderLines = orderMessage(cart, t, lang).split('\n');
    assert.ok(briefLines.includes(lowTotal));
    assert.ok(briefLines.includes(smallOrderLine));
    assert.ok(orderLines.includes(lowTotal));
    assert.ok(orderLines.includes(smallOrderLine));
    for (const markup of [calculatorPage(cart[0], t, lang), cartPage(cart, t, lang)]) {
      assert.ok(markup.includes(money(4.50, lang)));
      assert.ok(markup.includes(t.smallOrderMultiplier));
      assert.ok(markup.includes(`<bdi dir="ltr">${multiplier}</bdi>`));
    }
    const details = productDetail(product, t, lang, []);
    assert.ok(details.includes(t.smallOrderPricing));
    assert.ok(details.includes('20–99'));
    const regularMessage = orderMessage(regular, t, lang);
    assert.ok(regularMessage.split('\n').includes(`${t.ready} — ${money(11.25, lang)}`));
    assert.ok(!regularMessage.includes(t.smallOrderMultiplier));
    const reviewMessage = orderMessage(unsupported, t, lang);
    assert.ok(reviewMessage.includes(t.review));
    assert.ok(!reviewMessage.includes(t.ready));
    assert.ok(!reviewMessage.includes(t.smallOrderMultiplier));
  }
});

test('WhatsApp checkout encodes every item in the current language', () => {
  const primary = getProduct('custom-paper-cards');
  const secondary = getProduct('paper-boxes');
  const note = 'Design + proof & delivery 🖨️\nأرفق التصميم\uD800';
  const first = { productId: primary.id, preset: 1, quantity: 250, options: ['double-sided-printing'] };
  const second = { productId: secondary.id, preset: 0, quantity: 1000, options: ['matte-lamination'], extraEnabled: true, extra: note };
  const cart = addCartItem(addCartItem([], first), second);
  assert.deepEqual(summarizeCart(cart), { estimatedSubtotal: 87.5, reviewCount: 1 });

  for (const lang of ['en', 'ar']) {
    const t = copy[lang];
    const localized = lang === 'ar';
    const url = new URL(whatsappOrderUrl(cart, t, lang));
    const message = url.searchParams.get('text');
    assert.equal(url.origin, 'https://wa.me');
    assert.equal(url.pathname, '/966568080265');
    assert.equal(message, orderMessage(cart, t, lang).replace('\uD800', '\uFFFD'));
    assert.ok(message.includes(localized ? primary.nameAr : primary.name));
    assert.ok(message.includes(localized ? secondary.nameAr : secondary.name));
    assert.ok(message.includes(primary.code) && message.includes(secondary.code));
    const quantityLine = t.quantity + ' — 250';
    const specification = localized ? '10 × 7 سم' : '10 × 7 cm';
    const specificationLine = `${t.preset} — ${specification}`;
    assert.ok(message.split('\n').includes(quantityLine));
    assert.ok(message.split('\n').includes(specificationLine));
    assert.equal(describeCartItem(cart[0], t, lang).presetLabel, specification);
    const brief = makeBrief(primary, cart[0], t, lang).split('\n');
    assert.ok(brief.includes(quantityLine));
    assert.ok(brief.includes(specificationLine));
    assert.ok(message.includes(describeCartItem(cart[0], t, lang).optionLabels[0]));
    assert.ok(message.includes(describeCartItem(cart[1], t, lang).optionLabels[0]));
    assert.ok(message.includes(note.replace('\uD800', '\uFFFD')));
    assert.ok(message.includes(t.ready) && message.includes(t.review));
    assert.equal(whatsappOrderUrl([], t, lang), '');
  }
});

test('card collections and option lists preserve native list and selection semantics', () => {
  const product = getProduct('paper-boxes');
  const fixedSize = getProduct('round-badges');
  const state = { productId: product.id, preset: 0, quantity: product.minimum, options: [], extraEnabled: true, extra: '' };
  for (const lang of ['en', 'ar']) {
    const t = copy[lang];
    const templates = [
      home(t, lang),
      header('calculator', t, lang),
      productDetail(product, t, lang, []),
      calculatorPage(state, t, lang),
      about(t, lang),
      footer(t, lang),
    ];
    for (const template of templates) {
      const lists = template.match(/<(?:ul|ol)(?:\s[^>]*)?>/g) ?? [];
      assert.ok(lists.length, lang);
      for (const list of lists) {
        assert.match(list, /role="list"/, list);
        assert.match(list, /m3-(?:card-list|list)/, list);
      }
    }
    assert.match(productGrid(products, t, lang), /<ul class="product-grid m3-card-list" role="list">/);
    assert.match(categoryChip('all', t.all, 'all', lang), /aria-current="page".*class="icon chip-check"/);
    const calculator = calculatorPage(state, t, lang);
    assert.equal((calculator.match(/type="radio" name="preset" value="\d+"/g) ?? []).length, 3);
    assert.equal((calculator.match(/name="preset" value="custom" aria-controls="quote-custom-size"/g) ?? []).length, 1);
    assert.match(calculator, /id="quote-custom-size" hidden disabled/);
    assert.ok(calculator.includes(lang === 'ar' ? 'المقاس أو المواصفة' : 'Size or specification'));
    assert.doesNotMatch(calculator, /preset-quantity/);
    const fixedSizeCalculator = calculatorPage({ ...state, productId: fixedSize.id, quantity: fixedSize.minimum }, t, lang);
    assert.equal((fixedSizeCalculator.match(/type="radio" name="preset"/g) ?? []).length, 1);
    assert.doesNotMatch(fixedSizeCalculator, /id="quote-custom-size"/);
    assert.match(calculator, /<select id="quote-product"/);
    assert.match(about(t, lang), /<li class="m3-list-item"><details><summary>/);
  }
});

test('the public theme uses fill-only icons, elevation, and reduced-motion states', async () => {
  const css = await readFile(new URL('styles.css', site), 'utf8');
  const icons = await readFile(new URL('src/icons.js', site), 'utf8');
  const defaultTheme = css.split('@media (forced-colors: active)')[0];
  const borders = defaultTheme.matchAll(/(?:^|[;{])\s*border(?:-(?:width|color|style|top|right|bottom|left|block(?:-start|-end)?|inline(?:-start|-end)?)(?:-(?:width|style|color))?)?\s*:\s*([^;}\n]+)/gm);
  for (const border of borders) assert.equal(border[1].trim(), '0', border[0]);
  assert.doesNotMatch(defaultTheme + icons, /stroke(?:-[a-z-]+)?\s*=|button-outline|brand-line/i);
  assert.match(icons, /fill="currentColor"/);
  assert.match(defaultTheme, /\.product-card[\s\S]*box-shadow: var\(--elevation-1\)/);
  assert.match(defaultTheme, /\.page-enter\s*\{\s*animation: page-arrival/);
  assert.match(defaultTheme, /\.cards-enter\s*>/);
  assert.match(defaultTheme, /@media \(prefers-reduced-motion: reduce\)\s*\{[\s\S]*animation: none !important/);
});

const tapeCategoryIds = categories.map(category => category.id);

function tapeIcons(markup) {
  return [...markup.matchAll(/data-tape-category="([^"]+)"/g)].map(match => match[1]);
}

function tapeWindows(markup) {
  const windows = [...markup.matchAll(/<div class="product-tape-window product-tape-(left|right)"[^>]*aria-hidden="true"[^>]*>/g)];
  assert.deepEqual(windows.map(window => window[1]), ['left', 'right']);
  return windows.map((window, index) => markup.slice(window.index, windows[index + 1]?.index));
}

test('the side tapes repeat matching categories and share a persistent localized pause control', async (t) => {
  const previousStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const preferences = new Map();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: { getItem: key => preferences.get(key), setItem: (key, value) => preferences.set(key, value) },
  });
  t.after(() => {
    if (previousStorage) Object.defineProperty(globalThis, 'localStorage', previousStorage);
    else delete globalThis.localStorage;
  });

  function createTape() {
    const classes = new Set();
    const button = {
      setAttribute(name, value) { this[name] = value; },
      addEventListener(name, callback) { this[name] = callback; },
    };
    const root = {
      classList: { toggle(name, enabled) { if (enabled) classes.add(name); else classes.delete(name); } },
      querySelector(selector) {
        assert.equal(selector, '.product-tape-toggle');
        return button;
      },
      querySelectorAll() { return []; },
    };
    return { root, button, classes, setLanguage: mountProductTape(root) };
  }

  const tape = createTape();
  const markup = tape.root.innerHTML;
  for (const window of tapeWindows(markup)) {
    assert.deepEqual(tapeIcons(window), [...tapeCategoryIds, ...tapeCategoryIds]);
  }
  const controls = { append(button) { this.button = button; } };
  tape.setLanguage('en', controls);
  assert.equal(controls.button, tape.button);
  assert.match(tape.button['aria-label'], /^Pause/);
  tape.button.click();
  assert.ok(tape.classes.has('is-paused'));
  assert.match(tape.button['aria-label'], /^Resume/);
  const localizedControls = { append(button) { this.button = button; } };
  tape.setLanguage('ar', localizedControls);
  assert.equal(localizedControls.button, tape.button);
  assert.match(tape.button['aria-label'], /^استئناف/);
  assert.equal(tape.root.innerHTML, markup);

  const restored = createTape();
  assert.ok(restored.classes.has('is-paused'));
  restored.button.click();
  assert.ok(!restored.classes.has('is-paused'));

  const index = await readFile(new URL('index.html', site), 'utf8');
  const css = await readFile(new URL('styles.css', site), 'utf8');
  assert.match(index, /id="product-tape" class="product-tape"><\/div>\s*<div id="app"/);
  assert.match(footer(copy.en, 'en'), /class="footer-tape-controls"/);
  const rail = css.match(/^\.product-tape-window\s*\{([^}]+)\}/m)?.[1] ?? '';
  assert.match(rail, /position:\s*fixed\s*;/);
  assert.match(rail, /inset-block:\s*[^;]+;|inset-block-start:\s*[^;]+;[\s\S]*inset-block-end:\s*[^;]+;/);
  assert.match(rail, /mask-image:\s*(?:linear-gradient\(|var\(--tape-fade\))/);
  assert.doesNotMatch(rail, /block-size:\s*min\(/);
  assert.match(css, /\.product-tape-right\s+\.product-tape-track\s*\{[^}]*\breverse\b/);
  const mobile = css.match(/@media\s*\(max-width:\s*650px\)\s*\{([\s\S]*?)^\}/m)?.[1] ?? '';
  assert.match(mobile, /\.product-tape(?:-window)?\s*(?:,[^{]+)?\{[^}]*display:\s*none/);
  assert.match(css, /@keyframes product-waterfall\s*\{\s*from\s*\{\s*transform:\s*translateY\(calc\(-1\s*\*\s*var\(--tape-category-count\)\s*\*\s*var\(--tape-pitch\)\)\)[\s\S]*to\s*\{\s*transform:\s*translateY\(0\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.product-tape-track \{ animation: none;/);
});

test('both tapes independently repeat enough icon cycles to cover the canvas', (t) => {
  const previousObserver = Object.getOwnPropertyDescriptor(globalThis, 'ResizeObserver');
  let onResize;
  const observed = [];
  Object.defineProperty(globalThis, 'ResizeObserver', {
    configurable: true,
    value: class {
      constructor(callback) { onResize = callback; }
      observe(element) { observed.push(element); }
    },
  });
  t.after(() => {
    if (previousObserver) Object.defineProperty(globalThis, 'ResizeObserver', previousObserver);
    else delete globalThis.ResizeObserver;
  });

  function createRail(height, runHeight) {
    const rail = { height, runHeight, markup: '', writes: 0 };
    rail.track = {
      firstElementChild: { getBoundingClientRect: () => ({ height: rail.runHeight }) },
      get childElementCount() { return [...rail.markup.matchAll(/class="product-tape-run"/g)].length; },
      set innerHTML(value) {
        rail.markup = value;
        rail.writes++;
      },
    };
    rail.viewport = {
      firstElementChild: rail.track,
      getBoundingClientRect: () => ({ height: rail.height }),
    };
    return rail;
  }
  const left = createRail(1361, 340);
  const right = createRail(540, 270);
  const button = { setAttribute() {}, addEventListener() {} };
  const root = {
    classList: { toggle() {} },
    set innerHTML(markup) {
      assert.match(markup, new RegExp(`style="--tape-category-count:\\s*${categories.length};?"`));
      [left.markup, right.markup] = tapeWindows(markup);
    },
    querySelector(selector) {
      assert.equal(selector, '.product-tape-toggle');
      return button;
    },
    querySelectorAll(selector) {
      assert.equal(selector, '.product-tape-window');
      return [left.viewport, right.viewport];
    },
  };
  function assertRuns(rail, count) {
    assert.equal(rail.track.childElementCount, count);
    assert.deepEqual(tapeIcons(rail.markup), Array.from({ length: count }, () => tapeCategoryIds).flat());
    assert.ok((count - 1) * rail.runHeight >= rail.height,
      'The tape covers its window even when translated up by one full cycle.');
  }

  mountProductTape(root);
  assert.deepEqual(observed, [left.viewport, right.viewport]);
  const entries = observed.map(target => ({ target }));
  onResize(entries);
  assertRuns(left, 6);
  assertRuns(right, 3);
  onResize(entries);
  assert.deepEqual([left.writes, right.writes], [1, 1]);

  right.height = 200;
  onResize([{ target: right.viewport }]);
  assertRuns(right, 2);
  assertRuns(left, 6);
  assert.deepEqual([left.writes, right.writes], [1, 2]);
});
