const share = document.querySelector('.share');
const address = location.href;
const encoded = encodeURIComponent(address);
share.querySelector('[data-share=linkedin]').href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encoded;
share.querySelector('[data-share=whatsapp]').href = 'https://wa.me/?text=' + encoded;
share.querySelector('[data-share=facebook]').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encoded;
share.querySelector('.actions').hidden = false;
share.querySelector('button').addEventListener('click', async () => {
  const status = share.querySelector('[role=status]');
  try {
    await navigator.clipboard.writeText(address);
    status.textContent = 'Link copied.';
  } catch {
    const field = share.querySelector('input');
    field.hidden = false;
    field.value = address;
    field.select();
    status.textContent = 'Copy the selected address manually.';
  }
});
