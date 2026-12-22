// The name under the pointer (or focus) shows its picture; the last one stays when the pointer leaves.
for (const list of document.querySelectorAll('[data-names]')) {
  const show = (e) => {
    const item = e.target.closest('li');
    if (!item || item.classList.contains('is-on')) return;
    list.querySelector('.is-on')?.classList.remove('is-on');
    item.classList.add('is-on');
  };
  list.addEventListener('pointerover', show);
  list.addEventListener('focusin', show);
}
