<div class="hero">
  <p class="kicker">SANZO WADA × CINEMATIC DESIGN</p>
  <h1>Find the foreground<br><em>that belongs in the frame.</em></h1>
  <p class="lede">Browse all 348 plates from Wada's 1933 Dictionary of Color Combinations, then generate a character, prop, or focal-point palette with enough separation to read against the world.</p>
  <a class="hero-link" href="#explorer">Open the palette explorer <span>↓</span></a>
</div>

<section id="explorer" class="explorer" aria-labelledby="explorer-title">
  <div class="section-heading">
    <div><p class="kicker">THE ARCHIVE</p><h2 id="explorer-title">Environmental palettes</h2></div>
    <p class="muted" id="result-count">Loading the archive…</p>
  </div>
  <div class="controls">
    <label class="search"><span>⌕</span><input id="search" type="search" placeholder="Search plate, hue, or colour name…" autocomplete="off"></label>
    <label class="select-label">Sort <select id="sort"><option value="id">Plate number</option><option value="title">Title</option><option value="count">Number of colours</option></select></label>
  </div>
  <div class="filters" id="filters" aria-label="Filter by hue"></div>
  <div class="palette-grid" id="palette-grid" aria-live="polite"></div>
</section>

<dialog id="palette-dialog" class="palette-dialog"><button class="close" id="close-dialog" aria-label="Close">×</button><div id="dialog-content"></div></dialog>

<section class="note"><p class="kicker">A NOTE ON COLOUR</p><h2>Wada gives us the world.<br>Contrast gives us the story.</h2><p>Use the historical plate as your environmental palette. Choose a relationship for the person or object that needs to read: complementary for a protagonist, tonal for a resident, analogous for a supporting character, or chromatic isolation for the moment that must pull focus.</p><a href="method/">Read the method →</a></section>

<script src="assets/app.js"></script>
