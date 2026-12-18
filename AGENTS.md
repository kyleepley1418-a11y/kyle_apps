# AGENTS.md — Rules for Antigravity (and any coding agent)

This repo holds Kyle's small web apps. Every push to `main` auto-publishes the whole repo to GitHub Pages:
https://kyleepley1418-a11y.github.io/kyle_apps/

## Rules
1. **Mobile-first.** Design for an Android phone first (viewport meta tag, large tap targets ≥ 48px, readable text, works one-handed). Desktop is a bonus.
2. **One folder per app** at `/<app-name>/`. Names are lowercase with hyphens (e.g. `grocery-list`). Never put app files in the repo root.
3. **Every app is a PWA** so "Add to Home Screen" works:
   - `index.html` with `<link rel="manifest" href="./manifest.webmanifest">` and a theme-color meta tag
   - `manifest.webmanifest` with name, short_name, `start_url: "./"`, `scope: "./"`, `display: "standalone"`, theme/background colors, icons 192 and 512 plus a maskable icon
   - `sw.js` service worker that caches the app shell so it works offline (bump the cache version when files change)
   - **Relative paths everywhere** (`./`, `../`). Never start a path with `/`; the site lives under `/kyle_apps/`.
   - Use `hello-world/` as the reference template.
4. **No build step and no paid services** unless Kyle approves first. Plain HTML, CSS, and JavaScript. Free CDN libraries are OK if needed.
5. **Data:** use `localStorage` (or IndexedDB for bigger data) by default. No backend unless Kyle approves.
6. **Never commit secrets** (API keys, passwords, tokens, personal data). This repo is PUBLIC.
7. **Add each new app** to the list in the root `index.html`.
8. **After each build, update `STATUS.md`**: add a new entry at the top with the date, the app, what changed, and the live link `https://kyleepley1418-a11y.github.io/kyle_apps/<app-name>/`.
9. Commit with a clear message and **push to `main`**. The deploy takes 1–3 minutes.
10. Don't touch `.github/workflows/pages.yml` unless asked.
