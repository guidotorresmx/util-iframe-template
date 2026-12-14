# util-iframe-template

GitHub template repository for creating standalone, iframe-ready developer utilities that deploy on GitHub Pages (`https://www.guidotorres.mx/<repo-name>/`) and embed seamlessly inside [`https://www.guidotorres.mx/tools/`](https://www.guidotorres.mx/tools/).

## What's Included

- **`index.html`** — Standalone + iframe-ready starter page (`?embed=1` transparent mode).
- **`css/util.css`** — Shared dark-glass design system matching `guidotorres.mx` (`#07080d`, `#f58a78` coral, `#9477f5` violet, `Space Grotesk` / `Inter` / `JetBrains Mono`).
- **`js/embed-bridge.js`** — Automatic `ResizeObserver` iframe height bridge sending `{ type: "util-resize", id, height }` to the parent `/tools/` page, plus clipboard helper.
- **`js/app.js`** — Starter interactive logic wired to `window.UtilEmbed`.
- **`embed-preview.html`** — Local host simulator that tests `?embed=1` transparency and `util-resize` `postMessage` events before deploying.
- **`.nojekyll`** — Ensures GitHub Pages serves static files directly.
- **`AGENTS.md`** — Instructions for coding agents building utilities from this template.

## Quick Start

### 1. Create a new repository from this template
Click **Use this template → Create a new repository** on GitHub (or via CLI):

```bash
gh repo create guidotorresmx/<my-util> --template guidotorresmx/util-iframe-template --public --clone
cd <my-util>
```

### 2. Enable GitHub Pages
In **Settings → Pages**, deploy from branch `main` and folder `/ (root)`. Your utility will publish automatically to:

```text
https://www.guidotorres.mx/<my-util>/
```

### 3. Customize your utility
1. Update the title, category badge, description, and controls in `index.html`.
2. Set `UTIL_ID` and implement your logic in `js/app.js`.
3. Preview locally in both standalone and embedded iframe modes:

```bash
python3 -m http.server 8080
# Standalone:     http://127.0.0.1:8080/
# Iframe preview: http://127.0.0.1:8080/embed-preview.html
```

### 4. Register on `guidotorres.mx/tools/`
Add an entry to `UTILS` in `guidotorresmx/guidotorresmx.github.io` → `js/tools.js`:

```js
{
  id: "<my-util>",
  title: "My Utility Name",
  tag: "Category",
  description: "Short one-line description of what this utility does.",
  src: "https://www.guidotorres.mx/<my-util>/?embed=1",
  standalone: "https://www.guidotorres.mx/<my-util>/",
}
```
