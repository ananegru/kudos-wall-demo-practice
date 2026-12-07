const wall = document.querySelector('#wall');
const form = document.querySelector('#kudos-form');
const formError = document.querySelector('#form-error');

function renderKudos(item) {
  const li = document.createElement('li');
  li.className = 'kudos';
  const to = document.createElement('div');
  to.className = 'to';
  to.textContent = `Kudos to ${item.to}`;
  const message = document.createElement('p');
  message.textContent = item.message;
  li.append(to, message);
  return li;
}

async function loadWall() {
  const res = await fetch('/api/kudos');
  const items = await res.json();
  wall.replaceChildren(...items.map(renderKudos));
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  formError.textContent = '';
  const data = Object.fromEntries(new FormData(form));
  const res = await fetch('/api/kudos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    formError.textContent = (await res.json()).error;
    return;
  }
  form.reset();
  await loadWall();
});

loadWall();
