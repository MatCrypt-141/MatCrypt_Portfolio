// Each thumbnail links to its own full-sized image when dialogs are unavailable.
for (const gallery of document.querySelectorAll('.gallery')) {
  if (!window.HTMLDialogElement) continue;
  const images = [...gallery.querySelectorAll('a')];
  if (!images.length) continue;
  let index = 0;
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-label', 'Image viewer');
  const image = document.createElement('img');
  const caption = document.createElement('p');
  caption.setAttribute('aria-live', 'polite');
  const controls = document.createElement('div');
  controls.className = 'actions';
  function show(n) {
    index = (n + images.length) % images.length;
    image.src = images[index].href;
    image.alt = images[index].querySelector('img').alt;
    caption.textContent = (index + 1) + ' of ' + images.length + ' · ' + image.alt;
  }
  for (const label of ['Previous', 'Close', 'Next']) {
    if (images.length === 1 && label !== 'Close') continue;
    const button = document.createElement('button');
    button.textContent = label;
    button.className = 'btn outline';
    button.onclick = () => label === 'Close' ? dialog.close() : show(index + (label === 'Next' ? 1 : -1));
    controls.append(button);
  }
  dialog.append(controls, image, caption);
  document.body.append(dialog);
  images.forEach((link, i) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(i);
    dialog.showModal();
  }));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') show(index + 1);
    if (event.key === 'ArrowLeft') show(index - 1);
  });
}
