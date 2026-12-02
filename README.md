# dnd-invites

Sealed-letter invitations to our D&D campaign (Žemaitija, 1398), ported from a Claude artifact to a static site on GitHub Pages.

**Live site:** https://almantask.github.io/dnd-invites/

| Guest | Invitation |
| --- | --- |
| Donata | https://almantask.github.io/dnd-invites/donata/ |
| Samanta | https://almantask.github.io/dnd-invites/samanta/ |
| Viktorija Marija | https://almantask.github.io/dnd-invites/viktorija-marija/ |
| Rokas | https://almantask.github.io/dnd-invites/rokas/ |
| Vytautas | https://almantask.github.io/dnd-invites/vytautas/ |

Releases: https://github.com/Almantask/dnd-invites/releases

## How it works

- `src/invite.html` is the letter template; `{{name}}`, `{{vocative}}`, `{{meeting}}` etc. are filled from `guests.json`.
- `node build.js` writes `dist/<slug>/index.html` for each guest plus a list page at `dist/index.html`. No dependencies.
- Preview locally: `node build.js`, then serve `dist/` (e.g. `npx serve dist`).

## Adding a guest

Add an entry to `guests.json` (`slug` becomes the URL path) and push to `main`.

## CI/CD

- `.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`.
  One-time setup: **Settings → Pages → Source: GitHub Actions**.
- `.github/workflows/release.yml` creates a GitHub Release (zipped site + links to each invite) when a `v*` tag is pushed:

  ```sh
  git tag v1.0.0 && git push origin v1.0.0
  ```
