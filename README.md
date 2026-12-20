# jeffreychou777.github.io

Personal homepage of Junfei Zhou, served by GitHub Pages as plain static files. There is no Jekyll build: `.nojekyll` tells Pages to publish the repository as-is.

## Layout of the repository

| Path | What it is |
| --- | --- |
| `index.html` | Page content, metadata, and section links. |
| `assets/style.css` | All styling. Colors, type and spacing are defined as CSS variables at the top. |
| `assets/site.js` | Navigation, saved theme preference and citation counts. |
| `assets/fonts/` | Self-hosted Latin subsets of Newsreader (headings) and IBM Plex Sans (body), from Fontsource. |
| `images/` | Original portrait, research figures, paper texture and favicons. The portrait and paper figures keep their original colors in both themes. |
| `google_scholar_crawler/` | Script that pulls citation counts from Google Scholar. Run by the workflow below. |
| `.github/workflows/google_scholar_crawler.yaml` | Daily job that publishes `gs_data.json` to the `google-scholar-stats` branch. |

## Editing content

Edit the introduction and contact details in `#about` in `index.html`. The remaining sections use two patterns.

- `ul.ledger` rows for dated items (news, honors, experience, education): a `ledger__date` span followed by a `ledger__text` span.
- `li.pub` entries with a linked thumbnail, venue and year, title, authors and links. Add `data-scholar-title="<exact paper title>"` on the hidden `li` at the end of the links row to get a "Cited by" count filled in automatically.

For each new section add a matching `<a href="#id">` to `#navigation` in document order. Mobile and desktop share the same links.

## Preview locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Google Scholar citations

The workflow runs every day at 08:00 UTC, on every push to `main`, and on demand from the Actions tab. It needs one repository secret, `GOOGLE_SCHOLAR_ID`, set to the `user=` value from your Scholar profile URL. The page reads the latest snapshot from GitHub with jsDelivr as a fallback and matches papers by title. A failed fetch leaves the previous snapshot intact. To check freshness, inspect the `updated` field in `gs_data.json` on the `google-scholar-stats` branch and the publish step in the latest workflow run.

## Visitor map

The footer embeds a [MapMyVisitors](https://mapmyvisitors.com/) widget inside `#visitor-map`. Replace the `<script>` tag there to change or remove it; the container hides itself when empty.

## Acknowledgements

The previous version of this site was built on [RayeRen/acad-homepage.github.io](https://github.com/RayeRen/acad-homepage.github.io); the Scholar crawler comes from that project.
