# Foundations — DonutSMP Client Website

A responsive multi-page website built with plain HTML, CSS, JavaScript, and a separate JSON module catalog.

## Pages

- `index.html` — home page
- `features.html` — searchable module directory with category/risk filters and detail dialogs
- `downloads.html` — official release information
- `archive.html` — version history
- `faq.html` — common questions
- `credits.html` — project acknowledgements

## Module catalog

Module records live in **`modules.json`**. Each record supports:

- `id`, `name`, `category`
- `summary`, `description`, `details`
- `tags`, `version`, `availability`
- `risk`, `riskNote`, `reviewedOn`

Allowed risk values:

- `unassessed` — no review recorded
- `allowed` — checked against the stated server rules and review date
- `review` — uncertain or potentially restricted
- `restricted` — documented as prohibited by an applicable rule

The current records are sample placeholders. They are not implemented features and all are marked `unassessed`. Risk labels refer to documented server-rule compatibility, not anti-cheat detectability or a guarantee against account penalties. Record the source and date of any real review before changing a module's status.

## Preview locally

Because the catalog is loaded with fetch, run a local server rather than opening the HTML file directly:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish with GitHub Pages

1. Open repository **Settings → Pages**.
2. Select **Deploy from a branch**.
3. Choose the `main` branch and `/ (root)`, then save.
4. GitHub will display the published URL when deployment completes.

## Official project links

- https://github.com/beb703/foundations
- https://github.com/beb703/foundations/releases

No real downloadable build or version compatibility has been published yet.

## Files

- `styles.css` — shared design system and responsive layouts
- `script.js` — navigation, catalog search/filter/sort, details dialog, and FAQ behavior
- `modules.json` — editable catalog data
- `favicon.svg` — site icon

## Disclaimer

Foundations is an independent third-party project. It is not affiliated with, endorsed by, or sponsored by DonutSMP, Mojang, or Microsoft. Server rules may restrict modified clients or specific features.
