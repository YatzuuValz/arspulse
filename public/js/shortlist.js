// Writes the ticked formats into the enquiry email. The link works without this script.
for (const form of document.querySelectorAll('[data-shortlist]')) {
  const send = form.querySelector('[data-send]');
  const template = form.querySelector('template').content.textContent;

  const update = () => {
    const picked = [...form.querySelectorAll('input[name="format"]:checked')].map((i) => `- ${i.value}`);
    const body = template.replace('%FORMATS%', picked.length ? picked.join('\n') : form.dataset.empty);
    send.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(form.dataset.subject)}&body=${encodeURIComponent(body)}`;
  };

  form.addEventListener('change', update);
  update(); // the browser may restore ticked boxes on reload or back without a change event
}
