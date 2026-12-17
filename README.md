# Precision Radial-Velocity Spectrograph Literature Atlas

[![CI](https://github.com/Biswajit1999/eprv-spectrograph-landscape/actions/workflows/ci.yml/badge.svg)](https://github.com/Biswajit1999/eprv-spectrograph-landscape/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

My source-linked literature atlas of precision radial-velocity spectrographs: where
physical instruments are deployed, what their papers measure, their dated status,
which problems remain, and which bounded questions could support later analysis.

**Public website:** https://biswajit1999.github.io/eprv-spectrograph-landscape/

[Browse the numerical evidence by metric](https://biswajit1999.github.io/eprv-spectrograph-landscape/#evidence). You can filter the cards by the published metric, search by instrument or target, and open the original source with its baseline and caveat. [Download the complete evidence table](data/performance_claims.csv) for the underlying records.

The repository does not calculate a “best instrument” score. Requirements,
calibration residuals, internal uncertainties, stellar RMS and planet-fit
residuals are different quantities. The data model keeps them separate.

## Contents

- **53 physical-instrument census records** across 33 represented facilities, with verified
  and partially verified rows visibly separated.
- **21 performance-core records** spanning operational, caveated, offline,
  commissioning, legacy and planned systems.
- **22 source-linked numerical records**, each with a metric, sample, baseline,
  caveat, source and access date.
- A literature-based [scientific report](docs/REPORT.md), explicit
  [selection and scope method](docs/METHODS.md) and [measurement register](docs/CLAIMS.md).
- Eight original figures generated only from committed CSV data and styled with
  SciencePlots, including a context-separated EPRV landscape atlas and an ideal
  Keplerian signal-scale plot.
- A falsifiable [controlled Doppler-information experiment](docs/DOPPLER_INFORMATION_STUDY.md)
  with 15 resolution/line-width scenarios and four seeded Poisson
  injection-recovery validations.
- An interactive first-order Doppler worked example that connects signed radial
  velocity to wavelength displacement and the scale of one resolution element.
- A source-linked extraction and validation chapter covering cross-correlation,
  empirical-template and forward-model approaches, photon-weighted barycentric
  correction, detector systematics and Sun-as-a-star feeds.
- An accessible, filterable [research website](website/) with source-linked
  instrument profiles, a Natural Earth location map and nine extended challenge
  explainers.
- Source-trail summaries and paper-by-paper research notes for 241 selected
  papers, technical reports and official records, including dated review
  metadata and explicitly bounded author-proposed follow-ups.
- A notebook-style visual explainer of the RV exoplanet-detection chain, from
  stellar wobble through a fibre-fed echelle spectrum to a periodic
  radial-velocity curve.
- A selected [EXPRES reading note](docs/EXPRES_READING_NOTE.md) connecting 13
  selected primary papers to a clearly labelled future analysis question.
- A [HARPS reading note](docs/HARPS_READING_NOTE.md) following six technical
  sources through commissioning, wavelength calibration and the 2015/2026
  hardware-era boundaries.
- An [ESPRESSO reading note](docs/ESPRESSO_READING_NOTE.md) separating on-sky
  precision, absolute wavelength accuracy and science-light-path validation.
- [HARPS-N](docs/HARPS_N_READING_NOTE.md) and [NEID](docs/NEID_READING_NOTE.md)
  notes connecting solar data selection, calibration versions and testable
  signal-preservation questions.
- An [EXOhSPEC reading note](docs/EXOHSPEC_READING_NOTE.md) separating design
  targets, laboratory results, deployment history and conflicting current-status
  statements across seven selected sources.
- A [seven-instrument reading chapter](docs/PRIORITY_INSTRUMENT_READING_NOTES.md)
  covering 42 selected sources for KPF, MAROON-X, CARMENES, HPF, SPIRou,
  NIRPS and Magellan PFS.
- A [detailed-core completion chapter](docs/CORE_INSTRUMENT_READING_NOTES.md)
  covering SOPHIE, APF/Levy, iSHELL, IRD, PARVI, PARAS-2, HARPS3, ANDES and
  G-CLEF.
- An [archive and general-purpose chapter](docs/ARCHIVE_AND_GENERAL_RV_NOTES.md)
  covering HIRES, UVES, CHIRON, FIES, GHOST and Veloce.
- A [survey, legacy and general-purpose chapter](docs/SURVEY_LEGACY_AND_GENERAL_NOTES.md)
  covering HERMES, UCLES, ESPaDOnS, TRES, IGRINS, CORALIE, FEROS, FIDEOS,
  PEPSI and HDS.
- A [census-completion chapter](docs/CENSUS_COMPLETION_NOTES.md) covering BOES,
  CAFE, CES, CORAVEL, HET HRS, Hamilton, Tull, ELODIE, HIDES, all four NRES
  units, PARAS-1 and SALT HRS. Together, all 53 dossiers contain 241 selected
  sources.
- A tested Python package and command-line build.

The 21-instrument performance core uses Burt, Dumusque & Halverson's 2026 review
as its principal frame, with planned and regional additions clearly labelled.
It contains 22 numerical records because EXPRES has distinct calibration and on-sky rows. This is a
structured reading set, not an attempt to enumerate every astronomical echelle or
every observing mode ever built. The broader directory is stored separately in
`data/census_registry.jsonl`; unresolved fields are part of each record rather
than hidden.

## Reproduce

```bash
python -m pip install -e ".[dev]"
pytest -q
eprv-landscape build --data data/instruments.csv --claims data/performance_claims.csv --out results
```

See [docs/REPRODUCIBILITY.md](docs/REPRODUCIBILITY.md) for a clean-environment
sequence and website instructions.

## Visual measurement guide

The website hero includes the red-and-black, hand-drawn physics-notebook walkthrough
of how a planet's gravity produces a stellar wobble, how a fibre-fed echelle
spectrograph turns starlight into a high-resolution spectrum, how Doppler shifts
become a radial-velocity time series, and why those small shifts matter for
exoplanet detection.

![Hand-drawn radial-velocity exoplanet detection notebook guide](website/public/figures/Precision%20RV%20spectrograph%20github.png)

The notebook artwork is signed **Biswajit Jana** and dated **11th August 2025**.
It is an explanatory project illustration rather than a quantitative data figure.

## Figures

![EPRV wavelength and published-velocity landscape](results/figures/eprv_landscape_atlas.png)

![Wavelength coverage and current status](results/figures/wavelength_coverage.png)

![Resolution and spectral grasp](results/figures/resolution_vs_coverage.png)

![Reported velocity scales by measurement context](results/figures/reported_velocity_scales.png)

![Within-paper EXPRES before and after comparisons](results/figures/expres_published_comparisons.png)

![State-of-art evidence separated by measurement context](results/figures/state_of_art_evidence.png)

![Ideal Keplerian signal scales from committed scenarios](results/figures/keplerian_detectability.png)

![Controlled photon-limited information experiment](results/figures/doppler_information_experiment.png)

The landscape and velocity figures are deliberately not rankings: their values describe
different experiments. Read each definition in `data/performance_claims.csv`.
The Keplerian curves use the assumptions in `data/detectability_scenarios.csv`
and exclude stellar and instrumental noise.
The information experiment holds its synthetic line ensemble and photon
normalization fixed. Its absolute values are not achieved instrument precision;
the result is the measured interaction between resolving power and line width.

## Scientific boundary

- No planet detection or occurrence-rate inference is performed.
- The synthetic information study is a controlled sensitivity experiment, not
  a model or ranking of any named instrument.
- Design goals are never represented as achieved performance.
- Status is dated and kept separate from historical performance.
- No paper figure, observatory logo or substantial third-party text is copied.
- The project is independent and not endorsed by a listed facility or team.
- It has not been formally validated by every principal investigator or
  instrument team; sourced corrections are explicitly invited.
- Future analysis questions are not completed research, publication results, or
  statements about a facility's priorities.

Code is MIT licensed. Bibliographic metadata and factual specifications remain
attributed to their primary papers and official facility pages. The map uses
public-domain Natural Earth geography; dependency notices are recorded in
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Research evidence and downloads

- [Download the machine-readable table profiles](evidence/table-profiles.json) for 15 archived tables. Open `table-evidence.html` from the checkout for the coverage chart.
- Start with [Claim context summary](results/claim_context_summary.csv), [Doppler information experiment](results/doppler_information_experiment.csv), [Performance evidence summary](results/performance_evidence_summary.csv).
- [View Doppler information experiment](results/figures/doppler_information_experiment.png).

Run these commands from the repository root to rebuild the published evidence.

```sh
python scripts/evidence_catalog.py
python scripts/render_evidence_page.py
python scripts/profile_evidence_tables.py
python scripts/render_table_profiles.py
```

## Doppler information comparison note (2026-12-17)

Bouchy, Pepe & Queloz (2001), *Fundamental photon noise limit to radial velocity measurements*, A&A 374, 733–739, [DOI](https://doi.org/10.1051/0004-6361:20010730), provides the photon-limited information baseline. For the existing controlled line-width/resolution experiment, compare the numerical likelihood curvature with the spectral-derivative information at fixed total detected photons, then separately at fixed exposure and throughput. Distinguish the detector sampling convention from resolving power; convolving a fixed-flux spectrum must not create photons. Correlated extraction noise, calibration drifts, and stellar variability are outside the ideal information bound. This is an interpretation and next-test note, not a new performance ranking.

Source records screened 2026-12-17; AI-assisted annotation; no new numerical result.
