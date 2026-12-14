# AGENTS.md — `guidotorres.mx` Iframe Utility Template

This repository is a standalone template for utilities embedded inside `https://www.guidotorres.mx/tools/` via `<iframe>`.

## Architecture & Iframe Contract

1. **Zero build step:** Pure static HTML/CSS/vanilla JS served directly by GitHub Pages from `main` (`/`) with `.nojekyll`.
2. **Embed mode (`?embed=1`):**
   - `https://www.guidotorres.mx/js/embed-bridge.js` detects `?embed=1` and adds `is-embed` to `<body>`.
   - In embed mode, the background becomes transparent (`body.is-embed`), outer padding tightens, and `.standalone-only` elements are hidden automatically.
3. **Dynamic iframe resizing (`util-resize`):**
   - Call `window.UtilEmbed.init({ id: "<my-util>" })` on startup and `window.UtilEmbed.notifyHeight()` after any dynamic DOM render.
   - `embed-bridge.js` observes `.util-wrap` via `ResizeObserver` (deduplicated) and posts:
     ```js
     window.parent.postMessage({ type: "util-resize", id, height }, "*");
     ```
   - `guidotorresmx.github.io/js/tools.js` listens for `util-resize` and adjusts `#util-frame` height automatically to prevent double scrollbars.
4. **Design system consistency:**
   - `css/util.css` imports `https://www.guidotorres.mx/css/tokens.css` and `https://www.guidotorres.mx/css/ui.css`. Use those CSS tokens (`--bg-card`, `--bg-input`, `--accent-coral`, `--accent-violet`, `--text-primary`, `--text-secondary`, `--font-display`, `--font-sans`, `--font-mono`) and add only utility-specific rules to `css/util.css`.
5. **Local verification before pushing:**
   - Serve with `python3 -m http.server 8080`.
   - Verify standalone mode at `http://127.0.0.1:8080/` and embedded iframe + `util-resize` handshake at `http://127.0.0.1:8080/embed-preview.html`.
6. **Register in the main site (`guidotorresmx/guidotorresmx.github.io`):**
   - Add an entry to `UTILS` in `js/tools.js` pointing `src` to `https://www.guidotorres.mx/<repo-name>/?embed=1` and `standalone` to `https://www.guidotorres.mx/<repo-name>/`.
