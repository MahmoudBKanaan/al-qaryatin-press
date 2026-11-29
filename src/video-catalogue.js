export function videoCataloguePage(t) {
  return `<section class="wrap video-catalogue" aria-labelledby="page-title">
    <div class="video-catalogue-frame">
      <h1 id="page-title" tabindex="-1">${t.videoCatalogue}</h1>
      <p>${t.videoCatalogueEmpty}</p>
    </div>
  </section>`;
}
