# DailyMood

A personal year diary for rating each day, browsing a calendar, and exploring mood statistics.

## Stack
- Next.js App Router
- React
- TypeScript
- CSS (custom responsive design)

## Getting started
```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Current prototype
- Responsive desktop/mobile dashboard shell
- Home, Calendar, Analytics, Compare, Notes, and Settings sections
- Five selectable color themes
- Monochrome DM brand mark (SVG)

## Planned next steps
1. Add authentication and per-user data storage.
2. Implement the 12 original day-rating categories.
3. Build persistent calendar entries and private notes.
4. Add opt-in statistics sharing and friend comparison.


## GitHub Pages deployment

The project is configured for static export. GitHub Actions builds the site and publishes the `out/` directory on every push to `main`.

After the first successful workflow run, enable **Settings → Pages → Build and deployment → GitHub Actions** if GitHub has not selected it automatically.

The expected project URL is https://whedeshka.github.io/DailyMood/.
