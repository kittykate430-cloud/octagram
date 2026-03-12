(function(){
  'use strict';

  /* =====================
     Utilities
     ===================== */
  const qs = s => document.querySelector(s);
  const qsa = s => Array.from(document.querySelectorAll(s));

  /* =====================
     CSS Injection
     ===================== */
  function injectStyles(){
    const style = document.createElement('style');
    style.textContent = `
      :root{
        --sidebar-width: 260px;
        --brand-green: #024F17;
        --sidebar-dark: #013814;
        --accent-red: #024F17;
        --muted: #6b7280;
        --panel-alpha: 0.94;
      }
      *{box-sizing:border-box}
      html,body{height:100%;margin:0;font-family:Georgia,serif;color:#1f2937}

      body{
        background-image: url("GIST.png");
        background-size: cover;
        background-position:center;
        background-attachment: fixed;
        background-color: #efefef;
      }
      body::after{
        content:""; position:fixed; inset:0; background: rgba(255,255,255,0.14); pointer-events:none; z-index:0;
      }

      .topbar{
        position:fixed; left:0; right:0; top:0; height:56px;
        background:var(--brand-green); color:#fff;
        display:flex; align-items:center; justify-content:flex-end;
        padding:0 18px; z-index:100; box-shadow:0 1px 0 rgba(0,0,0,0.12);
      }
      .topbar .user-info{ display:flex; gap:10px; align-items:center; font-weight:600; text-transform:uppercase; }
      .topbar .lock{ width:36px; height:36px; border-radius:6px; background:rgba(255,255,255,0.95); display:inline-flex;align-items:center;justify-content:center;color:var(--brand-green); font-weight:700; }

      .app{ display:flex; min-height:100vh; position:relative; z-index:10; }

      aside.sidebar{
        width:var(--sidebar-width);
        position:fixed; left:0; top:56px; bottom:0;
        background: rgba(0,0,0,0.45);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        border-right:1px solid rgba(255,255,255,0.06);
        color:#fff;
        padding:18px;
        display:flex; flex-direction:column; gap:12px;
        z-index:90;
        overflow:auto;
      }
      .brand { text-align:center; }
      .brand h1, .brand p { margin:4px 0; }
      .logo-wrap { margin:12px auto; width:170px; height:170px; background: rgba(255,255,255,0.92); border-radius:50%; padding:10px; display:flex; align-items:center; justify-content:center; overflow:hidden; box-shadow:0 3px 8px rgba(0,0,0,0.12); }
      .logo-wrap img { max-width:100%; max-height:100%; display:block; border-radius:50%; }
      .logo-placeholder { color:var(--brand-green); font-weight:700; font-size:14px; text-align:center; padding:8px; }

      .logo-actions { display:flex; gap:8px; justify-content:center; margin-top:6px; }
      .btn { background:#fff; color:var(--brand-green); border:0; padding:8px 12px; border-radius:6px; cursor:pointer; font-weight:600; font-size:13px; }
      .btn.secondary { background:transparent; color:rgba(255,255,255,0.95); border:1px solid rgba(255,255,255,0.06); }

      nav.menu { margin-top:6px; border-top:1px solid rgba(255,255,255,0.06); padding-top:12px; flex:1; }
      nav .item { display:flex; align-items:center; justify-content:space-between; padding:12px 10px; color:rgba(255,255,255,0.95); text-decoration:none; border-radius:6px; margin:6px 4px; }
      nav .item:hover { background: rgba(255,255,255,0.06); cursor:pointer; }
      nav .item.active { }
      nav .item.sidebar-selected {
        background: #0b5f2f;
        box-shadow: 0 6px 18px rgba(7,35,120,0.08);
      }
      .badge {
        background: rgba(255,255,255,0.1);
        color: #fff;
        padding:4px 8px;
        border-radius:12px;
        font-size:12px;
        border:1px solid rgba(255,255,255,0.06);
        min-width:62px;
        text-align:center;
      }
      .item.sidebar-selected .badge {
        background: #fff;
        color: var(--brand-green);
        border-color: rgba(0,0,0,0.04);
        font-weight:700;
      }

      main.main {
        margin-left: var(--sidebar-width);
        margin-top: 56px;
        padding: 24px;
        min-height: calc(100vh - 56px);
        width: calc(100% - var(--sidebar-width));
        overflow:auto;
        position:relative;
      }

      .calendar-wrapper { max-width:1100px; margin:0 auto; }
      .month-title { text-align:center; font-weight:700; color:#0b3b78; margin-bottom:6px; }

      .calendar-card {
        background: rgba(255,255,255,0.98);
        border-radius:8px;
        padding:12px;
        box-shadow:0 10px 30px rgba(7,35,120,0.06);
        border:1px solid #e6edf4;
      }

      .cal-nav { display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; font-weight:700; color:#0b3b78; }
      .nav-arrow { cursor:pointer; padding:6px 8px; border-radius:6px; border:1px solid transparent; background:transparent; }
      .nav-arrow:hover { background:#f3f6fb; border-color:#e6eef6; }

      .cal-table { width:100%; border-collapse:collapse; table-layout:fixed; }
      .cal-table thead th { background:var(--brand-green); color:#fff; padding:8px; font-weight:700; text-align:center; font-size:14px; }
      .cal-table td { height:56px; text-align:center; padding:6px; vertical-align:middle; font-size:14px; color:#213; }
      .cal-table td.inactive { color:#bfc6cf; opacity:0.95; }
      .cal-table td.today { background:var(--brand-green); color:#fff; border-radius:6px; }
      .cal-table td.selected { background:#0f4a8a; color:#fff; border-radius:6px; box-shadow:0 6px 18px rgba(7,35,120,0.12); }

      .events-card { background: rgba(255,255,255,0.98); border-radius:8px; padding:12px; border:1px solid #e6eef4; box-shadow:0 8px 18px rgba(7,35,120,0.06); }
      .events-list { list-style:none; margin:0; padding:0; min-height:60px; }
      .events-list li{ padding:10px; border-bottom:1px solid #eef3f7; display:flex; gap:10px; align-items:flex-start; }
      .events-list .dot{ width:10px; height:10px; border-radius:50%; background:var(--brand-green); margin-top:6px; }
      .no-announcement{ color:var(--muted); padding:12px 6px; }

      .breadcrumb { margin-bottom:12px; font-size:13px; color:#6b7280; }

      .kicker { font-size:13px; color:var(--muted); margin-bottom:8px; }
      .events-card h4 { margin:0 0 8px 0; }

      @media (max-width:980px){
        aside.sidebar{ position:fixed; left:0; top:56px; bottom:0; }
        main.main{ margin-left:0; width:100%; padding:100px 12px 40px 12px; }
      }
    `;
    document.head.appendChild(style);
  }

  /* =====================
     DOM Creation
     ===================== */
  function createDOM(){
    const body = document.body;
    body.innerHTML = '';

    // Topbar
    const topbar = document.createElement('div');
    topbar.className = 'topbar';
    topbar.setAttribute('role', 'banner');
    topbar.innerHTML = `
      <div class="user-info" role="navigation" aria-label="User">
        <div class="user-name"></div>
      </div>
    `;
    body.appendChild(topbar);

    // App
    const app = document.createElement('div');
    app.className = 'app';

    // Sidebar
    const sidebar = document.createElement('aside');
    sidebar.className = 'sidebar';
    sidebar.setAttribute('role', 'navigation');
    sidebar.setAttribute('aria-label', 'Main sidebar');

    const brand = document.createElement('div');
    brand.className = 'brand';
    const brandH1 = document.createElement('h1');
    brandH1.textContent = 'GIST + Academic';
    const brandP = document.createElement('p');
    brandP.textContent = 'GIST School Management System';
    brand.appendChild(brandH1);
    brand.appendChild(brandP);
    sidebar.appendChild(brand);

    const logoWrap = document.createElement('div');
    logoWrap.id = 'logoWrap';
    logoWrap.className = 'logo-wrap';
    logoWrap.title = 'Institution logo';
    const logoImg = document.createElement('img');
    logoImg.id = 'logoImg';
    logoImg.alt = 'logo';
    logoImg.src = 'gist.jpg';
    logoImg.style.display = 'block';
    const logoPlaceholder = document.createElement('div');
    logoPlaceholder.id = 'logoPlaceholder';
    logoPlaceholder.className = 'logo-placeholder';
    logoPlaceholder.textContent = 'GIST Logo';
    logoPlaceholder.style.display = 'none';
    logoWrap.appendChild(logoImg);
    logoWrap.appendChild(logoPlaceholder);
    sidebar.appendChild(logoWrap);

    const nav = document.createElement('nav');
    nav.className = 'menu';
    nav.setAttribute('aria-label', 'Main menu');

    const gradesItem = document.createElement('a');
    gradesItem.id = 'gradesItem';
    gradesItem.className = 'item';
    // choose destination according to role; admin stays on admin form
    const userRole = localStorage.getItem('userRole');
    if (userRole === 'admin') {
      gradesItem.href = 'admin-js.html';
    } else if (userRole === 'teacher') {
      gradesItem.href = 'teacher-js.html';
    } else {
      gradesItem.href = 'student-js.html';
    }
    gradesItem.textContent = 'Grades';
    nav.appendChild(gradesItem);

    const calendarItem = document.createElement('a');
    calendarItem.id = 'sidebarCalendar';
    calendarItem.className = 'item active';
    calendarItem.href = '#'; // Prevent navigation
    calendarItem.addEventListener('click', function(e) { e.preventDefault(); });
    const calSpan = document.createElement('span');
    calSpan.textContent = 'Calendar';
    const calBadge = document.createElement('span');
    calBadge.id = 'calendarBadge';
    calBadge.className = 'badge';
    calBadge.setAttribute('aria-hidden', 'true');
    calBadge.textContent = '—';
    calendarItem.appendChild(calSpan);
    calendarItem.appendChild(calBadge);
    nav.appendChild(calendarItem);

    sidebar.appendChild(nav);
    app.appendChild(sidebar);

    // Main content
    const main = document.createElement('main');
    main.className = 'main';
    main.setAttribute('role', 'main');

    const wrapper = document.createElement('div');
    wrapper.className = 'calendar-wrapper';

    const calendarCard = document.createElement('div');
    calendarCard.className = 'calendar-card';

    const breadcrumb = document.createElement('div');
    breadcrumb.className = 'breadcrumb';
    breadcrumb.innerHTML = '<span>You are here</span> <span style="opacity:.6">/</span> <strong>Calendar</strong>';
    calendarCard.appendChild(breadcrumb);

    const monthTitle = document.createElement('div');
    monthTitle.id = 'monthTitle';
    monthTitle.className = 'month-title';
    monthTitle.textContent = '';
    const todayLabel = document.createElement('div');
    todayLabel.id = 'todayLabel';
    todayLabel.style.textAlign = 'center';
    todayLabel.style.color = 'var(--muted)';
    todayLabel.style.marginBottom = '8px';
    calendarCard.appendChild(todayLabel);
    calendarCard.appendChild(monthTitle);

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
    calendarCard.appendChild(calNav);

    const table = document.createElement('table');
    table.id = 'calTable';
    table.className = 'cal-table';
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    ['SUN','MON','TUE','WED','THU','FRI','SAT'].forEach(day => {
      const th = document.createElement('th');
      th.textContent = day;
      headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    tbody.id = 'calBody';
    table.appendChild(tbody);
    calendarCard.appendChild(table);

    wrapper.appendChild(calendarCard);

    const spacer = document.createElement('div');
    spacer.style.height = '18px';
    wrapper.appendChild(spacer);

    const eventsCard = document.createElement('div');
    eventsCard.className = 'events-card';
    eventsCard.style.marginTop = '18px';
    const eventsTitle = document.createElement('h4');
    eventsTitle.textContent = 'Events';
    eventsCard.appendChild(eventsTitle);
    const eventsKicker = document.createElement('div');
    eventsKicker.className = 'kicker';
    eventsKicker.textContent = 'Upcoming / Selected date';
    eventsCard.appendChild(eventsKicker);
    const eventsList = document.createElement('ul');
    eventsList.id = 'eventsList';
    eventsList.className = 'events-list';
    const noEventLi = document.createElement('li');
    noEventLi.className = 'no-announcement';
    noEventLi.textContent = 'No announcement.';
    eventsList.appendChild(noEventLi);
    eventsCard.appendChild(eventsList);

    wrapper.appendChild(eventsCard);
    main.appendChild(wrapper);
    app.appendChild(main);

    body.appendChild(app);
  }

  /* =====================
     Logo Handling
     ===================== */
  function loadLogo(){
    // No-op: logo is fixed and not removable in calendar
    // Always show gist.jpg as logo
    const logoImg = qs('#logoImg');
    const logoPlaceholder = qs('#logoPlaceholder');
    if (logoImg) {
      logoImg.src = 'gist.jpg';
      logoImg.style.display = 'block';
    }
    if (logoPlaceholder) logoPlaceholder.style.display = 'none';
  }

  function setLogoFromFile(file){
    // No-op: logo is fixed and not changeable in calendar
  }

  function attachLogoHandlers(){
    // No-op: logo is fixed and not changeable in calendar
  }

  /* =====================
     Calendar Logic
     ===================== */
  function attachCalendarHandlers(){
    const monthTitle = qs('#monthTitle');
    const calBody = qs('#calBody');
    const prevBtn = qs('#prevMonth');
    const nextBtn = qs('#nextMonth');
    const eventsList = qs('#eventsList');
    const sidebarCalendarItem = qs('#sidebarCalendar');
    const calendarBadge = qs('#calendarBadge');
    const gradesItem = qs('#gradesItem');

    // Events store
    const EVENTS = {};
    // === Inject Exam Periods for Both Semesters (as ranges) ===
    // 1st Semester
    EVENTS['2025-12-15'] = [{ title: 'Prelim Period (1st Sem)', time: 'Dec 15, 2025 – Jan 24, 2026' }];
    EVENTS['2026-01-26'] = [{ title: 'Midterm Period (1st Sem)', time: 'Jan 26 – Feb 10, 2026' }];
    EVENTS['2026-02-11'] = [{ title: 'Pre-Final Period (1st Sem)', time: 'Feb 11 – Feb 28, 2026' }];
    EVENTS['2026-03-02'] = [{ title: 'Final Period (1st Sem)', time: 'Mar 2 – Mar 17, 2026' }];
    // 2nd Semester
    EVENTS['2026-03-23'] = [{ title: 'Prelim Period (2nd Sem)', time: 'Mar 23 – Apr 14, 2026' }];
    EVENTS['2026-04-15'] = [{ title: 'Midterm Period (2nd Sem)', time: 'Apr 15 – Apr 30, 2026' }];
    EVENTS['2026-05-02'] = [{ title: 'Pre-Final Period (2nd Sem)', time: 'May 2 – May 19, 2026' }];
    EVENTS['2026-05-20'] = [{ title: 'Final Period (2nd Sem)', time: 'May 20 – Jun 10, 2026' }];
    window._EVENTS = EVENTS;

    // State - initialize to current date in Philippines (Manila, PHT)
    const manilaNow = (() => {
      const parts = {};
      new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Manila',
        year: 'numeric', month: 'numeric', day: 'numeric',
        hour: 'numeric', minute: 'numeric', second: 'numeric'
      }).formatToParts(new Date()).forEach(p => { if (p.type !== 'literal') parts[p.type] = p.value; });
      const y = parseInt(parts.year, 10);
      const m = parseInt(parts.month, 10) - 1;
      const d = parseInt(parts.day, 10);
      return new Date(y, m, d);
    })();
    // Use a fixed-per-day stored date so the calendar only changes when the Manila day changes
    const fmt = ymd => `${ymd.getFullYear()}-${String(ymd.getMonth()+1).padStart(2,'0')}-${String(ymd.getDate()).padStart(2,'0')}`;
    const storageKey = 'calendar_fixed_date_manila';
    const stored = localStorage.getItem(storageKey);
    // If there's a stored date and it equals today's Manila date, use it; otherwise update storage to today's Manila date
    let fixedDate;
    if (stored){
      // parse stored
      const parts = stored.split('-').map(p => parseInt(p,10));
      if (parts.length === 3){
        fixedDate = new Date(parts[0], parts[1]-1, parts[2]);
      }
    }
    const todayKey = fmt(manilaNow);
    if (!fixedDate || fmt(fixedDate) !== todayKey){
      fixedDate = manilaNow;
      try { localStorage.setItem(storageKey, todayKey); } catch(e){}
    }
    // Store the original login/current date for calendar reset
    const originalDate = { year: fixedDate.getFullYear(), month: fixedDate.getMonth(), day: fixedDate.getDate() };
    let viewYear = fixedDate.getFullYear();
    let viewMonth = fixedDate.getMonth();
    let selected = { year: fixedDate.getFullYear(), month: fixedDate.getMonth(), day: fixedDate.getDate() };

    function pad(n){ return n < 10 ? '0' + n : n; }
    function makeKey(y,m,d){ return `${y}-${pad(m+1)}-${pad(d)}`; }

    function updateSidebarBadge(y,m,d){
      const formatted = `${pad(d)}/${pad(m+1)}/${y}`;
      calendarBadge.textContent = formatted;
      sidebarCalendarItem.classList.add('sidebar-selected');
    }

    // Show all upcoming exam events as announcements
    function renderEvents(){
      eventsList.innerHTML = '';
      // Show all exam events (past and future)
      const allEvents = Object.entries(EVENTS)
        .sort(([a], [b]) => a.localeCompare(b));
      if (allEvents.length === 0) {
        const li = document.createElement('li');
        li.className = 'no-announcement';
        li.textContent = 'No announcement.';
        eventsList.appendChild(li);
        return;
      }
      allEvents.forEach(([date, evs]) => {
        evs.forEach(ev => {
          // Split the ev.time (e.g., 'Dec 15, 2025 – Jan 24, 2026') into two dates
          let startDateStr = '', endDateStr = '';
          if (ev.time && ev.time.includes('–')) {
            const [start, end] = ev.time.split('–').map(s => s.trim());
            startDateStr = start;
            endDateStr = end;
          } else {
            startDateStr = ev.time || '';
          }
          // Parse the base date (the first date in EVENTS key)
          const [baseY, baseM, baseD] = date.split('-').map(Number);
          // Try to parse the end date to a Date object
          let endDateObj = null;
          if (endDateStr) {
            // Try to parse endDateStr (e.g., 'Jan 24, 2026')
            endDateObj = new Date(endDateStr);
            // If parsing fails, fallback to base date
            if (isNaN(endDateObj.getTime())) endDateObj = new Date(baseY, baseM-1, baseD);
          }
          // Render two buttons if both start and end exist, else just one
          const li = document.createElement('li');
          const dot = document.createElement('span');
          dot.className = 'dot';
          const wrap = document.createElement('div');
          const t = document.createElement('div');
          t.textContent = ev.title;
          t.style.fontWeight = '700';
          wrap.appendChild(t);
          // Start date button
          if (startDateStr) {
            const btn1 = document.createElement('button');
            btn1.textContent = startDateStr;
            btn1.style.marginRight = '8px';
            btn1.style.background = 'var(--brand-green)';
            btn1.style.color = '#fff';
            btn1.style.border = 'none';
            btn1.style.borderRadius = '6px';
            btn1.style.padding = '4px 10px';
            btn1.style.cursor = 'pointer';
            btn1.style.fontSize = '13px';
            btn1.tabIndex = 0;
            btn1.setAttribute('aria-label', 'Go to exam start date');
            btn1.addEventListener('click', function() {
              viewYear = baseY;
              viewMonth = baseM - 1;
              selected = { year: baseY, month: baseM - 1, day: baseD };
              sessionStorage.setItem('calendar_temp_selected', '1');
              renderCalendar(viewYear, viewMonth);
              const calendarCard = document.querySelector('.calendar-card');
              if (calendarCard) {
                calendarCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            });
            wrap.appendChild(btn1);
          }
          // End date button
          if (endDateObj && endDateStr) {
            const btn2 = document.createElement('button');
            btn2.textContent = endDateStr;
            btn2.style.background = 'var(--brand-green)';
            btn2.style.color = '#fff';
            btn2.style.border = 'none';
            btn2.style.borderRadius = '6px';
            btn2.style.padding = '4px 10px';
            btn2.style.cursor = 'pointer';
            btn2.style.fontSize = '13px';
            btn2.tabIndex = 0;
            btn2.setAttribute('aria-label', 'Go to exam end date');
            btn2.addEventListener('click', function() {
              viewYear = endDateObj.getFullYear();
              viewMonth = endDateObj.getMonth();
              selected = { year: endDateObj.getFullYear(), month: endDateObj.getMonth(), day: endDateObj.getDate() };
              sessionStorage.setItem('calendar_temp_selected', '1');
              renderCalendar(viewYear, viewMonth);
              const calendarCard = document.querySelector('.calendar-card');
              if (calendarCard) {
                calendarCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            });
            wrap.appendChild(btn2);
          }
          li.appendChild(dot);
          li.appendChild(wrap);
          eventsList.appendChild(li);
        });
      });
    }

    function renderCalendar(y,m){
      monthTitle.textContent = new Date(y,m,1).toLocaleString('en-PH',{ month:'long', year:'numeric', timeZone:'Asia/Manila' });
      // Show a readable 'Today' label for the fixed Manila date
      try{
        todayLabel.textContent = new Intl.DateTimeFormat('en-PH', { weekday:'long', year:'numeric', month:'long', day:'numeric', timeZone:'Asia/Manila' }).format(new Date(selected.year, selected.month, selected.day));
      }catch(e){
        todayLabel.textContent = `${selected.year}-${String(selected.month+1).padStart(2,'0')}-${String(selected.day).padStart(2,'0')}`;
      }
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
              td.style.background = 'var(--brand-green)'; // Use calendar green
              td.style.color = '#fff';
              td.style.fontWeight = 'bold';
            }
            // Day selection is fixed per login; do not allow users to change the selected day by clicking.
            td.style.cursor = 'default';
          }
          tr.appendChild(td);
        }
        calBody.appendChild(tr);
      }

      // Always show all upcoming exam events as announcements
      renderEvents();
      updateSidebarBadge(selected.year, selected.month, selected.day);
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

    gradesItem.classList.remove('active');

    // If user previously clicked an exam date, reset to original date
    if (sessionStorage.getItem('calendar_temp_selected')) {
      viewYear = originalDate.year;
      viewMonth = originalDate.month;
      selected = { ...originalDate };
      sessionStorage.removeItem('calendar_temp_selected');
    }
    renderCalendar(viewYear, viewMonth);
    updateSidebarBadge(selected.year, selected.month, selected.day);
  }

  /* =====================
     Initialization
     ===================== */
  function init(){
    injectStyles();
    createDOM();
    attachLogoHandlers();
    attachCalendarHandlers();
    loadLogo();
  }

  document.addEventListener('DOMContentLoaded', init);
  if (document.readyState === 'loading') return;
  init();
})();
