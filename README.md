# Kudos Wall

A small web page where colleagues post a thank-you note to each other.

```bash
npm ci
npm start          # http://localhost:3000
npm run lint
npm test           # API tests
npm run test:e2e   # browser tests
```

Kudos are kept in memory, so they reset when the server restarts.

## Slides

The intro deck for the demo is a separate React and Vite app in [`slides/scenario-9-intro`](slides/scenario-9-intro/README.md). It has its own dependencies and does not change the Kudos Wall server.

```bash
cd slides/scenario-9-intro
npm ci
npm run dev        # dev server, Vite prints the URL
npm run build      # production build in dist/
npm run preview    # serve the build
```

Planning lives in GitHub Issues (see `AGENTS.md`). Rules for coding agents are in `.github/copilot-instructions.md`.
