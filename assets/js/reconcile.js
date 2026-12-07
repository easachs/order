const form = document.querySelector('[data-reconcile]');
const status = document.querySelector('#reconcile-status');
const result = document.querySelector('#reconcile-result');
const answers = { routing: 'INDEX', suffix: '17', room: '12' };
const storageKey = 'order-91-r-slip';

function updateStatus(message, matched = false) {
  status.textContent = message;
  result.hidden = !matched;
}

function storeSlip() {
  try {
    const entries = Object.fromEntries(new FormData(form));
    sessionStorage.setItem(storageKey, JSON.stringify(entries));
  } catch {
    // The desk remains usable when browser storage is unavailable.
  }
}

try {
  const entries = JSON.parse(sessionStorage.getItem(storageKey));
  for (const name of Object.keys(answers)) {
    form.elements[name].value = entries?.[name] || '';
  }
} catch {
  // A new slip can be used even if the saved one cannot be read.
}

form.addEventListener('input', () => {
  updateStatus('');
  storeSlip();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(form);
  const matches = Object.entries(answers).filter(([name, answer]) =>
    fields.get(name).trim().toUpperCase() === answer
  ).length;

  if (matches === Object.keys(answers).length) {
    updateStatus('Accession 91-R has been reconciled.', true);
  } else {
    updateStatus(`${matches} of 3 entries match the register. Check the source records and try again.`);
  }
});

form.addEventListener('reset', () => {
  updateStatus('');
  try {
    sessionStorage.removeItem(storageKey);
  } catch {
    // The browser can still reset the form.
  }
});

form.hidden = false;
