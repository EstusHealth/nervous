# Estus Training Hub

Estus Health's internal staff training intranet, organised as a library catalogue (rebuilt 15 December 2026). Britt and Liam are both librarians, so the hub works like an OPAC: search it, browse it by subject, class, format or audience, and follow reading lists. Card catalogue layout in Estus branding (from the Estus Health Design System): black and warm white, the four colour bands (navy #344982, blue #2F6F9E, teal #2CA5B8, plum #AB5C95), Oswald for display, Barlow for body, Barlow Semi Condensed for labels and call numbers. Light and dark mode.

- **Catalogue** (`index.html`): search box, a random card pulled from the drawer, the six drawers (main classes), On your desk (keys 1 to 9), reading lists, new acquisitions and the A to Z subject index.
- **Browse** (`contents.html`): one page, driven by the hash.
  - `#view=shelf` shelf list in call number order, with facets for class, subject, format and audience.
  - `#q=...` search, `#class=600&div=615` a class or division, `#su=Sleep` a subject, `#k=Builder` a format, `#au=Ops` an audience. Facets combine. `&sort=title` or `&sort=new`.
  - `#view=subjects` subject index with scope notes, items and related terms.
  - `#view=lists` reading lists, and `#view=lists&list=starter` one list with ticks.
- **Every item page** gets a running head (spine label, class and division, Keep on my desk, Mark read, Catalogue record), division tabs, and at the foot the catalogue record card, Nearby on the shelf and See also.
- **Search the catalogue**: `/` or Ctrl+K (Cmd+K on a Mac) on any page. Searches titles, summaries, subject headings, formats, audiences and call numbers.

## The Estus Classification

Dewey-flavoured on purpose (150 psychology, 188 Stoics, 658 marketing, 794.8 video games, 796 sport). A call number is the class number plus a three letter cutter from the title (615.1 SLE). Each item sits in one division only.

| Class | Divisions |
| --- | --- |
| 000-099 Estus | 001 Who we are (`culture`, `playbook`), 005 Your week (`calendar`, `gm`, `signature`), 007 Your growth (`check`, `accelerator`) |
| 100-199 Mind | 152 Nervous system (`nervous`), 153 Thinking (`executive-function`, `problem-solving`), 158 Therapy approaches (`act` plus `act-game`, `cbt`, `beliefs`, `mi`), 188 Stoic philosophy (`self-mastery`) |
| 300-399 Clients | 361 Client journey (`journey`), 362 Enquiry to first session (`nurture`, `welcome`) |
| 600-649 Practice | 610 Foundations (`neuroaffirming`, `ot-models`), 615 Small Hinges (`hinges`, `sleep`, `morning`, `energy`, `load`, `transition`, `shutdown`), 616 Assessment (`assessments`, `fca`, `sensory`), 617 Driving (`ptd`, `ftd`), 618 Goals and reports (`goals`, `summary`, `letter`), 619 Client handouts (`chaining`, `prompts`, `planner`) |
| 650-699 Growth | 658 Marketing (`growth`, `meta`, `copy`, `gp`) |
| 700-799 Media and play | 778 Video and footage (`footage`, `shorts`, `must-be-nice`), 794 Games (`gaming`), 796 Sport (`sport-psych`) |

## Subject headings

A controlled vocabulary in `SUBJECTS` (each with a scope note). Give an item two or three headings, only from that list. Add a new heading to `SUBJECTS` first. Related terms and See also are worked out from shared headings, so good headings make the links.

## The shell: manual-data.js, manual.js, manual.css

Every page loads, in `<head>`, the fonts (Oswald, Barlow and Barlow Semi Condensed), `manual.css`, then `<script src="manual-data.js"></script><script src="manual.js"></script>` (not deferred).

- `manual-data.js` is the catalogue: `P` (every item: title, file, format, summary, audience), `CAT` (call number and subject headings per item), `SUBJECTS`, `CLASSES` (classes and divisions in shelf order), `LISTS` (reading lists), `ACC` (accession dates), `TOOLS` (default desk) and `REV` (new acquisitions notes, newest first). Cutters, homes and shelf order are worked out from it.
- `manual.js` sets light or dark before first paint, then draws the top bar, running head, reading list bar (when the page was opened with `?list=id`), division tabs, the spine label on a guide's title block, the catalogue record, Nearby on the shelf, See also and the footer.
- `manual.css` holds the tokens (`--m-*`) and every component (`m-spine`, `m-card`, `m-rec`, `m-shelf` and so on). It also maps the old page tokens (`--g-*`, `--bg`, `--ink`, `--display` and so on) onto the catalogue, which is why older pages restyle without changing their content.

Read marks are `hub_done` (the same key since the first hub, so nobody lost ticks), the desk is `m_pins` and the theme is `hub_theme`. All save in each person's own browser only. Builders and handouts have no Mark read.

To add an item: copy a page of the same format, add it to `P`, give it a call number and headings in `CAT`, put its slug in one division in `CLASSES`, add its date to `ACC`, add it to any reading list it belongs on, and add a line here. Old links like `index.html#fca`, `#f-clients` or `contents.html#s20` still land somewhere sensible.

Guide pages use the `g-` components (`g-hero`, `g-rail`, `g-s`, `g-card`, `g-steps`, `g-check`, `g-call` and so on). Sections number themselves. A `g-side` list is labelled Procedure when its numbers run 1, 2, 3, and At a glance otherwise.

## Assessment Atlas

`assessments.html` maps 40 assessments across 10 domains. Tools sit in the `TOOLS` array near the top of the script: ages (`min` and `max` in years drive the Finder), time, telehealth fit (`yes`, `care`, `no`), access, and `feeds`, the report templates each tool supports. `ours: true` marks tools already named in our builders. Add a tool by adding one object; the map, Reports view and Finder pick it up.

## OT Models and Frames

`ot-models.html` maps four occupation-based models, six frames of reference and three process frameworks, the 12 theories they draw on, and 11 starting questions (`QUESTIONS` array) that point to a model, a frame, measures on the Assessment Atlas and hub pages.

## Neuroaffirming Practice

`neuroaffirming.html` sets the Estus way: five neurotypes, four big ideas (monotropism, double empathy, masking, burnout) and four practice commitments, each with a do and don't list, plus 12 frameworks and a language guide. The `LANG` array holds the wording guide. Entries marked `flag:true` match the `PHRASES` checks at the top of `kit.js`; if you add a check there, add the phrase here too.

## Executive Function

`executive-function.html` maps ten EF skills, 13 models and 34 supports. Supports sit in the `SUPPORTS` array: `layer` (`env`, `routine`, `tool`, `skill`, in that order of preference), the skills it helps (`b`), age groups and an optional hub page. Skills link to the BRIEF-2 and WCPA entries on the Assessment Atlas.


## growth.js: one source for Growth

`growth.js` holds everything the Growth pages share, so it is changed in one place: the brands, the Small Hinges, the CTA list and CTA map, the funnel benchmarks, the weekly scoreboard, the 55 Must be nice cards (`CARDS`), the 24 ad hooks (`HOOKS`, each with an organic and an ad version), and the copy checker. Growth HQ, Must Be Nice, Shorts Studio, Clip Library, Meta Ads System and Geometry Puzzle Copy load it with `<script src="growth.js"></script>` in `<head>`, after `theme.js`.

- **Copy checker.** `GROWTH.check(text)` returns flags worst first: `bad` (fix before it ships), `warn` (check it) and `note` (fine if true). `GROWTH.hookFlags(text)` is the one-sentence hook rule. The rules sit in `RULES`. It merged the five checkers the Growth pages used to have, and it lets "how to guarantee" through because that is the Must be nice anti-recipe joke. If you add a rule, run every card through it: the series number "#1" in a caption and "plan review" in a card are the kind of thing that trips a careless rule.
- **Hooks.** Every hook is one complete sentence. `GROWTH.bank()` returns the ad hooks and the Must be nice lines together, each with `organic` and `ad` text. The ad version of a card comes from `SAY` and never says the viewer has a condition.
- **Scoreboard.** Paste the shared Google Sheet link into `SCOREBOARD.url` and Growth HQ links to it.
- `growth.js` is not page copy, but it is written to the same rules: no em-dashes, Australian spelling.

## Growth HQ

`growth.html` is the front door for Growth: the plan on a page, the weekly rhythm and owners, the scoreboard, the CTA map, the hook bank, the copy check, the house rules and what moved in the November 2026 merges. Almost everything on it is drawn from `growth.js`. Hook bank filters save in each person's browser only.

It is the **one home of the hook bank and the copy check**. Other pages hand off to it in the browser tab (`sessionStorage`): Meta Ads System's **Open in copy check** sends the script (`hub_cc_text`) and the hook check is turned on; **Use in ad script** on a hook sends it back to Meta Ads' script builder (`hub_hook_use`); **Open the hook bank** on Meta Ads asks for the ad version (`hub_hb_ver`). Shorts Studio and Must Be Nice keep a small hook picker and run `GROWTH.check` as you type, because the check belongs inside those tools.

## Must Be Nice series

`must-be-nice.html` is the home of the "Must be nice" content series. Every card in its bank is a full post: the line, the kind cause, what keeps it hard (the inversion), the small hinge and a shot idea. The post maker turns a card into a text walk, a talk to camera script, an anti-recipe or a five slide carousel, and saves the text overlay (1080 x 1920, clear background) or the slides (1080 x 1350) as PNG files. The cards live in `CARDS` in `growth.js`; add new ones there and Meta Ads System picks them up too. The CTAs and the copy check also come from `growth.js`. Stars, posted ticks and cards written in the worksheet save in each person's browser only.

## Media drive layout

The shared drive `Media` is laid out in workflow order (reworked November 2026). Moves keep each file's Drive ID, so links on the hub keep working.

| Folder | What goes in it |
| --- | --- |
| `00 Inbox` | Drop anything new here: B-roll, Riverside cuts, recordings. Claude files it. |
| `01 B-roll` | Tagged B-roll, `Brand > Category`. `_Originals (uncut)` holds long source clips that tagged clips were cut from. |
| `02 Podcast clips` | Raw Riverside talking-head cuts, plus `Podcast clip catalogue.csv`. |
| `03 Full recordings` | Whole podcasts, webinars and consults. |
| `04 Shorts` | `Ready to post` (one folder per short: video versions, cover, caption), `Posted` (move a short's folder here once it is up), `Working files` (previews, hook frames, caption sheets). |
| `05 Images` | Photos, team shots, logos. |
| `06 Brand assets` | End screens and templates. |
| `99 Admin` | Production log, Claude outputs, reorg reports. |
| `_To delete` | Duplicates waiting for a person to delete. Nothing in it is the only copy. |

## Clip Library

`footage.html` is the one place to find any clip: every B-roll clip and every podcast clip in one search, and each card opens the file in Drive. It merged All Clips, the Podcast Clip Library (`clips.html`, now a redirect) and the browsing half of Shorts Studio's old B-roll library. Tabs: Library, To fix (podcast clips with something to fix in Drive) and How it works. Old `clips.html#slug` links open here with that clip searched.

- **B-roll** is read from the `state` block in `shorts.html` when the page loads, because Shorts Studio is where B-roll is added and tagged (the Tag B-roll tab). The Drive link is the `drive` field (file ID).
- **Podcast clips** live on this page, in the JSON block with `id="clips"`: the talking-head clips Britt cuts in Riverside from our podcasts and webinars (Drive: `Media > 02 Podcast clips` for raw cuts, `Media > 04 Shorts > Ready to post` for finished shorts and covers, one folder per short). Each clip has an id (`PC-01` on), theme, speakers, source, status (`ready`, `nocover` or `raw`), brand, audience, use, a one-sentence hook, the key line, the auto transcript, Drive paths (`rawId`, `shortId`, `coverId` are file IDs) and anything to fix (`flags`). Thumbnails live in `img/clips/`. Hooks run through `GROWTH.check` with the hook rule and show a flag if one breaks it. **Copy edit prompt** gives a ready prompt for Claude to edit the clip. Posted ticks save in each person's browser only (`hub_clips_posted`). The same catalogue is saved as `Podcast clip catalogue.csv` in `Media > 02 Podcast clips`. Transcripts are automatic, so check names before quoting.
- When you sync B-roll or add podcast clips, add the file ID too, or the card has no Open button. Internal only clips are hidden by default.
- **Sort:** By theme (default) or Newest first, which orders B-roll by its `filmed` date (podcast clips have no date, so they follow, newest id first). The Tag B-roll tab in `shorts.html` has the same Newest first option. Each browser remembers the choice. So always set `filmed` when you sync B-roll.
- The `extra` block lists files found in Drive that are not tagged yet, each with its file ID (empty when everything is tagged). Clear an entry once that file is tagged.

## Shorts Studio

`shorts.html` builds a ready-to-paste prompt for a short or ad from chips: brand, type of short, purpose, audience, topic, platform, length, hook, captions, text look, CTA, B-roll, pacing, voice, sound and what to get back. The one-sentence hook rule and the house rules go into every prompt. Pick a hook from the hook bank (ads get the ad version) and the hook is checked as you type. Under What you want back, **Claude edits my clip** turns it into an edit prompt: Claude cuts the attached clip, with an edit format, an end screen and extras.

- **Playbook tab.** What was Reels Studio: the workflow, what Claude can and won't do, five formats with a prompt for each, the transition library, end screens and the CTA ladder, reading pace, fix-it prompts, specs, shooting, sound, our rules and the pre-post checklist. It sits in `<div id="pb">` outside the app, its styles are scoped under `#pb`, and the app's own styles are fenced off from it with `:where(:not(#pb *))`, so neither side restyles the other. Its section ids (`#how`, `#formats`, `#check` and so on) open the Playbook tab. Formats sit in `FMTS`, transitions in `TR`, end screens in `ENDS`, fix-it prompts in `FIX` and checklist items in `CK`, in the `pbjs` script. Example stills live in `img/reels/`.
- **Tag B-roll and Tagging guide.** The standard every clip is filed and tagged by (file name format `brand_category_shot_subject_yyyymmdd.mp4`, Drive folder `01 B-roll > Brand > Category`, required fields and the privacy check). Clip screenshots live in `img/broll/`. The Tag B-roll tab is where clips are added, tagged and picked for a short (finding a clip is on the Clip Library). It groups clips by category (theme), A to Z within each, so name clips `Scene: what happens` (for example `Stairs: walking up, from the bottom`) to keep a scene together. Podcast clips are not B-roll: they live on the Clip Library (`footage.html`).
- Library data, lists and recipes sit in the JSON block with `id="state"` near the bottom of the page. Brands and CTAs are not in the Lists tab: they come from `growth.js`. Clips, lists and recipes changed on the page save in that person's browser only, and Export JSON on the Lists tab copies them out. Saved lists from before the merge pick up the new edit options once (`mig: ["edit-v1"]`), and stay deleted if someone removes them.

## Meta Ads System

`meta.html` is Brandon Willington's Meta ads course rebuilt for Estus. It now also holds what was the Reels Playbook: the 6-beat ad scripts and script builder, the shoot day lists, the ad rules to tick, and the test order in Optimise. Its hook bank and copy check moved to Growth HQ; the script builder still picks hooks from `GROWTH.bank()` and sends scripts to Growth HQ to check. The leak finder starts at hook rate and hold rate, and every healthy range comes from `GROWTH.bench`. Ticks and drafts from the old Reels Playbook carry over (same storage keys).

## Retired pages

`reels.html` (Reels Playbook), `reels-studio.html` (Reels Studio) and `clips.html` (Podcast Clip Library) are gone. `vercel.json` redirects old links: `/reels` to Meta Ads System, `/reels-studio` to Shorts Studio, `/clips` to the Clip Library. Section anchors carry through the redirect.

## Self-Mastery Shelf

`self-mastery.html` breaks down Atomic Habits, Thinking in Bets, The 12 Levers, Situated, Discipline Is Destiny and David Goggins' two books chapter by chapter. Each row has the core idea, a drill, an evidence grade and a Stoic link. Book data sits in the `BOOKS` array (rows are `[number, title, idea, drill, grade, Stoic link, optional flag]`; grades are `S`, `MS`, `M`, `WM`, `W`, `X`, `OV`, `H`, `N`, `NA`). The myth-buster sits in `MYTHS`, the daily loop in `CK`, and the quiz in `Q`. The "Still to check" list under Sources names what has not yet been confirmed against a print copy; update it when you check one. Ticks and the last book opened save in each person's browser only.

## Message templates

`nurture.html` is the What to Send page: every text and email for online OT, from first enquiry to signed, in four stages. It runs on `msg.js`, which draws the "Fill once" bar, fills every message from it, builds the branded email, and names any blank still left when you copy. The referral form, service agreement and booking links are set once in `msg.js`. One email is automatic (PracSuite sends the Welcome email when a referral form arrives); its text sits in the setup box on that page. `welcome.html` covers how to run the call and holds no messages.

Change a fact once: the hourly fee and the booking, referral form and what-to-expect links sit at the top of `msg.js`. Client details typed into the bar stay in that browser tab only. A clinician's own name and links save in their browser.

## Letterhead and footer (every template)

Every template under Templates has the same settings, saved with the draft. The first three sit on its last page (Finish or Sign-off):

- **Letterhead title.** The big title at the top. Empty uses the template's own title.
- **Without prejudice.** A tick box, on by default. It adds "Without prejudice" to the small line under the title. Untick it for a document that should not carry it.
- **Footer.** The text at the bottom left of every page. Empty uses "Name | Template".

- **Headings.** In Preview, tap any heading or sub-heading and type to rename it. Enter saves, Escape cancels, and clearing it brings the standard one back. A rename is tied to the standard heading, so a heading that carries a name (like "About Mia") goes back to standard if that name changes.

All of these reach the preview, the Word file and print. They live in `meta.title`, `meta.wp`, `meta.foot` and `meta.heads`. The code sits in one place, `letterhead.js`, which every builder loads in `<head>` before its engine. `kit.js`, `drive.js` and `fca.html` each call `EstusLetterhead.make()` with their own standard title, line under the title and footer, and get back `docTitle`, `docSub`, `footLeft`, `withHeads`, `hAttr`, `HDTIP` and the three settings fields (`fields`). `wire(main)` turns on heading renames in the preview. Each engine still draws its own page, print and Word file.

## Driving report builders

`ptd.html` and `ftd.html` share one engine, `drive.js`, and the brand fonts for Word export, `drive-fonts.js`. Drafts use the same JSON schema as the earlier driving builder, so old drafts and Gem output open unchanged. Opening a draft of the other type switches to the right builder.

## Template kit

`summary.html`, `sensory.html`, `letter.html`, `goals.html`, `chaining.html`, `prompts.html` and `planner.html` share one engine, `kit.js`, and one stylesheet, `kit.css`. Each page is a small shell: it loads the engine, then hands it a definition with the sections (forms), the checks, a worked example and `build()`, which returns the document as a list of blocks. The engine draws the page, saves the draft in the browser, shows the A4 preview, prints it (Ctrl+P or **File, Print or save as PDF** prints the document only) and turns the same blocks into a branded Word file. Word export loads JSZip and `drive-fonts.js` the first time it is used.

- A clinician's own name, AHPRA number, phone and email are typed once and fill in on every kit template (`estus-kit-me-v1`). If empty, they are read from the driving builders.
- Draft files (`.json`) open in any kit page and switch to the right template.
- `**bold**` in any text field comes out bold in the preview and in Word.
- Short tables and the sign-off stay on one page, in print and in Word. Printing from Chrome or Edge adds the client name and page numbers to the foot of each page.
- The wording checks (functioning labels, em-dashes and so on) sit at the top of `kit.js` and run over every text field. A page can add its own, like the neuroaffirming goal checks in `goals.html`.
- `sensory.html` holds no test items and no cut scores. The clinician enters the classification from the score summary.
- `sensory.html` writes for a school by default. **Written for: Other stakeholders** swaps the headings for family, support workers or a workplace.
- `chaining.html` covers forward chaining, backward chaining and the whole task. The **+** on the Forward or backward page moves the learner on one step.
- `planner.html` takes any day in the week and runs from that Monday.
- `prompts.html` is general education on purpose. It never sets prompt levels for one person. That belongs in the person's support plan.
- `letter.html` is a plain letter on Estus letterhead: details, your text, your signature. Change the letterhead title on the Letter page to turn it into any other letter.
- The default hourly rate for new recommendation rows is `RATE` at the top of the script in `summary.html`.

To add a template: copy the smallest page (`prompts.html`), change the definition, add the page to `PAGES` at the top of `kit.js`, then add an entry in `hub-data.js` and a line here.

## Deploy

Static site, no build step. `index.html` is the hub, every other `.html` file is a page. With clean URLs on, `/culture` serves `culture.html`.

On Vercel: import this repo, set **Framework Preset** to **Other**, leave the build command empty and the output directory as the root. Every push to `main` deploys.

This is internal material. Search engines are blocked (`robots.txt` and a `noindex` tag on every page), but anyone with the link can still open it. Turn on Vercel Deployment Protection if it should need a login. Pictures live in `img/` and pages use `/img/...` paths.

Local preview: `npx serve .` then open http://localhost:3000.
