// The chosen format goes into the email before it opens.
for (const box of document.querySelectorAll('[data-pick]')) {
  const send = box.querySelector('[data-send]');
  const update = () => {
    const picked = box.querySelector('input[name="format"]:checked');
    if (picked) send.href = box.dataset.mailto + encodeURIComponent(box.dataset.mail.replace('%FORMAT%', () => picked.value));
  };
  box.addEventListener('change', update);
  update(); // the browser may bring a choice back when returning to the page
}
