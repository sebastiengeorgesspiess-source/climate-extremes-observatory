# Climate · Browser interface

24 December 2026 · [Live application](https://sebastienspiess.ch/climate/)

Explore an annual series, move between years and compare four emissions pathways for a selected country and period.

The historical series and the range across climate simulations answer different questions. The scenario bands do not assign likelihoods to emissions pathways.

## Integration and manual check

This directory holds the project interface. Keep its URL paths when integrating it. It needs a compatible data service or local fixtures. The website's navigation, background jobs, full translation service, provider datasets and hosting configuration are outside this package. The older archived application remains separate.

Serve this directory at the web root with the entry point at `/climate/`. The host provides `/climate/api/data` and country profiles. After rendering, the page fires `climate-data-rendered`. The detail contains annual `series` with integer years and numerical values, `heat_metadata.periods`, and `countries` identified by ISO3. Each country's `heat_scenarios` maps an SSP and period to `p10`, `median` and `p90`.

Select temperature and move the year slider. Change the country and period. The pathway bands should change independently of the historical year.

The basemap is off by default. To use a permitted public layer, set `window.observatoryTiles.dark` to its tile URL template and `window.observatoryTiles.options` to its Leaflet settings including attribution before the map initializes. Keep private credentials out of browser code. The page uses Leaflet 1.9.4 from unpkg. The template also references Google Fonts.

For German controls append `?read=de`. The small glossary covers static interface labels. Source material and some older sections remain in English.

## Integrity

From this directory on a system with GNU coreutils, run `sha256sum -c SHA256SUMS`. The hashes cover the UTF-8 files in this directory with LF line endings, except the manifest itself. Older manifests refer to their original snapshots. Data providers retain their respective rights.
