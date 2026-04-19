# vue-tutorial

Vue 3 + Vite + Vue Router + Pinia. Part of the COMPSCI 732 tech demo submitted together with [`../react-tutorial`](../react-tutorial/) — see the [repository root README](../README.md) for how both folders fit together.

Concepts and Vue vs React comparisons are in the submitted video and slides, not in the UI.

Prerequisites: Node.js 18+ and npm.

## Run

From the repository root:

```bash
cd vue-tutorial
npm install
npm run dev
```

Open `http://localhost:5173` (fixed in `vite.config.js`; React demo uses port 5174).

## Layout

| Path | Role |
|------|------|
| `src/main.js` | App entry |
| `src/App.vue` | Shell + nav |
| `src/router/index.js` | Routes |
| `src/stores/shopping.js` | Pinia store |
| `src/pages/HomePage.vue` | `/` |
| `src/pages/SfcPage.vue` | `/sfc` |
| `src/pages/ComputedPage.vue` | `/reactivity` |
| `src/pages/PiniaPage.vue` | `/pinia` |

Do not commit `node_modules/` or `dist/` (see `.gitignore`).
