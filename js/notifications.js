/* ============================================================
   FARMCONNECT AI — NOTIFICATIONS.JS
   ============================================================ */

const Notifications = {
  toggle(role) {
    const panel = document.getElementById(`notif-panel-${role}`);
    if (!panel) return;
    const isOpen = !panel.classList.contains('hidden');
    if (isOpen) {
      panel.classList.add('hidden');
    } else {
      panel.classList.remove('hidden');
      this.render(role);
      // Bell shake
      const btn = document.getElementById(`notif-btn-${role}`);
      if (btn) {
        btn.classList.add('bell-shake');
        setTimeout(() => btn.classList.remove('bell-shake'), 700);
      }
      // Mark all read (clear badge)
      const badge = document.getElementById(`${role}-notif-badge`);
      if (badge) setTimeout(() => { badge.style.display = 'none'; }, 1500);
    }
  },

  render(role) {
    const list = document.getElementById(`notif-list-${role}`);
    if (!list) return;
    const notifs = role === 'farmer' ? AppData.farmerNotifications : AppData.buyerNotifications;
    list.innerHTML = notifs.map(n => `
      <div class="notif-item ${n.unread ? 'unread' : ''}">
        <div class="notif-dot"></div>
        <div>
          <div class="notif-text">${n.text}</div>
          <div class="notif-time">${n.time}</div>
        </div>
      </div>
    `).join('');
  },

  initBadges() {
    const fb = document.getElementById('farmer-notif-badge');
    const bb = document.getElementById('buyer-notif-badge');
    if (fb) fb.textContent = AppData.farmerNotifications.filter(n => n.unread).length;
    if (bb) bb.textContent = AppData.buyerNotifications.filter(n => n.unread).length;
  }
};
