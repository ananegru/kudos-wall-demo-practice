# Copilot instructions: Kudos Wall

Kudos Wall is a small web page where colleagues post a thank-you note (Kudos) to each other.

## Stack

- Node.js 22.13 or later, ES modules (`"type": "module"`).
- Express 5. `src/app.js` exports `createApp()`; `src/server.js` only starts it.
- Storage: the in-memory store in `src/store.js`. Do not add a database.
- Frontend: plain HTML, CSS and JavaScript in `public/`. No build step, no frameworks.

## Commands

| Task | Command |
|---|---|
| Install | `npm ci` |
| Run locally | `npm start` (http://localhost:3000) |
| Lint | `npm run lint` |
| API tests | `npm test` (node:test + supertest) |
| End-to-end tests | `npm run test:e2e` (Playwright, Chromium) |

Before you open or update a pull request, run `npm run lint` and `npm test`. Run `npm run test:e2e` if you changed `public/`.

## Working on an issue

- Touch only the files the issue names. Keep the change small.
- Write one test per acceptance criterion, then stop. Do not add anything listed as out of scope.
- The issue's "Done when" line is the finish line.

## Conventions

- Use the words in `GLOSSARY.md` (Kudos, Wall) in code and UI.
- Read the ADRs in `docs/adr/` before you change how Kudos work.
- API routes live under `/api` and return JSON with clear error messages.

## Secrets and safety

- Read secrets only from environment variables, such as `SLACK_WEBHOOK_URL`. List new ones in `.env.example` with an empty value.
- Never commit tokens, webhook URLs or `.env` files. Push protection will block them.
- Do not collect emails or other personal data.
