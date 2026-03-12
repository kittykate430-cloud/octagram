/**
 * Teacher Grades Portal - Pure JavaScript Implementation
 * Dynamically creates all HTML elements and applies styles
 */

(function () {
  'use strict';

  // CSS Styles
  const styles = `
    :root {
      --sidebar-width: 260px;
      --brand-green: #024F17;
      --muted: #6b7280;
      --panel-alpha: 0.94;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Georgia, serif;
      background-image: url("GIST.png");
      background-size: cover;
      background-position: center;
      background-attachment: fixed;
      min-height: 100vh;
      color: #1f2937;
    }

    /* Topbar */
    .topbar {
      position: fixed; left:0; right:0; top:0; height:56px;
      background: var(--brand-green); color:#fff;
      display:flex; align-items:center; justify-content:space-between;
      padding:0 18px; z-index:60; box-shadow:0 1px 0 rgba(0,0,0,0.12);
    }
    .topbar-left { display:flex; align-items:center; gap:10px; }
    .user-subject { text-transform:uppercase; font-size:14px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-right:6px; opacity:0.95; font-weight:700;}
    .topbar-center { display:flex; align-items:center; gap:6px; flex:0 1 auto; margin:0 auto; }
    .exam-tab { padding:8px 14px; background:rgba(255,255,255,0.2); color:#fff; border:none; border-radius:5px; cursor:pointer; font-size:13px; font-weight:700; white-space:nowrap; transition: all .16s ease; box-shadow: 0 2px 6px rgba(0,0,0,0.15); }
    .exam-tab:hover { background:rgba(255,255,255,0.35); transform: translateY(-1px); box-shadow: 0 3px 8px rgba(0,0,0,0.2); }
    .exam-tab.active { background:rgba(255,255,255,1); color:var(--brand-green); font-weight:800; box-shadow: 0 4px 12px rgba(0,0,0,0.25); }
    .topbar-right { display:flex; align-items:center; gap:10px; font-weight:600; }
    .user-name { text-transform:uppercase; font-size:14px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:360px; }

    /* Lock + logout UI */
    .lock-wrap { position: relative; display: inline-block; }
    .lock {
      width:36px;height:36px;border-radius:6px;background:rgba(255,255,255,0.95);
      display:inline-flex;align-items:center;justify-content:center;color:var(--brand-green);font-weight:700; margin-left:8px;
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
      margin-left: var(--sidebar-width);
      height: calc(100vh - 56px);
      overflow-y: auto;
      padding-top: 28px;
    }

    /* Sidebar */
    .sidebar {
      width:var(--sidebar-width);
      background: rgba(0,0,0,0.45);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      border-right:1px solid rgba(255,255,255,0.06);
      color:#fff;
      padding:18px;
      display:flex;
      flex-direction:column;
      gap:12px;
      align-self:stretch;
      overflow:auto;
    }
    .brand { text-align:center; }
    .brand h1 { margin:4px 0; font-size:18px; line-height:1; }
    .brand p { margin:0; font-size:12px; opacity:0.95; }
    
    .logo-wrap {
      margin:0 auto 12px auto;
      width:170px; height:170px;
      background: rgba(255,255,255,0.92);
      border-radius:50%; padding:10px;
      display:flex; align-items:center; justify-content:center; overflow:hidden;
      box-shadow:0 3px 8px rgba(0,0,0,0.12);
      position:relative; cursor:pointer;
    }
    .logo-wrap img { max-width:100%; max-height:100%; display:block; border-radius:50%; }
    .logo-placeholder { color:var(--brand-green); font-weight:700; text-align:center; padding:8px; }

    .logo-actions { display:none; }

    .btn { background:#fff; color:var(--brand-green); border:0; padding:8px 12px; border-radius:6px; cursor:pointer; font-weight:600; font-size:13px; }
    .btn.secondary { background:transparent; color:var(--brand-green); border:1px solid rgba(2,79,23,0.12); }

    nav.menu { margin-top:2px; border-top:1px solid rgba(255,255,255,0.06); padding-top:8px; flex:1; }
    nav .item { display:block; padding:12px 10px; color:rgba(255,255,255,0.95); text-decoration:none; border-radius:6px; margin:6px 4px; }
    nav .item.active { background:var(--brand-green); color:#fff; box-shadow: inset 0 -3px rgba(0,0,0,0.08); }

    main.content { flex:1; padding: 56px 28px 28px 28px; height:100vh; overflow:auto; margin-left: var(--sidebar-width); }
    /* Add a large gap above the transparent panel */
    .container { max-width:1100px; margin:48px auto 0 auto; }
    /* Move only the transparent part (students-area) down, restore original panel gap */
    .students-area { margin-top: 64px; background:rgba(255,255,255,0.98); padding:12px; border-radius:8px; box-shadow:0 6px 12px rgba(0,0,0,0.04); }

    .panel { background: rgba(255,255,255,var(--panel-alpha)); border-radius:8px; padding:18px; margin-bottom:18px; box-shadow:0 6px 16px rgba(31,41,55,0.06); }
    .panel h1 { margin:0 0 4px 0; color:#111827; text-align:left; display:inline-block; font-size:16px; font-weight:600; }
    .panel-subtitle { margin: 0 0 12px 0; color:#000; font-size:20px; font-weight:700; text-transform:uppercase; letter-spacing:0.5px; display:block; }
    .panel-title[contenteditable="true"] { display:inline-block; padding:6px 8px; border-radius:6px; min-width:180px; cursor:text; }

    .meta { display:flex; gap:12px; flex-wrap:wrap; justify-content:center; margin-bottom:12px; }
    .meta .item { background:#f8fafc; padding:10px 14px; border-radius:8px; font-size:14px; color:#111827; min-width:140px; text-align:center; }
    .meta .small[contenteditable="true"] { min-width:90px; padding:6px 8px; border-radius:6px; background:transparent; border:1px solid transparent; cursor:text; }
    .controls { display:flex; gap:8px; flex-wrap:wrap; justify-content:center; margin-bottom:12px; align-items:center; }

    .students-area { margin-top:8px; background:rgba(255,255,255,0.98); padding:12px; border-radius:8px; box-shadow:0 6px 12px rgba(0,0,0,0.04); }
    .students-controls { display:flex; gap:8px; align-items:center; margin-bottom:8px; }
    .students-wrapper { margin-top:6px; }
    .students-table { width:100%; border-collapse:collapse; }
    .students-table thead { background:var(--brand-green); color:#fff; }
    .students-table th, .students-table td { padding:8px; border:1px solid #e6eef0; font-size:13px; text-align:left; vertical-align:middle; }
    .students-table input[type="number"], .students-table input[type="text"] { width:100%; padding:6px 8px; border-radius:6px; border:1px solid #d1d5db; box-sizing:border-box; font-size:13px; }
    .small-muted { font-size:12px; color:var(--muted); }
    .tiny-btn { padding:6px 8px; border-radius:6px; background:#fff; border:1px solid #cfcfcf; cursor:pointer; }
    .danger { background:#ffecec; border-color:#ffbcbc; }

    .stats { display:flex; gap:18px; justify-content:flex-end; align-items:center; margin-top:8px; }
    .stat { background:#f8fafc; padding:8px 12px; border-radius:8px; font-size:14px; color:#111827; min-width:140px; text-align:center; }

    @media (max-width:900px) {
      .sidebar { display:none; }
      main.content { padding: 90px 14px 14px 14px; }
    }

    /* Teacher help widget */
    .gd-help {
      position: fixed;
      right: 18px;
      bottom: 18px;
      width: 64px;
      height: 64px;
      border-radius: 999px;
      background: linear-gradient(180deg,#00c66a,#016a34);
      color: white;
      display:flex;
      align-items:center;
      justify-content:center;
      font-weight:800;
      cursor:pointer;
      z-index: 2147483000;
      box-shadow: 0 12px 30px rgba(0,0,0,0.25);
      transition: transform .16s ease, box-shadow .16s ease, width .18s ease, height .18s ease, border-radius .18s ease;
      overflow: visible;
    }
    .gd-help:hover { transform: translateY(-6px); box-shadow: 0 18px 40px rgba(0,0,0,0.3); }
    .gd-help.gd-expanded { width: 380px; height: 460px; border-radius: 12px; padding: 12px; flex-direction: column; align-items: stretch; justify-content: flex-start; }
    .gd-hdr { display:flex; align-items:center; justify-content:space-between; gap:12px; color:#fff; }
    .gd-avatar { width:44px; height:44px; border-radius:8px; background: rgba(255,255,255,0.12); display:flex; align-items:center; justify-content:center; font-weight:900; }
    .gd-title { font-weight:900; font-size:15px; }
    .gd-sub { font-size:12px; opacity:0.95; margin-top:2px; }
    .gd-body { margin-top:10px; display:flex; flex-direction:column; gap:8px; flex:1 1 auto; color:#062215; }
    .gd-messages { flex:1 1 auto; overflow:auto; background:#fff; padding:10px; border-radius:8px; border:1px solid rgba(0,0,0,0.04); }
    .gd-msg { margin:6px 0; padding:8px 10px; border-radius:12px; max-width:84%; font-size:14px; line-height:1.3; }
    .gd-msg.gd-bot { background:#eaf9ef; color:#023a12; font-weight:700; align-self:flex-start; }
    .gd-msg.gd-user { background:#f3f4f6; color:#111827; font-weight:600; align-self:flex-end; }
    .gd-controls { display:flex; gap:8px; margin-top:8px; align-items:center; }
    .gd-input { flex:1; padding:10px; border-radius:8px; border:1px solid #fff2df; font-size:14px; }
    .gd-send { background:#016a34; color:#fff; border:0; padding:10px 12px; border-radius:8px; cursor:pointer; font-weight:800; }
    .gd-chips { display:flex; gap:8px; flex-wrap:wrap; margin-top:8px; }
    .gd-chip { background:#e9fff0; color:#016a34; padding:6px 10px; border-radius:999px; border:1px solid rgba(2,79,23,0.06); cursor:pointer; font-weight:800; font-size:13px; }
    .gd-close { background:transparent; border:0; color:#fff; font-weight:900; font-size:16px; cursor:pointer; }
    @media (max-width:420px) { .gd-help.gd-expanded { width:92%; right:4%; bottom:10px; height:64vh; } }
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
    if (percent === '' || percent === null || percent === undefined) return '—';
    const p = parseFloat(percent);
    if (isNaN(p)) return '—';
    const gp = percentToGradePoint(p);
    return `${gp} (${Math.round(p)})`;
  }

  function computeRemarks(grade) {
    if (grade === '' || typeof grade === 'undefined' || grade === null || isNaN(grade)) return '—';
    return grade >= 75 ? 'Pass' : 'Fail';
  }

  function studentsStorageKey(panelId) {
    const teacherId = localStorage.getItem('teacherId') || 'anon';
    return `grades_students_${teacherId}_${panelId}`;
  }

  async function saveStudents(panelId, students) {
    // Save to localStorage
    try {
      localStorage.setItem(studentsStorageKey(panelId), JSON.stringify(students));
    } catch (e) { }

    // Also save to IndexedDB - AWAIT this to ensure completion before showing alert
    await saveStudentsToDatabase(panelId, students);

    // Notify student portal(s) that grades were updated
    try {
      localStorage.setItem('grades_last_update', Date.now().toString());
    } catch (e) { }

    // Show custom modal with saved students and grades
    const saved = students.filter(s => typeof s.grade !== 'undefined' && s.grade !== '' && s.grade !== null);
    let msg = '';
    if (saved.length > 0) {
      msg = `<div style='font-size:15px;margin-bottom:10px;'>Grades saved for <b>${saved.length}</b> student${saved.length > 1 ? 's' : ''}:</div>`;
      msg += `<div style='max-height:180px;overflow:auto;'>`;
      saved.forEach(s => {
        msg += `<div style='margin-bottom:8px;line-height:1.5;'>ID: <span style='color:#222;'>${s.id}</span><br>Name: <span style='color:#222;'>${s.name}</span><br>Grade: <span style='color:#222;'>${s.grade}</span></div>`;
      });
      msg += `</div>`;
    } else {
      msg = `<div style='font-size:15px;'>No grades entered. Nothing was saved.</div>`;
    }
    showCenteredModal(msg);
  // Simple centered modal for feedback (replaces alert)
  function showCenteredModal(html) {
    let modal = document.getElementById('customCenteredModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'customCenteredModal';
      modal.innerHTML = `<div class='modal-bg'></div><div class='modal-content'></div>`;
      document.body.appendChild(modal);
      const style = document.createElement('style');
      style.textContent = `
        #customCenteredModal { position:fixed; left:0; top:0; width:100vw; height:100vh; z-index:99999; display:flex; align-items:center; justify-content:center; }
        #customCenteredModal .modal-bg { position:absolute; left:0; top:0; width:100vw; height:100vh; background:rgba(0,0,0,0.18); }
        #customCenteredModal .modal-content { position:relative; background:#fff; border-radius:10px; box-shadow:0 8px 32px rgba(0,0,0,0.13); padding:28px 32px 18px 32px; min-width:320px; max-width:90vw; max-height:80vh; overflow:auto; font-family:inherit; color:#222; text-align:left; }
        #customCenteredModal .modal-content button { margin-top:18px; background:#f3f4f6; color:#222; border:1px solid #e5e7eb; border-radius:6px; padding:7px 18px; font-size:15px; cursor:pointer; font-weight:400; transition:background .13s; }
        #customCenteredModal .modal-content button:hover { background:#e5e7eb; }
      `;
      document.head.appendChild(style);
    }
    modal.style.display = 'flex';
    modal.querySelector('.modal-content').innerHTML = html + `<div style='text-align:center;'><button id='modalCloseBtn'>OK</button></div>`;
    modal.querySelector('#modalCloseBtn').focus();
    modal.querySelector('#modalCloseBtn').onclick = function() {
      modal.style.display = 'none';
    };
    modal.querySelector('.modal-bg').onclick = function() {
      modal.style.display = 'none';
    };
    document.addEventListener('keydown', function escHandler(e) {
      if (e.key === 'Escape') {
        modal.style.display = 'none';
        document.removeEventListener('keydown', escHandler);
      }
    });
  }
  }

  async function saveStudentsToDatabase(panelId, students) {
    try {
      if (typeof db === 'undefined' || !db.isReady) {
        console.log('Database not ready, skipping save');
        return;
      }
      // Get teacher identity and subject
      const teacherId = localStorage.getItem('teacherId') || 'unknown-teacher';
      const fullName = localStorage.getItem('fullName') || '';
      const subject = localStorage.getItem('teacher_subject') || 'General';
      // Save each student's grade as a grade record
      for (const student of students) {
        if (student.id && typeof student.grade !== 'undefined' && student.grade !== '') {
          try {
            const gradeRecord = {
              studentId: student.id,
              teacherId: teacherId,
              teacherName: fullName,
              subject: subject,
              score: parseFloat(student.grade),
              gradePoint: percentToGradePoint(student.grade),
              semester: panelId,
              panel: panelId,
              subjectTitle: subject,
              period: new Date().toISOString()
            };
            await db.addGrade(gradeRecord);
            console.log('Saved grade record:', gradeRecord);
          } catch (error) {
            console.error('Error saving grade for student', student.id, error);
          }
        }
      }
      console.log('Grades saved to database');
    } catch (error) {
      console.error('Error saving students to database:', error);
    }
  }

  function loadStudents(panelId) {
    try { const s = localStorage.getItem(studentsStorageKey(panelId)); return s ? JSON.parse(s) : []; } catch (e) { return []; }
  }

  // Initialize default students
  function initializeDefaultStudents() {
    const midterm = [
{ id: "TVET-C0624-6219", name: "ACER, LEOBIN F." },
{ id: "TVET-C0624-6229", name: "ADRIAS, MARK E" },
{ id: "TVET-C0624-6223", name: "AGEO, MARCINA D." },
{ id: "TVET-C0724-6249", name: "AZICATE, SHARMAE V." },
{ id: "TVET-C0724-6250", name: "AUSTRIA, MARTIN JOE M" },
{ id: "TVET-C0724-6283", name: "BERDIN, BRAYAN JAY M." },
{ id: "TVET-C0624-6221", name: "CEPE, ANGEL ANN M." },
{ id: "TVET-C0724-6266", name: "DELA CRUZ, ANIKA B." },
{ id: "TVET-C0624-6220", name: "DELA CRUZ, IYA NECOLE A." },
{ id: "TVET-C0724-6272", name: "DELOS REYES, ERIKA C." },
{ id: "TVET-C0724-6240", name: "ESPINOSA, IVAN S." },
{ id: "TVET-CO724-6276", name: "FAMILARAN, MYRA C." },
{ id: "TVET-C0624-6215", name: "FAUSTINO, VERNICE LAWRENCE M." },
{ id: "TVET-CO724-6282", name: "GORGONIA, JHUNIE MAE S." },
{ id: "TVET-C0624-6230", name: "GUTIERREZ, CHRISTIAN REI C." },
{ id: "TVET-C0725-6488", name: "MANANGAN, PAUL CHRISTIAN C." },
{ id: "TVET-CO724-6257", name: "MORCILLA, PRINCESS RAZEL V." },
{ id: "TVET-K0524-7346", name: "OMIS, ROBERT" },
{ id: "TVET-C0701-6238", name: "OROYO, ADRIAN KEITH C." },
{ id: "TVET-C0724-6244", name: "PADILLA, ROICE JONEL F." },
{ id: "TVET-C0624-6222", name: "PAJAROJA, MARLEENA" },
{ id: "TVET-K0624-7367", name: "PALIMA, BRITPRIL." },
{ id: "TVET-C0624-6227", name: "PALTOQUE, CLARENCE DAVE V." },
{ id: "TVET-C0724-6277", name: "PATIMAN, JOHN VER D." },
{ id: "TVET-CO723-6143", name: "RELUYA, GRACE JOY R." },
{ id: "TVET-C0624-6228", name: "REYES, CHARMEN C." },
{ id: "TVET-C0724-6248", name: "ROJO, MHIEL KRIZTEL A." },
{ id: "TVET-C0724-6286", name: "RULL, MARY FRANCE O." },
{ id: "TVET-C0724-6235", name: "SANTILLAN, JANE V." },
{ id: "TVET-C0727-6275", name: "SISON, JEMUEL F." },
{ id: "TVET-C0724-6242", name: "TANYAG, RUSSEL RAIN" },
{ id: "TVET-C0724-6247", name: "TANYAG, JHON PAUL V." },
{ id: "TVET-C0824-6313", name: "TIMOLA, MARK DANIEL L." },
{ id: "TVET-C0624-6225", name: "VERGARA, REYMOND P." }
    ];
    
        // Use the provided 34-student prelim list and create an alphabetized version
        const prelimList = [
          { id: "TVET-C0624-6219", name: "ACER, LEOBIN F." },
          { id: "TVET-C0624-6229", name: "ADRIAS, MARK E" },
          { id: "TVET-C0624-6223", name: "AGEO, MARCINA D." },
          { id: "TVET-C0724-6249", name: "AZICATE, SHARMAE V." },
          { id: "TVET-C0724-6250", name: "AUSTRIA, MARTIN JOE M" },
          { id: "TVET-C0724-6283", name: "BERDIN, BRAYAN JAY M." },
          { id: "TVET-C0624-6221", name: "CEPE, ANGEL ANN M." },
          { id: "TVET-C0724-6266", name: "DELA CRUZ, ANIKA B." },
          { id: "TVET-C0624-6220", name: "DELA CRUZ, IYA NECOLE A." },
          { id: "TVET-C0724-6272", name: "DELOS REYES, ERIKA C." },
          { id: "TVET-C0724-6240", name: "ESPINOSA, IVAN S." },
          { id: "TVET-CO724-6276", name: "FAMILARAN, MYRA C." },
          { id: "TVET-C0624-6215", name: "FAUSTINO, VERNICE LAWRENCE M." },
          { id: "TVET-CO724-6282", name: "GORGONIA, JHUNIE MAE S." },
          { id: "TVET-C0624-6230", name: "GUTIERREZ, CHRISTIAN REI C." },
          { id: "TVET-C0725-6488", name: "MANANGAN, PAUL CHRISTIAN C." },
          { id: "TVET-CO724-6257", name: "MORCILLA, PRINCESS RAZEL V." },
          { id: "TVET-K0524-7346", name: "OMIS, ROBERT" },
          { id: "TVET-C0701-6238", name: "OROYO, ADRIAN KEITH C." },
          { id: "TVET-C0724-6244", name: "PADILLA, ROICE JONEL F." },
          { id: "TVET-C0624-6222", name: "PAJAROJA, MARLEENA" },
          { id: "TVET-K0624-7367", name: "PALIMA, BRITPRIL." },
          { id: "TVET-C0624-6227", name: "PALTOQUE, CLARENCE DAVE V." },
          { id: "TVET-C0724-6277", name: "PATIMAN, JOHN VER D." },
          { id: "TVET-CO723-6143", name: "RELUYA, GRACE JOY R." },
          { id: "TVET-C0624-6228", name: "REYES, CHARMEN C." },
          { id: "TVET-C0724-6248", name: "ROJO, MHIEL KRIZTEL A." },
          { id: "TVET-C0724-6286", name: "RULL, MARY FRANCE O." },
          { id: "TVET-C0724-6235", name: "SANTILLAN, JANE V." },
          { id: "TVET-C0727-6275", name: "SISON, JEMUEL F." },
          { id: "TVET-C0724-6242", name: "TANYAG, RUSSEL RAIN" },
          { id: "TVET-C0724-6247", name: "TANYAG, JHON PAUL V." },
          { id: "TVET-C0824-6313", name: "TIMOLA, MARK DANIEL L." },
          { id: "TVET-C0624-6225", name: "VERGARA, REYMOND P." }
        ];

        const alphabetizedPrelim = prelimList.slice().sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));

        // Use alphabetizedPrelim as the default students for all panels when empty
        const defaultStudents = alphabetizedPrelim.slice();

    // Initialize each panel with the alphabetized prelim list when appropriate
    const panelIds = ['A', 'B', 'C', 'D'];
    panelIds.forEach(panelId => {
      const existing = loadStudents(panelId) || [];

      if (panelId === 'A') {
        // Always initialize Prelim with the original (unsorted) prelimList as provided
        const studentsWithGrades = prelimList.map(s => ({ ...s, grade: '' }));
        // Only overwrite if storage is empty or different length
        if (!existing.length || existing.length !== studentsWithGrades.length) {
          saveStudents(panelId, studentsWithGrades);
        }
      } else {
        // For B, C, D: initialize with alphabetized list ONLY if storage is empty
        // This preserves existing grades on page refresh
        if (!existing.length) {
          const studentsWithGrades = alphabetizedPrelim.map(s => ({ ...s, grade: '' }));
          saveStudents(panelId, studentsWithGrades);
        }
      }
    });
  }

  // Create DOM structure
  function createDOM() {
    // Topbar
    const topbar = document.createElement('div');
    topbar.className = 'topbar';
    topbar.setAttribute('role', 'banner');
    topbar.setAttribute('aria-label', 'Top bar');

    const topbarLeft = document.createElement('div');
    topbarLeft.className = 'topbar-left';

    const userSubject = document.createElement('div');
    userSubject.className = 'user-subject';
    userSubject.setAttribute('data-default', '');

    topbarLeft.appendChild(userSubject);

    // Exam period tabs
    const topbarCenter = document.createElement('div');
    topbarCenter.className = 'topbar-center';
    topbarCenter.setAttribute('role', 'tablist');
    topbarCenter.setAttribute('aria-label', 'Exam periods');

    const examPeriods = [
      { id: 'A', label: 'Prelim' },
      { id: 'B', label: 'Midterm' },
      { id: 'C', label: 'Pre-Final' },
      { id: 'D', label: 'Finals' }
    ];

    examPeriods.forEach(period => {
      const tab = document.createElement('button');
      tab.className = 'exam-tab';
      tab.setAttribute('data-panel', period.id);
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', period.id === 'A' ? 'true' : 'false');
      tab.textContent = period.label;
      topbarCenter.appendChild(tab);
    });

    const topbarRight = document.createElement('div');
    topbarRight.className = 'topbar-right';
    topbarRight.setAttribute('role', 'navigation');
    topbarRight.setAttribute('aria-label', 'User');

    const userName = document.createElement('div');
    userName.className = 'user-name';
    userName.setAttribute('data-default', 'AUSTRIA, MARTIN JOE MARABE');
    userName.textContent = 'AUSTRIA, MARTIN JOE MARABE';
    const studentCount = document.createElement('div');


    const lockWrap = document.createElement('div');
    lockWrap.className = 'lock-wrap';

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
    topbarRight.appendChild(userName);
    topbarRight.appendChild(lockWrap);
    topbar.appendChild(topbarLeft);
    topbar.appendChild(topbarCenter);
    topbar.appendChild(topbarRight);
    document.body.appendChild(topbar);

    // Add click handlers for exam tabs
    const examTabs = topbarCenter.querySelectorAll('.exam-tab');
    examTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const panelId = tab.getAttribute('data-panel');
        const panel = document.querySelector(`.panel[data-panel="${panelId}"]`);
        if (panel) {
          panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
          // Update active tab
          examTabs.forEach(t => {
            t.classList.remove('active');
            t.setAttribute('aria-selected', 'false');
          });
          tab.classList.add('active');
          tab.setAttribute('aria-selected', 'true');
          // Refresh Finals panel when switching to it to ensure it displays latest grades from all panels
          if (panelId === 'D') {
            renderStudentsForPanel('D');
            updatePanelStats('D');
          }
        }
      });
    });

    // Set initial active tab
    if (examTabs.length > 0) {
      examTabs[0].classList.add('active');
      examTabs[0].setAttribute('aria-selected', 'true');
    }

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
    logoImg.alt = 'GIST Logo';
    logoImg.src = 'gist.jpg';

    const logoPlaceholder = document.createElement('div');
    logoPlaceholder.id = 'logoPlaceholder';
    logoPlaceholder.className = 'logo-placeholder';
    logoPlaceholder.textContent = 'GIST Logo';
    logoPlaceholder.style.display = 'none';

    logoWrap.appendChild(logoImg);
    logoWrap.appendChild(logoPlaceholder);

    const nav = document.createElement('nav');
    nav.className = 'menu';
    nav.setAttribute('aria-label', 'Main menu');

    const gradesLink = document.createElement('a');
    gradesLink.className = 'item active';
    gradesLink.href = 'teacher-js.html';
    gradesLink.setAttribute('aria-current', 'page');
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
    main.setAttribute('role', 'main');

    const container = document.createElement('div');
    container.className = 'container';

    // Create panels
    const panelsData = [
      {
        id: 'A',
        title: 'Prelim',
        subtitle: '2nd Year - 1st Semester',
        schoolYear: '2025-2026',
        course: 'ITS - Academic Track',
        yearLevel: 'COLLEGE'
      },
      {
        id: 'B',
        title: 'Midterm',
        schoolYear: '2025-2026',
        course: 'Senior High School - Academic Track',
        yearLevel: 'Grade 12'
      },
      {
        id: 'C',
        title: 'Pre-Final',
        schoolYear: '2025-2026',
        course: 'Senior High School - Academic Track',
        yearLevel: 'Grade 12'
      },
      {
        id: 'D',
        title: 'Finals',
        schoolYear: '2025-2026',
        course: 'Senior High School - Academic Track',
        yearLevel: 'Grade 12'
      }
    ];

    panelsData.forEach(panelData => {
      const panel = document.createElement('div');
      panel.className = 'panel';
      panel.setAttribute('data-panel', panelData.id);
      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-label', `Grades panel ${panelData.id}`);

      const h2 = document.createElement('h2');
      const titleSpan = document.createElement('span');
      titleSpan.className = 'panel-title';
      titleSpan.setAttribute('contenteditable', 'true');
      titleSpan.setAttribute('data-panel', panelData.id);
      titleSpan.textContent = panelData.title;
      h2.appendChild(titleSpan);

      panel.appendChild(h2);

      if (panelData.subtitle) {
        const subtitle = document.createElement('p');
        subtitle.className = 'panel-subtitle';
        subtitle.textContent = panelData.subtitle;
        panel.appendChild(subtitle);
      }

      const meta = document.createElement('div');
      meta.className = 'meta';
      meta.setAttribute('role', 'list');

      const metaData = [
        { label: 'School Year', key: 'school-year', value: panelData.schoolYear },
        { label: 'Course', key: 'course', value: panelData.course },
        { label: 'Year Level', key: 'year-level', value: panelData.yearLevel }
      ];

      metaData.forEach(item => {
        const metaItem = document.createElement('div');
        metaItem.className = 'item';
        metaItem.setAttribute('role', 'listitem');

        const strong = document.createElement('strong');
        strong.textContent = item.label;

        const smallDiv = document.createElement('div');
        smallDiv.className = 'small';
        smallDiv.setAttribute('contenteditable', 'true');
        smallDiv.setAttribute('data-meta', item.key);
        smallDiv.setAttribute('data-panel', panelData.id);
        smallDiv.textContent = item.value;

        metaItem.appendChild(strong);
        metaItem.appendChild(smallDiv);
        meta.appendChild(metaItem);
      });

      const controls = document.createElement('div');
      controls.className = 'controls';
      controls.setAttribute('aria-hidden', 'false');

      const actions = [
        { text: 'Add Row', action: 'add-student', secondary: false },
        { text: 'Export CSV', action: 'export-students', secondary: false },
        { text: 'Save Panel', action: 'save-students', secondary: false }
      ];

      actions.forEach(a => {
        const btn = document.createElement('button');
        btn.className = a.secondary ? 'btn secondary' : 'btn';
        btn.setAttribute('data-action', a.action);
        btn.textContent = a.text;
        if (a.action === 'add-student') {
          btn.disabled = true;
          btn.title = 'Adding rows is disabled';
        }
        controls.appendChild(btn);
      });

      const studentsArea = document.createElement('div');
      studentsArea.className = 'students-area';
      studentsArea.setAttribute('aria-live', 'polite');

      const studentsControls = document.createElement('div');
      studentsControls.className = 'students-controls';

      const smallMuted = document.createElement('div');
      smallMuted.className = 'small-muted';
      smallMuted.textContent = 'Students — enter names and their grade for this panel. Converted grade shows (GP (percent)).';

      studentsControls.appendChild(smallMuted);

      const studentsWrapper = document.createElement('div');
      studentsWrapper.className = 'students-wrapper';

      studentsArea.appendChild(studentsControls);
      studentsArea.appendChild(studentsWrapper);

      const stats = document.createElement('div');
      stats.className = 'stats';
      stats.style.marginTop = '12px';

      const totalStudentsDiv = document.createElement('div');
      totalStudentsDiv.className = 'stat';
      totalStudentsDiv.innerHTML = '<strong>Students</strong><div class="small" data-total-students>0</div>';

      stats.appendChild(totalStudentsDiv);

      if (panelData.id === 'D') {
        // Don't show GWA stat in Finals anymore
      }

      panel.appendChild(h2);
      panel.appendChild(meta);
      panel.appendChild(controls);
      panel.appendChild(studentsArea);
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
    widget.id = 'gdTeacherHelp';
    widget.className = 'gd-help';
    widget.setAttribute('role', 'dialog');
    widget.setAttribute('aria-label', 'Teacher Help');
    widget.setAttribute('tabindex', '0');

    const collapsed = document.createElement('div');
    collapsed.id = 'gdTCollapsed';
    collapsed.style.cssText = 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:20px';
    collapsed.textContent = '🛠';

    const expanded = document.createElement('div');
    expanded.id = 'gdTExpanded';
    expanded.style.cssText = 'display:none;width:100%;height:100%;flex-direction:column;color:#fff';

    const header = document.createElement('div');
    header.className = 'gd-hdr';

    const headerLeft = document.createElement('div');
    headerLeft.style.cssText = 'display:flex;gap:10px;align-items:center';

    const avatar = document.createElement('div');
    avatar.className = 'gd-avatar';
    avatar.textContent = 'TC';

    const titleDiv = document.createElement('div');
    const title = document.createElement('div');
    title.className = 'gd-title';
    title.textContent = 'Teacher Help';

    const subtitle = document.createElement('div');
    subtitle.className = 'gd-sub';
    subtitle.textContent = 'Editing & student management';

    titleDiv.appendChild(title);
    titleDiv.appendChild(subtitle);
    headerLeft.appendChild(avatar);
    headerLeft.appendChild(titleDiv);

    const headerRight = document.createElement('div');
    const closeBtn = document.createElement('button');
    closeBtn.id = 'gdTClose';
    closeBtn.className = 'gd-close';
    closeBtn.setAttribute('aria-label', 'Close help');
    closeBtn.textContent = '✕';

    headerRight.appendChild(closeBtn);
    header.appendChild(headerLeft);
    header.appendChild(headerRight);

    const body = document.createElement('div');
    body.className = 'gd-body';

    const messages = document.createElement('div');
    messages.id = 'gdTMessages';
    messages.className = 'gd-messages';
    messages.setAttribute('role', 'log');
    messages.setAttribute('aria-live', 'polite');

    const chips = document.createElement('div');
    chips.className = 'gd-chips';
    chips.id = 'gdTChips';

    const chipTexts = [
      "Can't edit grades",
      "Can't add student name",
      'Student is incomplete',
      'Rows disappear after save',
      'Permission error'
    ];

    chipTexts.forEach(text => {
      const chip = document.createElement('button');
      chip.className = 'gd-chip';
      chip.setAttribute('data-q', text);
      chip.textContent = text;
      chips.appendChild(chip);
    });

    const controls = document.createElement('div');
    controls.className = 'gd-controls';

    const input = document.createElement('input');
    input.id = 'gdTInput';
    input.className = 'gd-input';
    input.placeholder = "Describe your problem (e.g. 'Can't add student name')";
    input.setAttribute('aria-label', 'Help input');

    const send = document.createElement('button');
    send.id = 'gdTSend';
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

  // Render students table for a panel
  function renderStudentsForPanel(panelId) {
    const panel = document.querySelector(`.panel[data-panel="${panelId}"]`);
    if (!panel) return;
    const wrapper = panel.querySelector('.students-wrapper');
    let students = loadStudents(panelId);

    // If no students in localStorage for this panel, initialize with default students
    if (!students || students.length === 0) {
      const defaultStudents = [
        { id: "TVET-C0624-6219", name: "ACER, LEOBIN F." },
        { id: "TVET-C0624-6229", name: "ADRIAS, MARK E" },
        { id: "TVET-C0624-6223", name: "AGEO, MARCINA D." },
        { id: "TVET-C0724-6249", name: "AZICATE, SHARMAE V." },
        { id: "TVET-C0724-6250", name: "AUSTRIA, MARTIN JOE M" },
        { id: "TVET-C0724-6283", name: "BERDIN, BRAYAN JAY M." },
        { id: "TVET-C0624-6221", name: "CEPE, ANGEL ANN M." },
        { id: "TVET-C0724-6266", name: "DELA CRUZ, ANIKA B." },
        { id: "TVET-C0624-6220", name: "DELA CRUZ, IYA NECOLE A." },
        { id: "TVET-C0724-6272", name: "DELOS REYES, ERIKA C." },
        { id: "TVET-C0724-6240", name: "ESPINOSA, IVAN S." },
        { id: "TVET-CO724-6276", name: "FAMILARAN, MYRA C." },
        { id: "TVET-C0624-6215", name: "FAUSTINO, VERNICE LAWRENCE M." },
        { id: "TVET-CO724-6282", name: "GORGONIA, JHUNIE MAE S." },
        { id: "TVET-C0624-6230", name: "GUTIERREZ, CHRISTIAN REI C." },
        { id: "TVET-C0725-6488", name: "MANANGAN, PAUL CHRISTIAN C." },
        { id: "TVET-CO724-6257", name: "MORCILLA, PRINCESS RAZEL V." },
        { id: "TVET-K0524-7346", name: "OMIS, ROBERT" },
        { id: "TVET-C0701-6238", name: "OROYO, ADRIAN KEITH C." },
        { id: "TVET-C0724-6244", name: "PADILLA, ROICE JONEL F." },
        { id: "TVET-C0624-6222", name: "PAJAROJA, MARLEENA" },
        { id: "TVET-K0624-7367", name: "PALIMA, BRITPRIL." },
        { id: "TVET-C0624-6227", name: "PALTOQUE, CLARENCE DAVE V." },
        { id: "TVET-C0724-6277", name: "PATIMAN, JOHN VER D." },
        { id: "TVET-CO723-6143", name: "RELUYA, GRACE JOY R." },
        { id: "TVET-C0624-6228", name: "REYES, CHARMEN C." },
        { id: "TVET-C0724-6248", name: "ROJO, MHIEL KRIZTEL A." },
        { id: "TVET-C0724-6286", name: "RULL, MARY FRANCE O." },
        { id: "TVET-C0724-6235", name: "SANTILLAN, JANE V." },
        { id: "TVET-C0727-6275", name: "SISON, JEMUEL F." },
        { id: "TVET-C0724-6242", name: "TANYAG, RUSSEL RAIN" },
        { id: "TVET-C0724-6247", name: "TANYAG, JHON PAUL V." },
        { id: "TVET-C0824-6313", name: "TIMOLA, MARK DANIEL L." },
        { id: "TVET-C0624-6225", name: "VERGARA, REYMOND P." }
      ];
      students = defaultStudents.map(s => ({ ...s, grade: '' }));
      saveStudents(panelId, students);
    }

    const tbl = document.createElement('table');
    tbl.className = 'students-table';

    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');
    let headers = ['#', 'Student ID', 'Student Name'];
    
    // Add grade columns based on panel
    if (panelId === 'D') {
      // Finals: show all grades plus GWA
      headers = headers.concat(['Prelim', 'Midterm', 'Pre-Final', 'Finals', 'Converted', 'Remarks', 'GWA']);
    } else {
      headers = headers.concat(['Grade', 'Converted', 'Remarks']);
    }
    
    headers.forEach(h => {
      const th = document.createElement('th');
      th.textContent = h;
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    tbl.appendChild(thead);

    const tbody = document.createElement('tbody');

    students.forEach((st, i) => {
      const tr = document.createElement('tr');

      const idxTd = document.createElement('td');
      idxTd.textContent = i + 1;
      tr.appendChild(idxTd);

      const idTd = document.createElement('td');
      idTd.textContent = st.id || '';
      tr.appendChild(idTd);

      const nameTd = document.createElement('td');
      nameTd.textContent = st.name || '';
      tr.appendChild(nameTd);

      if (panelId === 'D') {
        // Finals panel: show grades from all panels, but only after Save Panel
        const studentId = st.id;
        const panelGrades = {};
        const panelNames = { 'A': 'Prelim', 'B': 'Midterm', 'C': 'Pre-Final', 'D': 'Finals' };
        ['A', 'B', 'C', 'D'].forEach(pId => {
          const panelStudents = loadStudents(pId);
          const student = panelStudents.find(s => s.id === studentId);
          // Accept valid grades (numbers or numeric strings)
          if (student && student.grade !== '' && student.grade !== null && !isNaN(student.grade)) {
            panelGrades[pId] = parseFloat(student.grade);
          } else {
            panelGrades[pId] = '';
          }
        });
        // Log for debugging
        if (Object.values(panelGrades).some(g => g !== '')) {
          console.log(`[Finals] Student ${studentId}: A=${panelGrades['A']}, B=${panelGrades['B']}, C=${panelGrades['C']}, D=${panelGrades['D']}`);
        }
        // Display Prelim grade
        const prelimTd = document.createElement('td');
        prelimTd.textContent = panelGrades['A'] !== '' ? panelGrades['A'] : '';
        tr.appendChild(prelimTd);
        // Display Midterm grade
        const midtermTd = document.createElement('td');
        midtermTd.textContent = panelGrades['B'] !== '' ? panelGrades['B'] : '';
        tr.appendChild(midtermTd);
        // Display Pre-Final grade
        const prefinalTd = document.createElement('td');
        prefinalTd.textContent = panelGrades['C'] !== '' ? panelGrades['C'] : '';
        tr.appendChild(prefinalTd);
        
        // Declare Converted and Remarks TDs before grade input
        const convTd = document.createElement('td');
        convTd.textContent = formatAverageDisplay(st.grade);
        
        const remarksTd = document.createElement('td');
        remarksTd.textContent = computeRemarks(st.grade);
        
        // Display Finals grade (editable)
        const gradeTd = document.createElement('td');
        const gradeInput = document.createElement('input');
        gradeInput.type = 'number';
        gradeInput.min = '0';
        gradeInput.max = '100';
        gradeInput.step = '1';
        gradeInput.value = (typeof st.grade === 'number' && st.grade !== '') ? st.grade : '';
        gradeInput.addEventListener('input', (e) => {
          st.grade = e.target.value ? parseFloat(e.target.value) : '';
          // Update display in real-time
          convTd.textContent = formatAverageDisplay(st.grade);
          remarksTd.textContent = computeRemarks(st.grade);
          updateGWAForStudent(st.id);
          // Also refresh panel statistics in case this grade affects the class average
          updatePanelStats(panelId);
          // Auto-save to localStorage for Finals panel to use
          try {
            const arr = loadStudents(panelId);
            const idx = arr.findIndex(s => s.id === st.id);
            if (idx >= 0) {
              arr[idx] = st;
              localStorage.setItem(studentsStorageKey(panelId), JSON.stringify(arr));
            }
          } catch (e) { }
        });
        gradeTd.appendChild(gradeInput);
        tr.appendChild(gradeTd);
        tr.appendChild(convTd);
        tr.appendChild(remarksTd);
      } else {
        // Other panels: single grade column, auto-saves as grades are entered
        
        // Declare Converted and Remarks TDs before grade input
        const convTd = document.createElement('td');
        convTd.textContent = formatAverageDisplay(st.grade);
        
        const remarksTd = document.createElement('td');
        remarksTd.textContent = computeRemarks(st.grade);
        
        const gradeTd = document.createElement('td');
        const gradeInput = document.createElement('input');
        gradeInput.type = 'number';
        gradeInput.min = '0';
        gradeInput.max = '100';
        gradeInput.step = '1';
        gradeInput.value = (typeof st.grade === 'number' && st.grade !== '') ? st.grade : '';
        gradeInput.addEventListener('input', (e) => {
          st.grade = e.target.value ? parseFloat(e.target.value) : '';
          // Update display in real-time
          convTd.textContent = formatAverageDisplay(st.grade);
          remarksTd.textContent = computeRemarks(st.grade);
          // When any grade changes we may need to update overall GWA if a Finals grade exists
          updateGWAForStudent(st.id);
          // Refresh panel statistics for this panel
          updatePanelStats(panelId);
          // Auto-save to localStorage for Finals panel to use
          try {
            const arr = loadStudents(panelId);
            const idx = arr.findIndex(s => s.id === st.id);
            if (idx >= 0) {
              arr[idx] = st;
              localStorage.setItem(studentsStorageKey(panelId), JSON.stringify(arr));
            }
          } catch (e) { }
        });
        gradeTd.appendChild(gradeInput);
        tr.appendChild(gradeTd);
        tr.appendChild(convTd);
        tr.appendChild(remarksTd);
      }

      // Add GWA column for Finals panel
      if (panelId === 'D') {
        const gwaTd = document.createElement('td');
        const studentId = st.id;
        
        // Compute GWA for this student across all panels
        const panelIds = ['A', 'B', 'C', 'D'];
        const grades = [];
        panelIds.forEach(pId => {
          const panelStudents = loadStudents(pId);
          const student = panelStudents.find(s => s.id === studentId);
          // Accept valid grades (numbers or numeric strings)
          if (student && student.grade !== '' && student.grade !== null && !isNaN(student.grade)) {
            grades.push(parseFloat(student.grade));
          }
        });
        
        if (grades.length > 0) {
          const avgGrade = grades.reduce((a, b) => a + b, 0) / grades.length;
          gwaTd.textContent = formatAverageDisplay(avgGrade);
        } else {
          gwaTd.textContent = '—';
        }
        
        tr.appendChild(gwaTd);
      }

      tbody.appendChild(tr);
    });

    tbl.appendChild(tbody);

    wrapper.innerHTML = '';
    wrapper.appendChild(tbl);

    updatePanelStats(panelId);
  }

  // Update GWA display for a specific student in Finals panel
  function updateGWAForStudent(studentId) {
    const panel = document.querySelector(`.panel[data-panel="D"]`);
    if (!panel) return;
    
    const tbody = panel.querySelector('tbody');
    if (!tbody) return;
    
    // Find the row for this student
    const rows = Array.from(tbody.querySelectorAll('tr'));
    const row = rows.find((tr, idx) => {
      // Get the student ID from the second column (index 1)
      return tr.cells[1] && tr.cells[1].textContent === studentId;
    });
    
    if (!row) return;
    
    // Get all grades for this student across panels A, B, C, D
    const panelIds = ['A', 'B', 'C', 'D'];
    const grades = [];
    panelIds.forEach(pId => {
      const panelStudents = loadStudents(pId);
      const student = panelStudents.find(s => s.id === studentId);
      // Accept valid grades (numbers or numeric strings)
      if (student && student.grade !== '' && student.grade !== null && !isNaN(student.grade)) {
        grades.push(parseFloat(student.grade));
      }
    });
    
    // Update GWA column (last column for Finals)
    const gwaTd = row.cells[row.cells.length - 1];
    if (gwaTd) {
      if (grades.length > 0) {
        const avgGrade = grades.reduce((a, b) => a + b, 0) / grades.length;
        gwaTd.textContent = formatAverageDisplay(avgGrade);
      } else {
        gwaTd.textContent = '—';
      }
    }
  }

  // Compute GWA across all panels
  function computeGWA() {
    const panelIds = ['A', 'B', 'C', 'D'];
    const allStudentGrades = {}; // Map of studentId -> array of grades

    // Collect grades from all panels
    panelIds.forEach(panelId => {
      const students = loadStudents(panelId);
      students.forEach(s => {
        // Accept valid grades (numbers or numeric strings)
        if (s.id && s.grade !== '' && s.grade !== null && !isNaN(s.grade)) {
          if (!allStudentGrades[s.id]) allStudentGrades[s.id] = [];
          allStudentGrades[s.id].push(parseFloat(s.grade));
        }
      });
    });

    // Compute average across all panels per student, then overall
    const allAverages = [];
    Object.values(allStudentGrades).forEach(grades => {
      const sum = grades.reduce((a, b) => a + b, 0);
      const avg = sum / grades.length;
      allAverages.push(avg);
    });

    if (!allAverages.length) return null;
    const gwaSum = allAverages.reduce((a, b) => a + b, 0);
    return gwaSum / allAverages.length;
  }

  // Update panel statistics
  function updatePanelStats(panelId) {
    const panel = document.querySelector(`.panel[data-panel="${panelId}"]`);
    if (!panel) return;
    const students = loadStudents(panelId);
    const totalEl = panel.querySelector('[data-total-students]');
    const avgEl = panel.querySelector('[data-class-avg]');

    const count = students.length;
    if (totalEl) totalEl.textContent = count;
    if (avgEl) {
      if (panelId === 'D') {
        // Show GWA for Final panel
        const gwa = computeGWA();
        avgEl.textContent = gwa !== null ? formatAverageDisplay(gwa) : '—';
      } else {
        // Show class average for other panels
        const numericGrades = (students || []).map(s => (typeof s.grade === 'number' ? s.grade : NaN)).filter(g => !isNaN(g));
        if (!numericGrades.length) avgEl.textContent = '—';
        else {
          const sum = numericGrades.reduce((a, b) => a + b, 0);
          const avgPercent = sum / numericGrades.length;
          avgEl.textContent = formatAverageDisplay(avgPercent);
        }
      }
    }
  }

  // Export functions
  function exportStudentsCsv(panelId) {
    const students = loadStudents(panelId);
    const headers = ['Student ID', 'Student Name', 'Grade (pct)', 'Converted (GP)', 'Remarks'];
    const lines = [headers.join(',')];
    students.forEach(s => {
      const pct = (typeof s.grade === 'number') ? s.grade.toFixed(2) : '';
      const conv = (typeof s.grade === 'number') ? percentToGradePoint(s.grade) + ` (${Math.round(s.grade)})` : '';
      const row = [s.id || '', s.name || '', pct, conv, computeRemarks(s.grade)];
      const esc = row.map(v => {
        const str = String(v || '');
        return (str.includes('"') || str.includes(',') || str.includes('\n')) ? `"${str.replace(/"/g, '""')}"` : str;
      });
      lines.push(esc.join(','));
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `students-${panelId}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }



  // Initialize event delegations
  function initializeEventDelegation() {
    document.body.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const panel = btn.closest('.panel');
      if (!panel) return;
      const panelId = panel.dataset.panel;
      const action = btn.getAttribute('data-action');

      if (action === 'add-student') {
        const arr = loadStudents(panelId);
        arr.push({ id: '', name: '', grade: '' });
        await saveStudents(panelId, arr);
        renderStudentsForPanel(panelId);
        updatePanelStats(panelId);
        setTimeout(() => {
          const last = panel.querySelector('.students-wrapper tbody tr:last-child');
          if (last) {
            const nameInput = last.querySelector('td:nth-child(3) input');
            if (nameInput) nameInput.focus();
          }
        }, 50);
      } else if (action === 'export-students') {
        exportStudentsCsv(panelId);
      } else if (action === 'save-students') {
        try {
          const arr = loadStudents(panelId);
          // Collect grades from the DOM input fields
          const tableRows = panel.querySelectorAll('.students-wrapper tbody tr');
          tableRows.forEach((row, idx) => {
            const gradeInput = row.querySelector('input[type="number"]');
            if (gradeInput && arr[idx]) {
              const gradeValue = gradeInput.value;
              arr[idx].grade = gradeValue ? parseFloat(gradeValue) : '';
            }
          });
          await saveStudents(panelId, arr);
          showCenteredModal('<div style="font-size:15px;">Panel saved.</div>');
          // Refresh Finals panel immediately after saving to show updated grades
          if (panelId !== 'D') {
            renderStudentsForPanel('D');
            updatePanelStats('D');
          }
        } catch (e) {
          showCenteredModal('<div style="font-size:15px;">Save failed: ' + (e.message || 'Unknown error') + '</div>');
        }
      }
    });
  }

  // Update topbar from storage
  function updateTopbarFromStorage() {
    try {
      const nameRaw = localStorage.getItem('fullName') || localStorage.getItem('grades_user_name') || '';
      const subjectRaw = localStorage.getItem('teacher_subject') || '';
      const subjEl = document.querySelector('.topbar .user-subject');
      const nameEl = document.querySelector('.topbar .user-name');
      if (subjEl) {
        if (subjectRaw && subjectRaw.trim()) {
          subjEl.textContent = subjectRaw.trim().toUpperCase();
          subjEl.style.display = 'block';
        } else {
          subjEl.textContent = '';
          subjEl.style.display = 'none';
        }
      }
      if (nameEl) nameEl.textContent = nameRaw ? nameRaw.toUpperCase() : nameEl.getAttribute('data-default') || '';
    } catch (e) { }
  }

  // Initialize logout
  function initializeLogout() {
    const logoutBtn = document.getElementById('logout-btn');
    const lock = document.getElementById('topbar-lock');

    if (!logoutBtn || !lock) return;

    logoutBtn.addEventListener('click', (ev) => {
      ev.preventDefault();
      try {
        localStorage.removeItem('token');
        localStorage.removeItem('studentId');
        localStorage.removeItem('fullName');
        localStorage.removeItem('grades_user_name');
        localStorage.removeItem('grades_user_role');
      } catch (e) { }
      window.location.href = 'index.html';
    });

    // Export button
    const exportBtn = document.getElementById('export-btn');
    lock.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        logoutBtn.focus();
      }
    });

    lock.addEventListener('click', () => logoutBtn.focus());
  }

  // Initialize Help Desk
  function initializeHelpDeskWidget() {
    const widget = document.getElementById('gdTeacherHelp');
    const collapsed = document.getElementById('gdTCollapsed');
    const expanded = document.getElementById('gdTExpanded');
    const messages = document.getElementById('gdTMessages');
    const input = document.getElementById('gdTInput');
    const send = document.getElementById('gdTSend');
    const closeBtn = document.getElementById('gdTClose');
    const chips = document.querySelectorAll('.gd-chip');

    const KB = [
      {
        patterns: [/can't edit/i, /cannot edit/i, /edit grades/i],
        answer: "If you can't edit, confirm panel is not locked and you have teacher permissions. Try refreshing, check browser console for errors, and ensure you press 'Save Panel' after edits. If permissions are missing, contact admin."
      },
      {
        patterns: [/can't add student/i, /add student name/i, /add row/i],
        answer: "Use 'Add Row' to insert a student. If rows disappear after saving, check localStorage availability, or export (CSV) before saving as backup. Try in private mode to rule out extension interference."
      },
      {
        patterns: [/student incomplete/i, /incomplete/i],
        answer: "Incomplete status usually indicates missing grade components or requirements. Check the student's entries and required assessments; consult registrar if student submitted requirements but still marked incomplete."
      },
      {
        patterns: [/rows disappear/i, /saved but gone/i],
        answer: "If rows disappear after save, ensure localStorage isn't blocked, check console for quota errors, and export CSV before trying again. Also test in another browser/profile."
      },
      {
        patterns: [/permission/i, /access denied/i],
        answer: "Permission errors mean your account lacks the needed role. Confirm you're logged in with a teacher account created via Teacher Sign Up. For production, ask admin to grant grading rights."
      }
    ];

    const FALLBACK = "Try: 'Can't edit grades', 'Can't add student name', 'Student is incomplete', 'Rows disappear after save', or 'Permission error'.";
    const CHAT_KEY = 'gd_help_teacher_chat_v1';

    // Remove chat history logic: always clear previous messages on new question
    function saveChat() { /* No-op: no history */ }
    function loadChat() { return false; }

    function appendMsg(text, who = 'bot') {
      const d = document.createElement('div');
      d.className = 'gd-t-msg ' + (who === 'bot' ? 'gd-bot' : 'gd-user');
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

    function answerQuestion(q, opts) {
      if (!q || !q.trim()) {
        messages.innerHTML = '';
        appendMsg("Please describe the issue (e.g. 'Can't edit grades').", 'bot');
        saveChat();
        return;
      }

      // Prevent duplicate Q&A: if last Q&A matches, do not repeat
      const lastQ = messages.lastChild && messages.lastChild.previousSibling && messages.lastChild.previousSibling.textContent;
      const lastA = messages.lastChild && messages.lastChild.textContent;
      const qTrim = String(q).trim();
      const base = qTrim.replace(/[。\.!?！\s]+$/u, '');
      const userDisplay = base + '?';
      let ans = findAnswer(base) || FALLBACK;
      if (opts && opts.appendQuestionMarkToBot) {
        ans = String(ans).replace(/[。\.!?！\s]+$/u, '') + '?';
      }
      if (lastQ === userDisplay && lastA === ans) {
        return;
      }

      // Remove all previous messages (including intro)
      messages.innerHTML = '';

      appendMsg(userDisplay, 'user');
      saveChat();

      const typing = document.createElement('div');
      typing.className = 'gd-t-msg gd-bot';
      typing.textContent = '…';
      messages.appendChild(typing);
      messages.scrollTop = messages.scrollHeight;

      setTimeout(() => {
        typing.remove();
        appendMsg(ans, 'bot');
        saveChat();
      }, 350 + Math.random() * 500);
    }

    let expandedState = false;

    function expand() {
      if (expandedState) return;
      widget.classList.add('gd-expanded');
      collapsed.style.display = 'none';
      expanded.style.display = 'flex';
      // Always show only intro on expand (no history or Q&A)
      messages.innerHTML = '';
      appendMsg("Hi — I'm the Teacher Help Desk. Ask about editing grades, adding students, or permission issues.");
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

    widget.addEventListener('pointerenter', () => expand());
    widget.addEventListener('pointerleave', () => collapse());

    send.addEventListener('click', () => {
      const q = (input.value || '').trim();
      input.value = '';
      answerQuestion(q);
    });

    input.addEventListener('keydown', ev => {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        const q = (input.value || '').trim();
        input.value = '';
        answerQuestion(q);
      }
    });

    chips.forEach(c => {
      c.addEventListener('click', () => {
        const q = c.getAttribute('data-q') || c.textContent;
        try {
          input.value = q;
          input.focus();
        } catch (e) { }

        try {
          sessionStorage.removeItem(CHAT_KEY);
          messages.innerHTML = '';
        } catch (e) { }

        setTimeout(() => {
          const toSend = (input.value || '').trim() || q;
          input.value = '';
          answerQuestion(toSend, { appendQuestionMarkToBot: true });
        }, 120);
      });
    });

    closeBtn?.addEventListener('click', ev => {
      ev.stopPropagation();
      collapse();
    });

    collapse();
  }

  // Initialize everything
  async function initApp() {
    try {
      await db.init();
    } catch (e) {
      console.error('Database init failed:', e);
    }
    injectStyles();
    createDOM();
    createHelpDeskWidget();
    initializeDefaultStudents();
    const panels = ['A', 'B', 'C', 'D'];
    panels.forEach(p => {
      renderStudentsForPanel(p);
      updatePanelStats(p);
    });
    initializeEventDelegation();
    updateTopbarFromStorage();
    initializeLogout();
    initializeHelpDeskWidget();

    // Load logo
    const logoImg = document.getElementById('logoImg');
    const logoPlaceholder = document.getElementById('logoPlaceholder');
    if (logoImg) {
      logoImg.src = 'gist.jpg';
      logoImg.onload = () => {
        logoImg.style.display = 'block';
        if (logoPlaceholder) logoPlaceholder.style.display = 'none';
      };
      logoImg.onerror = () => {
        logoImg.style.display = 'none';
        if (logoPlaceholder) logoPlaceholder.style.display = 'block';
      };
    }

    // Listen for storage changes
    window.addEventListener('storage', (e) => {
      if (!e.key) return;
      if (e.key === 'fullName' || e.key === 'grades_user_name' || e.key === 'teacher_subject') {
        updateTopbarFromStorage();
      }
      if (e.key && e.key.startsWith('grades_students_')) {
        const panelId = e.key.replace('grades_students_', '');
        renderStudentsForPanel(panelId);
        updatePanelStats(panelId);
        // Also refresh Finals panel (D) whenever any panel changes to display updated grades from all panels
        if (panelId !== 'D') {
          renderStudentsForPanel('D');
          updatePanelStats('D');
        }
      }
    });

    // Removed autosave on refresh (beforeunload)
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
