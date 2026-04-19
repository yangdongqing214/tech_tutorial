# react-tutorial

React 18 + Vite + React Router + Zustand — a mirror of [`../vue-tutorial`](../vue-tutorial/) (same routes, UI, and behaviour) for comparison with the course React stack. Styles: `src/index.css` (global reset) plus CSS Modules (`.module.css` files next to each page and `App.module.css`).

See the [repository root README](../README.md) for the full submission overview.

Prerequisites: Node.js 18+ and npm.

## Run

From the repository root:

```bash
cd react-tutorial
npm install
npm run dev
```

Open `http://localhost:5174` (fixed in `vite.config.js`; Vue demo uses port 5173).

## Routes

| Path | Page |
|------|------|
| `/` | Home |
| `/sfc` | SFC demos (text, toggle, counter, list) |
| `/reactivity` | Computed (`useMemo`) |
| `/pinia` | `PiniaPage.jsx` — cart UI (Zustand store) |

Do not commit `node_modules/` or `dist/`.
