// Älska Älvdalen — liten interaktion. Inget ramverk behövs.

// Mobilmeny: öppna/stäng, lås sidscroll, stäng med Escape/länk/bredare skärm.
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    nav.setAttribute('data-open', String(open));
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Stäng meny' : 'Öppna meny');
    document.documentElement.classList.toggle('nav-open', open);
    toggle.querySelector('.nav-toggle__text').textContent = open ? 'Stäng' : 'Meny';
  };

  toggle.addEventListener('click', () => setOpen(nav.getAttribute('data-open') !== 'true'));
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.getAttribute('data-open') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 66rem)').addEventListener('change', (e) => {
    if (e.matches) setOpen(false);
  });
});

// Kontaktformulär — statisk sajt utan backend, så vi bygger en mailto:-länk
// av det ifyllda och öppnar den i besökarens e-postklient istället.
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const CONTACT_EMAIL = 'hannah@risander.se';

  // Förvälj ämne från länk, t.ex. kontakt.html?amne=medlemskap
  const topic = new URLSearchParams(window.location.search).get('amne');
  if (topic && form.topic) {
    const match = Array.from(form.topic.options).find((o) => o.dataset.key === topic);
    if (match) form.topic.value = match.value;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const topicLabel = form.topic ? form.topic.value : '';

    const subject = topicLabel
      ? `${topicLabel} — från ${name} via alskaalvdalen.com`
      : `Meddelande från ${name} via alskaalvdalen.com`;
    const body = `${message}\n\n—\n${name}\n${email}`;

    window.location.href =
      `mailto:${CONTACT_EMAIL}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;
  });
});

// Toppraden: genomskinlig överst på startsidan, vit när man skrollar.
(() => {
  const update = () => document.documentElement.classList.toggle('is-scrolled', window.scrollY > 12);
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

// Utfällbara rader: alltid öppna på dator, hopfällda på mobil. En länk som
// #tips-02 öppnar rätt rad.
(() => {
  const folds = document.querySelectorAll('.fold');
  if (!folds.length) return;
  const wide = window.matchMedia('(min-width: 60rem)');
  const openTarget = () => {
    const el = location.hash && document.getElementById(location.hash.slice(1));
    if (el && el.matches('.fold')) { el.open = true; el.scrollIntoView(); }
  };
  const sync = () => folds.forEach((f) => {
    f.open = wide.matches;
    const s = f.querySelector('summary');
    if (wide.matches) s.tabIndex = -1; else s.removeAttribute('tabindex');
  });
  folds.forEach((f) => f.querySelector('summary').addEventListener('click', (e) => { if (wide.matches) e.preventDefault(); }));
  wide.addEventListener('change', sync);
  window.addEventListener('hashchange', openTarget);
  sync();
  openTarget();
})();

// Årtal i sidfoten
document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});

// Älvdalsbingo – kryssade rutor sparas bara i besökarens egen webbläsare.
document.addEventListener('DOMContentLoaded', () => {
  const squares = Array.from(document.querySelectorAll('.bingo__grid button'));
  if (!squares.length) return;
  const status = document.getElementById('bingo-status');
  const reset = document.getElementById('bingo-reset');
  const KEY = 'alvdalsbingo-vinter-2026';

  let done = [];
  try { done = JSON.parse(localStorage.getItem(KEY)) || []; } catch { done = []; }

  const render = () => {
    squares.forEach((sq, i) => sq.setAttribute('aria-pressed', String(done.includes(i))));
    reset.hidden = done.length === 0;
    if (done.length === 0) status.textContent = 'Tryck på en ruta när du har gjort den.';
    else if (done.length === squares.length) status.textContent = 'Bingo! Du har upptäckt hela Älvdalen.';
    else status.textContent = `${done.length} av ${squares.length} upptäckta`;
  };
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(done)); } catch { /* privat läge: fungerar ändå under besöket */ }
    render();
  };

  squares.forEach((sq, i) => sq.addEventListener('click', () => {
    done = done.includes(i) ? done.filter((n) => n !== i) : [...done, i];
    save();
  }));
  reset.addEventListener('click', () => { done = []; save(); squares[0].focus(); });
  render();
});
