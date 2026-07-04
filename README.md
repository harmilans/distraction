# Soft Orbit

A standalone interactive webapp with 100 shuffled this-or-that personality prompts, built for Vercel static hosting.

Each quiz session reshuffles the question order, lets the user skip prompts, and allows an early report card based only on answered questions.

## Local Preview

```bash
npm run dev
```

Then open `http://127.0.0.1:4178`.

## Build

```bash
npm run build
```

The production site is generated in `dist/`.

## Deploy To Vercel

1. Upload or import this folder into Vercel.
2. Framework preset: `Other`.
3. Build command: `npm run build`.
4. Output directory: `dist`.

The included `vercel.json` sets the build command and output directory automatically.

This is designed as a reflective distraction, not a clinical personality assessment.
