// Filter the existing directory or cards. Content stays readable without JavaScript.
const tools = document.querySelector('.tools');
const items = [...document.querySelector('[data-list]').children];
const query = tools.querySelector('input');
const category = tools.querySelector('select');
const result = tools.querySelector('output');
function filter() {
  const words = query.value.trim().toLowerCase().split(/\s+/);
  let count = 0;
  for (const item of items) {
    const text = (item.dataset.category + ' ' + item.textContent).toLowerCase();
    const match = !category.value || category.value === item.dataset.category;
    item.hidden = !match || !words.every(word => text.includes(word));
    if (!item.hidden) count++;
  }
  result.textContent = count ? count + ' of ' + items.length : 'No matches. Try a different term or reset the filters.';
}
tools.hidden = false;
query.addEventListener('input', filter);
category.addEventListener('change', filter);
tools.querySelector('button').addEventListener('click', () => {
  query.value = category.value = '';
  filter();
  query.focus();
});
addEventListener('pageshow', filter);
