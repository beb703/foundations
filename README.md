# Foundations

Static website for the Foundations Minecraft client project.

## Pages

- `index.html` — home
- `features.html` — searchable module list
- `downloads.html` — release information
- `archive.html` — version history
- `faq.html` — common questions
- `credits.html` — contributors and dependencies

## Module catalog

Edit `modules.json` to add or change entries. Each entry has an ID, name, category, summary, description, tags, version, availability, risk status, and review notes.

Current entries are placeholders. They do not describe working features. All are marked `unassessed`.

Only change a risk status after checking the current DonutSMP rules. Include the review date and source. A label is not a guarantee that a feature is permitted or that an account is safe.

## Run locally

The catalog loads with `fetch`, so use a local web server:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## GitHub Pages

In repository Settings → Pages, select **Deploy from a branch**, then choose `main` and `/ (root)`.

## Links

- Repository: https://github.com/beb703/foundations
- Releases: https://github.com/beb703/foundations/releases

No client build has been published yet.

## Disclaimer

Foundations is an independent third-party project. It is not affiliated with DonutSMP, Mojang, or Microsoft.
