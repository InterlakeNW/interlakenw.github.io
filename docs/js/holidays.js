// Holiday & event banner. Shows automatically between each entry's start and end dates
// (visitor's local date). theme: festive (green) | patriotic (navy) | autumn (rust); icon: emoji. To change wording or add an event, edit the list below.
// Dates: fixed "MM-DD", or a rule like {nth: 4, weekday: 4, month: 11} (4th Thursday of Nov)
// or {last: 1, month: 5} (last Monday of May). "before"/"after" = days shown around the date.
(function () {
  const EVENTS = [
    { id: 'holidays', start: '12-01', end: '12-31', theme: 'festive', icon: '\u2744\ufe0f',
      text: 'Happy holidays from all of us at Interlake Construction! Planning a project for the new year? We’re booking now.' },
    { id: 'newyear', start: '01-01', end: '01-07', theme: 'festive', icon: '\ud83c\udf89',
      text: 'Happy New Year from Interlake Construction! Start your 2026 project with a free estimate.' },
    { id: 'memorial', date: { last: 1, month: 5 }, before: 4, after: 0, theme: 'patriotic', icon: '\ud83c\uddfa\ud83c\uddf8',
      text: 'This Memorial Day, we honor those who gave their lives in service to our country.' },
    { id: 'july4', start: '07-01', end: '07-04', theme: 'patriotic', icon: '\ud83c\udf86',
      text: 'Happy Independence Day from the Interlake Construction team!' },
    { id: 'labor', date: { nth: 1, weekday: 1, month: 9 }, before: 4, after: 0, theme: 'patriotic', icon: '\ud83d\udee0\ufe0f',
      text: 'Happy Labor Day! Thank you to the hardworking crews and trades who build our communities.' },
    { id: 'veterans', start: '11-08', end: '11-11', theme: 'patriotic', icon: '\ud83c\uddfa\ud83c\uddf8',
      text: 'Thank you to all who have served. Happy Veterans Day from Interlake Construction.' },
    { id: 'thanksgiving', date: { nth: 4, weekday: 4, month: 11 }, before: 6, after: 1, theme: 'autumn', icon: '\ud83c\udf42',
      text: 'Happy Thanksgiving! We’re grateful for our clients, crews, and community.' },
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
  const key = 'hb-closed-' + ev.id + '-' + y;
  try { if (sessionStorage.getItem(key)) return; } catch (_) {}

  const bar = document.createElement('div');
  bar.className = 'holiday-bar holiday-bar--' + (ev.theme || 'festive');
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Announcement');
  bar.innerHTML = '<div class="container"><span class="hb-icon" aria-hidden="true"></span><span class="hb-text"></span><span class="hb-icon" aria-hidden="true"></span><button type="button" aria-label="Close announcement">×</button></div>';
  bar.querySelector('.hb-text').textContent = ev.text.replace('2026', String(y));
  bar.querySelectorAll('.hb-icon').forEach((i) => { i.textContent = ev.icon || ''; });
  bar.querySelector('button').addEventListener('click', () => {
    bar.remove(); try { sessionStorage.setItem(key, '1'); } catch (_) {}
  });
  const top = document.querySelector('.topbar');
  if (top) top.parentNode.insertBefore(bar, top); else document.body.prepend(bar);
})();
