// The chosen format goes into the email before it opens. Computers get Gmail in a new tab;
// phones keep the mail link, because Gmail's compose page does not work there and the app does.
const phone = matchMedia('(hover: none) and (pointer: coarse)').matches;
for (const box of document.querySelectorAll('[data-pick]')) {
  const send = box.querySelector('[data-send]');
  const { gmail, mailto, mail, empty } = box.dataset;
  if (!phone) {
    send.target = '_blank';
    send.rel = 'noopener';
    send.querySelector('[data-newtab]').hidden = false;
  }
  const update = () => {
    const picked = box.querySelector('input[name="format"]:checked')?.value ?? empty;
    send.href = (phone ? mailto : gmail) + encodeURIComponent(mail.replace('%FORMAT%', () => picked));
  };
  box.addEventListener('change', update);
  update(); // the browser may bring a choice back when returning to the page
}
