/* ============================================================
   FARMCONNECT AI — AUTH.JS  (Demo Mode — no Firebase)
   ============================================================ */

const AppAuth = {
  currentUser: null,

  /* ══════════════════════════════════════════════════════════
     LOGIN  — Demo Mode
     ══════════════════════════════════════════════════════════ */
  login() {
    const phone = document.getElementById('login-phone').value.trim();
    const otp   = document.getElementById('login-otp').value.trim();

    if (!phone || phone.length < 6) { showToast('⚠️ Please enter a valid mobile number'); return; }
    if (!otp)                        { showToast('⚠️ Please enter your OTP / Password');   return; }

    const storedRole = localStorage.getItem('fc_role') || 'farmer';
    const storedName = localStorage.getItem('fc_name') || 'Demo User';

    this.currentUser = { phone, name: storedName, role: storedRole };
    this._saveSession();

    alert('✅ Login Successful (Demo Mode)');
    this._enter(storedRole, storedName, phone);
  },

  /* ══════════════════════════════════════════════════════════
     SIGN UP  — Demo Mode
     ══════════════════════════════════════════════════════════ */
  signup() {
    const name     = document.getElementById('signup-name').value.trim();
    const phone    = document.getElementById('signup-phone').value.trim();
    const roleCard = document.querySelector('.role-card.active');
    const role     = roleCard ? roleCard.dataset.role : 'farmer';

    if (!name)                      { showToast('⚠️ Please enter your name');              return; }
    if (!phone || phone.length < 6) { showToast('⚠️ Please enter a valid mobile number'); return; }

    localStorage.setItem('fc_name', name);
    localStorage.setItem('fc_role', role);

    this.currentUser = { phone, name, role };
    this._saveSession();

    alert('✅ Account Created (Demo Mode)');
    this._enter(role, name, phone);
  },

  /* ══════════════════════════════════════════════════════════
     LOGOUT
     ══════════════════════════════════════════════════════════ */
  logout() {
    this.currentUser = null;
    localStorage.removeItem('fc_session');
    showScreen('auth-screen');
    showToast('👋 Logged out successfully');
  },

  /* ══════════════════════════════════════════════════════════
     ENTER APP
     ══════════════════════════════════════════════════════════ */
  _enter(role, name, phone) {
    const displayName = lang_capitalize(name);
    if (role === 'farmer') {
      document.getElementById('farmer-name').textContent = displayName;
      document.getElementById('fp-name').textContent     = displayName;
      document.getElementById('fp-phone').textContent    = '📱 +91 ' + phone;
      document.getElementById('farmer-greeting').setAttribute('data-en', `Good ${getTimeOfDay()}, ${displayName.split(' ')[0]}! 🌅`);
      document.getElementById('farmer-greeting').textContent = `Good ${getTimeOfDay()}, ${displayName.split(' ')[0]}! 🌅`;
      showScreen('farmer-screen');
      FarmerApp.init();
    } else {
      document.getElementById('buyer-name').textContent = displayName;
      document.getElementById('bp-name').textContent    = displayName;
      document.getElementById('bp-phone').textContent   = '📱 +91 ' + phone;
      showScreen('buyer-screen');
      BuyerApp.init();
    }
    Lang.init();
  },

  _saveSession() {
    if (this.currentUser) {
      localStorage.setItem('fc_session', JSON.stringify(this.currentUser));
    }
  },

  /* ══════════════════════════════════════════════════════════
     AUTO-LOGIN  (from localStorage session)
     ══════════════════════════════════════════════════════════ */
  tryAutoLogin() {
    const session = localStorage.getItem('fc_session');
    if (!session) return false;
    try {
      const user = JSON.parse(session);
      this.currentUser = user;
      this._enter(user.role, user.name, user.phone);
      return true;
    } catch {
      localStorage.removeItem('fc_session');
      return false;
    }
  }
};

/* ============================================================
   AUTH TAB SWITCHING
   ============================================================ */
document.querySelectorAll('.auth-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const target = tab.dataset.tab;
    document.getElementById('login-form').classList.toggle('hidden', target !== 'login');
    document.getElementById('signup-form').classList.toggle('hidden', target !== 'signup');
  });
});

/* ── ROLE CARD SELECTION ── */
document.querySelectorAll('.role-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.role-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
  });
});

/* ── ENTER KEY on login form ── */
document.getElementById('login-otp')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') AppAuth.login();
});

/* ============================================================
   GLOBAL HELPERS
   ============================================================ */

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  const target = document.getElementById(id);
  if (target) {
    target.classList.remove('hidden');
    target.classList.add('fade-in-up');
    setTimeout(() => target.classList.remove('fade-in-up'), 600);
  }
}

function showToast(msg, duration = 2800) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden', 'hide');
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('show');
    toast.classList.add('hide');
    setTimeout(() => toast.classList.add('hidden'), 350);
  }, duration);
}

function lang_capitalize(str) {
  return str.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

function getTimeOfDay() {
  const h = new Date().getHours();
  if (h < 12) return 'Morning';
  if (h < 17) return 'Afternoon';
  return 'Evening';
}

function renderStars(rating, max = 5) {
  let s = '';
  for (let i = 1; i <= max; i++) {
    s += `<span class="star ${i <= Math.round(rating) ? 'active' : ''}" style="font-size:14px">★</span>`;
  }
  return `<span class="stars">${s}</span>`;
}

function formatINR(n) {
  return '₹' + Number(n).toLocaleString('en-IN');
}
