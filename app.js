const promo = document.querySelector('.promo');
const pause = document.querySelector('#promo-toggle');
pause.addEventListener('click', () => {
  const paused = promo.dataset.paused !== 'true';
  promo.dataset.paused = String(paused);
  pause.setAttribute('aria-label', paused ? 'Resume promotion' : 'Pause promotion');
  pause.querySelector('.pause-label').textContent = paused ? 'Play' : 'Pause';
  pause.firstElementChild.textContent = paused ? '▷' : 'Ⅱ';
});

const dialog = document.querySelector('dialog');
const form = document.querySelector('#booking-form');
const result = document.querySelector('#booking-result');
const service = document.querySelector('#service');
const day = document.querySelector('#day');
let opener;
document.querySelectorAll('[data-book]').forEach(button => {
  button.addEventListener('click', () => {
    opener = button;
    form.hidden = false;
    result.hidden = true;
    if (button.dataset.service) service.value = button.dataset.service;
    dialog.showModal();
  });
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
document.querySelector('#done-request').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => opener?.focus());
form.addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#request-summary').textContent = `${service.value} · Preferred day: ${day.value}`;
  form.hidden = true;
  result.hidden = false;
  document.querySelector('#edit-request').focus();
});
document.querySelector('#edit-request').addEventListener('click', () => {
  result.hidden = true;
  form.hidden = false;
  service.focus();
});
