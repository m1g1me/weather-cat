const destination = document.querySelector('[data-swipe-link]');
const direction = destination.dataset.swipeLink === 'next' ? -1 : 1;
let start;

document.addEventListener('touchstart', event => {
  start = undefined;
  if (event.touches.length !== 1 ||
      event.target.closest('.table-scroll, a, button:not(.pet-window), select, input, dialog, [contenteditable]')) return;

  const touch = event.touches[0];
  // Leave screen-edge gestures to the browser.
  if (touch.clientX < 24 || touch.clientX > window.innerWidth - 24) return;
  start = { x: touch.clientX, y: touch.clientY, id: touch.identifier };
}, { passive: true });

document.addEventListener('touchcancel', () => { start = undefined; }, { passive: true });

document.addEventListener('touchend', event => {
  const origin = start;
  start = undefined;
  if (!origin || event.touches.length) return;

  const touch = [...event.changedTouches].find(touch => touch.identifier === origin.id);
  if (!touch) return;
  const dx = touch.clientX - origin.x;
  const dy = touch.clientY - origin.y;
  if (dx * direction >= 65 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
    window.location.assign(destination.href);
  }
}, { passive: true });
