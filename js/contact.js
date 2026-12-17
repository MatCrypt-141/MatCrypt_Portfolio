const form = document.querySelector('#contact');
const emailLink = document.querySelector('#direct-email');
const copy = document.querySelector('#copy');
const compose = document.querySelector('#compose');
const result = document.querySelector('#result');
const manual = document.querySelector('#manual');
copy.hidden = false;
compose.hidden = !emailLink;
form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('input', () => {
  result.textContent = '';
  manual.hidden = true;
});

function message() {
  const fields = new FormData(form);
  const body = fields.get('message') + '\n\n' + fields.get('sender') + '\n' + fields.get('email');
  return { subject: fields.get('subject'), body };
}
copy.addEventListener('click', async () => {
  if (!form.reportValidity()) return;
  const { subject, body } = message();
  const text = subject + '\n\n' + body;
  try {
    await navigator.clipboard.writeText(text);
    result.textContent = 'Copied. Paste it into your preferred messaging app.';
  } catch {
    manual.hidden = false;
    const area = manual.querySelector('textarea');
    area.value = text;
    area.select();
    result.textContent = 'Copy the selected text manually.';
  }
});
compose.addEventListener('click', () => {
  if (!emailLink || !form.reportValidity()) return;
  const { subject, body } = message();
  result.textContent = 'Send from your email app. If it doesn’t open, copy the message and use the email address on this page.';
  location.href = emailLink.href + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
});
