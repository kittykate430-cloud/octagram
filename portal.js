/**
 * Grading Portal - Sign Up / Login with Help Desk
 * Pure JavaScript implementation with dynamic DOM creation
 */

(function() {
  'use strict';

  // feature toggle: hide admin section from the login portal UI
  // the account still exists and can be reached via direct URL if needed
  const hideAdminUI = true;

  // CSS Styles
  const styles = `
    /* responsive layout for various device sizes */
    html, body { height: auto; min-height: 100%; margin: 0; padding: 0; overflow: auto; }
    body {
      min-height: 100vh; width: 100vw;
      font-family: 'Bodoni MT', Bodoni, serif;
      background: url('school.jpg') no-repeat center center fixed;
      background-size: cover;
    }
    .center-fixed-wrap {
      position: fixed; inset: 0;
      display: flex; align-items: center; justify-content: center;
      width: 100vw; height: 100vh; z-index: 2; gap: 24px;
    }
    .container {
      background: rgba(20,20,20,0.3); border-radius:30px; box-shadow:0 0 24px #bebebe;
      padding:40px 22px; min-width:300px; width:90%; max-width:500px; text-align:center;
    }
    .logo { width:150px; height:150px; margin:0 auto 30px; display:block; }
    h2 { margin-bottom:12px; color:#024f17; }
    .tabs { display:flex; justify-content:center; gap:12px; margin-bottom:18px; }

    .tab-btn {
      background:#fff; color:#000; border:none; padding:10px 18px; cursor:pointer;
      border-radius:10px; font-weight:bold;
      transition: background .16s ease, color .16s ease, transform .08s ease;
    }
    .tab-btn:hover, .tab-btn:focus, .tab-btn.active {
      background:#024f17 !important; color:#fff !important; transform:translateY(-1px);
    }

    form { display:flex; flex-direction:column; gap:12px; margin-top:5px; }
    input { padding:9px 12px; border:1px solid #aac4e9; border-radius:7px; font-size:18px; }
    .login-btn { background:#024f17; color:#fff; border:none; padding:12px; border-radius:7px; font-size:15px; cursor:pointer; font-weight:bold; }
    .signup-btn { background:#fff; color:#024f17; border:none; padding:12px; border-radius:7px; font-size:15px; cursor:pointer; font-weight:bold; }
    .small-link { font-size:13px; color:#024f17; cursor:pointer; text-decoration:underline; background:none; border:none; }
    .message { min-height:18px; margin-bottom:12px; color:#024f17; font-weight:600; display:none; }
    @media (max-width:600px){ .container { width:98vw; padding:30px 16px; } .center-fixed-wrap { gap:20px; } }

    /* Throbber / spinner overlay for sign-up and login feedback */
    .spinner-overlay {
      position: fixed;
      inset: 0;
      display: none;
      align-items: center;
      justify-content: center;
      background: rgba(0,0,0,0.45);
      z-index: 9999;
    }
    .spinner {
      width: 64px;
      height: 64px;
      border: 8px solid rgba(255,255,255,0.85);
      border-top: 8px solid #024f17;
      border-radius: 50%;
      animation: spin 0.9s linear infinite;
      box-shadow: 0 2px 10px rgba(0,0,0,0.3);
      background: transparent;
    }
    .spinner-label {
      margin-top: 12px;
      color: #fff;
      font-weight: 700;
      text-align: center;
      font-size: 14px;
      font-family: sans-serif;
    }
    .spinner-box {
      display:flex;
      flex-direction:column;
      align-items:center;
    }
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    /* Help widget styles (namespaced to avoid affecting layout) */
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

    .gd-help.gd-expanded {
      width: 360px;
      height: 480px;
      border-radius: 12px;
      padding: 12px;
      flex-direction: column;
      align-items: stretch;
      justify-content: flex-start;
    }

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
    .gd-input { flex:1; padding:10px; border-radius:8px; border:1px solid #e6f4ea; font-size:14px; }
    .gd-send { background:#016a34; color:#fff; border:0; padding:10px 12px; border-radius:8px; cursor:pointer; font-weight:800; }

    .gd-chips { display:flex; gap:8px; flex-wrap:wrap; margin-top:8px; }
    .gd-chip { background:#e9fff0; color:#016a34; padding:6px 10px; border-radius:999px; border:1px solid rgba(2,79,23,0.06); cursor:pointer; font-weight:800; font-size:13px; }

    .gd-close { background:transparent; border:0; color:#fff; font-weight:900; font-size:16px; cursor:pointer; }

    @media (max-width:420px) {
      .gd-help.gd-expanded { width: 92%; right: 4%; bottom: 10px; height: 64vh; }
    }
  `;

  // Inject styles
  function injectStyles() {
    const styleEl = document.createElement('style');
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);
  }

  // Create HTML structure
  function createDOM() {
    // Main wrapper
    const wrapper = document.createElement('div');
    wrapper.className = 'center-fixed-wrap';

    // Container
    const container = document.createElement('div');
    container.className = 'container';

    // Logo
    const logo = document.createElement('img');
    logo.src = 'gist.jpg';
    logo.className = 'logo';
    logo.alt = 'Logo';

    // Title
    const title = document.createElement('h2');
    title.textContent = 'Grading Portal';

    // Tabs
    const tabsDiv = document.createElement('div');
    tabsDiv.className = 'tabs';

    const studentTabBtn = document.createElement('button');
    studentTabBtn.id = 'tab-student';
    studentTabBtn.className = 'tab-btn';
    studentTabBtn.textContent = 'Student';
    studentTabBtn.onclick = () => showTab('student', 'login');

    const teacherTabBtn = document.createElement('button');
    teacherTabBtn.id = 'tab-teacher';
    teacherTabBtn.className = 'tab-btn';
    teacherTabBtn.textContent = 'Teacher';
    teacherTabBtn.onclick = () => showTab('teacher', 'login');

    // student and teacher tabs are always shown
    tabsDiv.appendChild(studentTabBtn);
    tabsDiv.appendChild(teacherTabBtn);

    // admin tab is optional and controlled by hideAdminUI flag
    if (!hideAdminUI) {
      const adminTabBtn = document.createElement('button');
      adminTabBtn.id = 'tab-admin';
      adminTabBtn.className = 'tab-btn';
      adminTabBtn.textContent = 'Admin';
      adminTabBtn.onclick = () => showTab('admin', 'login');
      tabsDiv.appendChild(adminTabBtn);
    }

    // Message div
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message';
    messageDiv.id = 'message';

    // STUDENT LOGIN FORM
    const studentLoginDiv = document.createElement('div');
    studentLoginDiv.className = 'form-section';
    studentLoginDiv.id = 'student-login';
    studentLoginDiv.style.display = 'none';

    const studentLoginForm = document.createElement('form');
    studentLoginForm.id = 'student-login-form';

    const studentLoginH3 = document.createElement('h3');
    studentLoginH3.textContent = 'Student Log In';

    const studentIdInput = document.createElement('input');
    studentIdInput.id = 'li-studentId';
    studentIdInput.type = 'text';
    studentIdInput.autocomplete = 'off';
    studentIdInput.autocapitalize = 'off';
    studentIdInput.autocorrect = 'off';
    studentIdInput.spellcheck = false;
    studentIdInput.placeholder = 'STUDENT ID (e.g. TVET-C0***-***)';
    studentIdInput.required = true;
    // allow any ID; validation occurs during login logic so that missing accounts show alerts
    // keep placeholder as hint but do not enforce pattern here
    // studentIdInput.pattern = '^TVET-C0\\d{3}-\\d{4}$';
    // studentIdInput.title = 'Student ID must match: TVET-C0123-4567 (starts with TVET-C0)';

    const passwordInput = document.createElement('input');
    passwordInput.id = 'li-password';
    passwordInput.type = 'password';
    passwordInput.autocomplete = 'new-password';
    passwordInput.autocapitalize = 'off';
    passwordInput.autocorrect = 'off';
    passwordInput.spellcheck = false;
    passwordInput.placeholder = 'Password';
    passwordInput.required = true;

    const loginBtn = document.createElement('button');
    loginBtn.type = 'submit';
    loginBtn.className = 'login-btn';
    loginBtn.textContent = 'Log In';

    const infoText = document.createElement('div');
    infoText.style.cssText = 'font-size:13px;color:#fff;opacity:0.9';
    infoText.textContent = 'Accounts are pre-provisioned. Contact admin for access.';

    studentLoginForm.appendChild(studentLoginH3);
    studentLoginForm.appendChild(studentIdInput);
    studentLoginForm.appendChild(passwordInput);
    studentLoginForm.appendChild(loginBtn);
    studentLoginForm.appendChild(infoText);
    studentLoginDiv.appendChild(studentLoginForm);

    // STUDENT SIGNUP FORM removed — accounts are pre-provisioned centrally

    // TEACHER LOGIN FORM
    const teacherLoginDiv = document.createElement('div');
    teacherLoginDiv.className = 'form-section';
    teacherLoginDiv.id = 'teacher-login';
    teacherLoginDiv.style.display = 'none';

    const teacherLoginForm = document.createElement('form');
    teacherLoginForm.id = 'teacher-login-form';

    const teacherLoginH3 = document.createElement('h3');
    teacherLoginH3.textContent = 'Teacher Log In';

    const teacherIdInput = document.createElement('input');
    teacherIdInput.id = 'li-teacherId';
    teacherIdInput.type = 'text';
    teacherIdInput.autocomplete = 'off';
    teacherIdInput.autocapitalize = 'off';
    teacherIdInput.autocorrect = 'off';
    teacherIdInput.spellcheck = false;
    teacherIdInput.placeholder = 'Teacher ID (T001)';
    teacherIdInput.maxLength = '4';
    teacherIdInput.required = true;
    teacherIdInput.pattern = '^T\\d{3}$';
    teacherIdInput.title = 'T format (e.g. T001)';

    const teacherPasswordInput = document.createElement('input');
    teacherPasswordInput.id = 'li-teacher-password';
    teacherPasswordInput.type = 'password';
    teacherPasswordInput.autocomplete = 'new-password';
    teacherPasswordInput.autocapitalize = 'off';
    teacherPasswordInput.autocorrect = 'off';
    teacherPasswordInput.spellcheck = false;
    teacherPasswordInput.placeholder = 'Password';
    teacherPasswordInput.required = true;

    const teacherLoginBtn = document.createElement('button');
    teacherLoginBtn.type = 'submit';
    teacherLoginBtn.className = 'login-btn';
    teacherLoginBtn.textContent = 'Log In';

    const teacherInfo = document.createElement('div');
    teacherInfo.style.cssText = 'font-size:13px;color:#fff;opacity:0.9';
    teacherInfo.textContent = 'Teacher accounts are pre-provisioned. Contact admin for access.';

    teacherLoginForm.appendChild(teacherLoginH3);
    teacherLoginForm.appendChild(teacherIdInput);
    teacherLoginForm.appendChild(teacherPasswordInput);
    teacherLoginForm.appendChild(teacherLoginBtn);
    teacherLoginForm.appendChild(teacherInfo);
    teacherLoginDiv.appendChild(teacherLoginForm);

    // TEACHER SIGNUP FORM removed — accounts are pre-provisioned centrally

    // ADMIN LOGIN FORM (conditionally built)
    let adminLoginDiv;
    if (!hideAdminUI) {
      adminLoginDiv = document.createElement('div');
      adminLoginDiv.className = 'form-section';
      adminLoginDiv.id = 'admin-login';
      adminLoginDiv.style.display = 'none';

      const adminLoginForm = document.createElement('form');
      adminLoginForm.id = 'admin-login-form';

      const adminLoginH3 = document.createElement('h3');
      adminLoginH3.textContent = 'Admin Log In';

      const adminUsernameInput = document.createElement('input');
      adminUsernameInput.id = 'admin-username';
      adminUsernameInput.type = 'text';
      adminUsernameInput.autocomplete = 'off';
      adminUsernameInput.autocapitalize = 'off';
      adminUsernameInput.autocorrect = 'off';
      adminUsernameInput.spellcheck = false;
      adminUsernameInput.placeholder = 'Admin Username (e.g. admin@gist.local)';
      adminUsernameInput.required = true;

      const adminPasswordInput = document.createElement('input');
      adminPasswordInput.id = 'admin-password';
      adminPasswordInput.type = 'password';
      adminPasswordInput.autocomplete = 'new-password';
      adminPasswordInput.autocapitalize = 'off';
      adminPasswordInput.autocorrect = 'off';
      adminPasswordInput.spellcheck = false;
      adminPasswordInput.placeholder = 'Password (e.g. Admin123!)';
      adminPasswordInput.required = true;

      const adminLoginBtn = document.createElement('button');
      adminLoginBtn.type = 'submit';
      adminLoginBtn.className = 'login-btn';
      adminLoginBtn.textContent = 'Log In';

      const adminErrorDiv = document.createElement('div');
      adminErrorDiv.id = 'admin-error';
      adminErrorDiv.role = 'alert';
      adminErrorDiv.style.minHeight = '18px';
      adminErrorDiv.style.marginTop = '8px';

      adminLoginForm.appendChild(adminLoginH3);
      adminLoginForm.appendChild(adminUsernameInput);
      adminLoginForm.appendChild(adminPasswordInput);
      adminLoginForm.appendChild(adminLoginBtn);
      adminLoginForm.appendChild(adminErrorDiv);
      adminLoginDiv.appendChild(adminLoginForm);
    }

    // Append all form sections to container
    container.appendChild(logo);
    container.appendChild(title);
    container.appendChild(tabsDiv);
    container.appendChild(messageDiv);
    container.appendChild(studentLoginDiv);
    container.appendChild(teacherLoginDiv);
    if (!hideAdminUI && adminLoginDiv) container.appendChild(adminLoginDiv);

    wrapper.appendChild(container);
    document.body.appendChild(wrapper);

    // if admin login was built, it was already appended above; otherwise nothing to do
    // (adminLoginDiv variable only exists when hideAdminUI is false)

    // Create spinner overlay
    const spinner = document.createElement('div');
    spinner.id = 'signup-spinner';
    spinner.className = 'spinner-overlay';
    spinner.setAttribute('aria-hidden', 'true');
    spinner.setAttribute('role', 'status');
    spinner.setAttribute('aria-live', 'polite');

    const spinnerBox = document.createElement('div');
    spinnerBox.className = 'spinner-box';

    const spinnerEl = document.createElement('div');
    spinnerEl.className = 'spinner';
    spinnerEl.setAttribute('aria-hidden', 'true');

    const spinnerLabel = document.createElement('div');
    spinnerLabel.id = 'spinner-label';
    spinnerLabel.className = 'spinner-label';
    spinnerLabel.textContent = 'Processing…';

    spinnerBox.appendChild(spinnerEl);
    spinnerBox.appendChild(spinnerLabel);
    spinner.appendChild(spinnerBox);
    document.body.appendChild(spinner);

    // Create Help Desk Widget
    createHelpDeskWidget();
  }

  // Create Help Desk Widget
  function createHelpDeskWidget() {
    const helpDesk = document.createElement('div');
    helpDesk.id = 'helpDesk';
    helpDesk.className = 'gd-help';
    helpDesk.setAttribute('role', 'dialog');
    helpDesk.setAttribute('aria-label', 'Help: Sign up & Login');
    helpDesk.setAttribute('aria-hidden', 'false');

    // Collapsed view
    const hdCollapsed = document.createElement('div');
    hdCollapsed.id = 'hdCollapsed';
    hdCollapsed.setAttribute('role', 'button');
    hdCollapsed.setAttribute('aria-pressed', 'false');
    hdCollapsed.setAttribute('tabindex', '0');
    hdCollapsed.setAttribute('aria-label', 'Open help');
    hdCollapsed.style.cssText = 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:20px';
    hdCollapsed.textContent = '❓';

    // Expanded view
    const hdExpanded = document.createElement('div');
    hdExpanded.id = 'hdExpanded';
    hdExpanded.style.cssText = 'display:none;width:100%;height:100%;flex-direction:column;color:#fff';

    // Header
    const gdHdr = document.createElement('div');
    gdHdr.className = 'gd-hdr';

    const headerLeft = document.createElement('div');
    headerLeft.style.cssText = 'display:flex;gap:10px;align-items:center';

    const gdAvatar = document.createElement('div');
    gdAvatar.className = 'gd-avatar';
    gdAvatar.textContent = 'AI';

    const titleDiv = document.createElement('div');
    const gdTitle = document.createElement('div');
    gdTitle.className = 'gd-title';
    gdTitle.textContent = 'Sign-up & Login Help';

    const gdSub = document.createElement('div');
    gdSub.className = 'gd-sub';
    gdSub.textContent = 'Student · Teacher · Admin';

    titleDiv.appendChild(gdTitle);
    titleDiv.appendChild(gdSub);
    headerLeft.appendChild(gdAvatar);
    headerLeft.appendChild(titleDiv);

    const headerRight = document.createElement('div');
    const hdClose = document.createElement('button');
    hdClose.id = 'hdClose';
    hdClose.className = 'gd-close';
    hdClose.setAttribute('aria-label', 'Close help');
    hdClose.textContent = '✕';

    headerRight.appendChild(hdClose);
    gdHdr.appendChild(headerLeft);
    gdHdr.appendChild(headerRight);

    // Body
    const gdBody = document.createElement('div');
    gdBody.className = 'gd-body';

    const gdMessages = document.createElement('div');
    gdMessages.id = 'hdMessages';
    gdMessages.className = 'gd-messages';
    gdMessages.setAttribute('role', 'log');
    gdMessages.setAttribute('aria-live', 'polite');

    const gdChips = document.createElement('div');
    gdChips.className = 'gd-chips';
    gdChips.id = 'hdChips';
    gdChips.setAttribute('aria-hidden', 'false');

    const chipTexts = [
      ['Student ID format', 'Student ID format'],
      ['Teacher ID format', 'Teacher ID format'],
      ['Login failed', 'Login failed'],
      ['Pre-login issues', 'Pre-login troubleshooting']
    ];

    chipTexts.forEach(([dataQ, displayText]) => {
      const chip = document.createElement('button');
      chip.className = 'gd-chip';
      chip.setAttribute('data-q', dataQ);
      chip.textContent = displayText;
      gdChips.appendChild(chip);
    });

    const gdControls = document.createElement('div');
    gdControls.className = 'gd-controls';

    const gdInput = document.createElement('input');
    gdInput.id = 'hdInput';
    gdInput.className = 'gd-input';
    gdInput.placeholder = 'Ask about sign up / login and press Enter…';
    gdInput.setAttribute('aria-label', 'Help input');

    const gdSend = document.createElement('button');
    gdSend.id = 'hdSend';
    gdSend.className = 'gd-send';
    gdSend.setAttribute('aria-label', 'Send');
    gdSend.textContent = 'Ask';

    gdControls.appendChild(gdInput);
    gdControls.appendChild(gdSend);

    const gdFooter = document.createElement('div');
    gdFooter.style.cssText = 'font-size:12px;color:rgba(255,255,255,0.9);margin-top:6px';
    gdFooter.textContent = 'Automated answers · Local only';

    gdBody.appendChild(gdMessages);
    gdBody.appendChild(gdChips);
    gdBody.appendChild(gdControls);
    gdBody.appendChild(gdFooter);

    hdExpanded.appendChild(gdHdr);
    hdExpanded.appendChild(gdBody);

    helpDesk.appendChild(hdCollapsed);
    helpDesk.appendChild(hdExpanded);
    document.body.appendChild(helpDesk);
  }

  // Global UI helpers
  window.showTab = function(role, type) {
    // guard against attempts to display admin UI when it is hidden
    if (role === 'admin' && typeof hideAdminUI !== 'undefined' && hideAdminUI) {
      console.warn('admin tab is hidden, ignoring showTab request');
      return;
    }

    document.querySelectorAll('.form-section').forEach(e => e.style.display = 'none');
    const el = document.getElementById(role + '-' + type);
    if (el) el.style.display = 'block';
    // Clear any form inputs inside the shown tab so fields start empty
    if (el) {
      try {
        el.querySelectorAll('input, textarea, select').forEach(n => {
          if (!n) return;
          const tag = n.tagName.toLowerCase();
          if (tag === 'input') {
            const t = (n.type || '').toLowerCase();
            if (t === 'button' || t === 'submit' || t === 'hidden') return;
            if (t === 'checkbox' || t === 'radio') {
              n.checked = false;
            } else {
              n.value = '';
            }
          } else if (tag === 'textarea') {
            n.value = '';
          } else if (tag === 'select') {
            n.selectedIndex = -1;
          }
        });
      } catch (e) { }
    }
    // Extra safety: explicitly clear Student login fields when opening Student login
    if (role === 'student' && type === 'login') {
      try {
        const sId = document.getElementById('li-studentId');
        const sPw = document.getElementById('li-password');
        if (sId) sId.value = '';
        if (sPw) sPw.value = '';
      } catch (e) { }
    }
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    const tabEl = document.getElementById('tab-' + role);
    if (tabEl) tabEl.classList.add('active');
    const msg = document.getElementById('message');
    if (msg) {
      msg.textContent = '';
      msg.style.display = 'none';
    }
  };

  window.toSignUp = function(role) {
    window.showTab(role, 'signup');
  };

  window.toLogin = function(role) {
    window.showTab(role, 'login');
  };

  // Authentication logic
  function initializeAuth() {
    const STUDENT_KEY = 'demo_student_signup';
    const TEACHER_KEY = 'demo_teacher_signup';
    const SPINNER_DELAY = 1200;

    function save(key, obj) {
      try {
        localStorage.setItem(key, JSON.stringify(obj));
        return true;
      } catch (e) {
        return false;
      }
    }

    function load(key) {
      try {
        return JSON.parse(localStorage.getItem(key));
      } catch (e) {
        return null;
      }
    }

    function redirectToTeacherPortal() {
      try {
        const teacherId = localStorage.getItem('studentId') || Date.now();
        localStorage.setItem('token', 'demo-token-' + teacherId);
      } catch (e) { }
      window.location.href = 'teacher-js.html';
    }

    function showSpinner(label) {
      const s = document.getElementById('signup-spinner');
      const lbl = document.getElementById('spinner-label');
      if (!s) return;
      if (lbl && label) lbl.textContent = label;
      s.style.display = 'flex';
      s.setAttribute('aria-hidden', 'false');
    }

    function hideSpinner() {
      const s = document.getElementById('signup-spinner');
      if (!s) return;
      s.style.display = 'none';
      s.setAttribute('aria-hidden', 'true');
    }

    // Student Signup removed — accounts will be pre-provisioned centrally

    // Student Login
    const sLogin = document.getElementById('student-login-form');
    if (sLogin) {
      sLogin.addEventListener('submit', async function (e) {
        e.preventDefault();
        const studentId = (document.getElementById('li-studentId')?.value || '').trim();
        const password = (document.getElementById('li-password')?.value || '');
        if (!studentId || !password) {
          alert('Enter Student ID and password.');
          return;
        }
        
        // Try to load from per-student file first
        let accountData = null;
        try {
          const response = await fetch(`data/students/${studentId}.json`);
          if (response.ok) {
            accountData = await response.json();
          }
        } catch (err) {
          // File doesn't exist, continue to other sources
        }

        // Next: try central accounts list (data/accounts/students.json)
        if (!accountData) {
          try {
            const accResp = await fetch('data/accounts/students.json');
            if (accResp.ok) {
              const list = await accResp.json();
              if (Array.isArray(list)) {
                accountData = list.find(a => String(a.studentId) === String(studentId)) || null;
              }
            }
          } catch (err) { /* ignore */ }
        }

        // If still none, allow demo login
        if (!accountData) {
          accountData = { name: studentId, password: password };
        }
        
        if (typeof accountData.password === 'string' && typeof password === 'string' && accountData.password.toUpperCase() === password.toUpperCase()) {
          try {
            localStorage.setItem('studentId', studentId);
            localStorage.setItem('fullName', accountData.name || accountData.fullName || studentId);
            // Store the entered password as `displayName` per user request (displayed in student topbar)
            try { localStorage.setItem('displayName', String(password || '')); } catch (e) { }
            localStorage.setItem('userRole', 'student');
          } catch (e) { }
          // Set fixed Manila calendar date on successful login so the selected day only updates on login
          try {
            const parts = {};
            new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Manila', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date()).forEach(p => { if (p.type !== 'literal') parts[p.type] = p.value; });
            const y = parts.year; const m = String(parts.month).padStart(2,'0'); const d = String(parts.day).padStart(2,'0');
            localStorage.setItem('calendar_fixed_date_manila', `${y}-${m}-${d}`);
          } catch (e) { }
          showSpinner('Logging in…');
          setTimeout(() => {
            hideSpinner();
            window.location.href = 'student-js.html';
          }, SPINNER_DELAY);
        } else {
          alert('Login failed. Student ID and password must be correct.');
        }
      });
    }

    // Teacher Signup removed — accounts will be pre-provisioned centrally

    // Teacher Login
    const tLogin = document.getElementById('teacher-login-form');
    if (tLogin) {
      tLogin.addEventListener('submit', async function (e) {
        e.preventDefault();
        // normalize and trim so that case differences don't block login
        const rawId = (document.getElementById('li-teacherId')?.value || '').trim();
        const teacherId = rawId.toUpperCase();
        const password = (document.getElementById('li-teacher-password')?.value || '').trim();
        if (!teacherId || !password) {
          alert('Enter Teacher ID and password.');
          return;
        }
        
        // Try to load from per-teacher file first (path uses uppercase id to match JSON files)
        let accountData = null;
        try {
          const response = await fetch(`data/teachers/${teacherId}.json`);
          if (response.ok) {
            accountData = await response.json();
          } else {
            console.debug('teacher file not found:', response.status);
          }
        } catch (err) {
          console.debug('error fetching per-teacher file', err);
        }

        // Also consult central accounts list (data/accounts/teachers.json).
        // If a central account exists, merge it into the per-teacher file so central passwords and names take precedence.
        try {
          const accResp = await fetch('data/accounts/teachers.json');
          if (accResp.ok) {
            const list = await accResp.json();
            if (Array.isArray(list)) {
              const central = list.find(a => String(a.teacherId).toUpperCase() === teacherId);
              if (central) {
                accountData = Object.assign({}, accountData || {}, central);
              }
            }
          }
        } catch (err) { /* ignore */ }

        // If still none, try localStorage fallback
        if (!accountData) {
          accountData = load(TEACHER_KEY);
        }
        
        if (!accountData) {
          // possible causes: wrong ID casing, data file not served or network issue
          alert('No account found for "' + rawId + '". Make sure you are using the correct teacher ID (e.g. T001) and that the application is served over HTTP.');
          return;
        }
        
        if (typeof accountData.password === 'string' && typeof password === 'string' && accountData.password.toUpperCase() === password.toUpperCase()) {
          try {
            localStorage.setItem('studentId', teacherId);
            // Also store a dedicated teacherId key so other modules can read it reliably
            localStorage.setItem('teacherId', teacherId);
            localStorage.setItem('fullName', accountData.name || accountData.fullName || teacherId);
            localStorage.setItem('teacher_subject', accountData.subject || '');
            localStorage.setItem('userRole', 'teacher');
          } catch (e) { }
          // Set fixed Manila calendar date on successful login so the selected day only updates on login
          try {
            const parts = {};
            new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Manila', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date()).forEach(p => { if (p.type !== 'literal') parts[p.type] = p.value; });
            const y = parts.year; const m = String(parts.month).padStart(2,'0'); const d = String(parts.day).padStart(2,'0');
            localStorage.setItem('calendar_fixed_date_manila', `${y}-${m}-${d}`);
          } catch (e) { }
          showSpinner('Logging in…');
          setTimeout(() => {
            hideSpinner();
            redirectToTeacherPortal();
          }, SPINNER_DELAY);
        } else {
          alert('Login failed. Teacher ID and password must be correct.');
        }
      });
    }

    // Admin Login
    const adminForm = document.getElementById('admin-login-form');
    if (adminForm) {
      adminForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        const username = (document.getElementById('admin-username')?.value || '').trim();
        const password = (document.getElementById('admin-password')?.value || '').trim();
        const FAKE_ADMIN_USER = 'admin@gist.local';
        const FAKE_ADMIN_PASS = 'Admin123!';
        if (username === FAKE_ADMIN_USER && password === FAKE_ADMIN_PASS) {
          localStorage.setItem('grades_user_name', 'Admin (local)');
          localStorage.setItem('grades_user_role', 'admin');
          showSpinner('Logging in…');
          setTimeout(() => {
            hideSpinner();
            window.location.href = 'admin-js.html';
          }, SPINNER_DELAY);
        } else {
          const errEl = document.getElementById('admin-error');
          if (errEl) {
            errEl.textContent = 'Invalid admin username or password.';
            errEl.style.color = '#ff4444';
          } else {
            alert('Invalid admin username or password.');
          }
        }
      });
    }
  }

  // Help Desk Widget Logic
  function initializeHelpDesk() {
    const widget = document.getElementById('helpDesk');
    const collapsed = document.getElementById('hdCollapsed');
    const expandedEl = document.getElementById('hdExpanded');
    const messages = document.getElementById('hdMessages');
    const input = document.getElementById('hdInput');
    const send = document.getElementById('hdSend');
    const closeBtn = document.getElementById('hdClose');
    const chips = document.querySelectorAll('#hdChips .gd-chip');

    const KB = [
      {
        id: 'student-id',
        patterns: [/student id format/i, /student id/i, /tvet-c0/i],
        answer: "Student ID format: TVET-C0###-#### (example: TVET-C0123-4567). Use uppercase letters and hyphens exactly as shown."
      },
      {
        id: 'teacher-id',
        patterns: [/teacher id format/i, /teacher id/i, /no:\d+/i],
        answer: "Teacher ID format: No:<digits> — example: No:12345. Start the ID with 'No:' followed by digits (at least 4)."
      },
      {
        id: 'login-failed',
        patterns: [/login failed/i, /can't login/i, /cannot login/i],
        answer: "Verify your exact ID/username and password. This demo stores credentials locally in the browser (localStorage). If you forgot your demo password, create a new demo account. In production, use Forgot Password or contact admin/support."
      },
      {
        id: 'pre-login',
        patterns: [/pre-login issues/i, /cannot reach login/i, /page not loading/i],
        answer: "Make sure you are opening the login page (`index.html`) directly or via the server. Use a supported browser and allow JavaScript. If you see white screen or errors, check the console for network issues or missing files."
      }
    ];

    const FALLBACK = "Try a chip such as 'Student ID format' or 'Login failed' — click any to see its answer.";
    const CHAT_KEY = 'help_signup_login_chat_v1';

    function saveChat() {
      try {
        const nodes = messages.querySelectorAll('.gd-msg');
        const arr = Array.from(nodes).map(n => ({
          who: n.classList.contains('gd-bot') ? 'bot' : 'user',
          text: n.textContent
        }));
        sessionStorage.setItem(CHAT_KEY, JSON.stringify(arr));
      } catch (e) { }
    }

    function loadChat() {
      try {
        const raw = sessionStorage.getItem(CHAT_KEY);
        if (!raw) return false;
        const arr = JSON.parse(raw);
        messages.innerHTML = '';
        arr.forEach(m => appendMessage(m.text, m.who));
        return true;
      } catch (e) {
        return false;
      }
    }

    function appendMessage(text, who = 'bot') {
      const div = document.createElement('div');
      div.className = 'gd-msg ' + (who === 'bot' ? 'gd-bot' : 'gd-user');
      div.textContent = text;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    }

    function removeLastPair() {
      try {
        const nodes = Array.from(messages.querySelectorAll('.gd-msg'));
        for (let i = nodes.length - 1; i >= 0; i--) {
          const node = nodes[i];
          if (node.classList.contains('gd-user')) {
            const next = node.nextElementSibling;
            node.remove();
            if (next && next.classList.contains('gd-bot')) next.remove();
            break;
          }
        }
        saveChat();
      } catch (e) { }
    }

    function findAnswer(q) {
      const s = (q || '').toLowerCase();
      if (!s.trim()) return null;
      for (const item of KB) {
        for (const re of item.patterns) {
          if (re.test(s)) return item.answer;
        }
      }
      if (s.includes('student') && s.includes('sign')) return KB.find(k => k.id === 'student-signup').answer;
      if (s.includes('teacher') && s.includes('sign')) return KB.find(k => k.id === 'teacher-signup').answer;
      return null;
    }

    function answerQuestion(q) {
      if (!q || !q.trim()) {
        messages.innerHTML = '';
        appendMessage("Please type your question (e.g. 'How to sign up as student').", 'bot');
        saveChat();
        return;
      }

      // drop any existing conversation before starting a new one
      messages.innerHTML = '';

      let userText = String(q).trim();
      if (!/[?？]$/.test(userText)) userText = userText + '?';

      appendMessage(userText, 'user');
      saveChat();

      const typing = document.createElement('div');
      typing.className = 'gd-msg gd-bot';
      typing.textContent = '…';
      messages.appendChild(typing);
      messages.scrollTop = messages.scrollHeight;

      setTimeout(() => {
        typing.remove();
        const ans = findAnswer(q) || FALLBACK;
        appendMessage(ans, 'bot');
        saveChat();
      }, 250 + Math.random() * 350);
    }

    let expanded = false;

    function expand() {
      if (expanded) return;
      widget.classList.add('gd-expanded');
      collapsed.setAttribute('aria-pressed', 'true');
      collapsed.style.display = 'none';
      expandedEl.style.display = 'flex';
      if (!loadChat()) {
        messages.innerHTML = '';
        appendMessage("Hi — I'm the Help Desk. Ask about signing up or logging in.", 'bot');
        saveChat();
      }
      // Ensure the help input is empty when opening the widget
      try { input.value = ''; } catch (e) { }
      expanded = true;
      setTimeout(() => input.focus(), 120);
    }

    function collapse() {
      if (!expanded) return;
      widget.classList.remove('gd-expanded');
      collapsed.setAttribute('aria-pressed', 'false');
      collapsed.style.display = 'flex';
      expandedEl.style.display = 'none';
      expanded = false;
    }

    // Event bindings
    collapsed.addEventListener('click', (ev) => {
      ev.stopPropagation();
      expand();
    });
    collapsed.addEventListener('touchstart', (ev) => {
      ev.stopPropagation();
      expand();
    }, { passive: true });
    collapsed.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        expand();
      }
    });

    document.addEventListener('click', (ev) => {
      if (expanded && !widget.contains(ev.target)) collapse();
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && expanded) collapse();
    });
    closeBtn?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      collapse();
    });

    send.addEventListener('click', () => {
      const q = (input.value || '').trim();
      input.value = '';
      answerQuestion(q);
      input.focus();
    });
    input.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        const q = (input.value || '').trim();
        input.value = '';
        answerQuestion(q);
        input.focus();
      }
    });

    chips.forEach(ch => ch.addEventListener('click', (ev) => {
      ev.preventDefault();
      const q = ch.getAttribute('data-q') || ch.textContent;
      // clear all previous chat before answering
      messages.innerHTML = '';
      setTimeout(() => {
        answerQuestion(q);
      }, 90);
    }));

    collapse();
  }

  // Initialize everything when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      injectStyles();
      createDOM();
      initializeAuth();
      initializeHelpDesk();
        window.showTab('student', 'login');
        // Clear student inputs shortly after showing the tab to override browser autofill
        setTimeout(() => {
          try {
            const sId = document.getElementById('li-studentId');
            const sPw = document.getElementById('li-password');
            if (sId) sId.value = '';
            if (sPw) sPw.value = '';
          } catch (e) { }
        }, 150);
    });
  } else {
    injectStyles();
    createDOM();
    initializeAuth();
    initializeHelpDesk();
    window.showTab('student', 'login');
    // Clear student inputs shortly after showing the tab to override browser autofill
    setTimeout(() => {
      try {
        const sId = document.getElementById('li-studentId');
        const sPw = document.getElementById('li-password');
        if (sId) sId.value = '';
        if (sPw) sPw.value = '';
      } catch (e) { }
    }, 150);
  }
})();
