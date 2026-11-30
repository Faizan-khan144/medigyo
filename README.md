# Medigyo

[![CI](https://github.com/Faizan-khan144/medigyo/actions/workflows/ci.yml/badge.svg)](https://github.com/Faizan-khan144/medigyo/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-74B88E.svg)](LICENSE)
![React 19](https://img.shields.io/badge/React-19-149eca.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6.svg)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8.svg)
![PWA](https://img.shields.io/badge/PWA-offline-5a0fc8.svg)

**Live:** https://medigyo.vercel.app

Read the ingredient, not just the brand. Medigyo is a medicine pack checker for Pakistan: photograph a pack, and it reads what is inside, warns when two medicines share an ingredient, and flags known interactions — in English, Urdu or Roman Urdu.

![Medigyo landing page](docs/preview.png)

> **Advisory only.** Medigyo is not a doctor or a pharmacist and does not replace professional advice. It does not give doses, does not detect counterfeit medicine, and its data is a starting point — always confirm with a doctor or pharmacist.

## What it does

- **Photo scan** — Tesseract.js reads brand, strength, batch and expiry from the strip or box on your own device.
- **Plain-language facts** — what the medicine is used for and common cautions, in English, Urdu or Roman Urdu.
- **Duplicate ingredient warning** — if two medicines on the list share an ingredient (say, two brands with paracetamol), Medigyo says so before a double dose happens.
- **Interaction checker** — every pair on the list is checked with mild, moderate and severe grading plus a written note.
- **Expiry guard** — expired and nearly expired packs get a clear red or amber warning.
- **One list per person** — separate medicine lists for each family member, saved only on this device.
- **Caution profiles** — pregnancy, asthma, kidney, liver, ulcer, heart and diabetes flags are added to every check.
- **Verification checklist** — DRAP number, batch, expiry and packaging print, i.e. what you can check yourself.
- **Urdu voice answers** — the same answer is read aloud, useful for elderly parents.
- **Nearby pharmacies** — OpenStreetMap pharmacies around you via Overpass, with a maps link.
- **Pharmacist summary** — a printable one-page summary of medicines, ingredients and warnings.

## Screenshots

| Landing | Scan workspace |
| --- | --- |
| ![Landing](docs/preview.png) | ![Scan](docs/scan.png) |

## Stack

| Layer | Choice |
| --- | --- |
| UI | React 19 + TypeScript |
| Build | Vite 7 |
| Styling | Tailwind CSS v4 |
| OCR | Tesseract.js 7 (on-device, lazy-loaded) |
| Search | Fuse.js |
| Maps | Leaflet + OpenStreetMap, Overpass, Nominatim |
| Voice | Web Speech API |
| Storage | `localStorage` (no account, no server) |

No API keys, no paid services, no backend. Everything runs in the browser and works offline after the first load (PWA).

## Run it locally

Requires Node.js 20+.

```bash
git clone https://github.com/Faizan-khan144/medigyo.git
cd medigyo
npm install
npm run dev
```

The dev server runs at **http://127.0.0.1:5173**.

```bash
npm run build      # type-check + production build
npm run typecheck  # TypeScript only
npm run preview    # preview the production build
```

## Usage

1. Open the app and pick the family member whose list you are working on (or add one in Settings).
2. On **Scan**, take a photo of the pack, upload one, or type the brand name (e.g. Panadol).
3. Check what Medigyo read: brand, strength, ingredients, batch and expiry. Correct the brand if the OCR picked the wrong one.
4. Review the warnings — duplicate ingredient, expiry and caution flags — then **Add to list**.
5. Open **Interactions** to see every pair on the list, graded by severity.
6. Open **Pharmacist summary** and print or save the one-page sheet.
7. Open **Pharmacies** to find nearby pharmacies on the map.

The language switch (EN / اردو / UR) changes the whole interface, including right-to-left layout for Urdu.

## Project structure

```
src/
  data/
    brands.ts        ~90 Pakistani brands with ingredients, uses and cautions
    interactions.ts  interaction pairs, expanded from shared groups
    conditions.ts    caution profiles (pregnancy, asthma, kidney, ...)
  lib/
    matching.ts      ingredient parsing, search, duplicates, interactions
    i18n.tsx         en / ur / roman dictionary and direction handling
    store.tsx        members, medicine lists, reports (localStorage)
    ocr.ts           Tesseract.js wrapper (lazy import)
    speech.ts        Web Speech API helpers
  components/        app shell, brand cards, marketing nav/footer, workflow stepper
  pages/             Landing, Scan, Medicines, Interactions, Summary, Pharmacy,
                     Settings, HowItWorks, Safety, FAQ, About, Library
public/
  fonts/             self-hosted Sora and DM Sans
  manifest.webmanifest, sw.js, icon.svg
docs/                screenshots used by this README
.github/             CI workflow, issue forms, pull request template
```

## Data notes and limits

- The brand, interaction and condition datasets are a curated starting point for common medicines in Pakistan, not a clinical database.
- OCR needs clear print on a flat pack. Handwriting and prescription scans are not supported yet.
- Interaction checks only cover the pairs in the dataset plus the caution profiles; absence of a warning does not mean a combination is safe.
- All data stays on the device. Clearing browser storage clears the lists.

## Contributing

Contributions are welcome, especially medicine data corrections and translations.
Read [CONTRIBUTING.md](CONTRIBUTING.md) first, and follow the
[Code of Conduct](CODE_OF_CONDUCT.md).

- Report a bug: [issue form](https://github.com/Faizan-khan144/medigyo/issues/new?template=bug_report.yml)
- Fix a medicine: [data correction](https://github.com/Faizan-khan144/medigyo/issues/new?template=data_correction.yml)
- Security: see [SECURITY.md](SECURITY.md)

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## License

MIT — see [LICENSE](LICENSE).
