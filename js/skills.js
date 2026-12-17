// Mirror the six disclosure headings in a keyboard-accessible skill map.
const folds = Array.from(document.querySelectorAll('.fold'));
const map = document.createElement('div');
map.className = 'skill-map';
map.setAttribute('role', 'group');
map.setAttribute('aria-label', 'Choose a skill area');
const label = document.createElement('span');
map.append(label);

const buttons = folds.map((fold, index) => {
  const heading = fold.querySelector('summary');
  const button = document.createElement('button');
  button.title = heading.textContent;
  button.setAttribute('aria-label', heading.textContent);
  button.append(heading.querySelector('svg').cloneNode(true));
  button.style.setProperty('--angle', (index * 360 / folds.length) + 'deg');
  button.addEventListener('click', () => {
    folds.forEach(item => { item.open = item === fold; });
    if (matchMedia('(max-width: 43rem)').matches) {
      heading.focus({preventScroll: true});
      heading.scrollIntoView({block: 'center'});
    }
  });
  fold.addEventListener('toggle', () => update(fold));
  map.append(button);
  return button;
});
function update(changed) {
  const selected = changed?.open ? changed : folds.find(item => item.open);
  label.textContent = selected ? selected.querySelector('summary').textContent : 'Explore skills';
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(folds[i].open)));
}
update();
folds[0].closest('.split').firstElementChild.append(map);
