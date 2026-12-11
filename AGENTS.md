# AGENTS.md

- **Local git only:** Commit changes locally with `git`, and **do not `git push`** to GitHub or deploy to GitHub Pages unless the user explicitly asks to push/publish.
- **Candidate info source of truth:** Keep all founder facts in `CANDIDATES.md`. Whenever new info or corrections arrive about any portfolio candidate, **update `CANDIDATES.md` first**, then sync `data.js` (and bump `?v=` on `data.js` imports).
- **Preview locally:** Serve the site locally (e.g. `python3 -m http.server 8080`) for review.
- **Protect main page:** Put UI/layout experiments under `/exp/` and only overwrite root `index.html` / `styles.css` / `app.js` after the user approves.
