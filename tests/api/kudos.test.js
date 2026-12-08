import { test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { createStore } from '../../src/store.js';

test('GET /api/values lists the company Values', async () => {
  const res = await request(createApp()).get('/api/values');
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, ['Teamwork', 'Customer first', 'Innovation']);
});

test('POST /api/kudos adds Kudos to the Wall', async () => {
  const app = createApp();
  const created = await request(app).post('/api/kudos').send({ to: 'Sam', message: 'Thanks!', value: 'Teamwork' });
  assert.equal(created.status, 201);
  assert.equal(created.body.value, 'Teamwork');

  const wall = await request(app).get('/api/kudos');
  assert.equal(wall.body.length, 1);
  assert.equal(wall.body[0].to, 'Sam');
  assert.equal(wall.body[0].value, 'Teamwork');
});

test('POST /api/kudos rejects a missing or unknown Value', async () => {
  const app = createApp();
  for (const value of [undefined, 'Unknown']) {
    const res = await request(app).post('/api/kudos').send({ to: 'Sam', message: 'Thanks!', value });
    assert.equal(res.status, 400);
    assert.match(res.body.error, /value/i);
  }
});

test('GET /api/kudos returns older Kudos without a Value', async () => {
  const store = createStore();
  store.add({ to: 'Sam', message: 'Thanks!' });
  const wall = await request(createApp({ store })).get('/api/kudos');
  assert.equal(wall.status, 200);
  assert.equal(wall.body.length, 1);
  assert.equal(wall.body[0].to, 'Sam');
  assert.equal(wall.body[0].value, undefined);
});

test('POST /api/kudos rejects a missing name or message', async () => {
  const app = createApp();
  assert.equal((await request(app).post('/api/kudos').send({ message: 'Hi', value: 'Teamwork' })).status, 400);
  assert.equal((await request(app).post('/api/kudos').send({ to: 'Sam', value: 'Teamwork' })).status, 400);
});

test('POST /api/kudos rejects a message over 280 characters', async () => {
  const res = await request(createApp()).post('/api/kudos').send({ to: 'Sam', message: 'x'.repeat(281), value: 'Teamwork' });
  assert.equal(res.status, 400);
});
