# Trial Concierge

Conference Rooms and Webex Calling trial wizard. No Jira or Salesforce.

## GitHub Pages (no Node on your laptop)

1. Push this repo to GitHub.
2. **Settings → Pages → Source: GitHub Actions**.
3. The workflow `.github/workflows/pages.yml` builds `out/` on GitHub (Node 20 on the runner) and publishes it.

That is the path that works for `https://USER.github.io/REPO/`.

## GitHub Pages without Actions

1. **Settings → Pages → Deploy from a branch**.
2. Branch: `main`. Folder: `/docs`.
3. Use this only when the site is at the domain root (`https://USER.github.io/`). Project sites need the Actions workflow so `/REPO/` asset paths work.

`docs/index.html` is the prebuilt home page. `docs/.nojekyll` keeps the `_next` folder.

## Laptop — unzip and open (no npm)

```bash
cd docs
python3 -m http.server 3000
```

Open http://localhost:3000. Do not double-click `index.html` (the Next export needs http).

## Laptop — Node 20.2+

This app is pinned to **Next.js 14.2.35** (`engines.node >=20.2.0`).

```bash
npm install
npm run dev
```

Open http://localhost:3000. Home is Conference Rooms and Webex Calling only.
