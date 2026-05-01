// ============================================
//  ResQAI – app.js
//  Auth, Risk Detection, UI Rendering
// ============================================


// ═══════════════════════════════════════════
//  RISK DATABASE
// ═══════════════════════════════════════════

const RISK_DB = {

  high: {
    keywords: [
      'not breathing', 'no breathing', 'stopped breathing', 'cannot breathe',
      "can't breathe", 'no pulse', 'no heartbeat', 'cardiac arrest', 'heart attack',
      'heart stopped', 'unconscious', 'unresponsive', 'not responding',
      'no response', 'collapsed', 'loss of consciousness', 'passed out completely',
      'stroke', 'face drooping', 'arm weakness', 'speech slurred',
      'anaphylaxis', 'anaphylactic', 'throat swelling', 'throat closing',
      'tongue swelling', 'severe allergic', 'epipen',
      'severe bleeding', 'uncontrolled bleeding', 'arterial bleeding',
      'gushing blood', 'deep wound', 'penetrating wound', 'stab', 'stabbed',
      'gunshot', 'shot wound',
      'choking', 'drowning', 'drowned', 'blue lips', 'turning blue', 'cyanosis',
      'head injury', 'skull fracture', 'spinal injury', 'broken neck', 'neck injury',
      'overdose', 'drug overdose', 'poisoning', 'swallowed poison', 'ingested chemicals',
      'electrocution', 'electric shock', 'third degree burn', 'severe burn', 'on fire',
      'chest pain', 'crushing chest', 'pressure in chest', 'tightness in chest',
      'seizure', 'convulsions', 'epileptic', 'fitting'
    ],
    issue: 'Critical Life-Threatening Emergency',
    steps: [
      'Call emergency services RIGHT NOW — dial 112 or 911 immediately',
      'Do NOT move the person unless they are in immediate physical danger',
      'If not breathing: Start CPR — 30 hard chest compressions, then 2 rescue breaths',
      'If bleeding heavily: Apply firm, direct pressure with a clean cloth — do not remove it',
      'Keep the person warm and still — reassure them help is on the way',
      'Do NOT give food, water, or any medication at this stage',
      'Stay on the line with the emergency dispatcher — follow their instructions exactly'
    ],
    action: 'CALL 112 / 911 IMMEDIATELY. Do not wait for anything.'
  },

  medium: {
    keywords: [
      'fracture', 'broken bone', 'broken arm', 'broken leg', 'broken wrist',
      'broken ankle', 'dislocation', 'dislocated shoulder', 'dislocated knee',
      'concussion', 'head bump', 'hit on head', 'knocked head',
      'second degree burn', 'moderate burn', 'burn blister',
      'high fever', 'fever above 103', 'fever 103', 'fever 104', 'very high temperature',
      'temperature over 103', '39 degrees', '40 degrees',
      'diabetic', 'blood sugar', 'insulin', 'hypoglycemia', 'low blood sugar',
      'asthma', 'asthma attack', 'inhaler', 'wheezing badly',
      'allergic reaction', 'rash spreading', 'hives',
      'fainted', 'fainting', 'passed out', 'very dizzy', 'severe dizziness',
      'blackout', 'extreme dizziness', 'lost consciousness briefly',
      'severe vomiting', 'vomiting blood', 'throwing up blood',
      'severe abdominal pain', 'severe stomach pain', 'sharp abdominal',
      'appendix pain', 'kidney pain', 'severe back pain',
      'shortness of breath', 'difficulty breathing', 'breathing difficulty',
      'laboured breathing', 'trouble breathing',
      'confusion', 'very confused', 'disoriented', 'not making sense',
      'moderate bleeding', "wound won't stop bleeding", "cut won't stop",
      'severe sprain', 'swollen joint', 'swollen ankle', 'swollen knee',
      'chemical in eye', 'something in eye', 'eye injury'
    ],
    issue: 'Moderate Emergency — Medical Attention Needed',
    steps: [
      'Stay calm — keep the person comfortable and reassure them',
      'Do not leave the person alone — keep monitoring their condition',
      'For fractures or dislocations: Keep the limb still, do not try to realign it',
      'For moderate burns: Cool under running water for at least 10 minutes — no ice',
      'For fainting: Lay the person flat and gently raise their legs about 30 cm',
      'Check breathing and pulse every 5 minutes — call 112 if condition worsens',
      'Transport to the nearest emergency room or urgent care clinic as soon as possible'
    ],
    action: 'Visit an ER or urgent care within 30–60 minutes. Call 112 if it gets worse.'
  },

  low: {
    keywords: [
      'small cut', 'minor cut', 'shallow cut', 'little cut', 'finger cut', 'cut on',
      'scrape', 'graze', 'bruise', 'small wound', 'minor wound',
      'minor burn', 'first degree burn', 'sunburn', 'small burn', 'blister',
      'insect bite', 'bee sting', 'mosquito bite', 'ant bite', 'wasp sting',
      'rash', 'mild rash', 'itching', 'dry skin',
      'mild headache', 'minor headache', 'headache',
      'mild fever', 'low grade fever', 'slight fever', 'temperature of 99',
      'temperature of 100', '37 degrees', '38 degrees',
      'cold', 'flu', 'runny nose', 'sneezing', 'sore throat', 'cough', 'congestion',
      'twisted ankle', 'mild sprain', 'slight sprain',
      'nosebleed', 'minor bleeding', 'small bleeding',
      'eye irritation', 'mild eye irritation', 'red eye',
      'toothache', 'tooth pain',
      'muscle cramp', 'muscle ache', 'cramp', 'leg cramp',
      'stomach ache', 'indigestion', 'heartburn', 'mild nausea', 'diarrhea',
      'loose motion', 'gas pain', 'bloating',
      'minor injury', 'small injury'
    ],
    issue: 'Low Risk — Basic First Aid Is Sufficient',
    steps: [
      'Clean the wound or affected area thoroughly with clean running water',
      'Apply an antiseptic solution such as Dettol, Betadine, or similar',
      'Cover with a clean sterile bandage or plaster if needed',
      'Watch for signs of infection over the next 24–48 hours: redness, swelling, warmth, or pus',
      'Take over-the-counter medication as directed if needed (paracetamol, antiseptic cream)',
      'Rest, stay hydrated, and avoid strenuous activity',
      'Visit a local clinic or doctor if the condition does not improve within 48 hours'
    ],
    action: 'Monitor at home. See a doctor if condition worsens or does not improve in 2 days.'
  }
};


// ═══════════════════════════════════════════
//  RISK DETECTION
// ═══════════════════════════════════════════

function detectRiskLevel(text) {
  const lower = text.toLowerCase();

  for (const kw of RISK_DB.high.keywords)   { if (lower.includes(kw)) return 'high'; }
  for (const kw of RISK_DB.medium.keywords) { if (lower.includes(kw)) return 'medium'; }
  for (const kw of RISK_DB.low.keywords)    { if (lower.includes(kw)) return 'low'; }

  // Broad fallbacks
  if (/\b(bleed|bleeding|blood)\b/.test(lower))    return 'medium';
  if (/\b(severe|serious|critical|emergency)\b/.test(lower)) return 'medium';
  if (/\b(pain|painful|hurts|hurt)\b/.test(lower)) return 'medium';
  if (/\b(fever|temperature|burning|hot)\b/.test(lower)) return 'low';
  if (/\b(cut|wound|injur|scratch)\b/.test(lower)) return 'low';
  if (/\b(swollen|swelling|sprain)\b/.test(lower)) return 'medium';

  return null;
}


// ═══════════════════════════════════════════
//  AUTH TABS
// ═══════════════════════════════════════════

function showTab(tab) {
  const loginCard  = document.getElementById('login-card');
  const signupCard = document.getElementById('signup-card');
  const tabLogin   = document.getElementById('tab-login');
  const tabSignup  = document.getElementById('tab-signup');

  if (tab === 'login') {
    loginCard.classList.remove('hidden');
    signupCard.classList.add('hidden');
    tabLogin.classList.add('active');
    tabSignup.classList.remove('active');
  } else {
    loginCard.classList.add('hidden');
    signupCard.classList.remove('hidden');
    tabLogin.classList.remove('active');
    tabSignup.classList.add('active');
  }
}


// ═══════════════════════════════════════════
//  TOGGLE PASSWORD VISIBILITY
// ═══════════════════════════════════════════

function togglePw(inputId, btn) {
  const input   = document.getElementById(inputId);
  const isHide  = input.type === 'password';
  input.type    = isHide ? 'text' : 'password';
  const useEl   = btn.querySelector('svg use');
  if (useEl) useEl.setAttribute('href', isHide ? '#ic-eye-off' : '#ic-eye');
}


// ═══════════════════════════════════════════
//  PASSWORD STRENGTH
// ═══════════════════════════════════════════

function checkStrength(pw) {
  const fill  = document.getElementById('pw-fill');
  const label = document.getElementById('pw-label');
  if (!fill || !label) return;

  if (!pw) { fill.style.width = '0%'; label.textContent = ''; return; }

  let score = 0;
  if (pw.length >= 6)            score++;
  if (pw.length >= 10)           score++;
  if (/[A-Z]/.test(pw))          score++;
  if (/[0-9]/.test(pw))          score++;
  if (/[^A-Za-z0-9]/.test(pw))   score++;

  const levels = [
    { w: '20%',  c: 'var(--red)',    t: 'Weak' },
    { w: '40%',  c: 'var(--red)',    t: 'Weak' },
    { w: '60%',  c: 'var(--yellow)', t: 'Fair' },
    { w: '80%',  c: 'var(--yellow)', t: 'Good' },
    { w: '90%',  c: 'var(--green)',  t: 'Strong' },
    { w: '100%', c: 'var(--green)',  t: 'Very Strong' },
  ];
  const l = levels[Math.min(score, 5)];
  fill.style.width      = l.w;
  fill.style.background = l.c;
  label.textContent     = l.t;
  label.style.color     = l.c;
}


// ═══════════════════════════════════════════
//  HELPER — show error in a form-error div
// ═══════════════════════════════════════════

function showError(el, msg) {
  el.textContent = msg;
  el.classList.remove('hidden');
}


// ═══════════════════════════════════════════
//  LOGIN
// ═══════════════════════════════════════════

function doLogin() {
  const email    = document.getElementById('l-email').value.trim();
  const password = document.getElementById('l-password').value;
  const remember = document.getElementById('l-remember').checked;
  const errorEl  = document.getElementById('l-error');

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const passOk  = password.length >= 6;

  if (!emailOk || !passOk) {
    showError(errorEl, 'Please enter a valid email and password (min. 6 characters).');
    return;
  }

  // Check against stored accounts — also allow any valid credentials for demo
  const users = JSON.parse(localStorage.getItem('resqai_users') || '[]');
  const user  = users.find(u => u.email === email && u.password === password);

  const fname = user ? user.fname : email.split('@')[0];
  const lname = user ? (user.lname || '') : '';
  const role  = user ? (user.role  || 'General User') : 'General User';

  // Handle Remember Me
  if (remember) {
    localStorage.setItem('resqai_remembered', JSON.stringify({ email, password }));
  } else {
    localStorage.removeItem('resqai_remembered');
  }

  errorEl.classList.add('hidden');
  loginUser(email, fname, lname, role);
}

function loginUser(email, fname, lname, role) {
  const dispName = fname || email.split('@')[0];
  const initials = (
    (fname ? fname[0] : '') + (lname ? lname[0] : '')
  ).toUpperCase() || dispName.slice(0, 2).toUpperCase();

  document.getElementById('profile-name').textContent   = dispName;
  document.getElementById('profile-avatar').textContent = initials;
  document.getElementById('profile-role').textContent   = role || 'General User';

  document.getElementById('auth-page').classList.remove('active');
  document.getElementById('main-page').classList.add('active');
}

function doLogout() {
  document.getElementById('main-page').classList.remove('active');
  document.getElementById('auth-page').classList.add('active');
  clearAll();
  document.getElementById('l-password').value = '';
  document.getElementById('l-error').classList.add('hidden');

  // Only clear email if not remembered
  const remembered = JSON.parse(localStorage.getItem('resqai_remembered') || 'null');
  if (!remembered) {
    document.getElementById('l-email').value = '';
    document.getElementById('l-remember').checked = false;
  }
}


// ═══════════════════════════════════════════
//  SIGN UP
// ═══════════════════════════════════════════

function doSignup() {
  const fname   = document.getElementById('s-fname').value.trim();
  const lname   = document.getElementById('s-lname').value.trim();
  const email   = document.getElementById('s-email').value.trim();
  const password = document.getElementById('s-password').value;
  const confirm  = document.getElementById('s-confirm').value;
  const role    = document.getElementById('s-role').value;
  const terms   = document.getElementById('s-terms').checked;
  const errorEl = document.getElementById('s-error');

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!fname) {
    showError(errorEl, 'Please enter your first name.'); return;
  }
  if (!emailOk) {
    showError(errorEl, 'Please enter a valid email address.'); return;
  }
  if (password.length < 6) {
    showError(errorEl, 'Password must be at least 6 characters.'); return;
  }
  if (password !== confirm) {
    showError(errorEl, 'Passwords do not match.'); return;
  }
  if (!terms) {
    showError(errorEl, 'Please agree to the Terms of Service to continue.'); return;
  }

  const users = JSON.parse(localStorage.getItem('resqai_users') || '[]');
  if (users.find(u => u.email === email)) {
    showError(errorEl, 'An account with this email already exists. Please sign in.'); return;
  }

  users.push({ email, password, fname, lname, role });
  localStorage.setItem('resqai_users', JSON.stringify(users));

  errorEl.classList.add('hidden');

  // Auto-login after signup
  loginUser(email, fname, lname, role);
}


// ═══════════════════════════════════════════
//  DOMContentLoaded INIT
// ═══════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  // Pre-fill remembered credentials
  const remembered = JSON.parse(localStorage.getItem('resqai_remembered') || 'null');
  if (remembered) {
    const emailEl    = document.getElementById('l-email');
    const passEl     = document.getElementById('l-password');
    const rememberEl = document.getElementById('l-remember');
    if (emailEl)    emailEl.value    = remembered.email;
    if (passEl)     passEl.value     = remembered.password;
    if (rememberEl) rememberEl.checked = true;
  }

  // Enter key on login fields
  ['l-email', 'l-password'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });
  });
});


// ═══════════════════════════════════════════
//  CHAR COUNTER
// ═══════════════════════════════════════════

const textarea    = document.getElementById('symptom-input');
const charCountEl = document.getElementById('char-count');

textarea.addEventListener('input', () => {
  if (textarea.value.length > 500) textarea.value = textarea.value.slice(0, 500);
  const len = textarea.value.length;
  charCountEl.textContent = `${len} / 500 characters`;
  charCountEl.style.color = len > 460 ? 'var(--yellow)' : '';
});


// ═══════════════════════════════════════════
//  FILL EXAMPLE
// ═══════════════════════════════════════════

function fillExample(text) {
  textarea.value = text;
  charCountEl.textContent = `${text.length} / 500 characters`;
  charCountEl.style.color = '';
  textarea.focus();
}


// ═══════════════════════════════════════════
//  ANALYZE RISK (main entry point)
// ═══════════════════════════════════════════

function analyzeRisk() {
  const input = textarea.value.trim();

  if (input.length < 5) {
    textarea.style.borderColor = 'var(--red)';
    textarea.style.boxShadow   = '0 0 0 3px rgba(255,45,85,0.12)';
    setTimeout(() => {
      textarea.style.borderColor = '';
      textarea.style.boxShadow   = '';
    }, 2400);
    return;
  }

  const btn = document.getElementById('analyze-btn');
  btn.innerHTML = '<svg class="btn-ico"><use href="#ic-clock"/></svg> Analyzing...';
  btn.disabled  = true;

  setTimeout(() => {
    btn.innerHTML = '<svg class="btn-ico"><use href="#ic-search"/></svg> Analyze Emergency';
    btn.disabled  = false;

    const level = detectRiskLevel(input);
    level ? showResults(level, input) : showNoMatch();
  }, 1400);
}


// ═══════════════════════════════════════════
//  SHOW RESULTS
// ═══════════════════════════════════════════

function showResults(level, input) {
  const db = RISK_DB[level];

  const labels = { low: 'LOW RISK', medium: 'MEDIUM RISK', high: 'HIGH RISK' };
  const titles = {
    low:    'Low Risk — Basic First Aid',
    medium: 'Moderate Risk — See a Doctor',
    high:   'HIGH RISK — Call Emergency Now'
  };
  const bars = {
    low:    { g: 85, y: 8,  r: 4  },
    medium: { g: 8,  y: 80, r: 10 },
    high:   { g: 4,  y: 8,  r: 92 }
  };
  const bw = bars[level];

  // ── Risk display ──
  document.getElementById('risk-display').innerHTML = `
    <div class="risk-result">
      <div class="risk-badge ${level}">${labels[level]}</div>
      <div class="risk-info">
        <div class="risk-sup">Detected Risk Level</div>
        <div class="risk-title">${titles[level]}</div>
        <div class="risk-bars">
          <div class="rbar"><span>LOW</span>    <div class="rbar-track"><div class="rbar-fill g" id="b-low"></div></div></div>
          <div class="rbar"><span>MEDIUM</span> <div class="rbar-track"><div class="rbar-fill y" id="b-med"></div></div></div>
          <div class="rbar"><span>HIGH</span>   <div class="rbar-track"><div class="rbar-fill r" id="b-high"></div></div></div>
        </div>
      </div>
    </div>
  `;

  requestAnimationFrame(() => setTimeout(() => {
    const bl = document.getElementById('b-low');
    const bm = document.getElementById('b-med');
    const bh = document.getElementById('b-high');
    if (bl) bl.style.width = bw.g + '%';
    if (bm) bm.style.width = bw.y + '%';
    if (bh) bh.style.width = bw.r + '%';
  }, 60));

  // ── Detection result ──
  const snippet = input.length > 140 ? input.slice(0, 140) + '...' : input;
  document.getElementById('response-body').innerHTML = `
    <div class="det-grid">
      <div class="det-row">
        <div class="det-lbl">Situation Summary</div>
        <div class="det-val" style="font-size:13px;opacity:0.82;">${escHtml(snippet)}</div>
      </div>
      <div class="det-row">
        <div class="det-lbl">Detected Issue</div>
        <div class="det-val">${db.issue}</div>
      </div>
      <div class="det-row">
        <div class="det-lbl">Risk Classification</div>
        <div class="det-val"><span class="lvl-tag ${level}">${labels[level]}</span></div>
      </div>
    </div>
  `;

  // ── First aid ──
  const stepsHtml = db.steps.map((s, i) => `
    <div class="step-row" style="animation-delay:${i * 0.07}s">
      <div class="step-num">${String(i + 1).padStart(2, '0')}</div>
      <div class="step-text">${s}</div>
    </div>
  `).join('');

  document.getElementById('firstaid-body').innerHTML = `
    <div class="steps-list">${stepsHtml}</div>
    <div class="action-box ${level}">
      <div class="action-lbl">Suggested Action</div>
      <div class="action-txt">${db.action}</div>
    </div>
  `;
}


// ═══════════════════════════════════════════
//  NO MATCH
// ═══════════════════════════════════════════

function showNoMatch() {
  document.getElementById('risk-display').innerHTML = `
    <div class="idle-state">
      <svg class="idle-ico-svg"><use href="#ic-question"/></svg>
      <div class="idle-text">
        Could not identify a specific emergency from your description.<br/><br/>
        Try being more specific — mention the symptom, injury type, or what happened.<br/>
        Or click a <strong>Quick Example</strong> above to test.
      </div>
    </div>`;

  document.getElementById('response-body').innerHTML = `
    <div class="idle-state">
      <svg class="idle-ico-svg"><use href="#ic-info"/></svg>
      <div class="idle-text">
        No specific emergency detected.<br/><br/>
        If you believe this is a real emergency, press
        <strong>Activate Emergency Override</strong> or call <strong>112</strong> immediately.
      </div>
    </div>`;

  document.getElementById('firstaid-body').innerHTML = `
    <div class="idle-state">
      <svg class="idle-ico-svg"><use href="#ic-bulb"/></svg>
      <div class="idle-text">
        Tip: Use specific words like "not breathing", "chest pain", "broken bone",
        "high fever", "small cut" etc. for accurate detection.
      </div>
    </div>`;
}


// ═══════════════════════════════════════════
//  CLEAR
// ═══════════════════════════════════════════

function clearAll() {
  if (textarea) {
    textarea.value          = '';
    charCountEl.textContent = '0 / 500 characters';
    charCountEl.style.color = '';
  }

  document.getElementById('risk-display').innerHTML = `
    <div class="idle-state">
      <svg class="idle-ico-svg"><use href="#ic-bar"/></svg>
      <div class="idle-text">Risk level will appear here after you click Analyze</div>
    </div>`;

  document.getElementById('response-body').innerHTML = `
    <div class="idle-state">
      <svg class="idle-ico-svg"><use href="#ic-chat"/></svg>
      <div class="idle-text">Your detection result will appear here. Describe the emergency and click <strong>Analyze Emergency</strong>.</div>
    </div>`;

  document.getElementById('firstaid-body').innerHTML = `
    <div class="idle-state">
      <svg class="idle-ico-svg"><use href="#ic-list"/></svg>
      <div class="idle-text">Step-by-step first aid instructions will appear here after analysis.</div>
    </div>`;

  const oi = document.getElementById('override-inline');
  if (oi) oi.classList.add('hidden');
}


// ═══════════════════════════════════════════
//  OVERRIDE
// ═══════════════════════════════════════════

function activateOverride() {
  document.getElementById('override-inline').classList.remove('hidden');
  document.getElementById('override-overlay').classList.remove('hidden');
}

function dismissOverride() {
  document.getElementById('override-overlay').classList.add('hidden');
}


// ═══════════════════════════════════════════
//  UTILS
// ═══════════════════════════════════════════

function escHtml(t) {
  return t
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Ctrl+Enter to analyze
if (textarea) {
  textarea.addEventListener('keydown', e => {
    if (e.ctrlKey && e.key === 'Enter') analyzeRisk();
  });
}