# Herbert Quijano Acuña — QA Portfolio

Plain HTML/CSS/JS portfolio site with a hidden "bug hunt" easter egg. No
framework, no build step, no dependencies — open `index.html` directly or
serve the folder as-is.

## Structure

```
index.html          all markup
css/styles.css       all styling
js/main.js           footer year (site plumbing, not bug-hunt logic)
js/bug-hunt.js        the 5 bug-hunt interactions + localStorage counter
assets/               resume PDF, project images go here
```

## Local preview

Just open `index.html` in a browser. For a local server (needed if you want
`fetch`/relative-path edge cases to match production exactly):

```
python -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages

1. Push this folder to a GitHub repo (root of the repo, or a `docs/` folder —
   either works).
2. Repo → **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`.
4. Pick the branch (usually `main`) and folder (`/root` or `/docs`, matching
   where `index.html` lives).
5. Save. GitHub gives you a URL like `https://herbquijano.github.io/<repo>/`
   within a minute or two.

No config files, no Actions workflow needed for a plain static site like this.

## Outstanding placeholders

Search the codebase for `PLACEHOLDER` to find every spot still needing real
content:

- Project screenshot for EMS card — currently deliberately points at a
  missing file (`assets/ems-broken-on-purpose.png`) so its `onerror` fallback
  doubles as bug-hunt #4. If you want a real screenshot for that card instead,
  you'll need to either add a second real `<img>` or repurpose a different
  element as the "broken image" bug — ask if you want that reworked.

## How the bug hunt works

Five elements are wired as clickable "bugs" (see `js/bug-hunt.js`):

1. **Crawling bug** (`#crawler`) — appears every 20–30s at a random spot,
   drifts to a second random spot, then hides if unclicked. Click = squash
   animation + toast.
2. **Bio word** (`[data-bug="word"]`, the word "system") — subtly underlined,
   click strikes it through then marks it fixed.
3. **Misaligned badge** (`[data-bug="misalign"]`, the "REST API" tag on the
   EMS card) — sits a few px off/rotated until clicked, then snaps straight.
4. **Broken image** (`[data-bug="image"]`) — the EMS card image 404s on
   purpose; the `onerror` handler swaps in a fallback that's itself the
   clickable bug.
5. **Stale tooltip/stat** (`[data-bug="tooltip"]`, the 87% coverage tile) —
   click corrects the number and tooltip copy.

Progress is stored in `localStorage` under `qa-portfolio-bugs-found` as an
array of found bug ids, so it survives reloads but is local per-browser.
Finding all 5 opens a modal linking to the resume and LinkedIn. Clear that
localStorage key (or use a private window) to reset for a demo.

## Editing content

Everything is hand-editable in `index.html` — no templating. Skills, project
cards, and contact links are plain markup; add/remove `<li>`/`<article>`
elements as needed. Styling tokens (colors, spacing, radius) live at the top
of `css/styles.css` under `:root`.
