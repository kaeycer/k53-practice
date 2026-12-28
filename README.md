# K53 Learner's Practice

A 100% free, static, offline-capable practice app for the **South African K53 Code B (light motor vehicle) learner's licence test**, built with React, TypeScript, Vite, and Tailwind CSS.

## Features
- **Dashboard:** Test Readiness Score, section mastery bars with real eNaTIS pass-mark ticks, weakest-topic focus cards, and one-tap resume/quick drill.
- **21 K53 Basics (Learn):** Progressive disclosure lesson cards with per-topic mastery badges (`New`, `Learning`, `Mastered`), inline SA road sign SVGs, and interactive diagrams.
- **Unified Practice + 60-Second Sign Speed-Run:** Filter by All, Signs & Markings, Rules, Vehicle Controls, or My Mistakes, plus rapid-fire sign recognition with streak tracking.
- **Exam-Realistic eNaTIS Mock Test:** Distraction-free 64-question exam grouped into the 3 official sections — **8 Vehicle Controls (pass 6)**, **28 Signs & Markings (pass 23)**, **28 Rules of the Road (pass 22)** — with a 60-minute timer, 1–64 navigator, flagging, and per-attempt mistake review.
- **Interactive Visuals:** Clickable right-hand-drive **Car Controls Cockpit** & **Manual/Auto Pedal Box**, plus **SA Keep-Left Intersection Scenarios**.
- **100% Local & Offline PWA:** No accounts or backend; progress persists in `localStorage` with JSON export/import and offline service worker caching.

## Development
```bash
npm install
npm run dev
```

## Build & Test
```bash
npm test
npm run build
```

> **Note:** Practice questions are written from the South African K53 syllabus and are not copied from the unpublished official eNaTIS question pool. Also study the free K53 manual from your testing centre.
