# Climate Extremes & Earth System Observatory 2.2.0

## Browser interface · 24 December 2026

Explore an annual series, move between years and compare four emissions pathways for a selected country and period.

See the [interface code and integration notes](interface/README.md) or [open the website](https://sebastienspiess.ch/climate/). This source update is separate from the dated research releases below. It does not include a dataset or change the archived methodology.

## What does zero on the sea-level chart mean?

The parser subtracts the mean of the 1993 samples from each measured value. A value of zero marks that reference level. A missing measurement cannot be interpreted as zero.

[Open the related dashboard or methods page](https://sebastienspiess.ch/climate/)

### Local check · 18 December 2026

From the repository root, use Flask and requests to check the reference year, missing sentinels, units, duplicate times and non-finite values using synthetic data.

~~~sh
python test_sea_level.py
~~~

Earlier release manifests and citations refer to their dated snapshots. The local check covers the source in this branch.

## 11 September 2026 · 2.2.0

See [the dated release notes](RELEASE-20260911.md) for the reviewed changes and verification. Zenodo archival updates are pending; existing DOI links identify their older archived versions, not this source update.

An interactive country-level physical-climate evidence system by Sebastien Spiess.

Live application: https://sebastienspiess.ch/climate/

Archived release: https://doi.org/10.5281/zenodo.22175808

## Scope

The observatory separates observed physical climate, scenario-conditioned projections and model uncertainty. It does not calculate a composite climate-risk score, attribute individual events automatically, or combine physical change with social vulnerability. Human-system consequences belong to the separate Humanity Futures Observatory.

## Data

- World Bank CCKP ERA5 0.25° country aggregates, 1950–2025 (DOI: 10.57966/128g-6s70)
- World Bank CCKP bias-corrected CMIP6 0.25° ensemble products
- NASA/NSIDC PyGEM-OGGM glacier projections V001 (DOI: 10.5067/P8BN9VO9N5C7)
- NASA GISTEMP v4, NOAA GML, NOAA NCEI, NSIDC Sea Ice Index v4, IPCC AR6 and WMO assessments

Missing values are retained as missing. National aggregates must not be interpreted as local observations. Projections are conditional on emissions pathways and are not forecasts.

## Release contents

- `app.py`: server-side data retrieval, caching and export logic
- `templates/intelligence.html`: application interface
- `static/country-profile-v3.js`: country-profile interaction and rendering
- `METHODS.md`: scientific design and limitations
- `PEER_REVIEW_PROTOCOL.md`: independent review checklist
- `CHANGELOG.md`: release history
- `MANIFEST.sha256`: file checksums

## Citation

Spiess, Sebastien (2026). Climate Extremes & Earth System Observatory, version 2.0.0. Zenodo. https://doi.org/10.5281/zenodo.22175808

## Source archive boundaries

Shared site assets and external datasets are not bundled. Use your own restricted browser map key where `YOUR_CARTO_BROWSER_KEY` appears. The DOI above identifies the older 2.0.0 archive, not this 2.2.0 source. The measured sea-level addition and its transformation are described in the dated release notes.
