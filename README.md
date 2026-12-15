# Trial Concierge

Conference Rooms and Webex Calling trial wizard. No Jira or Salesforce.

## GitHub Pages

Expected URL: https://wxccsmb.github.io/TrialSetup/

This export is built with `basePath=/TrialSetup`. Root `.nojekyll` lets GitHub publish the `_next` folder.

**Deploy from a branch (what is on now):** Settings → Pages → Deploy from a branch → `main` → `/` (repo root). `index.html` at the root is the portal.

**GitHub Actions (optional):** Settings → Pages → Source: GitHub Actions. Workflow `.github/workflows/pages.yml` rebuilds `out/` on the runner.

Folder `/docs` also holds a copy of the same export.

## Laptop

Use Node 20.2+, not the static `docs/` folder (those files expect `/TrialSetup/` asset paths):

```bash
npm install
npm run dev
```

## Laptop — Node 20.2+

This app is pinned to **Next.js 14.2.35** (`engines.node >=20.2.0`).

```bash
npm install
npm run dev
```

Open http://localhost:3000. Home is Conference Rooms and Webex Calling only.
