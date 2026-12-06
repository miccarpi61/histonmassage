/* Histon Massage & Holistic Care: menu toggle and footer year */
{
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  if (btn && nav) {
    const close = () => { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) { close(); btn.focus(); }
    });
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) close(); });
  }
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
}
