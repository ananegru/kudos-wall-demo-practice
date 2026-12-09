# Scenario 9 intro slides

Three scene-setting slides for the Scenario 9 demo (the Kudos Wall live demo), built with React, Vite and the `@deckio/deck-engine`, using a GitHub dark theme.

| # | Slide | Purpose |
|---|---|---|
| 1 | Cover | Title, the "why" in one line, presenter |
| 2 | Why | Discovery assumptions, the AI slop risk, and the three controls: context in, monitor, deterministic gates out |
| 3 | What you will see | The chain from decision to merge, with the GitHub features behind each step |

## Run

```bash
cd slides/scenario-9-intro
npm install
npm run dev
```

Open the URL Vite prints. Use the arrow keys to move between slides and the fullscreen button for presenting. Add `?slide=2` to the URL to jump to a slide.

## Edit

All wording lives in [`src/data/content.js`](src/data/content.js). Change the assumptions, presenter or tech list there; the layout updates on its own.

## Build

```bash
npm run build
npm run preview
```
