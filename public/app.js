const wall = document.querySelector('#wall');
const form = document.querySelector('#kudos-form');
const formError = document.querySelector('#form-error');
const valuePicker = form.elements.value;
const submitButton = form.querySelector('button[type="submit"]');
const valueBadgeClasses = {
  Teamwork: 'value-badge-teamwork',
  'Customer first': 'value-badge-customer-first',
  Innovation: 'value-badge-innovation',
};

function renderKudos(item) {
  const li = document.createElement('li');
  li.className = 'kudos';
  const to = document.createElement('div');
  to.className = 'to';
  to.textContent = `Kudos to ${item.to}`;
  const message = document.createElement('p');
  message.textContent = item.message;
  li.append(to, message);
  if (item.value) {
    const badge = document.createElement('span');
    badge.className = `value-badge ${valueBadgeClasses[item.value] ?? ''}`;
    badge.textContent = item.value;
    li.append(badge);
  }
  return li;
}

async function loadValues() {
  try {
    const res = await fetch('/api/values');
    if (!res.ok) throw new Error('Could not load Values.');
    const values = await res.json();
    for (const value of values) {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = value;
      valuePicker.append(option);
    }
    valuePicker.disabled = false;
    submitButton.disabled = false;
  } catch {
    formError.textContent = 'Could not load Values. Please refresh the page.';
  }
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

loadValues();
loadWall();
