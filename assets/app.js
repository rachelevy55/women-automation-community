(function () {
  "use strict";
  const C = COMMUNITY;
  const MONTHS = ["ינואר","פברואר","מרץ","אפריל","מאי","יוני","יולי","אוגוסט","ספטמבר","אוקטובר","נובמבר","דצמבר"];
  const DOW = ["א׳","ב׳","ג׳","ד׳","ה׳","ו׳","ש׳"];
  const $ = (id) => document.getElementById(id);
  const pad = (n) => String(n).padStart(2, "0");
  const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // שעון ההדגמה: מתחיל ב-30.11 10:00 ומתקדם בזמן אמת
  const offset = new Date(C.demoNow).getTime() - Date.now();
  const now = () => new Date(Date.now() + offset);
  const today = now();

  /* ---------- טיזר וספירה לאחור ---------- */
  const next = C.events.find((e) => e.id === C.nextMeetingId);
  const target = new Date(`${next.date}T${next.time}:00`);
  const [, nm, nd] = next.date.split("-");
  $("next-title").textContent = `${next.title} · ${Number(nd)}.${Number(nm)} בשעה ${next.time}`;
  const dayIndex = Math.floor(today.getTime() / 86400000);
  $("daily-tip").textContent = C.tips[dayIndex % C.tips.length];

  function tick() {
    let ms = Math.max(0, target - now());
    const s = Math.floor(ms / 1000);
    $("cd-days").textContent = Math.floor(s / 86400);
    $("cd-hours").textContent = pad(Math.floor((s % 86400) / 3600));
    $("cd-mins").textContent = pad(Math.floor((s % 3600) / 60));
    $("cd-secs").textContent = pad(s % 60);
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- לוח אירועים ---------- */
  let viewYear = today.getFullYear();
  let viewMonth = today.getMonth();
  let selected = ymd(today);
  const byDate = {};
  C.events.forEach((e) => (byDate[e.date] = byDate[e.date] || []).push(e));

  function renderCalendar() {
    $("month-label").textContent = `${MONTHS[viewMonth]} ${viewYear}`;
    const cal = $("calendar");
    let html = DOW.map((d) => `<div class="dow">${d}</div>`).join("");
    const first = new Date(viewYear, viewMonth, 1).getDay();
    const days = new Date(viewYear, viewMonth + 1, 0).getDate();
    for (let i = 0; i < first; i++) html += `<div class="day empty"></div>`;
    for (let d = 1; d <= days; d++) {
      const key = `${viewYear}-${pad(viewMonth + 1)}-${pad(d)}`;
      const evs = byDate[key] || [];
      const cls = ["day", key === ymd(today) ? "today" : "", key === selected ? "selected" : ""].join(" ");
      html += `<button class="${cls}" data-date="${key}" aria-label="${d} ב${MONTHS[viewMonth]}, ${evs.length} אירועים">
        <span class="num">${d}</span>${evs.map((e) => `<span class="ev">${e.time} ${esc(e.title)}</span>`).join("")}</button>`;
    }
    cal.innerHTML = html;
    renderDay();
  }

  function renderDay() {
    const box = $("day-events");
    const evs = byDate[selected] || [];
    const [, m, d] = selected.split("-");
    const head = `<strong>${Number(d)} ב${MONTHS[Number(m) - 1]}</strong>`;
    box.innerHTML = evs.length
      ? head + evs.map((e) => `<div class="event"><span class="time">${e.time}</span><div><h3>${esc(e.title)}</h3><p>${esc(e.place)}</p></div></div>`).join("")
      : head + `<p class="muted">אין אירועים ביום הזה.</p>`;
  }

  $("calendar").addEventListener("click", (ev) => {
    const btn = ev.target.closest("button.day");
    if (!btn) return;
    selected = btn.dataset.date;
    renderCalendar();
  });
  $("prev-month").addEventListener("click", () => { viewMonth--; if (viewMonth < 0) { viewMonth = 11; viewYear--; } renderCalendar(); });
  $("next-month").addEventListener("click", () => { viewMonth++; if (viewMonth > 11) { viewMonth = 0; viewYear++; } renderCalendar(); });
  renderCalendar();

  /* ---------- ספריית חברות ---------- */
  let activeField = "all";
  const chips = [["all", "הכל"], ...Object.entries(C.fields).map(([k, f]) => [k, f.label])];
  $("field-chips").innerHTML = chips
    .map(([k, l]) => `<button class="chip" data-field="${k}" aria-pressed="${k === activeField}">${l}</button>`).join("");

  const icon = (path) => `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#FFD400" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;

  function renderMembers() {
    const q = $("search").value.trim().toLowerCase();
    const list = C.members.filter((m) => {
      if (activeField !== "all" && m.field !== activeField) return false;
      if (!q) return true;
      return [m.name, m.city, C.fields[m.field].label, ...m.skills].join(" ").toLowerCase().includes(q);
    });
    $("members").innerHTML = list.map((m) => {
      const f = C.fields[m.field];
      return `<article class="member"><div class="icon">${icon(f.icon)}</div>
        <h3>${esc(m.name)}</h3><span class="field">${f.label}</span><span class="city">${esc(m.city)}</span>
        <div class="tags">${m.skills.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}</div></article>`;
    }).join("");
    $("no-results").hidden = list.length > 0;
    $("member-count").textContent = `${list.length} מתוך ${C.members.length} חברות`;
  }

  $("field-chips").addEventListener("click", (ev) => {
    const b = ev.target.closest(".chip");
    if (!b) return;
    activeField = b.dataset.field;
    document.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c.dataset.field === activeField));
    renderMembers();
  });
  $("search").addEventListener("input", renderMembers);
  renderMembers();
})();
