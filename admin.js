(function(){
  'use strict';

  /* =====================
     Utilities
     ===================== */
  const qs = s => document.querySelector(s);
  const qsa = s => Array.from(document.querySelectorAll(s));

  function escapeHtml(str){
    return String(str||'').replace(/[&<>"]/g, c => ({
      '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'
    }[c]));
  }

  function percentToGradePoint(p){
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

  function formatAverageDisplay(percent){
    if (percent === '' || percent === null || percent === undefined) return '—';
    const p = parseFloat(percent);
    if (isNaN(p)) return '—';
    const gp = percentToGradePoint(p);
    return `${gp} (${Math.round(p)})`;
  }

  function computeRemarks(grade){
    if (grade === '' || typeof grade === 'undefined' || grade === null || isNaN(grade)) return '—';
    return grade >= 75 ? 'Pass' : 'Fail';
  }

  /* =====================
     CSS Injection
     ===================== */
  function injectStyles(){
    const style = document.createElement('style');
    style.textContent = `
      :root{
        --sidebar-width:260px;
        --brand-green:#024F17;
        --muted:#6b7280;
        --panel-alpha:0.94;
      }
      *{box-sizing:border-box}
      body{
        margin:0;
        font-family:Georgia, serif;
        background-image:url("GIST.png");
        background-size:cover;
        background-position:center;
        background-attachment:fixed;
        min-height:100vh;
        color:#1f2937;
      }

      /* Topbar */
      .topbar{
        position:fixed; left:0; right:0; top:0; height:56px;
        background:var(--brand-green); color:#fff;
        display:flex; align-items:center; justify-content:flex-end;
        padding:0 18px; z-index:60; box-shadow:0 1px 0 rgba(0,0,0,0.12);
      }
      .user-info{display:flex; align-items:center; gap:10px; font-weight:600; font-size:14px; text-transform:uppercase;}
      .user-name{white-space:nowrap; max-width:360px; overflow:hidden; text-overflow:ellipsis;}
      .lock-wrap{position:relative; display:inline-block;}
      .lock{
        width:36px;height:36px;border-radius:6px;background:rgba(255,255,255,0.95);
        display:inline-flex;align-items:center;justify-content:center;color:var(--brand-green);font-weight:700;
        cursor:pointer;
      }
      .logout-btn{
        position:absolute; top:calc(100% + 8px); right:0; padding:8px 10px; border-radius:6px;
        background:#fff; color:var(--brand-green); border:1px solid rgba(0,0,0,0.06); box-shadow:0 6px 12px rgba(0,0,0,0.12);
        font-weight:700; cursor:pointer; white-space:nowrap; opacity:0; pointer-events:none; transform:translateY(-6px);
        transition:opacity .12s ease, transform .12s ease; z-index:200;
      }
      .lock-wrap:hover .logout-btn, .lock-wrap:focus-within .logout-btn { opacity:1; pointer-events:auto; transform:translateY(0); }

      .app{display:flex; min-height:100vh; padding-top:56px;}

      /* Sidebar */
      .sidebar{
        width:var(--sidebar-width); margin-top:0; background:rgba(0,0,0,0.45);
        padding:18px; color:#fff; backdrop-filter:blur(6px); -webkit-backdrop-filter:blur(6px);
        display:flex; flex-direction:column; gap:12px; min-height:calc(100vh - 56px); border-right:1px solid rgba(255,255,255,0.06);
        position:sticky; top:56px; align-self:flex-start;
      }
      .brand{text-align:center;}
      .brand h1,.brand p{margin:4px 0; cursor:text;}
      .logo-wrap{margin:12px auto; width:170px; height:170px; background:rgba(255,255,255,0.92); border-radius:50%; padding:10px;
        display:flex; align-items:center; justify-content:center; overflow:hidden; box-shadow:0 3px 8px rgba(0,0,0,0.12); position:relative; cursor:pointer;}
      .logo-wrap img{max-width:100%; max-height:100%; display:block; border-radius:50%;}
      .logo-placeholder{color:var(--brand-green); font-weight:700; text-align:center; padding:8px;}

      .logo-actions{display:flex; flex-direction:column; gap:6px;}

      nav.menu{margin-top:6px; border-top:1px solid rgba(255,255,255,0.06); padding-top:12px; flex:1;}
      nav .item{display:block; padding:12px 10px; color:rgba(255,255,255,0.95); text-decoration:none; border-radius:6px; margin:6px 4px;}
      nav .item.active{background:var(--brand-green); color:#fff;}

      /* Content */
      main.content{flex:1; padding:84px 28px 28px 28px; height:100vh; overflow:auto;}
      .container{max-width:1100px; margin:0 auto;}

      .panel{background:rgba(255,255,255,var(--panel-alpha)); border-radius:8px; padding:18px; margin-bottom:18px; box-shadow:0 6px 16px rgba(31,41,55,0.06);}
      .panel h2{margin:0 0 12px 0; color:#111827;}
      .panel-title[contenteditable]{padding:6px 8px; border-radius:6px; cursor:text;}
      .meta{display:flex; gap:12px; flex-wrap:wrap; justify-content:flex-start; margin-bottom:12px;}
      .meta .item{background:#f8fafc; padding:10px 14px; border-radius:8px; font-size:14px; color:#111827; min-width:140px; text-align:center;}
      .meta .meta-label, .meta .small[contenteditable="true"]{min-width:90px; padding:6px 8px; border-radius:6px; background:transparent; border:1px solid transparent; cursor:text; display:inline-block;}
      .meta .meta-label:focus, .meta .small[contenteditable="true"]:focus{background:#fff; border-color:#dbeafe; box-shadow:0 0 0 3px rgba(2,99,224,0.06); outline:none;}

      .controls{display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;}
      .btn{background:#fff; color:var(--brand-green); border:0; padding:8px 12px; border-radius:6px; cursor:pointer; font-weight:600;}
      .btn.secondary{background:transparent; border:1px solid rgba(2,79,23,0.12); color:var(--brand-green);}

      table{width:100%; border-collapse:collapse; margin-top:8px; table-layout:fixed;}
      thead{background:var(--brand-green); color:#fff;}
      th, td{padding:10px 12px; border-bottom:1px solid #eef2f7; text-align:left; font-size:14px; vertical-align:middle; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;}
      .right{text-align:right;}
      .students-area{margin-top:8px; background:rgba(255,255,255,0.98); padding:12px; border-radius:8px; box-shadow:0 6px 12px rgba(0,0,0,0.04);}
      .students-table{width:100%; border-collapse:collapse;}
      .students-table input{width:100%; padding:6px 8px; border-radius:6px; border:1px solid #d1d5db; box-sizing:border-box; font-size:13px;}
      .tiny-btn{padding:6px 8px; border-radius:6px; background:#fff; border:1px solid #cfcfcf; cursor:pointer;}
      .danger{background:#ffecec; border-color:#ffbcbc;}

      .editable-hint{text-decoration:underline dotted rgba(0,0,0,0.15);}

      .stats{display:flex; gap:18px; justify-content:flex-end; align-items:center; margin-top:8px;}
      .stat{background:#f8fafc; padding:8px 12px; border-radius:8px; font-size:14px; color:#111827; min-width:140px; text-align:center;}

      .students-controls{display:flex; gap:8px; align-items:center; margin-bottom:8px;}
      .small-muted{font-size:13px; color:#6b7280;}

      @media(max-width:900px){ .sidebar{display:none} main.content{padding:90px 14px 14px 14px;} }
      .logo-wrap.dragover::after{content:"Drop image to replace"; position:absolute; inset:0; display:flex; align-items:center; justify-content:center; background:rgba(2,6,23,0.5); color:#fff; font-weight:700; border-radius:50%;}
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
    topbar.setAttribute('aria-label', 'Top bar');
    topbar.innerHTML = `
      <div class="user-info" role="navigation" aria-label="User">
        <div class="user-name" id="topbar-user">AUSTRIA, MARTIN JOE MARABE</div>
        <div class="lock-wrap" aria-hidden="false">
          <div id="topbar-lock" class="lock" title="Account locked / secure" tabindex="0" role="button" aria-label="Account actions">🔒</div>
          <button id="logout-btn" class="logout-btn" aria-label="Log out">Log out</button>
        </div>
      </div>
    `;
    body.appendChild(topbar);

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
    brandH1.id = 'brand-title';
    brandH1.className = 'editable-hint';
    brandH1.setAttribute('contenteditable', 'true');
    brandH1.setAttribute('data-label-key', 'brand_title');
    brandH1.textContent = 'GIST + Academic';
    brand.appendChild(brandH1);

    const brandP = document.createElement('p');
    brandP.id = 'brand-sub';
    brandP.className = 'editable-hint';
    brandP.setAttribute('contenteditable', 'true');
    brandP.setAttribute('data-label-key', 'brand_subtitle');
    brandP.textContent = 'GIST School Management System';
    brand.appendChild(brandP);
    sidebar.appendChild(brand);

    const logoWrap = document.createElement('div');
    logoWrap.id = 'logoWrap';
    logoWrap.className = 'logo-wrap';
    logoWrap.title = 'Click to change logo (or drop image)';
    const logoImg = document.createElement('img');
    logoImg.id = 'logoImg';
    logoImg.alt = 'logo';
    logoImg.style.display = 'none';
    const logoPlaceholder = document.createElement('div');
    logoPlaceholder.id = 'logoPlaceholder';
    logoPlaceholder.className = 'logo-placeholder';
    logoPlaceholder.innerHTML = 'GIST Logo<br />(click to add)';
    logoWrap.appendChild(logoImg);
    logoWrap.appendChild(logoPlaceholder);
    sidebar.appendChild(logoWrap);

    const logoActions = document.createElement('div');
    logoActions.className = 'logo-actions';
    const changeLogoBtn = document.createElement('button');
    changeLogoBtn.id = 'changeLogo';
    changeLogoBtn.className = 'btn';
    changeLogoBtn.textContent = 'Change logo';
    const removeLogoBtn = document.createElement('button');
    removeLogoBtn.id = 'removeLogo';
    removeLogoBtn.className = 'btn secondary';
    removeLogoBtn.textContent = 'Remove';
    logoActions.appendChild(changeLogoBtn);
    logoActions.appendChild(removeLogoBtn);
    sidebar.appendChild(logoActions);

    const logoFile = document.createElement('input');
    logoFile.id = 'logoFile';
    logoFile.type = 'file';
    logoFile.accept = 'image/*';
    logoFile.style.display = 'none';
    logoFile.setAttribute('aria-hidden', 'true');
    sidebar.appendChild(logoFile);

    const nav = document.createElement('nav');
    nav.className = 'menu';
    nav.setAttribute('aria-label', 'Main menu');
    const navLink1 = document.createElement('a');
    navLink1.className = 'item active';
    navLink1.href = 'index.html';
    navLink1.setAttribute('aria-current', 'page');
    navLink1.textContent = 'Grades';
    const navLink2 = document.createElement('a');
    navLink2.className = 'item';
    navLink2.href = 'calendar-js.html';
    navLink2.textContent = 'Calendar';
    // when admin clicks calendar, mark role just for navigation purposes
    navLink2.addEventListener('click', () => {
      try { localStorage.setItem('userRole', 'admin'); } catch (e) {}
    });
    nav.appendChild(navLink1);
    nav.appendChild(navLink2);
    sidebar.appendChild(nav);

    app.appendChild(sidebar);

    // Main content
    const main = document.createElement('main');
    main.className = 'content';
    main.setAttribute('role', 'main');
    const container = document.createElement('div');
    container.className = 'container';
    const panelsRoot = document.createElement('div');
    panelsRoot.id = 'panels-root';
    container.appendChild(panelsRoot);
    main.appendChild(container);
    app.appendChild(main);

    body.appendChild(app);
  }

  /* =====================
     Logo Handling
     ===================== */
  function loadLogo(){
    const logoImg = qs('#logoImg');
    const logoPlaceholder = qs('#logoPlaceholder');
    const data = localStorage.getItem('grades_logo');
    if (data){
      logoImg.src = data;
      logoImg.style.display = '';
      logoPlaceholder.style.display = 'none';
      return;
    }
    logoImg.src = 'gist.jpg';
    logoImg.onload = () => {
      logoImg.style.display = '';
      logoPlaceholder.style.display = 'none';
    };
    logoImg.onerror = () => {
      logoImg.style.display = 'none';
      logoPlaceholder.style.display = 'block';
    };
  }

  function setLogoFromFile(file){
    const reader = new FileReader();
    reader.onload = e => {
      localStorage.setItem('grades_logo', e.target.result);
      loadLogo();
    };
    reader.readAsDataURL(file);
  }

  function attachLogoHandlers(){
    const logoImg = qs('#logoImg');
    const logoPlaceholder = qs('#logoPlaceholder');
    const logoWrap = qs('#logoWrap');
    const logoFile = qs('#logoFile');
    const changeLogoBtn = qs('#changeLogo');
    const removeLogoBtn = qs('#removeLogo');

    if (changeLogoBtn) changeLogoBtn.addEventListener('click', () => logoFile.click());
    if (logoFile) logoFile.addEventListener('change', e => {
      if (e.target.files && e.target.files[0]) setLogoFromFile(e.target.files[0]);
      logoFile.value = '';
    });
    if (removeLogoBtn) removeLogoBtn.addEventListener('click', () => {
      localStorage.removeItem('grades_logo');
      loadLogo();
    });

    ['dragenter', 'dragover'].forEach(ev => {
      if (logoWrap) logoWrap.addEventListener(ev, e => {
        e.preventDefault();
        e.stopPropagation();
        logoWrap.classList.add('dragover');
      });
    });
    ['dragleave', 'drop'].forEach(ev => {
      if (logoWrap) logoWrap.addEventListener(ev, e => {
        e.preventDefault();
        e.stopPropagation();
        logoWrap.classList.remove('dragover');
      });
    });
    if (logoWrap) logoWrap.addEventListener('drop', e => {
      const f = e.dataTransfer.files && e.dataTransfer.files[0];
      if (f && f.type.startsWith('image/')) setLogoFromFile(f);
    });
    if (logoWrap) logoWrap.addEventListener('click', () => logoFile && logoFile.click());
  }

  /* =====================
     Panel Storage - Subjects
     ===================== */
  const defaultSampleRows = [
    { code:'OLSTEMGP23LAB', title:'GENERAL PHYSICS 2 (LABORATORY)', prof:'CALDOZA, RYAN POTOT', units:'2.35', section:'LFCOSH233M006', avg:'', status:'' },
    { code:'OLSTEMOJT', title:'WORK IMMERSION', prof:'CALDOZA, RYAN POTOT', units:'4.70', section:'LFCOSH233M006', avg:'', status:'' },
    { code:'OLHRES23', title:'RESEARCH PROJECT', prof:'TABANGCURA, KRISTI MARIE', units:'4.70', section:'LFCOSH233M006', avg:'', status:'' }
  ];

  function panelStorageKey(panelId){ return `grades_panel_${panelId}`; }
  function savePanelToStorage(panel){
    const rows = Array.from(panel.querySelectorAll('tbody tr')).map(tr => {
      const get = k => (tr.querySelector(`[data-key="${k}"]`)?.innerText || '').trim();
      return { code:get('code'), title:get('title'), prof:get('prof'), units:get('units'), section:get('section'), avg:get('avg'), status:get('status') };
    });
    try{ localStorage.setItem(panelStorageKey(panel.dataset.panel), JSON.stringify(rows)); return true; } catch(e){ return false; }
  }

  function loadPanelFromStorage(panel){
    const key = panelStorageKey(panel.dataset.panel);
    const json = localStorage.getItem(key);
    if (!json) return false;
    try{
      const data = JSON.parse(json);
      const tbody = panel.querySelector('tbody');
      tbody.innerHTML = '';
      data.forEach((r,i)=> tbody.appendChild(createRowElement(i+1, r)));
      attachRowHandlers(panel);
      reindexRows(tbody);
      recalcPanel(panel);
      return true;
    } catch(e){ return false; }
  }

  function createRowElement(index, rowData = {}){
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${index}</td>
      <td contenteditable="true" data-key="code">${escapeHtml(rowData.code || '')}</td>
      <td contenteditable="true" data-key="title">${escapeHtml(rowData.title || '')}</td>
      <td contenteditable="true" data-key="prof">${escapeHtml(rowData.prof || '')}</td>
      <td contenteditable="true" data-key="units" class="right">${escapeHtml(rowData.units || '')}</td>
      <td contenteditable="true" data-key="section">${escapeHtml(rowData.section || '')}</td>
      <td contenteditable="true" data-key="avg" class="right">${escapeHtml(rowData.avg || '')}</td>
      <td contenteditable="true" data-key="status">${escapeHtml(rowData.status || '')}</td>
      <td><button class="btn remove-row" title="Remove row">✕</button></td>
    `;
    return tr;
  }

  function reindexRows(tbody){
    Array.from(tbody.children).forEach((tr,i)=> {
      const first = tr.querySelector('td');
      if (first) first.textContent = i+1;
    });
  }

  function attachRowHandlers(panel){
    const tbody = panel.querySelector('tbody');
    tbody.querySelectorAll('.remove-row').forEach(btn => {
      btn.onclick = () => {
        btn.closest('tr').remove();
        reindexRows(tbody);
        recalcPanel(panel);
      };
    });
    tbody.querySelectorAll('[contenteditable]').forEach(cell => {
      let t;
      cell.oninput = () => {
        clearTimeout(t);
        t = setTimeout(()=> recalcPanel(panel), 300);
      };
      cell.addEventListener('keydown', ev => {
        if (ev.key === 'Enter'){
          ev.preventDefault();
          cell.blur();
        }
      });
    });
  }

  function recalcPanel(panel){
    const tbody = panel.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    let totalUnits = 0, weightedSum = 0;
    rows.forEach(tr => {
      const unitsText = tr.querySelector('[data-key="units"]')?.innerText.trim() || '';
      const avgText = tr.querySelector('[data-key="avg"]')?.innerText.trim() || '';
      const units = parseFloat(unitsText.replace(',', '.')) || 0;
      const avg = parseFloat(avgText.replace(',', '.'));
      totalUnits += units;
      if (!isNaN(avg)) weightedSum += units * avg;
    });
    const totalEl = panel.querySelector('[data-total-units]');
    const weightedEl = panel.querySelector('[data-weighted-avg]');
    if (totalEl) totalEl.textContent = totalUnits ? totalUnits.toFixed(2) : '0.00';
    const weighted = (totalUnits && weightedSum) ? (weightedSum / totalUnits) : NaN;
    if (weightedEl) weightedEl.textContent = !isNaN(weighted) ? weighted.toFixed(2) : '—';
  }

  function addRowToPanel(panel, rowData = {}){
    const tbody = panel.querySelector('tbody');
    const idx = tbody.querySelectorAll('tr').length + 1;
    const tr = createRowElement(idx, rowData);
    tbody.appendChild(tr);
    attachRowHandlers(panel);
    reindexRows(tbody);
    recalcPanel(panel);
  }

  function exportPanelCsv(panel){
    const rows = Array.from(panel.querySelectorAll('tbody tr')).map((tr,i)=> {
      const get = k => (tr.querySelector(`[data-key="${k}"]`)?.innerText || '').trim();
      return { '#':i+1, code:get('code'), title:get('title'), prof:get('prof'), units:get('units'), section:get('section'), avg:get('avg'), status:get('status') };
    });
    const headers = ['#','Subject Code','Subject Title','Professor','Units','Section','Average','Grade Status'];
    const lines = [headers.join(',')].concat(rows.map(r=>{
      const esc = v => { const s=String(v||''); return (s.includes('"')||s.includes(',')||s.includes('\n')) ? `"${s.replace(/"/g,'""')}"` : s; };
      return [r['#'], esc(r.code), esc(r.title), esc(r.prof), esc(r.units), esc(r.section), esc(r.avg), esc(r.status)].join(',');
    }));
    const blob = new Blob([lines.join('\n')], { type:'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `grades-${panel.dataset.panel || 'panel'}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportPanelJson(panel){
    const rows = Array.from(panel.querySelectorAll('tbody tr')).map((tr,i)=> {
      const get = k => (tr.querySelector(`[data-key="${k}"]`)?.innerText || '').trim();
      return { number:i+1, code:get('code'), title:get('title'), prof:get('prof'), units:get('units'), section:get('section'), avg:get('avg'), status:get('status') };
    });
    const blob = new Blob([JSON.stringify(rows, null, 2)], { type:'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `grades-${panel.dataset.panel || 'panel'}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  /* =====================
     Students Area
     ===================== */
  function studentsStorageKey(panelId){
    const teacherId = localStorage.getItem('teacherId') || 'anon';
    return `grades_students_${teacherId}_${panelId}`;
  }
  function saveStudents(panelId, students){
    try{ localStorage.setItem(studentsStorageKey(panelId), JSON.stringify(students)); }catch(e){}
  }
  function loadStudents(panelId){
    try{ const s = localStorage.getItem(studentsStorageKey(panelId)); return s ? JSON.parse(s) : []; }catch(e){ return []; }
  }

  function renderStudentsForPanel(panelId){
    const panel = document.querySelector(`.panel[data-panel="${panelId}"]`);
    if (!panel) return;
    const wrapper = panel.querySelector('.students-wrapper');
    const students = loadStudents(panelId);

    const tbl = document.createElement('table');
    tbl.className = 'students-table';
    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');
    ['#','Student ID','Student Name','Grade','Converted','Remarks','Actions'].forEach(h => {
      const th = document.createElement('th');
      th.textContent = h;
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    tbl.appendChild(thead);

    const tbody = document.createElement('tbody');
    students.forEach((st,i)=>{
      const tr = document.createElement('tr');

      const idxTd = document.createElement('td');
      idxTd.textContent = i+1;
      tr.appendChild(idxTd);

      const idTd = document.createElement('td');
      const idInput = document.createElement('input');
      idInput.type = 'text';
      idInput.value = st.id || '';
      idInput.addEventListener('input', ()=>{
        st.id = idInput.value;
        saveStudents(panelId, students);
      });
      idTd.appendChild(idInput);
      tr.appendChild(idTd);

      const nameTd = document.createElement('td');
      const nameInput = document.createElement('input');
      nameInput.type = 'text';
      nameInput.value = st.name || '';
      nameInput.addEventListener('input', ()=>{
        st.name = nameInput.value;
        saveStudents(panelId, students);
      });
      nameTd.appendChild(nameInput);
      tr.appendChild(nameTd);

      const gradeTd = document.createElement('td');
      const gradeInput = document.createElement('input');
      gradeInput.type = 'number';
      gradeInput.step = '0.01';
      gradeInput.min = '0';
      gradeInput.max = '100';
      gradeInput.value = (typeof st.grade !== 'undefined' && st.grade !== null) ? st.grade : '';
      gradeInput.addEventListener('input', ()=>{
        const v = gradeInput.value;
        st.grade = (v === '') ? '' : parseFloat(v);
        saveStudents(panelId, students);
        convTd.textContent = formatAverageDisplay(st.grade);
        remarksTd.textContent = computeRemarks(st.grade);
        updateStudentsStats(panelId);
      });
      gradeTd.appendChild(gradeInput);
      tr.appendChild(gradeTd);

      const convTd = document.createElement('td');
      convTd.textContent = formatAverageDisplay(st.grade);
      tr.appendChild(convTd);

      const remarksTd = document.createElement('td');
      remarksTd.textContent = computeRemarks(st.grade);
      tr.appendChild(remarksTd);

      const actionsTd = document.createElement('td');
      const delBtn = document.createElement('button');
      delBtn.className = 'tiny-btn danger';
      delBtn.textContent = 'Remove';
      delBtn.addEventListener('click', ()=>{
        const idx = students.indexOf(st);
        if (idx >= 0){
          students.splice(idx, 1);
          saveStudents(panelId, students);
          renderStudentsForPanel(panelId);
          updateStudentsStats(panelId);
        }
      });
      actionsTd.appendChild(delBtn);
      tr.appendChild(actionsTd);

      tbody.appendChild(tr);
    });

    tbl.appendChild(tbody);
    wrapper.innerHTML = '';
    wrapper.appendChild(tbl);
    updateStudentsStats(panelId);
  }

  function updateStudentsStats(panelId){
    const panel = document.querySelector(`.panel[data-panel="${panelId}"]`);
    if (!panel) return;
    const students = loadStudents(panelId);
    const totalEl = panel.querySelector('[data-total-students]');
    const avgEl = panel.querySelector('[data-class-avg]');
    const numeric = (students||[]).map(s => (typeof s.grade === 'number' ? s.grade : NaN)).filter(g=>!isNaN(g));
    const count = students.length;
    if (totalEl) totalEl.textContent = count;
    if (avgEl){
      if (!numeric.length) avgEl.textContent = '—';
      else {
        const sum = numeric.reduce((a,b)=>a+b,0);
        const avgPercent = sum / numeric.length;
        avgEl.textContent = formatAverageDisplay(avgPercent);
      }
    }
  }

  function exportStudentsCsv(panelId){
    const students = loadStudents(panelId);
    const headers = ['Student ID','Student Name','Grade (pct)','Converted (GP)','Remarks'];
    const lines = [headers.join(',')];
    students.forEach(s=>{
      const pct = (typeof s.grade === 'number') ? s.grade.toFixed(2) : '';
      const conv = (typeof s.grade === 'number') ? percentToGradePoint(s.grade) + ` (${Math.round(s.grade)})` : '';
      const row = [s.id||'', s.name||'', pct, conv, computeRemarks(s.grade)];
      const esc = row.map(v=>{
        const s = String(v||'');
        return (s.includes('"')||s.includes(',')||s.includes('\n')) ? `"${s.replace(/"/g,'""')}"` : s;
      });
      lines.push(esc.join(','));
    });
    const blob = new Blob([lines.join('\n')], { type:'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `students-${panelId}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportStudentsJson(panelId){
    const students = loadStudents(panelId);
    const out = students.map(s=>({
      id:s.id||'',
      name:s.name||'',
      grade_percent:(typeof s.grade==='number')?s.grade:null,
      converted:(typeof s.grade==='number')?percentToGradePoint(s.grade)+` (${Math.round(s.grade)})`:null,
      remarks:computeRemarks(s.grade)
    }));
    const blob = new Blob([JSON.stringify(out, null, 2)], { type:'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `students-${panelId}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  /* =====================
     Titles/Labels/Meta
     ===================== */
  function titleStorageKey(panelId){ return `grades_panel_title_${panelId}`; }
  function savePanelTitle(panelId, title){
    try{ localStorage.setItem(titleStorageKey(panelId), title); }catch(e){}
  }
  function loadPanelTitle(panelId, defaultTitle){
    try{ const v = localStorage.getItem(titleStorageKey(panelId)); return v !== null ? v : defaultTitle; }catch(e){ return defaultTitle; }
  }

  function metaStorageKey(panel, meta){ return `grades_meta_${panel}_${meta}`; }
  function saveMetaField(panel, meta, value){
    try{ localStorage.setItem(metaStorageKey(panel, meta), value); }catch(e){}
  }
  function loadMetaField(panel, meta, defaultValue){
    try{ const v = localStorage.getItem(metaStorageKey(panel, meta)); return v !== null ? v : defaultValue; }catch(e){ return defaultValue; }
  }

  function labelStorageKey(key){ return `grades_label_${key}`; }
  function saveLabel(key, value){
    try{ localStorage.setItem(labelStorageKey(key), value); }catch(e){}
  }
  function loadLabel(key, defaultValue){
    try{ const v = localStorage.getItem(labelStorageKey(key)); return v !== null ? v : defaultValue; }catch(e){ return defaultValue; }
  }

  function attachTitleEditing(){
    qsa('.panel .panel-title[contenteditable="true"]').forEach(el=>{
      const panelId = el.dataset.panel;
      const initial = loadPanelTitle(panelId, el.innerText.trim());
      if (initial !== el.innerText.trim()) el.innerText = initial;
      let t;
      el.addEventListener('input', ()=>{
        clearTimeout(t);
        t = setTimeout(()=> savePanelTitle(panelId, el.innerText.trim()), 350);
      });
      el.addEventListener('keydown', ev=>{
        if (ev.key==='Enter'){
          ev.preventDefault();
          el.blur();
        }
      });
    });
  }

  function attachMetaEditing(){
    qsa('.meta .small[contenteditable="true"]').forEach(el=>{
      const panel = el.dataset.panel;
      const meta = el.dataset.meta;
      const initial = loadMetaField(panel, meta, el.innerText.trim());
      if (initial !== el.innerText.trim()) el.innerText = initial;
      let t;
      el.addEventListener('input', ()=>{
        clearTimeout(t);
        t = setTimeout(()=> saveMetaField(panel, meta, el.innerText.trim()), 350);
      });
      el.addEventListener('keydown', ev=>{
        if (ev.key==='Enter'){
          ev.preventDefault();
          el.blur();
        }
      });
    });
  }

  function attachLabelEditing(){
    // brand labels
    qsa('[data-label-key]').forEach(el=>{
      const key = el.dataset.labelKey;
      const initial = loadLabel(key, el.innerText.trim());
      if (initial !== el.innerText.trim()) el.innerText = initial;
      let t;
      el.addEventListener('input', ()=>{
        clearTimeout(t);
        t = setTimeout(()=> saveLabel(key, el.innerText.trim()), 250);
      });
      el.addEventListener('keydown', ev=>{
        if (ev.key==='Enter'){
          ev.preventDefault();
          el.blur();
        }
      });
    });
    // meta label spans shared across panels
    qsa('.meta .meta-label[contenteditable="true"]').forEach(el=>{
      const metaKey = el.dataset.metaKey;
      const initial = loadLabel(metaKey, el.innerText.trim());
      if (initial !== el.innerText.trim()) el.innerText = initial;
      let t;
      el.addEventListener('input', ()=>{
        clearTimeout(t);
        t = setTimeout(()=>{
          saveLabel(metaKey, el.innerText.trim());
          qsa(`.meta .meta-label[data-meta-key="${metaKey}"]`).forEach(other=>{
            if (other !== el && other.innerText !== el.innerText) other.innerText = el.innerText;
          });
        }, 250);
      });
      el.addEventListener('keydown', ev=>{
        if (ev.key==='Enter'){
          ev.preventDefault();
          el.blur();
        }
      });
    });
  }

  /* =====================
     Storage Sync
     ===================== */
  window.addEventListener('storage', ev=>{
    if (!ev.key) return;
    // panel titles
    if (ev.key.startsWith('grades_panel_title_')){
      const panelId = ev.key.replace('grades_panel_title_','');
      qsa(`.panel-title[data-panel="${panelId}"]`).forEach(el=>{
        const newTitle = ev.newValue||'';
        if (el.innerText !== newTitle.trim()) el.innerText = newTitle.trim();
      });
    }
    // meta values
    if (ev.key.startsWith('grades_meta_')){
      const parts = ev.key.split('_');
      const panel = parts[2];
      const meta = parts.slice(3).join('_');
      const newValue = ev.newValue || '';
      qsa(`.meta .small[data-panel="${panel}"][data-meta="${meta}"]`).forEach(el=>{
        if (el.innerText !== newValue) el.innerText = newValue;
      });
    }
    // labels
    if (ev.key.startsWith('grades_label_')){
      const labelKey = ev.key.replace('grades_label_','');
      const newLabel = ev.newValue || '';
      qsa(`[data-label-key="${labelKey}"]`).forEach(el => {
        if (el.innerText !== newLabel) el.innerText = newLabel;
      });
      qsa(`.meta .meta-label[data-meta-key="${labelKey}"]`).forEach(el=>{
        if (el.innerText !== newLabel) el.innerText = newLabel;
      });
    }
    // panels (subject rows)
    if (ev.key && ev.key.startsWith('grades_panel_')){
      const panelId = ev.key.replace('grades_panel_','');
      const panel = document.querySelector(`.panel[data-panel="${panelId}"]`);
      if (panel) loadPanelFromStorage(panel);
    }
    // students - only refresh if this change belongs to the current teacher/admin
    if (ev.key && ev.key.startsWith('grades_students_')){
      const parts = ev.key.split('_');
      const panelId = parts.pop();
      const teacherInKey = parts.slice(2).join('_');
      const currentTeacher = localStorage.getItem('teacherId') || 'anon';
      if (teacherInKey === currentTeacher) {
        renderStudentsForPanel(panelId);
        updateStudentsStats(panelId);
      }
    }
    // logo
    if (ev.key === 'grades_logo') loadLogo();
    // topbar name
    if (ev.key === 'fullName'){
      const n = ev.newValue||'';
      qsa('.user-name').forEach(el=>el.textContent = n);
    }
  });

  /* =====================
     Panel Creation
     ===================== */
  const panelConfigs = [
    { id:'A', title:'1 Year - 1st Trimester', meta: { 'school-year':'2024-2025', 'term':'Third', 'course':'ITS - Academic Track', 'year-level':'COLLAGE', 'enrollment-status':'—' } },
    { id:'B', title:'Grades - Panel B', meta: { 'school-year':'2023-2024', 'term':'Second', 'course':'Senior High School - Academic Track', 'year-level':'Grade 12', 'enrollment-status':'—' } },
    { id:'C', title:'Grades - Panel C', meta: { 'school-year':'2023-2024', 'term':'First', 'course':'Senior High School - Academic Track', 'year-level':'Grade 12', 'enrollment-status':'—' } }
  ];

  function createPanels(){
    const panelsRoot = qs('#panels-root');
    panelsRoot.innerHTML = '';

    panelConfigs.forEach((cfg, idx)=>{
      const panel = document.createElement('div');
      panel.className = 'panel';
      panel.dataset.panel = cfg.id;

      // Title
      const title = document.createElement('h2');
      title.className = 'panel-title';
      title.setAttribute('contenteditable', 'true');
      title.dataset.panel = cfg.id;
      title.textContent = loadPanelTitle(cfg.id, cfg.title);
      panel.appendChild(title);

      // Meta
      const meta = document.createElement('div');
      meta.className = 'meta';
      meta.setAttribute('role', 'list');
      ['school-year','term','course','year-level','enrollment-status'].forEach(metaKey => {
        const metaLabels = {
          'school-year':'School Year',
          'term':'Term',
          'course':'Course',
          'year-level':'Year Level',
          'enrollment-status':'Enrollment Status'
        };
        const item = document.createElement('div');
        item.className = 'item';
        item.setAttribute('role', 'listitem');

        const strong = document.createElement('strong');
        const label = document.createElement('span');
        label.className = 'meta-label editable-hint';
        label.setAttribute('contenteditable', 'true');
        label.dataset.metaKey = metaKey;
        label.textContent = loadLabel(metaKey, metaLabels[metaKey]);
        strong.appendChild(label);
        item.appendChild(strong);

        const small = document.createElement('div');
        small.className = 'small';
        small.setAttribute('contenteditable', 'true');
        small.setAttribute('role', 'textbox');
        small.dataset.meta = metaKey;
        small.dataset.panel = cfg.id;
        small.textContent = loadMetaField(cfg.id, metaKey, cfg.meta[metaKey] || '');
        item.appendChild(small);
        meta.appendChild(item);
      });
      panel.appendChild(meta);

      // Controls for subjects
      const controls = document.createElement('div');
      controls.className = 'controls';
      ['add-row','export-csv','export-json','save-panel','load-default'].forEach(action => {
        const btn = document.createElement('button');
        btn.className = (action === 'load-default') ? 'btn secondary' : 'btn';
        btn.setAttribute('data-action', action);
        btn.textContent = action === 'add-row' ? 'Add Row' :
                          action === 'export-csv' ? 'Export CSV' :
                          action === 'export-json' ? 'Export JSON' :
                          action === 'save-panel' ? 'Save Panel' :
                          'Load Default';
        controls.appendChild(btn);
      });
      panel.appendChild(controls);

      // Subjects table
      const table = document.createElement('table');
      table.className = 'grades-table';
      table.setAttribute('aria-label', 'Subjects table');
      const thead = document.createElement('thead');
      const headerRow = document.createElement('tr');
      const headers = [
        { title:'#', width:'40px' },
        { title:'Subject Code', width:'140px' },
        { title:'Subject Title' },
        { title:'Professor', width:'220px' },
        { title:'Units', width:'80px', right:true },
        { title:'Section', width:'140px' },
        { title:'Average', width:'140px', right:true },
        { title:'Grade Status', width:'120px' },
        { title:'', width:'40px' }
      ];
      headers.forEach(h => {
        const th = document.createElement('th');
        if (h.width) th.style.width = h.width;
        if (h.right) th.classList.add('right');
        th.textContent = h.title;
        headerRow.appendChild(th);
      });
      thead.appendChild(headerRow);
      table.appendChild(thead);
      const tbody = document.createElement('tbody');
      table.appendChild(tbody);
      panel.appendChild(table);

      // Stats for subjects
      const stats = document.createElement('div');
      stats.className = 'stats';
      stats.style.marginTop = '12px';
      const stat1 = document.createElement('div');
      stat1.className = 'stat';
      stat1.innerHTML = '<strong>Total Units</strong><div class="small" data-total-units>0.00</div>';
      const stat2 = document.createElement('div');
      stat2.className = 'stat';
      stat2.innerHTML = '<strong>Weighted Avg</strong><div class="small" data-weighted-avg>—</div>';
      stats.appendChild(stat1);
      stats.appendChild(stat2);
      panel.appendChild(stats);

      // Students area
      const studentsArea = document.createElement('div');
      studentsArea.className = 'students-area';
      studentsArea.setAttribute('aria-live', 'polite');

      const studentsControls = document.createElement('div');
      studentsControls.className = 'students-controls';
      const studentsLabel = document.createElement('div');
      studentsLabel.className = 'small-muted';
      studentsLabel.textContent = 'Students — enter names and their grade for this panel. Converted grade shows (GP (percent)).';
      studentsControls.appendChild(studentsLabel);

      const studentsButtonGroup = document.createElement('div');
      studentsButtonGroup.style.marginLeft = 'auto';
      studentsButtonGroup.style.display = 'flex';
      studentsButtonGroup.style.gap = '8px';
      ['add-student','export-students','export-students-json'].forEach(action => {
        const btn = document.createElement('button');
        btn.className = 'btn';
        btn.setAttribute('data-action', action);
        btn.textContent = action === 'add-student' ? 'Add Student' :
                          action === 'export-students' ? 'Export CSV' :
                          'Export JSON';
        studentsButtonGroup.appendChild(btn);
      });
      studentsControls.appendChild(studentsButtonGroup);
      studentsArea.appendChild(studentsControls);

      const studentsWrapper = document.createElement('div');
      studentsWrapper.className = 'students-wrapper';
      studentsArea.appendChild(studentsWrapper);

      const studentsStats = document.createElement('div');
      studentsStats.className = 'stats';
      studentsStats.style.marginTop = '12px';
      const studentsStat1 = document.createElement('div');
      studentsStat1.className = 'stat';
      studentsStat1.innerHTML = '<strong>Students</strong><div class="small" data-total-students>0</div>';
      const studentsStat2 = document.createElement('div');
      studentsStat2.className = 'stat';
      studentsStat2.innerHTML = '<strong>Class Average</strong><div class="small" data-class-avg>—</div>';
      studentsStats.appendChild(studentsStat1);
      studentsStats.appendChild(studentsStat2);
      studentsArea.appendChild(studentsStats);

      panel.appendChild(studentsArea);
      panelsRoot.appendChild(panel);
    });
  }

  function loadDefaultIntoPanel(panel){
    const tbody = panel.querySelector('tbody');
    tbody.innerHTML = '';
    defaultSampleRows.forEach((r,i)=> tbody.appendChild(createRowElement(i+1, r)));
    attachRowHandlers(panel);
    reindexRows(tbody);
    recalcPanel(panel);
  }

  /* =====================
     Event Delegation
     ===================== */
  function attachEventDelegation(){
    document.body.addEventListener('click', (e)=>{
      // Subject-level actions
      const addRowBtn = e.target.closest('[data-action="add-row"]');
      if (addRowBtn){
        const panel = addRowBtn.closest('.panel');
        if (panel) addRowToPanel(panel);
        return;
      }
      const exportCsvBtn = e.target.closest('[data-action="export-csv"]');
      if (exportCsvBtn){
        const panel = exportCsvBtn.closest('.panel');
        if (panel) exportPanelCsv(panel);
        return;
      }
      const exportJsonBtn = e.target.closest('[data-action="export-json"]');
      if (exportJsonBtn){
        const panel = exportJsonBtn.closest('.panel');
        if (panel) exportPanelJson(panel);
        return;
      }
      const savePanelBtn = e.target.closest('[data-action="save-panel"]');
      if (savePanelBtn){
        const panel = savePanelBtn.closest('.panel');
        if (panel){
          savePanelToStorage(panel);
          alert('Panel saved.');
        }
        return;
      }
      const loadDefaultBtn = e.target.closest('[data-action="load-default"]');
      if (loadDefaultBtn){
        const panel = loadDefaultBtn.closest('.panel');
        if (panel) loadDefaultIntoPanel(panel);
        return;
      }

      // Student-level actions
      const addStudentBtn = e.target.closest('[data-action="add-student"]');
      if (addStudentBtn){
        const panel = addStudentBtn.closest('.panel');
        if (!panel) return;
        const panelId = panel.dataset.panel;
        const arr = loadStudents(panelId);
        arr.push({ id:'', name:'', grade:'' });
        saveStudents(panelId, arr);
        renderStudentsForPanel(panelId);
        updateStudentsStats(panelId);
        setTimeout(()=>{
          const last = panel.querySelector('.students-wrapper tbody tr:last-child');
          if (last){
            const nameInput = last.querySelector('td:nth-child(3) input');
            if (nameInput) nameInput.focus();
          }
        }, 50);
        return;
      }
      const exportStudentsBtn = e.target.closest('[data-action="export-students"]');
      if (exportStudentsBtn){
        const panel = exportStudentsBtn.closest('.panel');
        if (panel) exportStudentsCsv(panel.dataset.panel);
        return;
      }
      const exportStudentsJsonBtn = e.target.closest('[data-action="export-students-json"]');
      if (exportStudentsJsonBtn){
        const panel = exportStudentsJsonBtn.closest('.panel');
        if (panel) exportStudentsJson(panel.dataset.panel);
        return;
      }
    });
  }

  /* =====================
     Logout
     ===================== */
  function attachLogoutHandlers(){
    const logoutBtn = qs('#logout-btn');
    const lock = qs('#topbar-lock');
    if (logoutBtn && lock){
      logoutBtn.addEventListener('click', (ev)=>{
        ev.preventDefault();
        try{
          localStorage.removeItem('token');
          localStorage.removeItem('studentId');
          localStorage.removeItem('fullName');
          localStorage.removeItem('grades_user_name');
          localStorage.removeItem('grades_user_role');
        }catch(e){}
        // After clearing tokens, go back to the main index/login page instead of the search screen
        window.location.href = 'index.html';
      });
      lock.addEventListener('keydown', ev=>{
        if (ev.key==='Enter' || ev.key===' '){
          ev.preventDefault();
          logoutBtn.focus();
        }
      });
      lock.addEventListener('click', ()=> logoutBtn.focus());
    }
  }

  /* =====================
     Initialization
     ===================== */
  function init(){
    // no setup required for role here; calendar link handles it

    injectStyles();
    createDOM();
    attachLogoHandlers();
    createPanels();
    attachLabelEditing();
    attachMetaEditing();
    attachTitleEditing();
    attachEventDelegation();
    attachLogoutHandlers();

    // Fill panels
    document.querySelectorAll('.panel').forEach((panel, idx)=>{
      if (!loadPanelFromStorage(panel)){
        addRowToPanel(panel, defaultSampleRows[idx % defaultSampleRows.length]);
      }
      renderStudentsForPanel(panel.dataset.panel);
    });

    // Load logo and topbar name
    loadLogo();
    try{
      const stored = localStorage.getItem('fullName') || '';
      if (stored) qs('#topbar-user').textContent = stored;
    }catch(e){}
  }

  // Save before unload
  window.addEventListener('beforeunload', ()=>{
    document.querySelectorAll('.panel').forEach(panel=>{
      savePanelToStorage(panel);
      const pid = panel.dataset.panel;
      const st = loadStudents(pid);
      saveStudents(pid, st);
    });
  });

  // Run on DOMContentLoaded
  document.addEventListener('DOMContentLoaded', init);
  if (document.readyState === 'loading') return;
  init();
})();
