import express from 'express';
import { fileURLToPath } from 'node:url';
import { createStore } from './store.js';
import { kudosRouter } from './routes/kudos.js';
import { values } from './values.js';

const publicDir = fileURLToPath(new URL('../public', import.meta.url));

export function createApp({ store = createStore() } = {}) {
  const app = express();
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/values', (_req, res) => {
    res.json(values);
  });

  app.use('/api/kudos', kudosRouter(store));

  app.use(express.static(publicDir));
  return app;
}
