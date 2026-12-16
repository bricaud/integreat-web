# Integreat website – mockups

Design mockups for a new website for Integreat (currently https://www.integreat.no),
published with GitHub Pages so they can be shared by link.

## Layout

```
index.html                 landing page listing all mockups
mockups/
  01-ai2-style/index.html  one folder per mockup
  02-.../index.html
.nojekyll                  tells GitHub Pages to serve files as-is
```

Each mockup is served at `https://<user>.github.io/<repo>/mockups/<folder>/`.

## Add a new mockup

1. Create a folder `mockups/NN-short-name/` and put the page in it as `index.html`
   (images, CSS etc. can sit next to it; use relative paths).
2. Add a card for it in the root `index.html` (copy an existing `<a class="card">`).
3. Commit and push; GitHub Pages updates within a minute or two.

## Preview locally

```
python3 -m http.server 8000
```

then open http://localhost:8000.
