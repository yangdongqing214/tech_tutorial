# COMPSCI 732 — Tech demo (Vue + React)

This repository contains two separate Vite apps submitted together for the tech-tutorial assignment:

| Folder | Stack | Role |
|--------|--------|------|
| [`vue-tutorial/`](./vue-tutorial/) | Vue 3, Vue Router, Pinia | Primary tutorial: app structure, SFCs, reactivity, state, routing |
| [`react-tutorial/`](./react-tutorial/) | React 18, React Router, Zustand | Mirror demo: same routes, UI, and behaviour as the Vue app, for side-by-side comparison with the course’s React stack |

Conceptual explanations and React vs Vue comparisons are in the submitted video and slides (`vue-tutorial/slides/vue-vs-react.pptx`), not duplicated in the UIs.

## Prerequisites

- Node.js 18+ and npm (LTS recommended)
- Dev servers use fixed ports: Vue at `http://localhost:5173`, React at `http://localhost:5174` (see each app’s `vite.config.js`). If a port is already in use, free it or temporarily change the `server.port` value.

## How to run — Vue demo

```bash
cd vue-tutorial
npm install
npm run dev
```

Open `http://localhost:5173` (fixed in `vue-tutorial/vite.config.js`).

More detail: [`vue-tutorial/README.md`](./vue-tutorial/README.md).

## How to run — React mirror demo

```bash
cd react-tutorial
npm install
npm run dev
```

Open `http://localhost:5174` (fixed in `react-tutorial/vite.config.js`).

More detail: [`react-tutorial/README.md`](./react-tutorial/README.md).

## Repository layout (markers / peer reviewers)

- `vue-tutorial/src/` — entry (`main.js`), router, Pinia store, pages, `App.vue`
- `react-tutorial/src/` — entry (`main.jsx`), router, Zustand store, pages, CSS Modules
- Do not commit `node_modules/`, `dist/`, or local env files — each app has its own `.gitignore`; the repo root `.gitignore` reinforces this for a monorepo-style submission.

If anything fails to install or run, please check your Node version and share the first error block from the terminal.
