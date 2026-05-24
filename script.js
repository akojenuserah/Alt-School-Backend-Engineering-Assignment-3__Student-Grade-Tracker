<<<<<<< HEAD
/* ─── State ──────────────────────────────────────────────── */
const STORAGE_KEY = 'grade_tracker_students';
let students = loadFromStorage();
let nextId = students.length ? Math.max(...students.map(s => s.id)) + 1 : 1;

/* ─── DOM refs ───────────────────────────────────────────── */
const nameInput    = document.getElementById('student-name');
const gradeInput   = document.getElementById('student-grade');
const addBtn       = document.getElementById('btn-add');
const errorMsg     = document.getElementById('error-msg');
const tbody        = document.getElementById('student-tbody');
const table        = document.getElementById('student-table');
const emptyState   = document.getElementById('empty-state');
const statCount    = document.getElementById('stat-count');
const statAvg      = document.getElementById('stat-avg');
const statHigh     = document.getElementById('stat-high');
const statLow      = document.getElementById('stat-low');

/* ─── Event Listeners ────────────────────────────────────── */
addBtn.addEventListener('click', handleAdd);

nameInput.addEventListener('keydown', e => { if (e.key === 'Enter') gradeInput.focus(); });
gradeInput.addEventListener('keydown', e => { if (e.key === 'Enter') handleAdd(); });

/* ─── Core Logic ─────────────────────────────────────────── */
function handleAdd() {
  const name  = nameInput.value.trim();
  const grade = parseFloat(gradeInput.value);

  if (!name) {
    showError('Student name cannot be empty.');
    nameInput.focus();
    return;
  }

  if (gradeInput.value === '' || isNaN(grade)) {
    showError('Please enter a valid grade.');
    gradeInput.focus();
    return;
  }

  if (grade < 0 || grade > 100) {
    showError('Grade must be between 0 and 100.');
    gradeInput.focus();
    return;
  }

  clearError();

  const student = { id: nextId++, name, grade };
  students.push(student);
  saveToStorage();

  renderTable();

  nameInput.value  = '';
  gradeInput.value = '';
  nameInput.focus();
}

function deleteStudent(id) {
  students = students.filter(s => s.id !== id);
  saveToStorage();
  renderTable();
}

/* ─── Rendering ──────────────────────────────────────────── */
function renderTable() {
  const avg = getAverage();

  tbody.innerHTML = '';

  if (students.length === 0) {
    emptyState.style.display = '';
    table.classList.remove('visible');
  } else {
    emptyState.style.display = 'none';
    table.classList.add('visible');

    students.forEach((s, idx) => {
      const aboveAvg = avg !== null && s.grade > avg;
      const tr = document.createElement('tr');
      if (aboveAvg) tr.classList.add('above-avg');

      tr.innerHTML = `
        <td class="col-num">${idx + 1}</td>
        <td class="col-name">${escapeHTML(s.name)}</td>
        <td class="col-grade">
          <span class="grade-pill ${gradePillClass(s.grade)}">${s.grade}</span>
        </td>
        <td class="col-band">
          <span class="band-label" style="color:${bandColor(s.grade)}">${gradeBand(s.grade)}</span>
        </td>
        <td class="col-del">
          <button class="btn-delete" aria-label="Remove ${escapeHTML(s.name)}">✕</button>
        </td>
      `;

      tr.querySelector('.btn-delete').addEventListener('click', () => deleteStudent(s.id));
      tbody.appendChild(tr);
    });
  }

  updateStats(avg);
}

function updateStats(avg) {
  statCount.textContent = students.length;

  if (students.length === 0) {
    statAvg.textContent  = '—';
    statHigh.textContent = '—';
    statLow.textContent  = '—';
    return;
  }

  const grades = students.map(s => s.grade);
  statAvg.textContent  = avg.toFixed(1);
  statHigh.textContent = Math.max(...grades);
  statLow.textContent  = Math.min(...grades);
}

/* ─── Helpers ────────────────────────────────────────────── */
function getAverage() {
  if (students.length === 0) return null;
  return students.reduce((sum, s) => sum + s.grade, 0) / students.length;
}

function gradeBand(g) {
  if (g >= 90) return 'A+';
  if (g >= 80) return 'A';
  if (g >= 70) return 'B';
  if (g >= 60) return 'C';
  if (g >= 50) return 'D';
  return 'F';
}

function gradePillClass(g) {
  if (g >= 70) return 'grade-a';
  if (g >= 60) return 'grade-b';
  if (g >= 50) return 'grade-c';
  return 'grade-f';
}

function bandColor(g) {
  if (g >= 70) return 'var(--green-text)';
  if (g >= 60) return 'var(--accent-text)';
  if (g >= 50) return 'var(--amber)';
  return 'var(--red-text)';
}

function showError(msg) {
  errorMsg.textContent = msg;
}

function clearError() {
  errorMsg.textContent = '';
}

function escapeHTML(str) {
  return str.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

/* ─── localStorage ───────────────────────────────────────── */
function saveToStorage() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(students)); } catch (_) {}
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (_) { return []; }
}

/* ─── Init ───────────────────────────────────────────────── */
renderTable();
=======
/* ── Helpers ── */
  function setErr(id, msg) {
    const el = document.getElementById('err-' + id);
    const input = document.getElementById(id);
    el.querySelector('span').textContent = msg;
    if (msg) {
      el.classList.add('show');
      input.classList.add('is-error');
      input.classList.remove('is-valid');
    } else {
      el.classList.remove('show');
      input.classList.remove('is-error');
      input.classList.add('is-valid');
    }
  }

  function clearState(id) {
    const el = document.getElementById('err-' + id);
    const input = document.getElementById(id);
    el.classList.remove('show');
    input.classList.remove('is-error', 'is-valid');
  }

  /* ── Toggle show/hide password ── */
  function togglePw(id, btn) {
    const inp = document.getElementById(id);
    const isText = inp.type === 'text';
    inp.type = isText ? 'password' : 'text';
    btn.style.opacity = isText ? '1' : '0.5';
  }

  /* ── Password strength ── */
  const pwInp = document.getElementById('password');
  const bars  = [document.getElementById('s1'),document.getElementById('s2'),document.getElementById('s3'),document.getElementById('s4')];
  const colors = ['#ff6b6b','#ffb347','#ffd700','#3dd68c'];

  pwInp.addEventListener('input', () => {
    const v = pwInp.value;
    let score = 0;
    if (v.length >= 8)         score++;
    if (/[A-Z]/.test(v))       score++;
    if (/[0-9]/.test(v))       score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;
    bars.forEach((b, i) => {
      b.style.background = i < score ? colors[score - 1] : 'var(--border)';
    });
    if (v) clearState('password');
  });

  /* ── Validate on blur ── */
  document.getElementById('fullname').addEventListener('blur', validateName);
  document.getElementById('email').addEventListener('blur', validateEmail);
  document.getElementById('password').addEventListener('blur', validatePassword);
  document.getElementById('confirm').addEventListener('blur', validateConfirm);
  document.getElementById('age').addEventListener('blur', validateAge);

  function validateName() {
    const v = document.getElementById('fullname').value.trim();
    if (!v) { setErr('fullname', 'Full name is required.'); return false; }
    if (v.split(/\s+/).filter(w => w).length < 2) { setErr('fullname', 'Please enter at least two words (first and last name).'); return false; }
    setErr('fullname', ''); return true;
  }

  function validateEmail() {
    const v = document.getElementById('email').value.trim();
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!v) { setErr('email', 'Email address is required.'); return false; }
    if (!re.test(v)) { setErr('email', 'Enter a valid email — e.g. you@example.com'); return false; }
    setErr('email', ''); return true;
  }

  function validatePassword() {
    const v = document.getElementById('password').value;
    if (!v) { setErr('password', 'Password is required.'); return false; }
    if (v.length < 8) { setErr('password', 'Must be at least 8 characters.'); return false; }
    if (!/[A-Z]/.test(v)) { setErr('password', 'Must include at least one uppercase letter.'); return false; }
    if (!/[0-9]/.test(v)) { setErr('password', 'Must include at least one number.'); return false; }
    if (!/[^A-Za-z0-9]/.test(v)) { setErr('password', 'Must include at least one special character (e.g. @, #, !).'); return false; }
    setErr('password', ''); return true;
  }

  function validateConfirm() {
    const pw  = document.getElementById('password').value;
    const cpw = document.getElementById('confirm').value;
    if (!cpw) { setErr('confirm', 'Please confirm your password.'); return false; }
    if (cpw !== pw) { setErr('confirm', 'Passwords do not match.'); return false; }
    setErr('confirm', ''); return true;
  }

  function validateAge() {
    const v = parseInt(document.getElementById('age').value, 10);
    if (!document.getElementById('age').value.trim()) { setErr('age', 'Age is required.'); return false; }
    if (isNaN(v) || v < 1) { setErr('age', 'Please enter a valid age.'); return false; }
    if (v < 18) { setErr('age', 'You must be 18 or older to register.'); return false; }
    if (v > 120) { setErr('age', 'Please enter a realistic age.'); return false; }
    setErr('age', ''); return true;
  }

  /* ── Form submit ── */
  document.getElementById('reg-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const n  = validateName();
    const em = validateEmail();
    const pw = validatePassword();
    const cp = validateConfirm();
    const ag = validateAge();

    if (!n || !em || !pw || !cp || !ag) {
      /* Collect first error for the alert */
      const msgs = [];
      if (!n)  msgs.push('• Full Name: must contain at least two words.');
      if (!em) msgs.push('• Email: must be a valid email address.');
      if (!pw) msgs.push('• Password: 8+ characters, uppercase, number, and special character required.');
      if (!cp) msgs.push('• Confirm Password: passwords must match.');
      if (!ag) msgs.push('• Age: must be 18 or older.');
      alert('Please fix the following errors:\n\n' + msgs.join('\n'));
      /* Scroll to first error */
      document.querySelector('.is-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    document.getElementById('success-overlay').classList.add('show');
  });

  function closeSuccess() {
    document.getElementById('success-overlay').classList.remove('show');
    document.getElementById('reg-form').reset();
    ['fullname','email','password','confirm','age'].forEach(clearState);
    document.querySelectorAll('.strength-bar span').forEach(b => b.style.background = 'var(--border)');
  }
>>>>>>> da697fd2efb690af6e7f3948e1b9dad808fcd658
