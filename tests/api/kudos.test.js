import { test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../../src/app.js';

test('POST /api/kudos adds Kudos to the Wall', async () => {
  const app = createApp();
  const created = await request(app).post('/api/kudos').send({ to: 'Sam', message: 'Thanks!' });
  assert.equal(created.status, 201);

  const wall = await request(app).get('/api/kudos');
  assert.equal(wall.body.length, 1);
  assert.equal(wall.body[0].to, 'Sam');
});

test('POST /api/kudos rejects a missing name or message', async () => {
  const app = createApp();
  assert.equal((await request(app).post('/api/kudos').send({ message: 'Hi' })).status, 400);
  assert.equal((await request(app).post('/api/kudos').send({ to: 'Sam' })).status, 400);
});

test('POST /api/kudos rejects a message over 280 characters', async () => {
  const res = await request(createApp()).post('/api/kudos').send({ to: 'Sam', message: 'x'.repeat(281) });
  assert.equal(res.status, 400);
});
