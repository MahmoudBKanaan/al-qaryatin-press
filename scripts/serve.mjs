import http from 'node:http';
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getProduct, isAvailable } from '../src/catalog.js';
import { DEFAULT_LANGUAGE, isPage, routeFromURL } from '../src/routes.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const useDist = process.argv.includes('--dist');
const appRoot = useDist ? join(root, 'dist') : root;
const mediaRoot = !useDist && existsSync(join(root, 'public')) ? join(root, 'public') : appRoot;
const port = Number(process.env.PORT || 4173);
const baseURL = new URL('http://localhost/');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.wav': 'audio/wav',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

function knownPage(page) {
  return page && page.path !== 'not-found' && isPage(page.path) &&
    (!page.path.startsWith('product/') || isAvailable(getProduct(page.path.slice('product/'.length))));
}

function notFound(response, lang = DEFAULT_LANGUAGE) {
  const fallback = join(appRoot, lang, '404.html');
  if (useDist && existsSync(fallback)) {
    response.writeHead(404, { 'Content-Type': types['.html'] });
    createReadStream(fallback).pipe(response);
  } else {
    response.writeHead(404, { 'Content-Type': types['.txt'] }).end('Not found');
  }
}

function serveVideo(request, response, target, headers) {
  const size = statSync(target).size;
  headers['Accept-Ranges'] = 'bytes';
  let start = 0;
  let end = size - 1;
  const range = request.method === 'GET' && request.headers.range;
  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (!match || (!match[1] && !match[2])) {
      response.writeHead(416, { ...headers, 'Content-Range': 'bytes */' + size }).end();
      return;
    }
    start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
    if (match[1] && match[2]) end = Math.min(end, Number(match[2]));
    if (start > end || start >= size) {
      response.writeHead(416, { ...headers, 'Content-Range': 'bytes */' + size }).end();
      return;
    }
    headers['Content-Range'] = `bytes ${start}-${end}/${size}`;
  }
  response.writeHead(range ? 206 : 200, { ...headers, 'Content-Length': end - start + 1 });
  if (request.method === 'HEAD') return response.end();
  const stream = createReadStream(target, { start, end });
  response.on('close', () => stream.destroy());
  stream.pipe(response);
}

http.createServer((request, response) => {
  try {
    const url = new URL(request.url, baseURL);
    const pathname = decodeURIComponent(url.pathname);
    const page = routeFromURL(url, baseURL);
    const isHtml = knownPage(page);
    const isVideo = /^\/media\/videos\/[a-z0-9-]+\.mp4$/.test(pathname);
    const isAsset = isVideo || /^\/(?:sitemap\.xml|robots\.txt|styles\.css|(?:src|app\/[a-f0-9]{16})\/(?:game\/)?[^/]+\.js|(?:media|media\/share|fonts)\/[^/]+|media\/gallery\/(?:thumb|full)\/[a-z0-9-]+\.webp|media\/videos\/posters\/[a-z0-9-]+\.webp)$/.test(pathname);
    if (!isHtml && !isAsset) {
      notFound(response, page?.lang);
      return;
    }
    const directory = isHtml ? pathname.split('/').filter(part => part && part !== 'index.html').join('/') : '';
    if (isHtml && !pathname.endsWith('/') && !pathname.endsWith('/index.html')) {
      response.writeHead(301, { Location: '/' + directory + '/' + url.search }).end();
      return;
    }
    const base = /^\/(?:media|fonts)\//.test(pathname) ? mediaRoot : appRoot;
    const relative = isHtml ? join(useDist ? directory : '', 'index.html') : pathname.slice(1);
    const target = resolve(base, relative);
    if (!target.startsWith(base + sep) || !existsSync(target) || !statSync(target).isFile()) {
      notFound(response, page?.lang);
      return;
    }
    const headers = {
      'Content-Type': types[extname(target)] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    };
    if (isVideo) {
      serveVideo(request, response, target, headers);
    } else if (isHtml && !useDist && directory) {
      const depth = directory.split('/').filter(Boolean).length;
      const html = readFileSync(target, 'utf8').replace('<base href="./">', `<base href="${'../'.repeat(depth)}">`);
      response.writeHead(200, headers).end(html);
    } else {
      response.writeHead(200, headers);
      createReadStream(target).pipe(response);
    }
  } catch {
    response.writeHead(404).end('Not found');
  }
}).listen(port, '127.0.0.1', () => {
  console.log('Local http://127.0.0.1:' + port);
});

