/* Helpers shared by index.html and admin.html */
const $ = id => document.getElementById(id);
const money = n => '฿' + Number(n).toLocaleString('th-TH');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

/* Picture of a menu item: assets/dishes/<art>.svg (or <art> itself when it names a file such as "mango.jpg"),
   and its emoji on an empty plate when there is no such picture. */
const emojiPlate = emoji => `<svg class="dish" viewBox="0 0 200 200" aria-hidden="true"><image href="assets/dishes/plate.svg" width="200" height="200"/><text x="100" y="106" font-size="84" text-anchor="middle" dominant-baseline="central">${esc(emoji || '🍽')}</text></svg>`;
const dishHtml = item => item.art
  ? `<img class="dish" src="assets/dishes/${encodeURIComponent(item.art.includes('.') ? item.art : item.art + '.svg')}" data-emoji="${esc(item.emoji || '')}" alt="" draggable="false">`
  : emojiPlate(item.emoji);
document.addEventListener('error', event => {
  if (event.target.matches?.('img.dish')) event.target.outerHTML = emojiPlate(event.target.dataset.emoji);
}, true);

let toastTimer;
function toast(text, isError = false) {
  const el = $('toast');
  el.textContent = text;
  el.classList.toggle('error', isError);
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

function countTo(el, value, format = money) {   // a number that rolls to its new value
  const from = Number(el.dataset.v || 0);
  el.dataset.v = value;
  if (from === value || calm()) { el.textContent = format(value); return; }
  const start = performance.now();
  (function step(now) {
    if (Number(el.dataset.v) !== value) return;            // superseded by a newer update
    const t = Math.max(0, Math.min(1, (now - start) / 420));
    el.textContent = format(Math.round(from + (value - from) * (1 - Math.pow(1 - t, 3))));
    if (t < 1) requestAnimationFrame(step);
  })(start);
}

function movePill(tab) {   // the coloured pill slides under the chosen tab and takes its tone
  const pill = $('tabPill'), first = !pill.style.width;
  if (first) pill.style.transition = 'none';                // the first time there is nowhere to slide from
  pill.className = 'tab-pill ' + [...tab.classList].find(name => name.startsWith('t-'));
  pill.style.transform = `translateX(${tab.offsetLeft}px)`; pill.style.width = tab.offsetWidth + 'px';
  if (first) { void pill.offsetWidth; pill.style.transition = ''; }
}

/* tell the coloured ground under the pointer where to light up its gold */
addEventListener('pointermove', event => {
  const ground = event.target.closest?.('.lai');
  if (!ground || event.pointerType === 'touch') return;
  const box = ground.getBoundingClientRect();
  ground.style.setProperty('--mx', (event.clientX - box.left).toFixed(0) + 'px');
  ground.style.setProperty('--my', (event.clientY - box.top).toFixed(0) + 'px');
}, {passive: true});
