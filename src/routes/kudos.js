import { Router } from 'express';
import { notifyKudos } from '../notify.js';
import { values } from '../values.js';

const MAX_MESSAGE = 280;

export function kudosRouter(store) {
  const router = Router();

  router.get('/', (_req, res) => {
    res.json(store.list());
  });

  router.post('/', async (req, res) => {
    const to = typeof req.body?.to === 'string' ? req.body.to.trim() : '';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    if (!to) return res.status(400).json({ error: 'Say who the Kudos is for.' });
    if (!message) return res.status(400).json({ error: 'Write a message.' });
    if (message.length > MAX_MESSAGE) {
      return res.status(400).json({ error: `Keep the message under ${MAX_MESSAGE} characters.` });
    }
    if (!values.includes(req.body?.value)) {
      return res.status(400).json({ error: 'Choose a valid Value.' });
    }

    const item = store.add({ to, message, value: req.body.value });
    await notifyKudos(item);
    res.status(201).json(item);
  });

  return router;
}
