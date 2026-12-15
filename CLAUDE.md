# Estus Training Hub

Live staff intranet, organised as a library catalogue (rebuilt 15 December 2026: classes, call numbers, subject headings, reading lists, card catalogue layout in Estus branding, light and dark). Vercel deploys every push to `main`.

## Rules
- Always commit and push straight to `main`. No side branches, no waiting PRs.
  Snapshots are built from `main`, so anything left on a branch gets lost.
- Every page loads, in `<head>`: the Oswald, Barlow and Barlow Semi Condensed fonts (Estus brand), `<link rel="stylesheet" href="manual.css">`,
  then `<script src="manual-data.js"></script><script src="manual.js"></script>` (not deferred).
- New pages get catalogued in `manual-data.js`: an entry in `P`, a call number and two or three headings from `SUBJECTS` in `CAT`, its slug in one division in `CLASSES`, a date in `ACC`, and a line in `README.md`. Each item sits in one division only. Only use subject headings that exist in `SUBJECTS`.
- Use the manual's tokens (`--m-*`) and components in `manual.css`. Do not bring back a page's own top bar, wordmark or uppercase headings, or a single fixed path through the hub.
- Pictures live in `img/`; link them as `/img/...`.
- Never use em-dashes in page copy. Australian spelling.
