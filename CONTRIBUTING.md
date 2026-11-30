# Contributing to Medigyo

Thanks for wanting to make medicine labels easier to read. Contributions of all sizes are welcome: brand data, interaction pairs, translations, accessibility fixes, UI polish and documentation.

## Ground rules

Medigyo is advisory software used by families. Please keep these rules in every change:

- Never present Medigyo as a replacement for a doctor or pharmacist.
- Never say a medicine is "safe".
- Never add dosage instructions.
- Never claim to detect counterfeit medicine.
- Never send medicine data to a server, analytics service or LLM.
- Every screen that shows a medicine must keep the line **"Take advice from a doctor or pharmacist."**

## Getting started

```bash
git clone https://github.com/Faizan-khan144/medigyo.git
cd medigyo
npm install
npm run dev
```

- Node.js 20+ is required.
- The dev server runs at `http://127.0.0.1:5173`.
- The app uses hash routing, so in-app pages look like `http://127.0.0.1:5173/#/app/scan`.

## Before you open a pull request

```bash
npm run typecheck   # TypeScript only
npm run build       # type-check + production build
```

Both must pass, and the build must stay code-split (no single chunk should grow dramatically).

## Adding medicine data

- **Brands** live in `src/data/brands.ts`. Every entry needs `id`, `brand`, `ingredient`, `strength`, `form`, `type` (`OTC` or `Prescription`), `uses`, `cautions` and `drap` where known.
- **Interactions** live in `src/data/interactions.ts`. Each pair needs a severity (`mild`, `moderate`, `severe`) and a short, plain-language note.
- **Conditions** live in `src/data/conditions.ts`.
- Cite a public source in your pull request (DRAP label, manufacturer leaflet, WHO or a standard formulary). Do not copy text from a commercial database.
- Keep language neutral: "may increase drowsiness" is fine, "dangerous, stop now" is not.

## Adding translations

All UI strings live in `src/lib/i18n.tsx`. Add the key to English, Urdu and Roman Urdu together so no language is left behind. Urdu text must stay right-to-left and readable at 16 px.

## Style

- TypeScript everywhere, no `any` unless it is truly unavoidable.
- Tailwind CSS v4 utilities; design tokens live in `src/index.css` under `@theme`.
- Reuse existing components from `src/components/ui.tsx` before adding new ones.
- No new dependencies without a clear reason and a note in the PR description.
- Respect `prefers-reduced-motion` in any new animation.

## Commit messages

Use short, conventional commits:

```
feat(scan): add expiry warning badge
fix(i18n): correct Urdu label for batch number
docs: explain how to run the pharmacist summary
```

## Reporting data mistakes

Please open an issue with the brand name, the strength, the source you checked and what looks wrong. Data fixes are some of the most valuable contributions here.

## Code of Conduct

By participating you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).
