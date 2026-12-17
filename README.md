# Integreat website – mockups

Design mockups for a new website for Integreat (currently https://www.integreat.no),
published with GitHub Pages so they can be shared by link.

## View online

- All mockups: https://bricaud.github.io/integreat-web/
- Demo 1 (Ai2-style): https://bricaud.github.io/integreat-web/demo1/
- Demo 2 (research notebook): https://bricaud.github.io/integreat-web/demo2/
- Demo 3 (research prototype): https://bricaud.github.io/integreat-web/demo3/
- Demo 4 (five ways to connect research): https://bricaud.github.io/integreat-web/demo4/
- Demo 5 (annual report 2026, printable to PDF): https://bricaud.github.io/integreat-web/demo5/
- Demo 6 (notebook on a circuit board): https://bricaud.github.io/integreat-web/demo6/

## Layout

```
index.html          landing page listing all mockups
demo1/index.html    Ai2-style mockup
demo2/index.html    research notebook mockup (fonts in demo2/fonts/)
demo3/index.html    research prototype, single self-contained file (Archivo font embedded)
demo4/index.html    five layouts linking objectives, themes and projects (fonts in demo4/fonts/)
demo5/index.html    annual report 2026 with PDF button (A4/A5, landscape by default or portrait); figures in demo5/data.js (placeholders)
demo6/index.html    demo2 notebook blended with a circuit-board / AI look (fonts in demo6/fonts/)
```

Each mockup is served at `https://<user>.github.io/<repo>/demoN/`.
GitHub Pages builds the site with Jekyll; plain HTML files without front matter
are copied unchanged.

## Add a new mockup

1. Create a folder `demoN/` (e.g. `demo2/`) and put the page in it as `index.html`
   (images, CSS etc. can sit next to it; use relative paths).
2. Add a card for it in the root `index.html` (copy an existing `<a class="card">`).
3. Commit and push; GitHub Pages updates within a minute or two.

## Preview locally

```
python3 -m http.server 8000
```

then open http://localhost:8000.
