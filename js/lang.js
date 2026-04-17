/* ============================================================
   FARMCONNECT AI — LANG.JS
   Hindi / English toggle
   ============================================================ */

const Lang = {
  current: 'en',

  toggle() {
    this.current = this.current === 'en' ? 'hi' : 'en';
    this.apply();
    if (this.current === 'hi') {
      document.body.classList.add('lang-hi');
    } else {
      document.body.classList.remove('lang-hi');
    }
  },

  apply() {
    const lang = this.current;
    // Text nodes with data-en / data-hi
    document.querySelectorAll('[data-en]').forEach(el => {
      el.textContent = el.getAttribute(`data-${lang}`) || el.textContent;
    });
    // Input placeholders
    document.querySelectorAll('[data-en-placeholder]').forEach(el => {
      el.placeholder = el.getAttribute(`data-${lang}-placeholder`) || el.placeholder;
    });
    // Update every lang-btn label
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.textContent = lang === 'en' ? 'हिंदी' : 'EN';
    });
  },

  t(enText, hiText) {
    return this.current === 'en' ? enText : hiText;
  },

  init() {
    // Wire up all lang-btn buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => Lang.toggle());
    });
  }
};
