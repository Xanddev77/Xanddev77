const root = document.documentElement;
const $ = (s) => document.querySelector(s);
root.classList.add('js');
$('#year').textContent = new Date().getFullYear();

// Menu mobile
const menu = $('.menu');
const nav = $('#nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Fechar menu' : 'Abrir menu';
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
});

// Inversão preto/branco (antes no clique do logo)
const theme = $('.theme');
function setTheme(light) {
  root.classList.toggle('claro', light);
  theme.setAttribute('aria-pressed', light);
  $('meta[name="theme-color"]').content = light ? '#ffffff' : '#080808';
}
try { setTheme(localStorage.getItem('tema') === 'claro'); } catch {}
theme.addEventListener('click', () => {
  const light = !root.classList.contains('claro');
  setTheme(light);
  try { localStorage.setItem('tema', light ? 'claro' : 'escuro'); } catch {}
});

// Indicador de seção atual
const links = [...nav.querySelectorAll('a')];
function markCurrent() {
  const max = root.scrollHeight - innerHeight;
  root.style.setProperty('--p', max > 0 ? scrollY / max : 0);
  let current = links[0];
  for (const a of links) {
    if ($(a.hash).getBoundingClientRect().top <= innerHeight * 0.4) current = a;
  }
  if (innerHeight + scrollY >= root.scrollHeight - 2) current = links.at(-1);
  links.forEach((a) => a === current ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'));
}
addEventListener('scroll', markCurrent, { passive: true });
markCurrent();

// Entrada dos projetos
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  }), { threshold: 0.1 });
  items.forEach((el) => observer.observe(el));
} else {
  items.forEach((el) => el.classList.add('visible'));
}

// Fecha o menu ao tocar fora, sair dele com Tab ou alargar a tela
const header = $('.top');
document.addEventListener('click', (e) => { if (!header.contains(e.target)) setMenu(false); });
header.addEventListener('focusout', (e) => { if (e.relatedTarget && !header.contains(e.relatedTarget)) setMenu(false); });
matchMedia('(min-width: 761px)').addEventListener('change', () => setMenu(false));
