// ---------- menu button (phones) ----------
const menuBtn = document.getElementById('menu-toggle');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', function () {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(function (a) {
  a.addEventListener('click', function () { nav.classList.remove('open'); });
});

// ---------- dark mode (saved in the browser) ----------
const themeBtn = document.getElementById('theme-toggle');
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeBtn.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
}
let theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
try { theme = localStorage.getItem('theme') || theme; } catch (e) {}
applyTheme(theme);
themeBtn.addEventListener('click', function () {
  theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  try { localStorage.setItem('theme', theme); } catch (e) {}
});

// ---------- switching between the pages ----------
// Each nav link points to a section. We show the page that holds that section.
const pages = document.querySelectorAll('.page');
const links = document.querySelectorAll('nav a[href^="#"]');

function showPage() {
  const hash = location.hash || '#home';
  const target = document.querySelector(hash);
  if (!target) return;
  const page = target.closest('.page');
  pages.forEach(function (p) { p.hidden = (p !== page); });
  links.forEach(function (l) {
    l.classList.toggle('active', l.getAttribute('href') === hash);
  });
  target.scrollIntoView();
}
window.addEventListener('hashchange', showPage);
showPage();

// ---------- filter buttons (events) ----------
function setupFilter(boxId, itemSelector) {
  const box = document.getElementById(boxId);
  const buttons = box.querySelectorAll('.chip');
  const items = document.querySelectorAll(itemSelector);
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      items.forEach(function (item) {
        item.hidden = !(btn.dataset.filter === 'all' || item.dataset.type === btn.dataset.filter);
      });
    });
  });
}
setupFilter('event-filters', '#events-list li');

// ---------- contact form check ----------
const form = document.getElementById('contact-form');
const rules = {
  name: function (v) { return v.trim().length >= 2 || 'Enter your full name.'; },
  email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email, like name@example.com.'; },
  message: function (v) { return v.trim().length >= 10 || 'Write at least 10 characters.'; }
};
form.addEventListener('submit', function (e) {
  e.preventDefault();
  let ok = true;
  for (const id in rules) {
    const input = document.getElementById(id);
    const result = rules[id](input.value);
    document.getElementById(id + '-error').textContent = result === true ? '' : result;
    input.classList.toggle('invalid', result !== true);
    if (result !== true) ok = false;
  }
  document.getElementById('form-status').textContent = ok ? 'Thank you. Your message was received.' : '';
  if (ok) form.reset();
});

// ---------- countdown to Sunday 9:00 AM ----------
function nextService() {
  const d = new Date();
  d.setHours(9, 0, 0, 0);
  d.setDate(d.getDate() + ((7 - d.getDay()) % 7));
  if (d < new Date()) d.setDate(d.getDate() + 7);
  return d;
}
function tick() {
  const s = Math.max(0, Math.floor((nextService() - new Date()) / 1000));
  document.getElementById('cd-d').textContent = Math.floor(s / 86400);
  document.getElementById('cd-h').textContent = Math.floor((s % 86400) / 3600);
  document.getElementById('cd-m').textContent = Math.floor((s % 3600) / 60);
  document.getElementById('cd-s').textContent = s % 60;
}
tick();
setInterval(tick, 1000);

// ---------- verse button ----------
const verses = [
  ['Let us not give up meeting together, but encourage one another.', 'Hebrews 10:25'],
  ['The Lord is my shepherd; I shall not want.', 'Psalm 23:1'],
  ['I can do all things through Christ who strengthens me.', 'Philippians 4:13'],
  ['Be strong and courageous. The Lord your God is with you.', 'Joshua 1:9'],
  ['Trust in the Lord with all your heart.', 'Proverbs 3:5']
];
let vi = 0;
const vText = document.getElementById('verse-text');
const vRef = document.getElementById('verse-ref');
document.getElementById('verse-btn').addEventListener('click', function () {
  vi = (vi + 1) % verses.length;
  vText.style.opacity = 0;
  setTimeout(function () {
    vText.textContent = verses[vi][0];
    vRef.textContent = verses[vi][1];
    vText.style.opacity = 1;
  }, 250);
});

// ---------- sections fade in while scrolling ----------
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('show'); io.unobserve(en.target); }
    });
  }, { threshold: 0.15 });
  reveals.forEach(function (el) { io.observe(el); });
} else {
  reveals.forEach(function (el) { el.classList.add('show'); });
}

// ---------- back to top button ----------
const toTop = document.getElementById('to-top');
window.addEventListener('scroll', function () {
  toTop.hidden = window.scrollY < 500;
});
toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
