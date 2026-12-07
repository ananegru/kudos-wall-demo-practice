import { randomUUID } from 'node:crypto';

export function createStore() {
  const kudos = [];

  return {
    list() {
      return [...kudos];
    },
    add({ to, message }) {
      const item = { id: randomUUID(), to, message, createdAt: new Date().toISOString() };
      kudos.push(item);
      return item;
    },
  };
}
