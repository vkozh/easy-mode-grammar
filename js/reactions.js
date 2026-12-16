// Pencil reactions next to messages; scroll new messages into view.
{
  // pick a reaction pose whenever a message turns "ok"
  let n = 0;
  const watch = (el) =>
    new MutationObserver(() => {
      if (el.classList.contains('ok') && !el.dataset.was) {
        el.dataset.p = String(n++ % 2);
        el.dataset.was = 1;
      }
      if (!el.classList.contains('ok')) delete el.dataset.was;
    }).observe(el, { attributes: true, attributeFilter: ['class'] });
  ['msg', 'msgB', 'msgC', 'msgD'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.dataset.p = '0';
      watch(el);
      // bring a new message into view if it is off screen
      let t = 0;
      new MutationObserver(() => {
        if (!el.textContent.trim()) return;
        clearTimeout(t);
        t = setTimeout(() => {
          const r = el.getBoundingClientRect();
          if (r.height && (r.bottom > innerHeight - 8 || r.top < 0))
            el.scrollIntoView({
              behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
              block: 'nearest',
            });
        }, 60);
      }).observe(el, {
        childList: true,
        characterData: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class'],
      });
    }
  });
}
