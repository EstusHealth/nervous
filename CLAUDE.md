# Estus Training Manual

Live staff intranet (the Estus Training Hub, rebuilt as a field manual in December 2026). Vercel deploys every push to `main`.

## Rules
- Always commit and push straight to `main`. No side branches, no waiting PRs.
  Snapshots are built from `main`, so anything left on a branch gets lost.
- Every page loads, in `<head>`: the Archivo and IBM Plex Mono fonts, `<link rel="stylesheet" href="manual.css">`,
  then `<script src="manual-data.js"></script><script src="manual.js"></script>` (not deferred).
- New pages get an entry in `manual-data.js` (add it to `P`, then put its slug in one chapter in `SECTIONS`) and a line in `README.md`. Each page lives in one chapter only.
- Use the manual's tokens (`--m-*`) and components in `manual.css`. Do not bring back a page's own top bar, wordmark or uppercase headings.
- Pictures live in `img/`; link them as `/img/...`.
- Never use em-dashes in page copy. Australian spelling.
