const root = document.documentElement;
const siteHeader = document.querySelector('.header');
const theme = document.querySelector('.theme');
const email = document.querySelector('.email');
const menu = document.querySelector('.menu');
const links = [...document.querySelectorAll('nav a')];
const sections = links.map(link => document.querySelector(link.hash));
root.classList.add('js');
menu.hidden = theme.hidden = false;

function applyTheme() {
  const dark = root.dataset.theme === 'dark';
  theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  document.querySelector('meta[name=theme-color]').content =
    getComputedStyle(root).getPropertyValue('--paper').trim();
}
applyTheme();
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});

function setMenu(open) {
  siteHeader.classList.toggle('expanded', open);
  menu.setAttribute('aria-expanded', String(open));
  if (open) links[0].focus({preventScroll: true});
}
menu.addEventListener('click', () => setMenu(!siteHeader.classList.contains('expanded')));
document.addEventListener('click', e => {
  if (!email.contains(e.target)) email.open = false;
  if (!siteHeader.contains(e.target) || e.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && email.open) {
    email.open = false;
    email.querySelector('summary').focus();
  }
  if (e.key === 'Escape' && siteHeader.classList.contains('expanded')) {
    setMenu(false);
    menu.focus();
  }
});
email.addEventListener('focusout', e => {
  if (e.relatedTarget && !email.contains(e.relatedTarget)) email.open = false;
});
siteHeader.addEventListener('focusout', e => {
  if (e.relatedTarget && !siteHeader.contains(e.relatedTarget)) setMenu(false);
});
matchMedia('(max-width: 860px)').addEventListener('change', () => setMenu(false));

function trackSection() {
  siteHeader.classList.toggle('scrolled', scrollY > 8);
  const threshold = siteHeader.offsetHeight + Math.min(80, innerHeight * .12);
  let index = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= threshold) index = i;
  });
  if (innerHeight + scrollY >= root.scrollHeight - 2) {
    const target = links.findIndex(a => a.hash === location.hash);
    index = target >= index ? target : sections.length - 1;
  }
  links.forEach((link, i) => {
    if (i === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', trackSection, {passive: true});
window.addEventListener('hashchange', trackSection);
window.addEventListener('resize', trackSection);
trackSection();

/* Google Scholar citation counts, produced by .github/workflows/google_scholar_crawler.yaml
   and published on the `google-scholar-stats` branch. Fails silently if unavailable. */
(function () {
  const primary = "https://api.github.com/repos/jeffreychou777/jeffreychou777.github.io/contents/gs_data.json?ref=google-scholar-stats";
  const backup = "https://cdn.jsdelivr.net/gh/jeffreychou777/jeffreychou777.github.io@google-scholar-stats/gs_data.json";

  async function readStats(url, headers) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    try {
      const response = await fetch(url, { headers, signal: controller.signal, cache: "no-cache" });
      if (!response.ok) throw new Error("Citation data unavailable");
      const data = await response.json();
      if (!Number.isInteger(data.citedby) || !data.publications) throw new Error("Invalid citation data");
      return data;
    } finally {
      clearTimeout(timer);
    }
  }

  var norm = function (s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); };
  readStats(primary, { Accept: "application/vnd.github.raw+json" })
    .catch(() => readStats(backup))
    .then(function (d) {
    var total = document.getElementById("gs-total");
    if (total) { total.textContent = d.citedby + " citations"; total.hidden = false; }
    var byTitle = {};
    Object.keys(d.publications || {}).forEach(function (k) {
      var p = d.publications[k];
      var t = norm(p.bib && p.bib.title);
      if (t) byTitle[t] = p.num_citations || 0;
    });
    document.querySelectorAll("[data-scholar-title]").forEach(function (el) {
      var t = norm(el.getAttribute("data-scholar-title"));
      var n = byTitle[t];
      if (n === undefined) {
        Object.keys(byTitle).some(function (k) { if (k.indexOf(t) === 0 || t.indexOf(k) === 0) { n = byTitle[k]; return true; } });
      }
      if (n > 0) { el.textContent = "Cited by " + n; el.hidden = false; }
    });
  }).catch(function () {});
})();
