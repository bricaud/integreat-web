# Integreat website – mockups

Design mockups for a new website for Integreat (currently https://www.integreat.no),
published with GitHub Pages so they can be shared by link.

## Layout

```
index.html          landing page listing all mockups
demo1/index.html    Ai2-style mockup
demo2/index.html    next mockup, etc.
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
