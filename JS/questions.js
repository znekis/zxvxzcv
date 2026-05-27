document.querySelectorAll('.faq-item').forEach((item) => {
  const btn = item.querySelector('.faq-trigger');
  const panel = item.querySelector('.faq-panel');
  const icon = item.querySelector('.faq-icon');
  if (!btn || !panel || !icon) return;

  btn.addEventListener('click', () => {
    const open = !item.classList.contains('is-open');
    item.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open);
    panel.hidden = !open;
    icon.textContent = open ? '−' : '+';
  });
});
