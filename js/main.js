/* ============================================================
   FARMCONNECT AI — MAIN.JS
   App bootstrap, splash, init
   ============================================================ */

(function () {
  'use strict';

  // -------- SPLASH → AUTH TRANSITION --------
  window.addEventListener('DOMContentLoaded', () => {
    const splash = document.getElementById('splash-screen');
    const auth   = document.getElementById('auth-screen');

    // Wait for loader animation (~2.2s)
    setTimeout(() => {
      // Try auto-login from saved session
      const didAutoLogin = AppAuth.tryAutoLogin();
      if (!didAutoLogin) {
        // Show auth screen
        splash.style.opacity = '0';
        splash.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
          splash.classList.add('hidden');
          auth.classList.remove('hidden');
          auth.classList.add('fade-in-up');
          Lang.init();
        }, 500);
      } else {
        splash.classList.add('hidden');
      }
    }, 2400);

    // -------- PRICE TICKER (auto-update simulation) --------
    setInterval(() => {
      AppData.marketPrices.forEach(m => {
        const change = (Math.random() - 0.48) * 20;
        m.prev  = m.price;
        m.price = Math.max(100, Math.round(m.price + change));
        m.trend = change >= 0 ? 'up' : 'down';
      });
    }, 8000);

    // -------- MARKET TICKER RE-RENDER --------
    setInterval(() => {
      const farmerTicker = document.getElementById('market-ticker');
      const buyerTicker  = document.getElementById('buyer-market-ticker');
      if (farmerTicker && !document.getElementById('farmer-market').classList.contains('active') === false) {
        FarmerApp.renderMarket?.();
      }
      if (buyerTicker) BuyerApp.renderBuyerMarket?.();
    }, 9000);

    // -------- CLOSE MODALS ON BACKDROP CLICK --------
    document.getElementById('bid-modal')?.addEventListener('click', function(e) {
      if (e.target === this) BuyerApp.closeBidModal();
    });
    document.getElementById('voice-modal')?.addEventListener('click', function(e) {
      if (e.target === this) VoiceInput.stop();
    });

    // -------- KEYBOARD SUBMIT --------
    document.getElementById('login-otp')?.addEventListener('keydown', e => {
      if (e.key === 'Enter') AppAuth.login();
    });
    document.getElementById('login-phone')?.addEventListener('keydown', e => {
      if (e.key === 'Enter') document.getElementById('login-otp')?.focus();
    });

    // -------- PREVENT ZOOM ON DOUBLE-TAP (iOS) --------
    let lastTouch = 0;
    document.addEventListener('touchend', e => {
      const now = Date.now();
      if (now - lastTouch < 300) e.preventDefault();
      lastTouch = now;
    }, { passive: false });
  });

})();
