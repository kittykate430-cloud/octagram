(function(){
  'use strict';

  /* =====================
     CSS Styles (Combined View)
     ===================== */
  const styles = `
    html, body {
      height: auto;
      min-height: 100%;
      margin: 0;
      padding: 0;
      overflow-y: auto;
    }

    :root {
      --sidebar-width: 260px;
      --brand-green: #024F17;
      --sidebar-dark: #013814;
      --accent-red: #024F17;
      --muted: #6b7280;
      --panel-alpha: 0.94;
    }
    * { box-sizing: border-box; }

    body {
      font-family: Georgia, serif;
      background-image: url("GIST.png");
      background-size: cover;
      background-position: center;
      background-attachment: fixed;
      color: #1f2937;
    }

    .topbar {
      position: fixed;
      left: 0;
      right: 0;
      top: 0;
      height: 56px;
      background: var(--brand-green);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding: 0 18px;
      z-index: 60;
      box-shadow: 0 1px 0 rgba(0,0,0,0.12);
    }
    .topbar .user-info {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 600;
      font-size: 14px;
      text-transform: uppercase;
      letter-spacing: .3px;
    }
    .topbar .user-name { color: #fff; white-space: nowrap; max-width: 360px; overflow: hidden; text-overflow: ellipsis; }

    .lock-wrap { position: relative; display: inline-block; }
    .topbar .lock {
      width: 36px; height: 36px; border-radius: 6px;
      background: rgba(255,255,255,0.95);
      display: inline-flex; align-items:center; justify-content:center;
      color: var(--brand-green); font-weight:700;
      box-shadow: 0 1px 2px rgba(0,0,0,0.15);
      cursor: pointer;
    }
    .logout-btn {
      position: absolute;
      top: calc(100% + 8px);
      right: 0;
      padding: 8px 10px;
      border-radius: 6px;
      background: #fff;
      color: #024F17;
      border: 1px solid rgba(0,0,0,0.06);
      box-shadow: 0 6px 12px rgba(0,0,0,0.12);
      font-weight:700;
      cursor: pointer;
      white-space: nowrap;
      opacity: 0;
      pointer-events: none;
      transform: translateY(-6px);
      transition: opacity .12s ease, transform .12s ease;
      z-index: 200;
    }
    .lock-wrap:hover .logout-btn,
    .lock-wrap:focus-within .logout-btn {
      opacity: 1;
      pointer-events: auto;
      transform: translateY(0);
    }

    .app { display:flex; align-items:flex-start; min-height:100vh; padding-top:56px; }

    .sidebar {
      width:var(--sidebar-width);
      background: rgba(0,0,0,0.45);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      border-right: 1px solid rgba(255,255,255,0.06);
      color:#fff;
      padding:18px;
      display:flex;
      flex-direction:column;
      gap:12px;
      align-self:stretch;
    }

    .brand { text-align:center; }
    .brand h1 { margin:4px 0; font-size:18px; line-height:1; }
    .brand p { margin:0; font-size:12px; opacity:0.95; }

    .logo-wrap {
      margin:12px auto;
      width:170px; height:170px;
      background: rgba(255,255,255,0.92);
      border-radius:50%; padding:10px;
      display:flex; align-items:center; justify-content:center; overflow:hidden;
      box-shadow:0 3px 8px rgba(0,0,0,0.12);
      position:relative;
    }
    .logo-wrap img { max-width:100%; max-height:100%; display:block; border-radius:50%; }
    .logo-placeholder { color:var(--brand-green); font-weight:700; font-size:14px; text-align:center; padding:8px; }

    nav.menu { margin-top:6px; border-top:1px solid rgba(255,255,255,0.06); padding-top:12px; flex:1; overflow:auto; }
    nav .item { display:block; padding:12px 10px; color:rgba(255,255,255,0.95); text-decoration:none; border-radius:6px; margin:6px 4px; }
    nav .item:hover { background:rgba(255,255,255,0.03); }
    nav .item.active { background:var(--accent-red); color:#fff; box-shadow: inset 0 -3px rgba(0,0,0,0.08); }

    main.content { flex:1; padding: 84px 28px 28px 28px; min-height: calc(100vh - 56px); overflow:auto; }
    .container-combined { max-width:1400px; margin:0 auto; }

    .combined-layout { display:flex; gap:24px; align-items:flex-start; }
    .combined-left { flex:1; min-width:0; }
    .combined-right { flex:1; min-width:0; }

    .panel { background: rgba(255,255,255,var(--panel-alpha)); border-radius:8px; box-shadow:0 6px 16px rgba(31,41,55,0.06); padding:18px; margin-bottom:18px; }
    h2 { margin:0 0 12px 0; color:#111827; text-align:left; }
    .meta { display:flex; gap:12px; flex-wrap:wrap; justify-content:flex-start; margin-bottom:12px; }
    .meta .item { background:#f8fafc; padding:10px 14px; border-radius:8px; font-size:14px; color:#111827; min-width:140px; text-align:center; }

    table { width:100%; border-collapse:collapse; margin-top:8px; table-layout: fixed; }
    thead { background:var(--brand-green); color:#fff; }
    th, td { padding:10px 12px; border-bottom:1px solid #eef2f7; text-align:left; font-size:14px; vertical-align:middle; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    th { font-weight:700; }
    td.right { text-align:right; }

    .stats { display:flex; gap:18px; justify-content:flex-end; align-items:center; margin-top:8px; }
    .stat { background:#f8fafc; padding:8px 12px; border-radius:8px; font-size:14px; color:#111827; min-width:140px; text-align:center; }

    .calendar-wrapper { background: rgba(255,255,255,var(--panel-alpha)); border-radius:8px; padding:12px; box-shadow:0 10px 30px rgba(7,35,120,0.06); border:1px solid #e6edf4; }
    .month-title { text-align:center; font-weight:700; color:#0b3b78; margin-bottom:6px; }

    .cal-nav { display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; font-weight:700; color:#0b3b78; }
    .nav-arrow { cursor:pointer; padding:6px 8px; border-radius:6px; border:1px solid transparent; background:transparent; }
    .nav-arrow:hover { background:#f3f6fb; border-color:#e6eef6; }

    .cal-table { width:100%; border-collapse:collapse; table-layout:fixed; }
    .cal-table thead th { background:var(--brand-green); color:#fff; padding:8px; font-weight:700; text-align:center; font-size:14px; }
    .cal-table td { height:56px; text-align:center; padding:6px; vertical-align:middle; font-size:14px; color:#213; }
    .cal-table td.inactive { color:#bfc6cf; opacity:0.95; }
    .cal-table td.selected { background:#0f4a8a; color:#fff; border-radius:6px; box-shadow:0 6px 18px rgba(7,35,120,0.12); }

    .events-card { background: rgba(255,255,255,var(--panel-alpha)); border-radius:8px; padding:12px; border:1px solid #e6eef4; box-shadow:0 8px 18px rgba(7,35,120,0.06); margin-top:18px; }
    .events-list { list-style:none; margin:0; padding:0; min-height:60px; }
    .events-list li{ padding:10px; border-bottom:1px solid #eef3f7; display:flex; gap:10px; align-items:flex-start; }
    .events-list .dot{ width:10px; height:10px; border-radius:50%; background:var(--brand-green); margin-top:6px; }
    .no-announcement{ color:var(--muted); padding:12px 6px; }

    .section-title { font-weight:700; color:#0b3b78; margin-bottom:12px; font-size:15px; }

    @media (max-width:1200px) {
      .combined-layout { flex-direction:column; }
      .sidebar { display:none; }
      main.content { padding: 90px 14px 14px 14px; }
    }
  `;

  /* =====================
     Utilities
     ===================== */
  const qs = s => document.querySelector(s);
  const qsa = s => Array.from(document.querySelectorAll(s));

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"]/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;'
    }[c]));
  }

  function percentToGradePoint(p) {
    if (p >= 98) return '1.00';
    if (p >= 95) return '1.25';
    if (p >= 92) return '1.50';
    if (p >= 89) return '1.75';
    if (p >= 86) return '2.00';
    if (p >= 83) return '2.25';
    if (p >= 80) return '2.50';
    if (p >= 77) return '2.75';
    if (p >= 75) return '3.00';
    return '5.00';
  }

  function formatAverageDisplay(percent) {
    if (percent === null || percent === undefined || percent === '') return '—';
    const p = parseFloat(percent);
    if (isNaN(p)) return '—';
    const gp = percentToGradePoint(p);
    return `${gp} (${Math.round(p)})`;
  }

  function injectStyles() {
    const styleEl = document.createElement('style');
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);
  }

  /* =====================
     Sample Data
     ===================== */
  const sampleRows = [
    { code: 'OLSTEMGP23LAB', title: 'GENERAL PHYSICS 2 (LABORATORY)', prof: 'CALDOZA, RYAN POTOT', units: 2.35, section: 'LFCOSH233M006', avgPercent: 98, status: 'Completed' },
    { code: 'OLSTEMOJT', title: 'WORK IMMERSION', prof: 'CALDOZA, RYAN POTOT', units: 4.70, section: 'LFCOSH233M006', avgPercent: 91, status: 'Completed' },
    { code: 'OLHRES23', title: 'RESEARCH PROJECT', prof: 'TABANGCURA, KRISTI MARIE', units: 4.70, section: 'LFCOSH233M006', avgPercent: 85, status: 'Completed' }
  ];

  /* =====================
     DOM Creation
     ===================== */
  function createDOM() {
    // Topbar
    const topbar = document.createElement('div');
    topbar.className = 'topbar';

    const userInfo = document.createElement('div');
    userInfo.className = 'user-info';

    const userName = document.createElement('div');
    userName.className = 'user-name';
    userName.id = 'topbar-user';
    userName.textContent = 'AUSTRIA, MARTIN JOE MARABE';

    const lockWrap = document.createElement('div');
    lockWrap.className = 'lock-wrap';

    const lock = document.createElement('div');
    lock.id = 'topbar-lock';
    lock.className = 'lock';
    lock.textContent = '🔒';

    const logoutBtn = document.createElement('button');
    logoutBtn.id = 'logout-btn';
    logoutBtn.className = 'logout-btn';
    logoutBtn.textContent = 'Log out';

    lockWrap.appendChild(lock);
    lockWrap.appendChild(logoutBtn);
    userInfo.appendChild(userName);
    userInfo.appendChild(lockWrap);
    topbar.appendChild(userInfo);
    document.body.appendChild(topbar);

    // App
    const app = document.createElement('div');
    app.className = 'app';

    // Sidebar
    const sidebar = document.createElement('aside');
    sidebar.className = 'sidebar';

    const brand = document.createElement('div');
    brand.className = 'brand';
    const brandH1 = document.createElement('h1');
    brandH1.textContent = 'GIST + Academic';
    const brandP = document.createElement('p');
    brandP.textContent = 'GIST School Management System';
    brand.appendChild(brandH1);
    brand.appendChild(brandP);

    const logoWrap = document.createElement('div');
    logoWrap.id = 'logoWrap';
    logoWrap.className = 'logo-wrap';
    const logoImg = document.createElement('img');
    logoImg.id = 'logoImg';
    logoImg.alt = 'logo';
    logoImg.style.display = 'none';
    const logoPlaceholder = document.createElement('div');
    logoPlaceholder.id = 'logoPlaceholder';
    logoPlaceholder.className = 'logo-placeholder';
    logoPlaceholder.textContent = 'GIST Logo';
    logoWrap.appendChild(logoImg);
    logoWrap.appendChild(logoPlaceholder);

    const nav = document.createElement('nav');
    nav.className = 'menu';

    const gradesLink = document.createElement('a');
    gradesLink.className = 'item active';
    gradesLink.href = '#';
    gradesLink.textContent = 'Combined View';

    const calendarLink = document.createElement('a');
    calendarLink.className = 'item';
    calendarLink.href = 'calendar-js.html';
    calendarLink.textContent = 'Calendar Only';

    nav.appendChild(gradesLink);
    nav.appendChild(calendarLink);

    sidebar.appendChild(brand);
    sidebar.appendChild(logoWrap);
    sidebar.appendChild(nav);

    app.appendChild(sidebar);

    // Main content
    const main = document.createElement('main');
    main.className = 'content';

    const container = document.createElement('div');
    container.className = 'container-combined';

    const layout = document.createElement('div');
    layout.className = 'combined-layout';

    // Left side: Student Grades
    const left = document.createElement('div');
    left.className = 'combined-left';

    const leftTitle = document.createElement('div');
    leftTitle.className = 'section-title';
    leftTitle.textContent = 'Your Grades';
    left.appendChild(leftTitle);

    const panelsData = [
      {
        id: 'A',
        title: '2nd Year - 1st Semester',
        subtitle: 'Prelim',
        schoolYear: '2025-2026',
        course: 'ITS - Academic Track',
        yearLevel: 'COLLEGE',
        rows: [sampleRows[0]]
      }
    ];

    panelsData.forEach(panelData => {
      const panel = document.createElement('div');
      panel.className = 'panel';

      const h2 = document.createElement('h2');
      h2.textContent = panelData.title;

      const meta = document.createElement('div');
      meta.className = 'meta';

      const metaItems = [
        { label: 'School Year', value: panelData.schoolYear },
        { label: 'Term', value: panelData.term },
        { label: 'Course', value: panelData.course }
      ];

      metaItems.forEach(item => {
        const metaItem = document.createElement('div');
        metaItem.className = 'item';
        metaItem.innerHTML = `<strong>${escapeHtml(item.label)}</strong><div class="small">${escapeHtml(item.value)}</div>`;
        meta.appendChild(metaItem);
      });

      const table = document.createElement('table');
      table.className = 'grades-table';

      const thead = document.createElement('thead');
      const headerRow = document.createElement('tr');
      const headers = ['#', 'Subject Code', 'Subject Title', 'Units', 'Average'];
      headers.forEach(header => {
        const th = document.createElement('th');
        th.textContent = header;
        if (header === 'Units' || header === 'Average') th.className = 'right';
        headerRow.appendChild(th);
      });
      thead.appendChild(headerRow);
      table.appendChild(thead);

      const tbody = document.createElement('tbody');
      panelData.rows.forEach((row, idx) => {
        const tr = document.createElement('tr');
        const avgDisplay = formatAverageDisplay(row.avgPercent);
        tr.innerHTML = `
          <td>${idx + 1}</td>
          <td>${escapeHtml(row.code)}</td>
          <td>${escapeHtml(row.title)}</td>
          <td class="right">${row.units.toFixed(2)}</td>
          <td class="right">${escapeHtml(avgDisplay)}</td>
        `;
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);

      const stats = document.createElement('div');
      stats.className = 'stats';
      const stat = document.createElement('div');
      stat.className = 'stat';
      stat.innerHTML = `<strong>Weighted Avg</strong><div class="small">${formatAverageDisplay(sampleRows[0].avgPercent)}</div>`;
      stats.appendChild(stat);

      panel.appendChild(h2);
      panel.appendChild(meta);
      panel.appendChild(table);
      panel.appendChild(stats);
      left.appendChild(panel);
    });

    // Right side: Calendar
    const right = document.createElement('div');
    right.className = 'combined-right';

    const rightTitle = document.createElement('div');
    rightTitle.className = 'section-title';
    rightTitle.textContent = 'Calendar';
    right.appendChild(rightTitle);

    const calendarWrapper = document.createElement('div');
    calendarWrapper.className = 'calendar-wrapper';

    const monthTitle = document.createElement('div');
    monthTitle.id = 'monthTitle';
    monthTitle.className = 'month-title';
    monthTitle.textContent = 'January 2026';
    calendarWrapper.appendChild(monthTitle);

    const calNav = document.createElement('div');
    calNav.className = 'cal-nav';
    const prevBtn = document.createElement('button');
    prevBtn.id = 'prevMonth';
    prevBtn.className = 'nav-arrow';
    prevBtn.textContent = '«';
    const navSpacer = document.createElement('div');
    const nextBtn = document.createElement('button');
    nextBtn.id = 'nextMonth';
    nextBtn.className = 'nav-arrow';
    nextBtn.textContent = '»';
    calNav.appendChild(prevBtn);
    calNav.appendChild(navSpacer);
    calNav.appendChild(nextBtn);
    calendarWrapper.appendChild(calNav);

    const table = document.createElement('table');
    table.id = 'calTable';
    table.className = 'cal-table';
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    ['Su','Mo','Tu','We','Th','Fr','Sa'].forEach(day => {
      const th = document.createElement('th');
      th.textContent = day;
      headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    tbody.id = 'calBody';
    table.appendChild(tbody);
    calendarWrapper.appendChild(table);

    const eventsCard = document.createElement('div');
    eventsCard.className = 'events-card';
    const eventsTitle = document.createElement('h4');
    eventsTitle.style.margin = '0 0 8px 0';
    eventsTitle.textContent = 'Events';
    const eventsList = document.createElement('ul');
    eventsList.id = 'eventsList';
    eventsList.className = 'events-list';
    const noEventLi = document.createElement('li');
    noEventLi.className = 'no-announcement';
    noEventLi.textContent = 'No announcement.';
    eventsList.appendChild(noEventLi);
    eventsCard.appendChild(eventsTitle);
    eventsCard.appendChild(eventsList);
    calendarWrapper.appendChild(eventsCard);

    right.appendChild(calendarWrapper);

    layout.appendChild(left);
    layout.appendChild(right);

    container.appendChild(layout);
    main.appendChild(container);
    app.appendChild(main);
    document.body.appendChild(app);
  }

  /* =====================
     Calendar Logic
     ===================== */
  function initializeCalendar() {
    const monthTitle = qs('#monthTitle');
    const calBody = qs('#calBody');
    const prevBtn = qs('#prevMonth');
    const nextBtn = qs('#nextMonth');
    const eventsList = qs('#eventsList');

    const EVENTS = {};

    let viewYear = 2026;
    let viewMonth = 0;
    let selected = { year: 2026, month: 0, day: 1 };

    function pad(n){ return n < 10 ? '0' + n : n; }
    function makeKey(y,m,d){ return `${y}-${pad(m+1)}-${pad(d)}`; }

    function renderEvents(y,m,d){
      const k = makeKey(y,m,d);
      eventsList.innerHTML = '';
      const evs = EVENTS[k];
      if (!evs || evs.length === 0){
        const li = document.createElement('li');
        li.className = 'no-announcement';
        li.textContent = 'No announcement.';
        eventsList.appendChild(li);
        return;
      }
      evs.forEach(ev => {
        const li = document.createElement('li');
        const dot = document.createElement('span');
        dot.className = 'dot';
        const wrap = document.createElement('div');
        const t = document.createElement('div');
        t.textContent = ev.title;
        t.style.fontWeight = '700';
        wrap.appendChild(t);
        li.appendChild(dot);
        li.appendChild(wrap);
        eventsList.appendChild(li);
      });
    }

    function renderCalendar(y,m){
      monthTitle.textContent = new Date(y,m,1).toLocaleString(undefined,{ month:'long', year:'numeric' });
      calBody.innerHTML = '';

      const first = new Date(y,m,1);
      const start = first.getDay();
      const daysInMonth = new Date(y,m+1,0).getDate();

      let dayIndex = 1 - start;
      for (let row=0; row<6; row++){
        const tr = document.createElement('tr');
        for (let col=0; col<7; col++, dayIndex++){
          const td = document.createElement('td');
          const dateObj = new Date(y,m,dayIndex);
          const inMonth = dateObj.getMonth() === m;
          td.textContent = dateObj.getDate();

          if (!inMonth){
            td.classList.add('inactive');
          } else {
            if (dateObj.getFullYear() === selected.year && dateObj.getMonth() === selected.month && dateObj.getDate() === selected.day){
              td.classList.add('selected');
            }
            td.style.cursor = 'pointer';
            td.addEventListener('click', ()=> {
              selected = { year: dateObj.getFullYear(), month: dateObj.getMonth(), day: dateObj.getDate() };
              renderCalendar(viewYear, viewMonth);
              renderEvents(selected.year, selected.month, selected.day);
            });
          }
          tr.appendChild(td);
        }
        calBody.appendChild(tr);
      }

      if (selected.year === y && selected.month === m){
        renderEvents(selected.year, selected.month, selected.day);
      } else {
        renderEvents(y,m,1);
      }
    }

    prevBtn.addEventListener('click', ()=> {
      viewMonth--;
      if (viewMonth < 0){ viewMonth = 11; viewYear--; }
      renderCalendar(viewYear, viewMonth);
    });

    nextBtn.addEventListener('click', ()=> {
      viewMonth++;
      if (viewMonth > 11){ viewMonth = 0; viewYear++; }
      renderCalendar(viewYear, viewMonth);
    });

    renderCalendar(viewYear, viewMonth);
  }

  /* =====================
     Logout
     ===================== */
  function initializeLogout() {
    const logoutBtn = qs('#logout-btn');
    const lock = qs('#topbar-lock');

    if (!logoutBtn || !lock) return;

    logoutBtn.addEventListener('click', (ev) => {
      ev.preventDefault();
      try {
        localStorage.removeItem('token');
        localStorage.removeItem('studentId');
        localStorage.removeItem('fullName');
      } catch (e) { }
      window.location.href = 'search.html';
    });

    lock.addEventListener('click', () => logoutBtn.focus());
  }

  function initializeUserData() {
    try {
      const stored = localStorage.getItem('fullName') || '';
      if (stored) qs('#topbar-user').textContent = stored;
    } catch (e) { }

    try {
      const data = localStorage.getItem('grades_logo');
      if (data) {
        const img = qs('#logoImg');
        img.src = data;
        img.style.display = '';
        qs('#logoPlaceholder').style.display = 'none';
      }
    } catch (e) { }
  }

  /* =====================
     Initialize
     ===================== */
  function init() {
    injectStyles();
    createDOM();
    initializeCalendar();
    initializeLogout();
    initializeUserData();
  }

  document.addEventListener('DOMContentLoaded', init);
  if (document.readyState !== 'loading') init();
})();
