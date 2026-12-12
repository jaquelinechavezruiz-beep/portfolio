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
