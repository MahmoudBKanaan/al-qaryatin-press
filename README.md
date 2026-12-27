# Al Qaryatin Press

The public product catalogue and price calculator for Al Qaryatin Press in Hafr Al Batin.

[Visit Qaryatain.com](https://qaryatain.com/)

## Development

With Node.js 24, run `npm run dev` and open `http://127.0.0.1:4173/`. The homepage and links without a language prefix open in Arabic. The language switch links to the same page under `/en/` or `/ar/`. Existing hash links still work.

Catalogue entries are in `src/catalog-data.js`, pricing rules in `src/quote.js`, and mockups in `media/`. Catalogue cards show standard per-item prices. Product pages show the estimate at the standard minimum and any small-order pricing rule. The calculator and cart apply the catalogue's small-order multiplier within the priced range. Size and unit-price presets are in `src/price-presets.js`. The calculator estimates a selected configuration or prepares a brief for a final quote.

## The Final Revision

[Play in Arabic](https://qaryatain.com/ar/game/) or [play in English](https://qaryatain.com/en/game/). Opening the game from the shop keeps the current form, filters and cart in place. A direct visit loads the same game through the language route. Play requires WebGL 2. Sound is optional.

The native SPA loads `src/game/main.js` on demand. `shift.js` runs combat at 60 ticks per second. `space.js` handles targeting, camera and collision. `models.js` constructs the 3D assets locally. The bundled renderer in `three.js` includes Three.js r180, RoundedBoxGeometry, mergeGeometries and the upstream MIT license. The only game audio file is the fictional opening voice. The game stores settings and records under `qaryatain.finalRevision.v1`.

Run `node --test tests/game.test.mjs` for combat and storage checks, including ten full runs at two simulated frame rates. For browser checks, run `node scripts/build.mjs` and `node scripts/serve.mjs --dist`. Check touch movement and aiming together in both orientations, pause on rotation, retry, the fallback when mouse capture is denied, and returning to a partly filled calculator.

## Deployment

Run `npm test` to build and validate the site. Pushes to `main` deploy to Cloudflare Pages at Qaryatain.com and to the GitHub Pages mirror. Other branches get Cloudflare preview deployments. The production workflow verifies the live commit and fetches share cards from the public domain.

## Search indexing

The build renders both languages into HTML with canonical URLs on Qaryatain.com, alternate-language links, structured data, and social metadata. The public robots file points crawlers to the bilingual sitemap. Cart and error pages carry a noindex directive. [Production sitemap](https://qaryatain.com/sitemap.xml)
