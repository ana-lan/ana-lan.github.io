// Small interactions: resume menu, copy buttons, skills, education.

// Resume menu
const toggle = document.querySelector<HTMLButtonElement>('[data-resume-toggle]');
const menu = document.querySelector<HTMLElement>('[data-resume-menu]');
if (toggle && menu) {
  const setOpen = (open: boolean) => { menu.hidden = !open; toggle.setAttribute('aria-expanded', String(open)); };
  toggle.addEventListener('click', (e) => { e.stopPropagation(); setOpen(Boolean(menu.hidden)); });
  document.addEventListener('click', (e) => { if (!menu.contains(e.target as Node)) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
}

// Copy buttons: data-copy="text"
document.querySelectorAll<HTMLElement>('[data-copy]').forEach((btn) => {
  const state = btn.querySelector('.copy-state');
  const original = state?.textContent ?? '';
  btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(btn.dataset.copy!); } catch { return; }
    btn.classList.add('copied');
    if (state) state.textContent = btn.dataset.copiedLabel ?? 'copied ✓';
    setTimeout(() => { btn.classList.remove('copied'); if (state) state.textContent = original; }, 1600);
  });
});

// Skills: show where a skill was used
const whereBox = document.querySelector<HTMLElement>('[data-skill-where]');
document.querySelectorAll<HTMLButtonElement>('[data-skill]').forEach((btn) => {
  const show = () => {
    document.querySelectorAll('[data-skill]').forEach((b) => b.classList.toggle('is-active', b === btn));
    if (!whereBox) return;
    whereBox.querySelector('.name')!.textContent = btn.dataset.skill!;
    const where = btn.dataset.where ?? '';
    whereBox.querySelector('.where')!.textContent = where ? ` · ${where}` : '';
  };
  btn.addEventListener('click', show);
  btn.addEventListener('mouseenter', show);
});

// Education: pick a degree, the other one greys out
document.querySelectorAll<HTMLElement>('[data-edu]').forEach((el) => {
  el.addEventListener('click', () => {
    const i = el.dataset.edu;
    document.querySelectorAll<HTMLElement>('[data-edu]').forEach((o) => o.classList.toggle('is-active', o.dataset.edu === i));
  });
});
