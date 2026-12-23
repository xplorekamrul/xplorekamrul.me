import { $, $$, finePointer } from '../core/env.js';

/* Case studies: pick a system from the tab list to read its full study
   in place; inside a study, pick an architecture part to read what it does. */
export function caseStudy() {
  const tabs = $$('.case__tab'), panels = $$('.case__panel');
  if (!tabs.length || !panels.length) return;

  const show = tab => {
    tabs.forEach(t => {
      const on = t === tab;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', String(on));
    });
    panels.forEach(panel => {
      const on = panel.id === `case-${tab.dataset.case}`;
      panel.classList.toggle('is-on', on);
      if (on) pickArch(panel);
    });
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(tab));
    tab.addEventListener('keydown', event => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const next = tabs[(i + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      show(next);
    });
  });

  function pickArch(panel) {
    const items = $$('.arch__item', panel), note = $('.arch__note', panel);
    if (!items.length || !note) return;
    const pick = item => {
      items.forEach(i => {
        const on = i === item;
        i.classList.toggle('is-on', on);
        $('button', i).setAttribute('aria-pressed', String(on));
      });
      note.textContent = $('dd', item).textContent;
    };
    items.forEach(item => {
      const button = $('button', item);
      if (button.dataset.bound) return;
      button.dataset.bound = '1';
      button.addEventListener('click', () => pick(item));
      if (finePointer) button.addEventListener('pointerenter', () => pick(item));
    });
    pick(items.find(i => i.classList.contains('is-on')) || items[0]);
  }

  show(tabs[0]);
}
