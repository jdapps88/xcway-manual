# XCWay user manual

User manual for **XCWay**, a free flight instrument for paragliding and hang gliding on Android.

**Read it online:** https://jdapps88.github.io/xcway-manual/

## Contents

- First setup, step by step
- The flight screen, the menu and pages
- Flying a flight: takeoff, recording, landing and saving
- Vario and sound, thermal assistant, wind
- Maps, map layers and offline data
- Waypoints, routes and go to
- Competition tasks (.xctsk), start gates, goal
- Airspace warnings, air traffic (ADS-B, FLARM), voice
- Track logs and flight review (2D and 3D replay)
- Pages and widgets
- Settings reference and troubleshooting

## Languages

| Language | Address |
|---|---|
| English | https://jdapps88.github.io/xcway-manual/ |
| Português | https://jdapps88.github.io/xcway-manual/pt/ |
| Español | https://jdapps88.github.io/xcway-manual/es/ |
| Français | https://jdapps88.github.io/xcway-manual/fr/ |
| Deutsch | https://jdapps88.github.io/xcway-manual/de/ |

Each language is its own `index.html` in its folder, sharing `manual.css`, `manual.js` and `img/`. The menu at the top switches language and theme (automatic, light or dark; the choice is remembered in the browser).

## Files

| Path | What it is |
|---|---|
| `index.html` | The manual (English) |
| `pt/`, `es/`, `fr/`, `de/` | The manual in Portuguese, Spanish, French and German |
| `manual.css` | Shared style |
| `manual.js` | Shared index, search, language menu and theme switch |
| `img/en`, `img/pt`, `img/es`, `img/fr`, `img/de` | Screenshots of the app in each language (white theme) |

It is a static site served by GitHub Pages: no build step.
