# AGENTS.md

- **Local git only:** Commit changes locally with `git`, and **do not `git push`** to GitHub or deploy to GitHub Pages unless the user explicitly asks to push/publish.
- **Preview locally:** Serve the site locally (e.g. `python3 -m http.server 8080`) for review.
- **Protect main page:** Put UI/layout experiments under `/exp/` and only overwrite root `index.html` / `styles.css` / `app.js` after the user approves.
- **Cache-bust shared data:** Bump the `?v=` query param on `data.js` whenever `data.js` changes.
- **Facts to keep accurate:**
  - Founder order: Madhav Trivedi → Chandraveer Singh Solanki → Theerth KR.
  - Madhav: Grant Thornton (Business Development trainee — keep trainee subtle, not in top headline), Spes Studio Vadodara (TAPECT Dubai was a client at Spes Studio), ZICA Vadodara Art of the Period Award (Storytelling & Animation), 3 short films (2 IFP + 1 independent, with Chandraveer on sound design, scriptwriting, shoots).
  - Chandraveer & Theerth: Vexma Technologies (Vadodara), Shigra Khata, ESRT–ALOU (SSIP only, not GUIITAR). Chandraveer was also Technical Associate at GUIITAR Council (1 year).
