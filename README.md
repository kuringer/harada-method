# Harada Method - Goal Setting UI

A web-based application for creating and managing Harada Method goal charts.

## What is the Harada Method?

The Harada Method is a Japanese goal-setting framework that helps you achieve long-term goals through:
- 1 long-term goal (center)
- 4 key tasks that support your goal
- 16 supporting actions (4 per key task)

## Features

- ✅ Interactive 9x9 grid for goal charting
- ✅ Inline editing (click any cell to edit)
- ✅ Auto-save to localStorage
- ✅ Export/import charts as JSON
- ✅ Responsive design (mobile-friendly)
- ✅ Print-friendly layout

## Getting Started

### Development

```bash
npm install
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

## Usage

1. Click the **center goal** to set your long-term objective
2. Click each of the **4 key tasks** (top, right, bottom, left)
3. Fill in **4 supporting actions** for each key task
4. Your progress auto-saves to your browser
5. Export your chart as JSON for backup
6. Import a chart to restore from backup

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- LocalStorage API

## License

MIT
