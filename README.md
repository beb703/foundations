# Foundations — DonutSMP Client Website

A responsive multi-page website built with plain HTML, CSS, and JavaScript.

## Pages

- `index.html` — home page
- `features.html` — searchable feature-category directory
- `downloads.html` — official release information
- `archive.html` — version history
- `faq.html` — common questions
- `credits.html` — project acknowledgements

## Preview locally

Run a static server from this folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish with GitHub Pages

1. Open repository **Settings → Pages**.
2. Select **Deploy from a branch**.
3. Choose the `main` branch and `/ (root)`, then save.
4. GitHub will display the published URL when deployment completes.

## Project links

The website links to the official repository and releases page:

- https://github.com/beb703/foundations
- https://github.com/beb703/foundations/releases

The feature directory currently shows category placeholders. Add confirmed module names and descriptions when the client feature list is ready. Do not publish fake version numbers or download files.

## Files

- `styles.css` — shared responsive design
- `script.js` — mobile navigation, feature search/filters, FAQ behavior, and current year
- `favicon.svg` — Foundations site icon

## Disclaimer

Foundations is an independent third-party project. It is not affiliated with, endorsed by, or sponsored by DonutSMP, Mojang, or Microsoft. Server rules may restrict modified clients or specific features.
