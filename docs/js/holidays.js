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
      '<svg viewBox="0 0 84 66" width="84" height="66"><defs>' +
      '<linearGradient id="hr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ef3340"/><stop offset=".6" stop-color="#c8102e"/><stop offset="1" stop-color="#8e0c1c"/></linearGradient>' +
      '<radialGradient id="fw" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dcdfe3"/></radialGradient></defs>' +
      '<path d="M8 48 C10 28 24 10 46 7 C62 5 73 13 72 30 C66 23 57 21 51 27 C46 33 46 41 49 48 Z" fill="url(#hr)"/>' +
      '<path d="M20 40 C24 26 34 16 46 12" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="3" stroke-linecap="round"/>' +
      '<g fill="url(#fw)"><rect x="2" y="42" width="54" height="15" rx="7.5"/>' +
      '<circle cx="8" cy="44" r="5"/><circle cx="17" cy="42.5" r="5"/><circle cx="27" cy="42" r="5"/><circle cx="37" cy="42.5" r="5"/><circle cx="47" cy="43" r="5"/>' +
      '<circle cx="8" cy="55" r="5"/><circle cx="18" cy="56.5" r="5"/><circle cx="29" cy="57" r="5"/><circle cx="40" cy="56.5" r="5"/><circle cx="50" cy="55" r="5"/>' +
      '<circle cx="73" cy="32" r="8"/><circle cx="68" cy="29" r="5"/><circle cx="77" cy="28" r="5"/><circle cx="75" cy="37" r="5"/></g></svg>'));
    document.body.appendChild(el('deco-holly',
      '<svg viewBox="0 0 110 90" width="110" height="90"><defs>' +
      '<linearGradient id="lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3aa15f"/><stop offset="1" stop-color="#14532d"/></linearGradient>' +
      '<radialGradient id="bry" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#ff5a5f"/><stop offset=".55" stop-color="#d7181f"/><stop offset="1" stop-color="#8e0c1c"/></radialGradient></defs>' +
      '<g transform="translate(56 38)">' +
      '<g transform="rotate(-150) scale(1.7)"><path d="M0 0 C6 -4 10 -10 12 -18 C15 -15 19 -15 22 -17 C21 -12 23 -8 27 -6 C23 -3 22 1 23 5 C19 3 15 4 12 7 C11 2 7 -1 0 0 Z" fill="url(#lf)"/><path d="M1 0 C8 -3 15 -6 24 -6" stroke="#0f3f22" stroke-width=".8" fill="none" opacity=".7"/></g>' +
      '<g transform="rotate(-20) scale(1.7)"><path d="M0 0 C6 -4 10 -10 12 -18 C15 -15 19 -15 22 -17 C21 -12 23 -8 27 -6 C23 -3 22 1 23 5 C19 3 15 4 12 7 C11 2 7 -1 0 0 Z" fill="url(#lf)"/><path d="M1 0 C8 -3 15 -6 24 -6" stroke="#0f3f22" stroke-width=".8" fill="none" opacity=".7"/></g>' +
      '<g transform="rotate(85) scale(1.5)"><path d="M0 0 C6 -4 10 -10 12 -18 C15 -15 19 -15 22 -17 C21 -12 23 -8 27 -6 C23 -3 22 1 23 5 C19 3 15 4 12 7 C11 2 7 -1 0 0 Z" fill="url(#lf)"/><path d="M1 0 C8 -3 15 -6 24 -6" stroke="#0f3f22" stroke-width=".8" fill="none" opacity=".7"/></g>' +
      '<circle cx="-7" cy="3" r="7" fill="url(#bry)"/><circle cx="6" cy="5" r="7" fill="url(#bry)"/><circle cx="0" cy="-6" r="7" fill="url(#bry)"/>' +
      '</g></svg>'));
  } else if (brand && ev.icon) {
    const b = el('deco-badge', ''); b.textContent = ev.icon; brand.appendChild(b);
  }
})();
