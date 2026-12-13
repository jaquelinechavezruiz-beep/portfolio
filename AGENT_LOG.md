# Agent log

## Round 1 — 2026-12-12

**What was asked:** Build the site skeleton, the design system (option F "Diente de león", light + dark), the Home page and the About page, with placeholder pages for the 6 projects and 3 "Beyond the classroom" items, plus a GitHub Pages deploy workflow.

**What changed**
- `index.html`: header + nav, 4-photo strip (tinted placeholders), hero, Data Projects (6 cards), Beyond the Classroom (3 cards), Let's Connect.
- `about.html`: About text exactly as provided, Education / Skills / Languages / Contact, optional photo placeholder.
- `projects/*.html` (6) and `beyond/*.html` (3): placeholder pages.
- `assets/css/style.css`: design system, light + dark (toggle and `prefers-color-scheme`), responsive layout.
- `assets/js/site.js`: dark-mode toggle (remembered in localStorage) and mobile menu.
- `.github/workflows/pages.yml`: deploys to GitHub Pages on push to `main`.
- All links are relative, so the site works under `/portfolio/`. No frameworks, no build step. No resume, phone number, address or employer names in the repo.

**Things to check**
- In the repo's Settings → Pages, set Source to "GitHub Actions" (needed once, or the workflow can't deploy).
- Photos are placeholders (strip, Beyond cards, About portrait). TODOs are marked in the HTML.
- The About "Contact" line says "LinkedIn (link above)" in your text; I made "LinkedIn" a real link instead.
- The Beyond card descriptions and frame labels (e.g. "Champaign trees") were read from your screenshot; please confirm the wording.
- Key numbers on the cards are copied from your brief; I did not verify them against the project data.
- On phones the 4-photo strip shows as 2×2 (single column would make it very tall); all other grids are one column.
- Project and Beyond pages are placeholders until later rounds.

## Round 2 — 2026-12-12

**What was asked:** (1) fix "Spielbound" → "Spellbound" and search the repo for the same typo; (2) build the real page for project 01, College-Town Home Sales; (3) shorter photo frames on phones.

**What changed**
- Typo fixed in `index.html` and `beyond/concerts.html`. A repo-wide search found no other occurrences.
- `projects/college-town-home-sales.html`: full page with the provided text (eyebrow, tags, two buttons, The project, What I did, three Key findings cards, What I learned), two 16:10 screenshot placeholders (TODO comments), data credit, back links at top and bottom and a "Next project: 02" link. No facts were added beyond your text.
- `assets/css/style.css`: new styles for buttons, tags, stat cards and screenshot frames; under 640px the home photo-strip frames are 4:3 instead of 3:4 (desktop unchanged).

**Things to check**
- The two buttons open your live site and repo in a new tab. I did not check that those URLs load.
- The "Next project: 02" link goes to the 02 placeholder page for now.
- Screenshots are placeholders; add images later (see the TODOs).
- The "03" count next to Key findings is decorative, matching the other section titles.

## Round 3 — 2026-12-12

**What was asked:** (1) fix the clipped Key findings stat cards and make them a reusable component; (2) build project page 02, CMS hospital ratings.

**What changed**
- Stat cards: new reusable component in `assets/css/style.css` (`.stat-grid > .stat-card > .stat-num + .stat-text`): 24px padding, 6px colored top bar cycling through the palette, number in Big Shoulders Display at 48–56px with a safe line-height, description below. Page 01 now uses it. The clipping was caused by the cards having no inner padding, so the rounded corner cut off the first character; I cannot reproduce it with the current CSS, so it may also have been a stale cached stylesheet. To be safe, all pages now load the CSS and JS with `?v=3` so browsers fetch the fresh files.
- `projects/cms-hospital-ratings.html`: full page with only the content provided (question, data table, star-schema diagram built in HTML/CSS with three stat cards, answer with bar chart and recommendation callout, my part with the SQL block, team and credits, limits, AI note, previous/back/next links). No link to the private team repository.
- `assets/js/rating-chart.js` draws the chart; Chart.js 4.6.3 (MIT) is copied into `assets/js/vendor/` so the page does not depend on a CDN. The last two bars are faded and the hospital counts are in the axis labels and tooltips. The chart follows light and dark mode.

**Things to check**
- All numbers, names and the SQL were typed from your message; please proofread them against your source.
- Follow-up (before merge): FACT_COUNTY_YEAR now lists the exact column names you gave (two columns inside the box on desktop, one column on phones), and the SQL uses `m6_team09.FACT_COUNTY_YEAR` without the project id. `cms_1_star_count … cms_5_star_count` is shown as one row, as in your message.
- The diagram's connector lines show the links only; they do not show one-to-many symbols.

## Round 4 — 2026-12-13

**What was asked:** build project page 03, Oil price shocks: Amazon vs. Walmart, with the same layout and stat-card component as pages 01 and 02.

**What changed**
- `projects/oil-price-shocks.html`: full page with only the content provided (question, 3 steps, chart of the 8 shocks with 3 stat cards, 16:9 image placeholder, 3 regression cards, "Our answer" callout, "My part" verification table, team, limits, data and AI notes, previous/back/next links).
- `assets/js/oil-chart.js`: horizontal bar chart of the gap D (Chart.js from `assets/js/vendor/`). Negative bars use the deep palette purple, positive bars a lighter blue. The tooltip shows the date, 3-day WTI move, CAR AMZN, CAR WMT and the gap. Follows light and dark mode.
- `assets/css/style.css`: new styles for the numbered steps, regression cards and subtitle; stat numbers are no longer forced to uppercase, so "pp" stays lowercase.

**Things to check**
- Please proofread every number against your slides. I did a sanity check on the data you gave: the averages (−1.23, +1.89, −3.12), "6 of 8", and the D column all agree with the per-shock numbers, apart from tiny rounding differences (Mar 26: 1.12 − 2.33 = −1.21 vs. your −1.20; Aug 6: −8.02 vs. −8.01; Sep 8: −1.31 vs. −1.30), which look like rounding of unrounded values.
- The chart axis labels show "Mar 5", "Mar 26", etc. (all 2026); the tooltip shows the full date.
- The "Average CAR path" image is a placeholder; add the slide image later (TODO in the HTML).
- The regression cards' big figures are taken from your text (−1.1 pp, +0.14 → −0.10, 1.37 → 1.29 and 0.60 → 0.02).
- On a phone, the verification table scrolls sideways (the Result column is off-screen until you scroll).

## Round 5 — 2026-12-13

**What was asked:** build the three BDI 475 case-study pages (04 Chicago rideshare vehicles, 05 Airbnb listings in Washington, DC, 06 Chicago rideshare before and after COVID), crediting the course and not copying the assignment's instruction text.

**What changed**
- `projects/chicago-rideshare-vehicles.html`, `projects/airbnb-washington-dc.html`, `projects/rideshare-covid.html`: full pages using only the provided content. Each has the course credit line under the title, an "Individual case study" tag, stat cards, charts, "What I practiced", one short "Key code" snippet (3 to 6 lines), a data credit, and back/previous/next links.
- `assets/js/case-charts.js`: one shared chart module for all 7 charts (horizontal bars, bars and lines), using the vendored Chart.js and following light and dark mode. Line charts use a dashed line and a different marker for 2019 so the two years are not told apart by color alone.
- `assets/css/style.css`: small additions (2×2 stat-card layout, chart titles, a compact table, the comparison card, the "Key code" label).

**Things to check**
- Please proofread every number against your notebooks and results. I verified that the monthly trip series add up to your totals (966,346 and 421,847, −56.3%), that 562.51M / 2,322,471 gives 242.2, and that the 6-of-8 style claims you gave are consistent. I did not verify anything against the original data.
- The page 06 charts are redrawn in Chart.js from your numbers (not Plotly), as noted on the page.
- On page 06 the bottom navigation has only "← Previous: 05" and "Next: All projects →" (both a back and a next link would go to the same place).
- Page 04's second chart starts its axis at 0, so the five bars look almost equal, which matches the small differences in the data.
- On phones, line-chart month labels show every second month so they do not overlap.

## Round 6 — 2026-12-13

**What was asked:** build the three "Beyond the classroom" pages (Travel, Concerts, My first semester at Illinois) as warmer personal posts, using the provided text exactly.

**What changed**
- `beyond/travel.html`: big title, intro, and one section per place (Champaign, Chicago, New York, Philadelphia, Washington, D.C.) with a date line, your text and a group of 3 photo placeholders.
- `beyond/concerts.html`: intro and one section per concert (title, details line, your text, one "Concert hall" photo placeholder).
- `beyond/first-semester.html`: title, "December 2026", a wide "Campus photo" placeholder, your five paragraphs in a narrow readable column (about 65–70 characters per line), and a "Keep reading" row linking to Travel and Concerts.
- `assets/css/style.css`: styles for the post layout. On desktop the photo and text alternate sides; on phones the photo goes above the text.
- Text is as you wrote it; I fixed no typos because I found none. Travel and Concerts are highlighted in the nav on their pages, and each page has "← Back to home" at the top and bottom.

**Things to check**
- Photo placeholder labels come from your text (for example "Trees", "Brooklyn Bridge", "Rocky Steps") or are a generic "{city} photo". Change them freely when you add photos; each frame has a TODO comment.
- I kept straight quotes and apostrophes as you typed them.
- The Travel page has no "Keep reading" row because you only asked for one on the first-semester page.
- The home page's Beyond cards still show their previous descriptions and labels; I did not change the home page this round.

## Round 7 — 2026-12-13

**What was asked:** use the 23 uploaded photos and images, move them out of the repo root, and replace the matching placeholders.

**Note:** the photos were uploaded by Jaqueline directly to `main` (in the repo root), already resized to at most 1600px with metadata and GPS removed. I did not take or edit the photos.

**What changed**
- Moved the 23 files with `git mv`: `assets/img/travel/` (15 photos), `assets/img/concerts/` (4), `assets/img/campus/` (1) and `assets/img/projects/` (3 screenshots/chart). Nothing is left in the root.
- Home: the 4 strip photos, plus the Travel, Concerts and First semester card photos.
- Travel, Concerts and First semester pages: all placeholders replaced with photos. The old labels became the images' alt text, using your descriptions.
- Project 01: the two screenshots. Project 03: the CAR path chart, with the caption you gave.
- Every image has `width`/`height` and `loading="lazy"` (the four home strip photos load immediately). Photos use `object-fit: cover`; the screenshots and the chart use `contain` so nothing is cut off. The 2×2 phone layout for the strip is unchanged.
- All pages now load the stylesheet as `style.css?v=4` so browsers fetch the new version.

**Things to check**
- Portrait photos are cropped in the landscape frames. I positioned two so the subject stays visible (the Washington Monument keeps its top; the LOVE sculpture is at the bottom of its frame). Look at the other crops and tell me which ones to adjust.
- I scanned all 23 files for EXIF, GPS and XMP data and found none.
- The CAR chart from the slides uses its own colors (blue and orange), not the site palette.

## Round 8 — 2026-12-13 (design round)

**What was asked:** fix the stat-card grid, the O'Hare wording on page 06 and the chart/table titles; then audit consistency, contrast, keyboard and accessibility, phone layout and performance, and fix what was found. No other text, numbers or photos to change.

**Method:** I ran the axe-core accessibility checker (WCAG 2.2 AA and best-practice rules) on all 11 pages with a real HTML body, in light and dark mode, at 1200px and 375px, and checked keyboard use, link sizes and text contrast by script. The full before/after list is in the PR description.

**Fixes you asked for**
1. Stat cards: 4 cards now use 4 columns on desktop, 2×2 on tablet (up to 1000px) and 1 column on a phone (up to 640px). 3 cards stay 3 columns (1 column on phones). This affects pages 04, 05 and 06 (4 cards) and pages 01, 02 and 03 (3 cards, unchanged).
2. Page 06: "about three times other top areas" → "more than twice the other top areas".
3. Chart and table titles on pages 04, 05 and 06 now share one style (the condensed purple heading style), and are real headings.

**Audit results**
- Text contrast: every text colour passes 4.5:1 in light and dark mode (lowest is 5.56:1). axe found no contrast errors on any page.
- Chart graphics: the light-blue bars (page 03) and the lighter blue (`#7F94C4`) were below 3:1 against the cards. Bars now use the deep purple, positive bars on page 03 have a purple outline, and faded bars have an outline.
- Tap targets (phone): header buttons 38px → 44px, back/previous/next and footer links now at least 44px tall.
- Keyboard: found that with the phone menu open, Tab skipped past the menu items. Opening the menu now moves focus into it; Esc closes it and returns focus to the ☰ button; tapping outside closes it. The skip link now moves focus to the main content.
- Table: one empty header cell (page 05) now has a hidden label.
- Cleanup: removed 8 unused CSS rules, removed the inline styles that were scattered through pages 02–06, and unified spacing, the data-credit line and the heading size across the project pages. Charts no longer animate for people who prefer reduced motion.
- Performance: no unused JS files. Images are at most 1600px; I did not recompress them. Scripts and styles use a new `?v=5` version to refresh caches.

**Things to check**
- Page 01 now has the same section style as the other project pages: the large "Key findings" heading and the decorative "03" count are gone, and the data credit sits above the navigation like on the other pages.
- On the home page the project and Beyond card links are measured as small, but the whole card is clickable, so I left them.
- The CAR chart image on page 03 is a white image from your slides; it looks bright in dark mode.

## Round 9 — 2026-12-13 (second design round)

**What was asked:** remove the About photo frame and rebalance the layout, justify body paragraphs, add LinkedIn and email icons, and make sure page 01 has its "KEY FINDINGS" heading.

**What changed**
- About: the "Photo (optional)" frame is gone. Text column is now about 70 characters per line; a side card "At a glance" holds Program, Languages and Contact (moved from the text column so nothing is repeated). On tablet and phone the card goes below the text.
- Body paragraphs are justified with `hyphens: auto` (all pages already have `lang="en"`). Under 640px they are left-aligned. Headings, captions, notes, stat cards, tables, lists, tags, cards and code blocks are untouched.
- LinkedIn and envelope inline SVG icons (`aria-hidden`, `currentColor`, 1.25em) in "Let's connect" and in the About card. Links are 44px tall.
- Page 01: the "Key findings" heading was already in place (no change needed).
- CSS cache version `?v=6`.

**Things to check**
- Only the home page and About have a "Let's connect" block; the other pages' footers have only the copyright line. I did not add one.
- Justified text on desktop: look for loose lines in narrow columns (Travel/Concerts text beside photos).
- Icon colours in dark mode, and the About card on a phone.

## Round 10 — 2026-12-13 (home page layout)

**What was asked:** new home layout from the user's mockup: no photo strip, a travel photo band, a "Beyond the classroom" photo gallery, and heading lines on project pages as wide as the text.

**What changed**
- Home hero: the 4-photo strip is removed; the page starts with the eyebrow, name and tagline (text unchanged).
- New travel band after the projects: card with "Travel · 05 places", "From Champaign to the East Coast", a link to the Travel page and 5 photos (same alt text as the Travel page). Desktop 5 in a row; tablet 3 + 2; phone a horizontal scroll-snap row (the row is keyboard focusable and labelled).
- "Beyond the classroom": the 3 cards became a gallery of photo tiles (Travel big on the left, Concerts and First semester stacked on the right; one column on phones). White title, number and description sit on a dark gradient; I tested it on an all-white image and the text stays on dark.
- Project pages: section heading lines now stop at the text width (46rem). Stat cards, charts and tables stay full width.
- CSS version `?v=7`; removed the unused strip and card styles.

**Things to check**
- The travel link wraps below the heading on tablet and phone (it sits on the right on desktop).
- Tile photo crops (Chicago riverfront is portrait in a wide tile).
- Tab to the new links for the focus outline; in dark mode the tiles look the same as in light mode.
- The home page is now longer on phones (the band, then the stacked tiles).

## Round 11 — 2026-12-13 (design fixes)

**What was asked:** one-line tagline, remove section counters, full-width paragraphs on every page, and merge the home travel band into "Beyond the classroom".

**What changed**
- Home tagline: max-width 34rem → 60rem (one line on desktop at 1280px; wraps on tablet and phone).
- Section counters "06" and "03" removed from the home headings. They were the only counters left (earlier rounds removed the project-page ones). Card numbers and eyebrows are unchanged.
- Text width: removed every narrow `max-width` on paragraphs (project blocks, callouts, notes, credit lines, steps, comparison, subtitle, post intro, Travel/Concerts text, first-semester essay). Paragraphs now fill the content column, still justified and left-aligned under 640px. The Round 10 shorter heading lines are undone.
- Home: the travel band moved inside "Beyond the classroom" as the first block (its heading is now an h3 with the same look); the Travel tile is removed; Concerts and First semester are two equal tiles (stacked on phones). Order: hero → Data projects → Beyond the classroom → Let's connect.
- CSS `?v=8`.

**Things to check**
- The About text column keeps its 53ch width from Round 9 (about 70 characters, next to the side card), so it is the one place that is not full width.
- Long lines on wide desktop screens: paragraphs on project pages are now about 130 characters wide.
- On Travel and Concerts, text and heading line match the text column next to the photos.

## Round 12 — 2026-12-13 (two small fixes)

**What was asked:** remove the numbers from the two home photo tiles, and spell the last name "Chávez" everywhere.

**What changed**
- Home: the "04" and "01" are gone from the Concerts and First semester tiles (and the unused `.tile .num` CSS). The numbers 01–06 on the project cards stay. No other counters were left on the home page.
- "Chavez Ruiz" → "Chávez Ruiz" in all 11 pages: page titles, the two meta descriptions (home, About), the big home name, the About paragraph and every footer line. README.md does not contain the name, so it is unchanged. AGENT_LOG.md keeps the old spelling in its earlier entries on purpose.
- Not changed: URLs (the LinkedIn link, `jaquelinechavezruiz-beep`), file names and the email.
- Font check (Chrome DevTools): in the big home name, all 21 characters, including "Á", are drawn by Big Shoulders Display; the footer and tagline use Inter for all characters. Same in light and dark mode, so no fallback font.
- CSS `?v=9`.

**Things to check**
- Search the tab titles of each page for "Chávez".
- If you share the site on a platform that shows its own preview, it may keep the old name for a while.

## Round 13 — 2026-12-13 (final README)

**What was asked:** rewrite README.md as the front page of the repo.

**What changed**
- `README.md`: title, one-line description, live link, the 6 projects (course, individual or team) and the 3 Beyond pages, how it was built with a table of Rounds 1–13 (from this log), your role, credits and a privacy note.
- Nothing else in the repo changed.

**Things to check**
- Project 01's course (ACCY 593) is from its page text; page 01 has no course credit line, only a data credit.
- Credits copy the names and sources on the project pages. Page 02 lists four sources in a table and page 03 lists data tools; the README shortens them.
- The privacy sentence about photos is your wording (places and public performances taken from the audience; no close-ups of other people).
- The live link was not opened from here (the network allows only some hosts), so please click it once.
