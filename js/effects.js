// Follow existing links only. The command prompt never evaluates user text.
const command = document.querySelector('#command');
const input = command.querySelector('input');
const feedback = document.querySelector('#feedback');
const help = document.querySelector('#help');
const extra = document.querySelector('#allCommands');
command.hidden = help.hidden = false;
help.addEventListener('click', () => {
  extra.hidden = !extra.hidden;
  help.setAttribute('aria-expanded', String(!extra.hidden));
  feedback.textContent = '';
});
command.addEventListener('submit', event => {
  event.preventDefault();
  const name = input.value.trim().toLowerCase().replace(/^\//, '');
  if (name === 'help') {
    if (extra.hidden) help.click();
    extra.querySelector('a').focus();
    return;
  }
  const link = [...document.querySelectorAll('.commands a')].find(a => a.textContent === '/' + name);
  if (link) link.click();
  else feedback.textContent = 'Unknown command. Try /projects or select /help for more destinations.';
});
input.addEventListener('input', () => { feedback.textContent = ''; });

const canvas = document.querySelector('.rain');
const ctx = canvas.getContext('2d');
const typed = document.querySelector('#typed');
const title = typed.textContent;
const stableTitle = document.createElement('span');
stableTitle.className = 'sr';
stableTitle.textContent = title;
typed.setAttribute('aria-hidden', 'true');
typed.after(stableTitle);
const pause = document.querySelector('.motion');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let paused = false;
let visible = false;
let drops = [];
let timer;
let position = 0;
const lines = ['Ghost', 'Cybersecurity · Digital Forensics', title];
let line = 0;
function resizeRain() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
  drops = Array.from({length: Math.ceil(canvas.width / 34)}, () => Math.random() * canvas.height);
  ctx.font = '12px monospace';
}
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--accent');
  drops.forEach((y, column) => {
    for (let i = 0; i < 13; i++) {
      ctx.globalAlpha = (13 - i) * .019;
      ctx.fillText('01AB10F0'[Math.floor(y / 48 + i + column) % 8], column * 34, y - i * 16);
    }
    drops[column] = y > canvas.height + 208 ? 0 : y + 2 + column % 4;
  });
  if (line < lines.length) {
    position += 2;
    typed.textContent = lines[line].slice(0, position);
    if (position >= lines[line].length + 10) { line++; position = 0; }
  }
}
function syncMotion() {
  clearInterval(timer);
  pause.hidden = reduced.matches;
  if (reduced.matches || paused) {
    typed.textContent = title;
    line = lines.length;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  } else if (visible && !document.hidden) timer = setInterval(draw, 85);
}
pause.addEventListener('click', () => {
  paused = !paused;
  pause.classList.toggle('paused', paused);
  pause.title = paused ? 'Resume animation' : 'Pause animation';
  pause.setAttribute('aria-label', pause.title);
  syncMotion();
});
resizeRain();
addEventListener('resize', resizeRain);
reduced.addEventListener('change', syncMotion);
document.addEventListener('visibilitychange', syncMotion);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  syncMotion();
}).observe(canvas);
