# Changelog

All notable changes to Medigyo are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned

- Offline interaction dataset packs
- Print-ready pharmacist summary in Urdu
- More regional brands from Sindh and KPK

## [1.0.0] - 2026-11-30

### Added

- On-device pack scanning with Tesseract.js, lazy-loaded so the first paint stays fast.
- Plain-language medicine facts in English, Urdu and Roman Urdu with right-to-left layout.
- Duplicate-ingredient detection across every medicine on a member's list.
- Interaction checker with mild, moderate and severe grading and written notes.
- Expiry guard for expired and nearly expired packs.
- Per-member medicine lists saved only in `localStorage`.
- Caution profiles for pregnancy, asthma, kidney, liver, ulcer, heart and diabetes.
- Self-check verification checklist: DRAP number, batch, expiry and packaging print.
- Urdu voice answers using the Web Speech API.
- Nearby pharmacies from OpenStreetMap (Overpass + Nominatim) with a Leaflet map.
- Printable pharmacist summary of medicines, ingredients and warnings.
- PWA: installable, offline-capable after the first load.
- Marketing pages: landing, how it works, safety, FAQ, about and a brand library.
- Scroll-driven workflow section, reveal animations and reduced-motion support.
- Light theme design system with self-hosted Sora and DM Sans.
