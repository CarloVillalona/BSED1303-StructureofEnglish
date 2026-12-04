// Mobile menu
const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', e => { if (e.target.tagName === 'A') { nav.classList.remove('open'); menu.setAttribute('aria-expanded', false); } });

// Module filter by term
document.querySelectorAll('.filters button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filters button').forEach(b => b.classList.toggle('on', b === btn));
    const f = btn.dataset.f;
    document.querySelectorAll('.module').forEach(m => { m.hidden = f !== 'all' && m.dataset.term !== f; });
  });
});

// Open a module card when linked from the schedule
function openFromHash() {
  const el = location.hash && document.querySelector(location.hash + '.module');
  if (el) { el.hidden = false; el.querySelector('details').open = true; }
}
window.addEventListener('hashchange', openFromHash);
openFromHash();

// Highlight current section in the nav
const links = [...nav.querySelectorAll('a')];
const obs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
links.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s) obs.observe(s); });

// Open the right term panel when a module's "Readings" link (or a #r-wN hash) is used
(function () {
  function openFor(hash) {
    if (!/^#r-w\d+$/.test(hash)) return;
    var el = document.querySelector(hash);
    if (!el) return;
    var d = el.closest('details');
    if (d) d.open = true;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#r-w"]');
    if (!a) return;
    e.preventDefault();
    history.pushState(null, '', a.getAttribute('href'));
    openFor(a.getAttribute('href'));
  });
  window.addEventListener('hashchange', function () { openFor(location.hash); });
  if (location.hash) openFor(location.hash);
})();
