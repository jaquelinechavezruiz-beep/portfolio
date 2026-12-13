# Jaqueline Chávez Ruiz · Portfolio

A portfolio of data projects and personal pages from my first semester in the MS in Business Analytics at the University of Illinois Urbana-Champaign.

**Live site:** https://jaquelinechavezruiz-beep.github.io/portfolio/

## What's inside

### Data projects

| # | Project | Course | Work |
|---|---------|--------|------|
| 01 | [College-Town Home Sales](projects/college-town-home-sales.html): an interactive website about home sales in US college towns, built by directing Claude Code | ACCY 593 | Individual |
| 02 | [CMS hospital ratings across US counties](projects/cms-hospital-ratings.html): a star-schema data warehouse comparing hospital ratings with county conditions | BADM 554 Enterprise Database Management | Team |
| 03 | [Oil price shocks: Amazon vs. Walmart](projects/oil-price-shocks.html): an event study and regressions on exposure to oil-price risk | BDI 513 Data Storytelling | Team |
| 04 | [Chicago rideshare vehicles](projects/chicago-rideshare-vehicles.html): case study in Python and pandas | BDI 475 | Individual |
| 05 | [Airbnb listings in Washington, DC](projects/airbnb-washington-dc.html): case study in SQL | BDI 475 | Individual |
| 06 | [Chicago rideshare before and after COVID](projects/rideshare-covid.html): case study in Python and Plotly | BDI 475 | Individual |

### Beyond the classroom

- [Travel](beyond/travel.html): Champaign, Chicago, New York, Philadelphia and Washington, D.C.
- [Concerts](beyond/concerts.html): La bohème at the Met, Schubert with the NY Phil, Messiah and Spellbound at Krannert.
- [My first semester at Illinois](beyond/first-semester.html): going back to school after eight years of work.

There is also an [About page](about.html).

## How it was built

- Plain HTML, CSS and JavaScript, with no framework and no build step.
- Charts use [Chart.js](https://www.chartjs.org/) (MIT), copied into `assets/js/vendor/` so the pages do not depend on a CDN.
- Hosted on GitHub Pages and deployed by GitHub Actions (`.github/workflows/pages.yml`) on every push to `main`.
- Built by directing Claude Code on the web (Sonnet 5.5) in rounds, one pull request per round. The full log of each round, with what to check, is in [AGENT_LOG.md](AGENT_LOG.md).

| Round | What changed |
|-------|--------------|
| 1 | Site skeleton, design system (light and dark), Home and About pages, placeholders, deploy workflow |
| 2 | Project 01 page; "Spellbound" typo fixed |
| 3 | Reusable stat cards; project 02 page with its chart |
| 4 | Project 03 page with the oil-shock chart |
| 5 | Projects 04, 05 and 06 with shared charts |
| 6 | Travel, Concerts and First semester pages |
| 7 | Photos and screenshots added and organized |
| 8 | Design round: stat-card grid, chart titles, accessibility and consistency pass |
| 9 | About layout, justified text, LinkedIn and email icons |
| 10 | New home layout: travel band and photo gallery |
| 11 | One-line tagline, no section counters, full-width text, merged travel section |
| 12 | Photo-tile numbers removed; "Chávez" spelled with its accent |
| 13 | This README |

## My role

I planned the site and its content, wrote the prompts, reviewed every pull request before merging, checked the numbers against my own course work, chose the design (palette, layout and the fixes across several design rounds) and prepared the photos (resized, with metadata and GPS removed).

## Credits

- **Project 01:** data from the College-town home sales dataset v1.0 (2026), UIUC–Deloitte Foundation Center for Business Emerging Technologies.
- **Project 02:** Team Mango (AN2 Team 09): Hwee Hong Chia, Hongyi He and me. Data from CMS Hospital General Information, CDC PLACES county health estimates, HRSA Area Health Resources Files (AHRF) and U.S. Census Bureau SAHIE.
- **Project 03:** Team 9 "5 Data Squirrels": Nattacha Pensangon, Jaqueline Chávez Ruiz, Yu Hsuan Chen, Sandra Su and Jinglin Cao. Data from Wolfram FinancialData, FRED (DCOILWTICO) and Amazon 10-K segment data.
- **Projects 04, 05 and 06:** BDI 475 · Introduction to Data Analytics Applications in Business, case studies by Prof. Park. Data from the City of Chicago Data Portal (Transportation Network Providers: Vehicles and Trips) and an Airbnb listings dataset for Washington, DC prepared for the course.

## Privacy

There is no resume, phone number or home address in this repo. The photos are of places and of public performances taken from the audience; there are no close-up photos of other people.
