// Subtle seasonal decorations. Each entry turns on automatically between its dates
// (visitor's local date) — no publishing needed.
// Dates: fixed start/end "MM-DD", or a rule like {nth: 4, weekday: 4, month: 11} (4th Thursday of Nov)
// or {last: 1, month: 5} (last Monday of May), with "before"/"after" days around it.
// decor: 'santa' = Santa hat on the logo + holly sprig in the top-right corner.
//        'badge' = small icon tucked on the corner of the logo (icon: emoji). label = hover text.
(function () {
  const EVENTS = [
    { id: 'holidays', start: '12-01', end: '12-31', decor: 'santa', label: 'Happy Holidays from Interlake Construction!' },
    { id: 'newyear', start: '01-01', end: '01-07', decor: 'badge', icon: '🎉', label: 'Happy New Year from Interlake Construction!' },
    { id: 'memorial', date: { last: 1, month: 5 }, before: 4, after: 0, decor: 'badge', icon: '🇺🇸', label: 'Honoring those who served this Memorial Day.' },
    { id: 'july4', start: '07-01', end: '07-04', decor: 'badge', icon: '🇺🇸', label: 'Happy Independence Day!' },
    { id: 'labor', date: { nth: 1, weekday: 1, month: 9 }, before: 4, after: 0, decor: 'badge', icon: '🛠️', label: 'Happy Labor Day!' },
    { id: 'veterans', start: '11-08', end: '11-11', decor: 'badge', icon: '🇺🇸', label: 'Thank you to all who have served. Happy Veterans Day.' },
    { id: 'thanksgiving', date: { nth: 4, weekday: 4, month: 11 }, before: 6, after: 1, decor: 'badge', icon: '🍂', label: 'Happy Thanksgiving from Interlake Construction!' },
  ];

  const now = new Date(), y = now.getFullYear();
  const today = new Date(y, now.getMonth(), now.getDate());
  const md = (s) => { const [m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const rule = (r) => {
    if (r.last) { const d = new Date(y, r.month, 0); while (d.getDay() !== r.last) d.setDate(d.getDate() - 1); return d; }
    const d = new Date(y, r.month - 1, 1); while (d.getDay() !== r.weekday) d.setDate(d.getDate() + 1);
    d.setDate(d.getDate() + 7 * (r.nth - 1)); return d;
  };
  const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const ev = EVENTS.find((e) => {
    let s, en;
    if (e.date) { const d = rule(e.date); s = add(d, -(e.before || 0)); en = add(d, e.after || 0); }
    else { s = md(e.start); en = md(e.end); }
    return today >= s && today <= en;
  });
  if (!ev) return;

  const brand = document.querySelector('.site-header .brand');
  const el = (cls, html) => { const d = document.createElement('span'); d.className = cls; d.setAttribute('aria-hidden', 'true'); d.innerHTML = html; return d; };
  if (brand && ev.label) brand.title = ev.label;

  if (ev.decor === 'santa') {
    if (brand) brand.appendChild(el('deco-hat',
      '<svg viewBox="0 0 64 52" width="64" height="52"><path d="M8 40 C14 18 30 4 48 6 C56 7 60 14 58 22 C54 16 46 14 40 18 C34 24 32 32 34 40 Z" fill="#c8102e"/>' +
      '<path d="M40 18 C46 14 54 16 58 22" fill="none" stroke="#9e0b22" stroke-width="2" opacity=".5"/>' +
      '<rect x="3" y="36" width="36" height="11" rx="5.5" fill="#fff" stroke="#e4e4e4"/>' +
      '<circle cx="57" cy="24" r="6" fill="#fff" stroke="#e4e4e4"/></svg>'));
    document.body.appendChild(el('deco-holly',
      '<svg viewBox="0 0 100 80" width="100" height="80">' +
      '<g transform="translate(52 34)">' +
      '<path d="M0 0 C6 -4 10 -10 12 -18 C15 -15 19 -15 22 -17 C21 -12 23 -8 27 -6 C23 -3 22 1 23 5 C19 3 15 4 12 7 C11 2 7 -1 0 0 Z" fill="#1f6b3a" transform="rotate(-150) scale(1.5)"/>' +
      '<path d="M0 0 C6 -4 10 -10 12 -18 C15 -15 19 -15 22 -17 C21 -12 23 -8 27 -6 C23 -3 22 1 23 5 C19 3 15 4 12 7 C11 2 7 -1 0 0 Z" fill="#2e8b4e" transform="rotate(-20) scale(1.5)"/>' +
      '<path d="M0 0 C6 -4 10 -10 12 -18 C15 -15 19 -15 22 -17 C21 -12 23 -8 27 -6 C23 -3 22 1 23 5 C19 3 15 4 12 7 C11 2 7 -1 0 0 Z" fill="#24733f" transform="rotate(85) scale(1.35)"/>' +
      '<path d="M0 0 L-30 -16 M0 0 L36 -14 M0 0 L4 34" stroke="#174f2b" stroke-width="1.2" opacity=".6" transform="scale(.9)"/>' +
      '<circle cx="-6" cy="3" r="6" fill="#c8102e"/><circle cx="5" cy="5" r="6" fill="#d7181f"/><circle cx="0" cy="-5" r="6" fill="#b01218"/>' +
      '<circle cx="-8" cy="1" r="1.8" fill="#fff" opacity=".7"/><circle cx="3" cy="3" r="1.8" fill="#fff" opacity=".7"/><circle cx="-2" cy="-7" r="1.8" fill="#fff" opacity=".7"/>' +
      '</g></svg>'));
  } else if (brand && ev.icon) {
    const b = el('deco-badge', ''); b.textContent = ev.icon; brand.appendChild(b);
  }
})();
