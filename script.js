const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');
const closeMenu = () => { menu.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); toggle.setAttribute('aria-label','Open navigation'); };
toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
const dialog = document.getElementById('screenshotDialog');
const projectScreens = {
  supportdesk: { title: 'SupportDesk 2.0 — Employee dashboard', src: './assets/supportdesk.jpeg', cls: 'support-shot', alt:'SupportDesk employee dashboard' },
  recipehub: { title: 'RecipeHub — Home page', src: './assets/recipehub.png', cls: 'recipe-shot', alt:'RecipeHub home page' }
};
document.querySelectorAll('[data-show]').forEach(btn => btn.addEventListener('click', () => {
  const shot = projectScreens[btn.dataset.show];
  if (!shot) return;
  document.getElementById('dialogTitle').textContent = shot.title;
  const frame = document.createElement('span'); frame.className = 'screenshot ' + shot.cls;
  const img = document.createElement('img'); img.src = shot.src; img.alt = shot.alt; frame.append(img);
  document.getElementById('dialogImage').replaceChildren(frame);
  dialog.showModal();
}));
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); } });
const copy = document.getElementById('copyEmail');
const status = document.getElementById('copyStatus');
copy.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText('prakashkhant1923@gmail.com'); status.textContent = 'Email copied.'; }
  catch { status.textContent = 'Select and copy the email address above.'; }
});
