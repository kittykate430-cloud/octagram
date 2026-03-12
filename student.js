/**
 * Student Grades Portal - Pure JavaScript Implementation
 * Dynamically creates all HTML elements and applies styles
 */

(function () {
  'use strict';

  // CSS Styles
  const styles = `
    /* Make page scrollable: allow document vertical scrolling and let main content size naturally */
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

    .app { display:flex; min-height:100vh; }

    /* Make sidebar fixed and only main content scrollable */
    .sidebar {
      position: fixed;
      top: 56px;
      left: 0;
      height: calc(100vh - 56px);
      z-index: 50;
    }
    main.content {
      flex:1;
      padding: 84px 28px 28px 28px;
      min-height: calc(100vh - 56px);
      overflow:auto;
      margin-left: var(--sidebar-width);
    }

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
    .container { max-width:1100px; margin:48px auto 0 auto; }

    .panel { background: rgba(255,255,255,var(--panel-alpha)); border-radius:8px; box-shadow:0 6px 16px rgba(31,41,55,0.06); padding:18px; margin-bottom:18px; }
    h2 { margin:0 0 12px 0; color:#111827; text-align:left; }
    .meta { display:flex; gap:12px; flex-wrap:wrap; justify-content:flex-start; margin-bottom:12px; }
    .meta .item { background:#f8fafc; padding:10px 14px; border-radius:8px; font-size:14px; color:#111827; min-width:140px; text-align:center; }

    table { width:100%; border-collapse:collapse; margin-top:8px; table-layout: fixed; }
    thead { background:var(--brand-green); color:#fff; }
    th, td { padding:10px 12px; border-bottom:1px solid #eef2f7; text-align:left; font-size:14px; vertical-align:middle; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    th { font-weight:700; }
    td.right { text-align:right; }
    input[type="number"], input[type="text"] { width:100%; padding:6px 8px; border-radius:6px; border:1px solid #d1d5db; box-sizing:border-box; font-size:13px; }
    /* Ensure non-editable units display is visible and consistently sized (centered) */
    [data-field="units"] { display:inline-block; width:80px; text-align:center; padding:6px 0; color:inherit; }
    .panel-title[contenteditable="true"], .panel-subtitle[contenteditable="true"] { display:inline-block; padding:6px 8px; border-radius:6px; cursor:text; }

    .stats { display:flex; gap:18px; justify-content:flex-end; align-items:center; margin-top:8px; }
    .stat { background:#f8fafc; padding:8px 12px; border-radius:8px; font-size:14px; color:#111827; min-width:140px; text-align:center; }

    @media (max-width:900px) {
      .sidebar { display:none; }
      main.content { padding: 90px 14px 14px 14px; }
    }

    /* Student help widget styles (namespaced to avoid affecting layout) */
    .gd-help { position: fixed; right: 18px; bottom: 18px; width: 64px; height: 64px; border-radius: 999px; background: linear-gradient(180deg,#00c66a,#016a34); color: white; display:flex; align-items:center; justify-content:center; font-weight:800; cursor:pointer; z-index:2147483000; box-shadow: 0 12px 30px rgba(0,0,0,0.25); transition: transform .16s ease, box-shadow .16s ease, width .18s ease, height .18s ease, border-radius .18s ease; overflow: visible; }
    .gd-help:hover { transform: translateY(-6px); box-shadow: 0 18px 40px rgba(0,0,0,0.3); }
    .gd-help.gd-expanded { width: 360px; height: 420px; border-radius: 12px; padding: 12px; flex-direction: column; align-items: stretch; justify-content: flex-start; }

    .gd-hdr{ display:flex; align-items:center; justify-content:space-between; gap:12px; color:#fff; }
    .gd-avatar{ width:44px; height:44px; border-radius:8px; background: rgba(255,255,255,0.12); display:flex; align-items:center; justify-content:center; font-weight:900; }
    .gd-title{ font-weight:900; font-size:15px; }
    .gd-sub{ font-size:12px; opacity:0.95; margin-top:2px; }

    .gd-body{ margin-top:10px; display:flex; flex-direction:column; gap:8px; flex:1 1 auto; color:#062215; }
    .gd-messages{ flex:1 1 auto; overflow:auto; background:#fff; padding:10px; border-radius:8px; border:1px solid rgba(0,0,0,0.04); white-space:normal; word-break:break-word; }
    .gd-msg{ margin:6px 0; padding:8px 10px; border-radius:12px; font-size:14px; line-height:1.3; white-space:normal; word-break:break-word; }
    .gd-msg.gd-bot{ background:#eaf9ef; color:#023a12; font-weight:700; align-self:flex-start; }
    .gd-msg.gd-user{ background:#f3f4f6; color:#111827; font-weight:600; align-self:flex-end; }

    .gd-controls{ display:flex; gap:8px; margin-top:8px; align-items:center; }
    .gd-input{ flex:1; padding:10px; border-radius:8px; border:1px solid #e6f4ea; font-size:14px; }
    .gd-send{ background:#016a34; color:#fff; border:0; padding:10px 12px; border-radius:8px; cursor:pointer; font-weight:800; }
    .gd-chips{ display:flex; gap:8px; flex-wrap:wrap; margin-top:8px; }
    .gd-chip{ background:#e9fff0; color:#016a34; padding:6px 10px; border-radius:999px; border:1px solid rgba(2,79,23,0.06); cursor:pointer; font-weight:800; font-size:13px; }
    .gd-close{ background:transparent; border:0; color:#fff; font-weight:900; font-size:16px; cursor:pointer; }
    @media (max-width:420px){ .gd-help.gd-expanded{ width:92%; right:4%; bottom:10px; height:64vh; } }
  `;

  // Inject styles
  function injectStyles() {
    const styleEl = document.createElement('style');
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);
  }

  // Utility functions
  const qs = s => document.querySelector(s);
  const qsa = s => Array.from(document.querySelectorAll(s));



  // listen for notifications that grades were updated in another tab (teacher save)
  window.addEventListener('storage', (e) => {
    if (e.key === 'grades_last_update') {
      console.log('🔄 Detected external grade update, refreshing display');
      updatePanelsWithGrades();
    }
  });

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"]/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;'
    }[c]));
  }

  // Helper: split trailing numeric suffix from a subject string (e.g., ENG213 -> { code: 'ENG', units: 213 })
  function splitCodeUnits(subject) {
    const s = String(subject || '').trim();
    const m = s.match(/^([A-Za-z_\-]+)\s*(\d{2,4})$/i) || s.match(/^([A-Za-z_\-]+)(\d{2,4})$/i);
    if (m) {
      return { code: m[1].toUpperCase(), units: parseInt(m[2], 10) };
    }
    return { code: s, units: null };
  }

  // Sample data
  // sampleRows now include dummy percentages so the page can calculate GWA immediately
  const sampleRows = [
    { code: 'ENG', title: 'CONTEMPORARY PHILIPPINE LITERATURE', prof: 'SHAHANIE WENN REYES', units: 213, section: 'LFCOSH233M006', avgPercent: 85, status: 'Completed' },
    { code: 'COPRO', title: 'COMPUTER PROGRAMMING (PHP)', prof: 'AGA TRESVALLES III', units: 215, section: 'LFCOSH233M006', avgPercent: 92, status: 'Completed' },
    { code: 'PRS', title: 'PERIPHERAL REPAIR SERVICING', prof: 'RAFAEL LACERNA TUTANA', units: 215, section: 'LFCOSH233M006', avgPercent: 78, status: 'Completed' },
    { code: 'LAN', title: 'DATA COMMUNICATION AND LAN', prof: 'RAFAEL LACERNA TUTANA', units: 213, section: 'SEC004', avgPercent: 88, status: 'Completed' },
    { code: 'SAD', title: 'SYSTEM ANALYSIS AND DESIGN', prof: 'AGA TRESVALLES III', units: 213, section: 'SEC005', avgPercent: 90, status: 'Completed' },
    { code: 'BOMM', title: 'BUSINESS ORGANIZATION AND MANAGEMENT', prof: 'LUDOFRANCE ALEX NERVAR', units: 213, section: 'SEC006', avgPercent: 81, status: 'Completed' },
    { code: 'COIM', title: 'COMMUNITY IMMERSION', prof: 'ESROM Y. BAUTISTA', units: 213, section: 'SEC007', avgPercent: 95, status: 'Completed' }
  ];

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

  // Create DOM structure
  function createDOM() {
    // Topbar
    const topbar = document.createElement('div');
    topbar.className = 'topbar';
    topbar.setAttribute('role', 'banner');
    topbar.setAttribute('aria-label', 'Top bar');

    const userInfo = document.createElement('div');
    userInfo.className = 'user-info';
    userInfo.setAttribute('role', 'navigation');
    userInfo.setAttribute('aria-label', 'User');

    const userName = document.createElement('div');
    userName.className = 'user-name';
    userName.id = 'topbar-user';
    userName.textContent = 'ACER, LEOBIN F.';

    const lockWrap = document.createElement('div');
    lockWrap.className = 'lock-wrap';
    lockWrap.setAttribute('aria-hidden', 'false');

    const lock = document.createElement('div');
    lock.id = 'topbar-lock';
    lock.className = 'lock';
    lock.title = 'Account locked / secure';
    lock.setAttribute('tabindex', '0');
    lock.setAttribute('role', 'button');
    lock.setAttribute('aria-label', 'Account actions');
    lock.textContent = '🔒';

    const logoutBtn = document.createElement('button');
    logoutBtn.id = 'logout-btn';
    logoutBtn.className = 'logout-btn';
    logoutBtn.setAttribute('aria-label', 'Log out');
    logoutBtn.textContent = 'Log out';

    lockWrap.appendChild(lock);
    lockWrap.appendChild(logoutBtn);
    userInfo.appendChild(userName);
    userInfo.appendChild(lockWrap);
    topbar.appendChild(userInfo);
    document.body.appendChild(topbar);

    // App container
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

    const logoWrap = document.createElement('div');
    logoWrap.id = 'logoWrap';
    logoWrap.className = 'logo-wrap';
    logoWrap.title = 'Institution logo';

    const logoImg = document.createElement('img');
    logoImg.id = 'logoImg';
    logoImg.alt = 'logo';
    // Default logo file
    logoImg.src = 'gist.jpg';
    logoImg.style.display = '';

    const logoPlaceholder = document.createElement('div');
    logoPlaceholder.id = 'logoPlaceholder';
    logoPlaceholder.className = 'logo-placeholder';
    logoPlaceholder.textContent = 'GIST Logo';

    logoWrap.appendChild(logoImg);
    logoWrap.appendChild(logoPlaceholder);

    // Toggle placeholder depending on whether the image loads
    logoImg.addEventListener('load', () => {
      try { logoImg.style.display = ''; logoPlaceholder.style.display = 'none'; } catch (e) { }
    });
    logoImg.addEventListener('error', () => {
      try { logoImg.style.display = 'none'; logoPlaceholder.style.display = ''; } catch (e) { }
    });

    const nav = document.createElement('nav');
    nav.className = 'menu';
    nav.setAttribute('aria-label', 'Main menu');

    const gradesLink = document.createElement('a');
    gradesLink.className = 'item active';
    gradesLink.href = 'student-js.html';
    gradesLink.textContent = 'Grades';

    const calendarLink = document.createElement('a');
    calendarLink.className = 'item';
    calendarLink.href = 'calendar-js.html';
    calendarLink.textContent = 'Calendar';

    nav.appendChild(gradesLink);
    nav.appendChild(calendarLink);

    sidebar.appendChild(brand);
    sidebar.appendChild(logoWrap);
    sidebar.appendChild(nav);

    // Main content
    const main = document.createElement('main');
    main.className = 'content';

    const container = document.createElement('div');
    container.className = 'container';

    // (removed overall GWA section; panels will display their own stats below tables)

    // Create panels
    const panelsData = [
      {
        id: 'A',
        title: '2nd Year - 1st Trimester',
        subtitle: 'Prelim',
        schoolYear: '2024-2025',
        course: 'ITS - Academic Track',
        yearLevel: 'COLLEGE',
        rows: sampleRows.slice()
      },
      {
        id: 'B',
        title: 'Midterm',
        subtitle: null,
        schoolYear: '2023-2024',
        course: 'Senior High School - Academic Track',
        yearLevel: 'Grade 12',
        rows: sampleRows.slice()
      },
      {
        id: 'C',
        title: 'Pre-Final',
        subtitle: null,
        schoolYear: '2023-2024',
        course: 'Senior High School - Academic Track',
        yearLevel: 'Grade 12',
        rows: sampleRows.slice()
      },
      {
        id: 'D',
        title: 'Finals',
        subtitle: null,
        schoolYear: '2023-2024',
        course: 'Senior High School - Academic Track',
        yearLevel: 'Grade 12',
        rows: sampleRows.slice()
      }
    ];

    // Persist panels data so other async updates can modify it without reverting
    try { window.__panelsData = panelsData; } catch (e) { /* ignore */ }

    // Copy panel A (index 0) rows to panels B/C/D but do NOT copy the subtitle
    // We purposely do *not* clear avgPercent here.  Removing grades during DOM
    // construction prevented previously-entered marks from ever appearing, which
    // made the computed GWA stay blank even though the teacher had saved values.
    for (let i = 1; i < panelsData.length; i++) {
      panelsData[i].subtitle = null; // remove Prelim for other panels
      panelsData[i].schoolYear = panelsData[0].schoolYear;
      panelsData[i].course = panelsData[0].course;
      panelsData[i].yearLevel = panelsData[0].yearLevel;
      panelsData[i].rows = panelsData[0].rows.map(r => Object.assign({}, r));
    }

    // NOTE: the following clear-all loop is no longer needed; retained grades
    // (from sample data or database) should survive so that initializePanels()
    // can immediately calculate a GWA.  The updatePanelsWithGrades() call which
    // runs shortly afterwards will overwrite any cells with fresh teacher data.
    // panelsData.forEach(p => {
    //   p.rows = p.rows.map(r => Object.assign({}, r, { avgPercent: null }));
    // });

    panelsData.forEach(panelData => {
      const panel = document.createElement('div');
      panel.className = 'panel';
      panel.setAttribute('data-panel', panelData.id);
      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-label', `Grades panel ${panelData.id}`);

      const h2 = document.createElement('h2');
      h2.className = 'panel-title';
      h2.setAttribute('aria-label', `Panel ${panelData.id} title`);
      h2.textContent = panelData.title;

      let subtitle = null;
      if (panelData.subtitle) {
        // Use H1 and bold the subtitle (fixed, not editable)
        subtitle = document.createElement('h1');
        subtitle.className = 'panel-subtitle';
        subtitle.setAttribute('data-panel', panelData.id);
        subtitle.innerHTML = `<strong>${escapeHtml(panelData.subtitle)}</strong>`;
      }

      const meta = document.createElement('div');
      meta.className = 'meta';
      meta.setAttribute('role', 'list');
      meta.setAttribute('aria-label', 'Panel metadata');

      const metaItems = [
        { label: 'School Year', value: panelData.schoolYear },
        { label: 'Course', value: panelData.course },
        { label: 'Year Level', value: panelData.yearLevel }
      ];

      metaItems.forEach(item => {
        const metaItem = document.createElement('div');
        metaItem.className = 'item';
        metaItem.setAttribute('role', 'listitem');
        metaItem.innerHTML = `<strong>${escapeHtml(item.label)}</strong><div class="small">${escapeHtml(item.value)}</div>`;
        meta.appendChild(metaItem);
      });

      const table = document.createElement('table');
      table.className = 'grades-table';
      table.setAttribute('aria-label', `Grades table ${panelData.id}`);

      const thead = document.createElement('thead');
      const headerRow = document.createElement('tr');
      // Place Units between Subject Code and Subject Title
      const headers = ['#', 'Subject Code', 'Units', 'Subject Title', 'Professor', 'Grades'];
      const headerWidths = ['40px', '140px', '80px', 'auto', '220px', '140px'];

      headers.forEach((header, idx) => {
        const th = document.createElement('th');
        th.style.width = headerWidths[idx];
        th.textContent = header;
        if (header === 'Grades') th.className = 'right';
        headerRow.appendChild(th);
      });
      thead.appendChild(headerRow);
      table.appendChild(thead);

      const tbody = document.createElement('tbody');
      tbody.id = `panel-${panelData.id}-body`;

      panelData.rows.forEach((row, idx) => {
        const tr = document.createElement('tr');
        // Units: show fixed numeric value (e.g., 213, 215) but clamp to 1..215
        const unitsVal = (row.units !== undefined && row.units !== null) ? row.units : '';
        const displayedUnits = (unitsVal !== '' && !isNaN(Number(unitsVal))) ? Math.max(1, Math.min(215, parseInt(unitsVal, 10))) : '';
          // determine existing grade value if present
          let gradeValue = '';
          if (row.avgPercent !== null && row.avgPercent !== undefined && row.avgPercent !== '') {
            const num = Number(row.avgPercent);
            if (!isNaN(num)) gradeValue = num;
          }

          // always display grade as formatted span; editing is removed
          tr.innerHTML = `
            <td>${idx + 1}</td>
            <td>${escapeHtml(row.code)}</td>
            <td><div data-field="units" data-row="${idx}" data-panel="${panelData.id}" style="display:inline-block;width:80px;text-align:center">${escapeHtml(displayedUnits)}</div></td>
            <td>${escapeHtml(row.title)}</td>
            <td>${escapeHtml(row.prof)}</td>
            <td class="right"><span class="gp"${gradeValue !== '' ? ` data-percent="${gradeValue}"` : ''}>${gradeValue !== '' ? formatAverageDisplay(gradeValue) : '—'}</span></td>
          `;
          tbody.appendChild(tr);
      });

      table.appendChild(tbody);

      const stats = document.createElement('div');
      stats.className = 'stats';
      stats.style.marginTop = '12px';

      const gwaDiv = document.createElement('div');
      gwaDiv.className = 'stat';
      gwaDiv.innerHTML = `<strong>GWA</strong><div class="small" data-gwa>—</div>`;

      stats.appendChild(gwaDiv);

      panel.appendChild(h2);
      if (subtitle) panel.appendChild(subtitle);
      panel.appendChild(meta);
      panel.appendChild(table);
      panel.appendChild(stats);
      container.appendChild(panel);
    });

    main.appendChild(container);
    app.appendChild(sidebar);
    app.appendChild(main);
    document.body.appendChild(app);
  }

  // Create Help Desk Widget
  function createHelpDeskWidget() {
    const widget = document.createElement('div');
    widget.id = 'gdStudentHelp';
    widget.className = 'gd-help';
    widget.setAttribute('role', 'dialog');
    widget.setAttribute('aria-label', 'Student Help');

    const collapsed = document.createElement('div');
    collapsed.id = 'gdStuCollapsed';
    collapsed.style.cssText = 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:20px';
    collapsed.textContent = '❓';

    const expanded = document.createElement('div');
    expanded.id = 'gdStuExpanded';
    expanded.style.cssText = 'display:none;width:100%;height:100%;flex-direction:column;color:#fff';

    const header = document.createElement('div');
    header.className = 'gd-hdr';

    const headerLeft = document.createElement('div');
    headerLeft.style.cssText = 'display:flex;gap:10px;align-items:center';

    const avatar = document.createElement('div');
    avatar.className = 'gd-avatar';
    avatar.textContent = 'ST';

    const titleDiv = document.createElement('div');
    const title = document.createElement('div');
    title.className = 'gd-title';
    title.textContent = 'Student Help';

    const subtitle = document.createElement('div');
    subtitle.className = 'gd-sub';
    subtitle.textContent = 'Grades & access';

    titleDiv.appendChild(title);
    titleDiv.appendChild(subtitle);
    headerLeft.appendChild(avatar);
    headerLeft.appendChild(titleDiv);

    const headerRight = document.createElement('div');
    const closeBtn = document.createElement('button');
    closeBtn.id = 'gdStuClose';
    closeBtn.className = 'gd-close';
    closeBtn.setAttribute('aria-label', 'Close help');
    closeBtn.textContent = '✕';

    headerRight.appendChild(closeBtn);
    header.appendChild(headerLeft);
    header.appendChild(headerRight);

    const body = document.createElement('div');
    body.className = 'gd-body';

    const messages = document.createElement('div');
    messages.id = 'gdStuMessages';
    messages.className = 'gd-messages';
    messages.setAttribute('role', 'log');
    messages.setAttribute('aria-live', 'polite');

    const chips = document.createElement('div');
    chips.className = 'gd-chips';
    chips.id = 'gdStuChips';

    const chipTexts = [
      'No grades showing',
      "Can't view other students' grades",
      "Can't see my subject",
      'Grades out of date',
      'Account or login issue'
    ];

    chipTexts.forEach(text => {
      const chip = document.createElement('button');
      chip.className = 'gd-chip';
      chip.setAttribute('data-q', text);
      chip.textContent = text + '?';
      chips.appendChild(chip);
      // Attach event listener immediately after creation
      chip.addEventListener('click', function () {
        const q = chip.getAttribute('data-q') || chip.textContent;
        const input = document.getElementById('gdStuInput');
        const send = document.getElementById('gdStuSend');
        if (input.disabled || send.disabled) return;
        input.value = '';
        // Use global answerQuestion if available
        if (typeof window.answerQuestion === 'function') {
          window.answerQuestion(q);
        } else if (typeof answerQuestion === 'function') {
          answerQuestion(q);
        }
      });
    });

    const controls = document.createElement('div');
    controls.className = 'gd-controls';

    const input = document.createElement('input');
    input.id = 'gdStuInput';
    input.className = 'gd-input';
    input.placeholder = "Describe your problem (e.g. 'No grades showing')";
    input.setAttribute('aria-label', 'Help input');

    const send = document.createElement('button');
    send.id = 'gdStuSend';
    send.className = 'gd-send';
    send.setAttribute('aria-label', 'Send');
    send.textContent = 'Ask';

    controls.appendChild(input);
    controls.appendChild(send);

    const footer = document.createElement('div');
    footer.style.cssText = 'font-size:12px;color:rgba(255,255,255,0.9);margin-top:6px';
    footer.textContent = 'Automated answers (local only)';

    body.appendChild(messages);
    body.appendChild(chips);
    body.appendChild(controls);
    body.appendChild(footer);

    expanded.appendChild(header);
    expanded.appendChild(body);

    widget.appendChild(collapsed);
    widget.appendChild(expanded);
    document.body.appendChild(widget);
  }

  // Calculate panel stats
  function recalcPanelViewOnly(panel) {
    if (!panel) return;
    const tbody = panel.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    let totalUnits = 0, weightedPercentSum = 0;

      rows.forEach(tr => {
        // New column order: 0:#,1:code,2:units,3:title,4:prof,5:grades(display + hidden percent input)
        const unitsNode = tr.cells[2]?.querySelector('[data-field="units"]');
        const percentInput = tr.cells[5]?.querySelector('input[data-field="percent"]');
        let units = 0;
        if (unitsNode) {
          // support both input.value and textContent (we'll render units as fixed text)
          const raw = unitsNode.value !== undefined ? unitsNode.value : unitsNode.textContent;
          units = parseInt(String(raw).trim(), 10) || 0;
        }

        // determine percent either from a hidden input or from a tagged span
        let percent = NaN;
        if (percentInput) {
          percent = parseFloat(percentInput.value);
        } else {
          const span = tr.cells[5]?.querySelector('span[data-percent]');
          if (span && span.dataset.percent) {
            percent = parseFloat(span.dataset.percent);
          } else {
            // fallback: try to parse parentheses from text (e.g. "2.50 (85)")
            const txt = tr.cells[5]?.textContent || '';
            const m = txt.match(/\((\d{1,3})\)/);
            if (m) percent = parseFloat(m[1]);
          }
        }

        // only count units when we have a valid numeric percent
        if (!isNaN(percent)) {
          totalUnits += units;
          weightedPercentSum += units * percent;
        }
      });

    const gwaEl = panel.querySelector('[data-gwa]');

    if (gwaEl) {
      if (!totalUnits) {
        gwaEl.textContent = '—';
      } else {
        const gwa = weightedPercentSum / totalUnits;
        gwaEl.textContent = formatAverageDisplay(gwa);
      }
    }

    // after panel calc, panel stats already updated above

    // return numeric info for callers
    return { totalUnits, weightedPercentSum };
  }

  // no overall GWA helpers needed – panel recalc handles per‑panel stats only



  // Initialize panels
  function initializePanels() {
    const panels = ['A', 'B', 'C', 'D'];
    panels.forEach((panelId) => {
      const panel = qs(`[data-panel="${panelId}"]`);
      recalcPanelViewOnly(panel);
      
      // no editable fields to wire up; grades are display-only
    });
    // no overall evaluation needed; panels compute their own GWAs
  }

  // Initialize logout behavior
  function initializeLogout() {
    const logoutBtn = document.getElementById('logout-btn');
    const lock = document.getElementById('topbar-lock');

    if (!logoutBtn || !lock) return;

    function doLogout() {
      try {
        localStorage.removeItem('token');
        localStorage.removeItem('studentId');
        localStorage.removeItem('fullName');
        localStorage.removeItem('displayName');
        localStorage.removeItem('grades_user_name');
        localStorage.removeItem('grades_user_role');
      } catch (e) { }
      window.location.href = 'index.html';
    }

    logoutBtn.addEventListener('click', (ev) => {
      ev.preventDefault();
      doLogout();
    });

    lock.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        logoutBtn.focus();
      }
    });

    lock.addEventListener('click', () => {
      logoutBtn.focus();
    });
  }

  // Initialize user data
  function initializeUserData() {
    try {
      // Prefer explicit displayName (set at login) if present — user requested this to mirror the typed password
      const display = (localStorage.getItem('displayName') || '').trim();
      if (display) {
        qs('#topbar-user').textContent = String(display).toUpperCase();
        return;
      }

      let stored = (localStorage.getItem('fullName') || '').trim();
      if (stored) {
        // Prefer to show only the surname (format: SURNAME, Given Name...)
        let surname = stored;
        if (stored.indexOf(',') !== -1) {
          surname = stored.split(',')[0].trim();
        } else if (stored.indexOf(' ') !== -1) {
          surname = stored.split(' ')[0].trim();
        }
        qs('#topbar-user').textContent = surname.toUpperCase();
      } else {
        // Fallback to studentId if fullName not available
        const sid = localStorage.getItem('studentId') || '';
        if (sid) qs('#topbar-user').textContent = sid;
      }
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

  // Load grades from IndexedDB
  async function loadStudentGradesFromDB() {
    try {
      const studentId = localStorage.getItem('studentId');
      if (!studentId) {
        console.log('ℹ️ No student ID found');
        return [];
      }

      // Wait for database to be ready
      if (typeof db === 'undefined' || !db.isReady) {
        console.log('⏳ Database not ready, waiting...');
        return [];
      }

      // Get grades for this student from database
      let grades = await db.getStudentGrades(studentId);
      console.log(`✅ Loaded ${grades.length} grade(s) for student ${studentId} from IndexedDB:`, grades);

      // also try the server-side student folder (in case DB is empty or we're loading fresh)
      try {
        const resp = await fetch(`/api/grades/studentfolder/${studentId}`);
        if (resp.ok) {
          const data = await resp.json();
          if (data && Array.isArray(data.grades) && data.grades.length > 0) {
            console.log(`ℹ️ Fetched ${data.grades.length} grade(s) from student folder API`);
            // merge, avoiding duplicates by timestamp
            const existingKeys = new Set(grades.map(g => g.period + '|' + g.teacherId));
            data.grades.forEach(g => {
              const key = (g.period||'') + '|' + (g.teacherId||'');
              if (!existingKeys.has(key)) {
                grades.push(g);
              }
            });
          }
        }
      } catch (err) {
        console.warn('⚠️ Could not fetch student-folder grades:', err);
      }

      if (grades.length === 0) {
        console.log('ℹ️ No grades found for this student in database or folder');
        return [];
      }

      // Attempt to resolve teacher IDs to full names using central accounts file
      let teacherMap = {};
      try {
        const tResp = await fetch('data/accounts/teachers.json');
        if (tResp.ok) {
          const tList = await tResp.json();
          if (Array.isArray(tList)) {
            tList.forEach(t => {
              if (t && t.teacherId) teacherMap[String(t.teacherId)] = t.fullName || t.name || t.teacherId;
            });
          }
        }
      } catch (err) { 
        console.warn('⚠️ Could not load teacher mapping:', err);
      }

      // Debug: Print all loaded grades
      console.log('DEBUG: All loaded grades for this student:', grades);

      // Attach the panel/period/semester to each grade row for strict panel matching
      const rows = grades.map(grade => {
        const subj = String(grade.subject || '');
        const parsed = splitCodeUnits(subj);
        const teacherIdentifier = grade.teacherId || grade.teacher || '';
        let profName = (grade.teacherName && String(grade.teacherName).trim().toUpperCase())
                        || (teacherMap[String(teacherIdentifier)] && String(teacherMap[String(teacherIdentifier)]).toUpperCase())
                        || teacherIdentifier;
        // Determine the panel/semester/period for this grade
        let panel = '';
        if (grade.panel) panel = String(grade.panel).trim().toUpperCase();
        else if (grade.semester) panel = String(grade.semester).trim().toUpperCase();
        else if (grade.period && grade.period.length === 1) panel = String(grade.period).trim().toUpperCase();
        // Log for debug
        console.log('Loaded grade record:', grade);
        return {
          code: parsed.code || subj,
          title: grade.subjectTitle || subj,
          prof: profName,
          units: parsed.units !== null ? parsed.units : (grade.units || 3.0),
          section: grade.section || 'DEFAULT',
          avgPercent: grade.score,
          status: (typeof grade.score === 'number' && grade.score >= 75) ? 'Completed' : 'In Progress',
          panel: panel,
          teacherId: grade.teacherId || '',
          studentId: grade.studentId || '',
          subject: grade.subject || '',
          period: grade.period || '', // Include timestamp for deduplication
        };
      });

      // DEDUPLICATE: Keep only the most recent grade for each teacher-subject-panel combination
      // This prevents stale or duplicate grade records from being displayed
      const deduped = {};
      rows.forEach(row => {
        const key = `${row.teacherId}|${row.subject}|${row.panel}`;
        if (!deduped[key]) {
          deduped[key] = row;
        } else {
          // If same key exists, keep the one with the more recent timestamp
          const existingTime = new Date(deduped[key].period || 0).getTime();
          const newTime = new Date(row.period || 0).getTime();
          if (newTime > existingTime) {
            deduped[key] = row;
            console.log(`✅ Replaced older grade record for ${key} with newer one`);
          }
        }
      });

      const dedupedRows = Object.values(deduped);
      if (dedupedRows.length < rows.length) {
        console.log(`⚠️ Deduplicated ${rows.length} grades → ${dedupedRows.length} (removed ${rows.length - dedupedRows.length} stale/duplicate records)`);
      }
      
      return dedupedRows;
    } catch (error) {
      console.error('❌ Error loading grades from database:', error);
      return [];
    }
  }

  // Update panels with loaded grades
  async function updatePanelsWithGrades() {
    try {
      const dbRows = await loadStudentGradesFromDB();

      if (dbRows.length === 0) {
        // No DB grades - keep the original 7 rows per panel as created
        console.log('ℹ️ No grades found for this student in database');
        return;
      }

      console.log(`✅ Attempting to match ${dbRows.length} grade(s) to student panel(s)...`);

      // Build a lookup by code, title, panel, teacher, and student for strict matching
      const lookup = {};
      dbRows.forEach(r => {
        const code = (r.code || '').toString().trim().toUpperCase();
        const title = (r.title || '').toString().trim().toUpperCase();
        const panel = (r.panel || '').toString().trim().toUpperCase();
        const teacherId = (r.teacherId || '').toString().trim();
        const studentId = (r.studentId || '').toString().trim();
        // Special: ensure Maam Reyes (T001) and CONTEMPORARY PHILIPPINE LITERATURE is always matched
        if (teacherId === 'T001' && title === 'CONTEMPORARY PHILIPPINE LITERATURE') {
          if (!lookup[panel]) lookup[panel] = {};
          if (!lookup[panel][title]) lookup[panel][title] = {};
          lookup[panel][title][studentId] = r;
        }
        if (!lookup[panel]) lookup[panel] = {};
        if (!lookup[panel][code]) lookup[panel][code] = {};
        lookup[panel][code][studentId] = r;
        if (title && !lookup[panel][title]) lookup[panel][title] = {};
        if (title) lookup[panel][title][studentId] = r;
      });

      const panelBodies = document.querySelectorAll('[id^="panel-"][id$="-body"]');
      let totalMatches = 0;

      panelBodies.forEach((tbody, panelIndex) => {
        const panelId = String.fromCharCode(65 + panelIndex);
        const panelEl = document.querySelector(`[data-panel="${panelId}"]`);
        const studentId = (localStorage.getItem('studentId') || '').trim();

        // Iterate existing rows and populate teacher names and percent when matched
        const trs = Array.from(tbody.querySelectorAll('tr'));
        trs.forEach((tr, rowIdx) => {
          const codeCell = tr.cells[1];
          const titleCell = tr.cells[3];
          const code = codeCell ? codeCell.textContent.trim().toUpperCase() : '';
          const title = titleCell ? titleCell.textContent.trim().toUpperCase() : '';
          let matched = null;
          if (lookup[panelId]) {
            if (lookup[panelId][code] && lookup[panelId][code][studentId]) {
              matched = lookup[panelId][code][studentId];
              console.log(`✅ Matched by CODE "${code}" in panel ${panelId}: score=${matched.avgPercent}, teacher=${matched.prof}`);
            } else if (lookup[panelId][title] && lookup[panelId][title][studentId]) {
              matched = lookup[panelId][title][studentId];
              console.log(`✅ Matched by TITLE "${title}" in panel ${panelId}: score=${matched.avgPercent}, teacher=${matched.prof}`);
            }
          }
          if (!matched) {
            console.warn(`⚠️ No match found for panel ${panelId}, code="${code}", title="${title}"`);
          }

          if (matched && typeof matched.avgPercent !== 'undefined' && matched.avgPercent !== null && !isNaN(matched.avgPercent)) {
            totalMatches++;
            // Update professor and title from DB if available
            try { 
              if (matched.prof) {
                tr.cells[4].textContent = String(matched.prof).toUpperCase();
              }
            } catch (e) { }
            try { 
              if (matched.title) {
                tr.cells[3].textContent = matched.title;
              }
            } catch (e) { }

            // update the span with the matched percent and recalc
            const span = tr.cells[5]?.querySelector('span.gp') || tr.cells[5]?.querySelector('span[data-percent]');
            if (span) {
              const numVal = (matched.avgPercent || matched.avgPercent === 0) ? matched.avgPercent : null;
              if (numVal !== null && numVal !== undefined && !isNaN(numVal)) {
                span.dataset.percent = numVal;
                span.textContent = formatAverageDisplay(numVal);
              } else {
                delete span.dataset.percent;
                span.textContent = '—';
              }
            }
            recalcPanelViewOnly(panelEl);
          }
        });

        // Recalculate GWA for this panel (in case any rows changed)
        recalcPanelViewOnly(panelEl);
      });
      // ensure overall is updated after all panels have been processed
      // previously triggered overall recalculation

      console.log(`✅ Grade matching complete: ${totalMatches} grade(s) matched and displayed`);
    } catch (error) {
      console.error('❌ Error updating panels:', error);
    }
  }

  // Help Desk Widget Logic
  function initializeHelpDeskWidget() {
    const widget = document.getElementById('gdStudentHelp');
    const collapsed = document.getElementById('gdStuCollapsed');
    const expanded = document.getElementById('gdStuExpanded');
    const messages = document.getElementById('gdStuMessages');
    const input = document.getElementById('gdStuInput');
    const send = document.getElementById('gdStuSend');
    const closeBtn = document.getElementById('gdStuClose');

    // No need for delayed chip event listeners; now attached at creation

    const KB = [
      {
        patterns: [/no grades?/i, /grades not showing?/i],
        answer: "Check term, refresh, and confirm you're in the right account. If still missing ask your teacher to publish grades."
      },
      {
        patterns: [/can't view other students/i, /other students?/i],
        answer: "Other students' grades are private. Request a class summary from the teacher."
      },
      {
        patterns: [/can't see my subject/i, /subject missing?/i],
        answer: "Verify enrollment and allow processing time. Contact registrar or teacher with your Student ID and subject code."
      },
      {
        patterns: [/grades out of date/i, /old grades?/i],
        answer: "Try clearing cache or using a private window. If still old, ask your teacher to save/publish updates."
      },
      {
        patterns: [/login/i, /account/i, /forgot password?/i],
        answer: "Ensure your Student ID and password match your signup (demo stores locally). For production use Forgot Password or contact support."
      }
    ];

    const FALLBACK = "Try: 'No grades showing', 'Can't see my subject', 'Can't view other students' grades', or 'Account issue'.";
    const CHAT_KEY = 'gd_help_student_chat_v1';

    function normalizeQuestionMark(text) {
      if (!text) return text;
      text = String(text).trim();
      if (/[?？]$/.test(text)) return text;
      return text + '?';
    }


    // Remove chat history logic: always clear previous messages on new question
    function saveChat() { /* No-op: no history */ }
    function loadChat() { return false; }

    function appendMsg(text, who = 'bot') {
      const d = document.createElement('div');
      d.className = 'gd-stu-msg ' + (who === 'bot' ? 'gd-bot' : 'gd-user');
      d.textContent = text;
      messages.appendChild(d);
      messages.scrollTop = messages.scrollHeight;
    }

    function findAnswer(q) {
      const s = (q || '').toLowerCase();
      if (!s.trim()) return null;
      for (const item of KB) {
        for (const re of item.patterns) {
          if (re.test(s)) return item.answer;
        }
      }
      return null;
    }

    // Always clear all previous messages (including intro) when a new question is asked
    window.answerQuestion = function(q) {
      if (!q || !q.trim()) {
        messages.innerHTML = '';
        appendMsg("Please type your question (e.g. 'No grades showing').", 'bot');
        saveChat();
        return;
      }

      input.disabled = true;
      send.disabled = true;

      // Prevent duplicate Q&A: if last Q&A matches, do not repeat
      const lastQ = messages.lastChild && messages.lastChild.previousSibling && messages.lastChild.previousSibling.textContent;
      const lastA = messages.lastChild && messages.lastChild.textContent;
      const displayedQ = normalizeQuestionMark(q);
      const ans = findAnswer(q) || FALLBACK;
      if (lastQ === displayedQ && lastA === ans) {
        input.disabled = false;
        send.disabled = false;
        input.focus();
        return;
      }

      // Remove all previous messages (including intro)
      messages.innerHTML = '';

      appendMsg(displayedQ, 'user');
      saveChat();

      const typing = document.createElement('div');
      typing.className = 'gd-stu-msg gd-bot';
      typing.textContent = '…';
      messages.appendChild(typing);
      messages.scrollTop = messages.scrollHeight;

      setTimeout(() => {
        typing.remove();
        appendMsg(ans, 'bot');
        saveChat();
        input.disabled = false;
        send.disabled = false;
        input.focus();
      }, 300 + Math.random() * 300);
    };

    const INTRO = "Hi — Student Help. Ask about grades or login.";

    let expandedState = false;

    function expand() {
      if (expandedState) return;
      widget.classList.add('gd-expanded');
      collapsed.style.display = 'none';
      expanded.style.display = 'flex';
      // Always show only intro on expand (no history or Q&A)
      messages.innerHTML = '';
      appendMsg(INTRO, 'bot');
      saveChat();
      expandedState = true;
      setTimeout(() => input.focus(), 120);
    }

    function collapse() {
      if (!expandedState) return;
      widget.classList.remove('gd-expanded');
      collapsed.style.display = 'flex';
      expanded.style.display = 'none';
      expandedState = false;
    }

    widget.addEventListener('pointerenter', expand);
    widget.addEventListener('pointerleave', collapse);

    // Setup chip listeners after a short delay to ensure chips exist
    setTimeout(setupChipListeners, 0);

    send.addEventListener('click', () => {
      if (input.disabled || send.disabled) return;
      const q = (input.value || '').trim();
      input.value = '';
      window.answerQuestion(q);
    });

    input.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        if (input.disabled || send.disabled) return;
        const q = (input.value || '').trim();
        input.value = '';
        window.answerQuestion(q);
      }
    });

    closeBtn?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      collapse();
    });

    collapse();
  }

  // Initialize everything when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', async function () {
      // Check if studentId is set (user must have logged in via portal first)
      const studentId = localStorage.getItem('studentId');
      if (!studentId) {
        // For demo purposes, use default student ID
        try {
          localStorage.setItem('studentId', 'TVET-C0624-6219');
          console.log('ℹ️ Demo mode: using default student ID TVET-C0624-6219');
        } catch (e) { }
      }

      injectStyles();
      createDOM();
      createHelpDeskWidget();
      initializePanels();
      initializeLogout();
      initializeUserData();
      initializeHelpDeskWidget();
      
      // Initialize database and load student's grades
      if (typeof db !== 'undefined' && !db.isReady) {
        try {
          await db.init();
          console.log('✅ Student portal database initialized');
        } catch (error) {
          console.error('⚠️ Student portal database initialization failed:', error);
        }
      }
      
      // Load grades from database after DB is ready
      setTimeout(async () => {
        await updatePanelsWithGrades();
      }, 300);
    });
  } else {
    (async () => {
      // Check if studentId is set (user must have logged in via portal first)
      const studentId = localStorage.getItem('studentId');
      if (!studentId) {
        // For demo purposes, use default student ID
        try {
          localStorage.setItem('studentId', 'TVET-C0624-6219');
          console.log('ℹ️ Demo mode: using default student ID TVET-C0624-6219');
        } catch (e) { }
      }

      injectStyles();
      createDOM();
      createHelpDeskWidget();
      initializePanels();
      initializeLogout();
      initializeUserData();
      initializeHelpDeskWidget();
      
      // Initialize database and load student's grades
      if (typeof db !== 'undefined' && !db.isReady) {
        try {
          await db.init();
          console.log('✅ Student portal database initialized');
        } catch (error) {
          console.error('⚠️ Student portal database initialization failed:', error);
        }
      }
      
      // Load grades from database after DB is ready
      setTimeout(async () => {
        await updatePanelsWithGrades();
      }, 300);
    })();
  }
})();
