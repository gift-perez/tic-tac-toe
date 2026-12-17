# Tic-Tac-Toe

A two-player tic-tac-toe game played on a flower bed. 🧚 Fairy and 🦋 Butterfly take turns landing on nine blossoms, and three in a row wins.

## Features

- Two players on one device, with the starting player swapping each game
- Win and draw messages, with the winning row highlighted
- A New Game button that can be used at any time
- A scoreboard for wins and draws that survives a page refresh
- Works with mouse, touch, keyboard and screen readers, and respects reduced motion

## Built with

React 19, Next.js 16, TypeScript, Tailwind CSS 4 and shadcn/ui

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Checks

```bash
npm test
npm run lint
npm run build
```

The game rules live in `src/lib/game.ts`, separate from the interface, with tests beside them.
