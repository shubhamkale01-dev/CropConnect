/* ============================================================
   FARMCONNECT AI — FARMER.JS
   All farmer dashboard logic
   ============================================================ */

const FarmerApp = {
  currentPage: 'home',
  offerFilter: 'all',

  init() {
    this.navigate('home');
    this.renderListings();
    this.renderMarket();
    this.renderOffers();
    this.renderProfile();
    Notifications.initBadges();
    // Draw chart after a short delay to ensure layout is ready
    setTimeout(() => ChartEngine.drawDefault('priceTrendChart'), 300);
  },

  navigate(page) {
    this.currentPage = page;
    document.querySelectorAll('#farmer-pages .page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('#farmer-nav .nav-item').forEach(n => n.classList.remove('active'));

    const pageId = `farmer-${page}`;
    const target = document.getElementById(pageId);
    if (target) {
      target.classList.add('active');
      target.classList.add('slide-up');
      setTimeout(() => target.classList.remove('slide-up'), 350);
    }

    const navMap = { home: 0, market: 1, add: 2, offers: 3, profile: 4 };
    const navItems = document.querySelectorAll('#farmer-nav .nav-item');
    if (navItems[navMap[page]]) navItems[navMap[page]].classList.add('active');

    if (page === 'market') this.renderMarket();
    if (page === 'profile') this.renderProfile();
  },

  // -------- MY LISTINGS --------
  renderListings() {
    const list = document.getElementById('farmer-listings-list');
    if (!list) return;
    list.innerHTML = AppData.farmerListings.map(l => `
      <div class="listing-card bounce-in">
        <span class="listing-crop-icon">${AppData.cropEmojis[l.crop] || '🌿'}</span>
        <div class="listing-info">
          <div class="listing-name">${l.crop}</div>
          <div class="listing-meta">📍 ${l.location} • ${l.date}</div>
          <div class="listing-meta">${l.desc}</div>
        </div>
        <div>
          <div class="listing-price">${formatINR(l.price)}</div>
          <div class="listing-qty">${l.qty} Qtl</div>
        </div>
      </div>
    `).join('');
    document.getElementById('farmer-listings-count').textContent = AppData.farmerListings.length;
  },

  // -------- MARKET PRICES --------
  renderMarket() {
    // Ticker
    const ticker = document.getElementById('market-ticker');
    if (ticker) {
      ticker.innerHTML = AppData.marketPrices.map(m => `
        <div class="ticker-item">
          <span>${AppData.cropEmojis[m.crop] || '🌿'}</span>
          <span class="ticker-price">${formatINR(m.price)}</span>
          <span class="ticker-change ${m.trend}">${m.trend === 'up' ? '▲' : '▼'}</span>
        </div>
      `).join('');
    }
    // Full list
    const list = document.getElementById('market-prices-list');
    if (list) {
      list.innerHTML = AppData.marketPrices.map(m => {
        const diff = m.price - m.prev;
        const pct  = ((Math.abs(diff) / m.prev) * 100).toFixed(1);
        return `
          <div class="market-item" onclick="FarmerApp.selectCropForAI('${m.crop}')">
            <span class="market-item-icon">${AppData.cropEmojis[m.crop] || '🌿'}</span>
            <div class="market-item-info">
              <div class="market-item-name">${m.crop}</div>
              <div class="market-item-loc">📍 ${m.location}</div>
            </div>
            <div class="market-item-price">
              <div class="market-price-val">${formatINR(m.price)}</div>
              <div class="market-price-unit">/Quintal</div>
              <div class="market-trend ${m.trend}">${m.trend === 'up' ? '▲' : '▼'} ${pct}%</div>
            </div>
          </div>
        `;
      }).join('');
    }
  },

  selectCropForAI(cropName) {
    const sugg = AppData.aiSuggestions[cropName];
    const aiCard = document.getElementById('ai-suggestion-text');
    if (!aiCard || !sugg) return;

    // Typing animation
    aiCard.innerHTML = `<div class="ai-typing"><span></span><span></span><span></span></div>`;
    setTimeout(() => {
      aiCard.innerHTML = `
        <p>🌾 <strong>${cropName}</strong> — Suggested Price: <strong>${formatINR(sugg.suggest)}/Qtl</strong></p>
        <p style="margin-top:8px;font-size:13px;opacity:0.8">${sugg.reason}</p>
        <p style="margin-top:8px;color:#a3e6be;font-weight:600">💡 ${sugg.action}</p>
      `;
      ChartEngine.update('priceTrendChart', cropName);
    }, 1200);
  },

  // -------- ADD LISTING --------
  addListing() {
    const crop     = document.getElementById('add-crop-name').value;
    const qty      = document.getElementById('add-qty').value;
    const location = document.getElementById('add-location').value.trim();
    const price    = document.getElementById('add-price').value;
    const desc     = document.getElementById('add-desc').value.trim();

    if (!crop)     { showToast('⚠️ Please select a crop'); return; }
    if (!qty || qty < 1)  { showToast('⚠️ Please enter quantity'); return; }
    if (!location) { showToast('⚠️ Please enter your location'); return; }
    if (!price || price < 1) { showToast('⚠️ Please enter your expected price'); return; }

    const newListing = {
      id: 'l' + Date.now(),
      crop, qty: parseInt(qty), location,
      price: parseInt(price),
      desc: desc || 'Fresh quality produce',
      date: 'Just now'
    };
    AppData.farmerListings.unshift(newListing);

    // Also add to allCrops for buyer browsing
    AppData.allCrops.unshift({
      id: 'c' + Date.now(),
      crop, qty: parseInt(qty), location,
      locationKey: location.split(',').pop().trim(),
      price: parseInt(price),
      farmerName: document.getElementById('farmer-name').textContent,
      farmerRating: 4.7,
      desc: desc || 'Fresh quality produce'
    });

    this.renderListings();
    // Clear form
    document.getElementById('add-crop-name').value = '';
    document.getElementById('add-qty').value = '';
    document.getElementById('add-location').value = '';
    document.getElementById('add-price').value = '';
    document.getElementById('add-desc').value = '';
    document.getElementById('ai-price-hint').classList.add('hidden');

    showToast('✅ Crop listed successfully!');
    this.navigate('home');
    
    // Add notification
    AppData.farmerNotifications.unshift({
      text: `Your ${crop} listing is now live! Buyers can see it.`,
      time: 'Just now',
      unread: true
    });
    const badge = document.getElementById('farmer-notif-badge');
    if (badge) {
      badge.style.display = 'flex';
      badge.textContent = parseInt(badge.textContent || 0) + 1;
    }
  },

  getAISuggestion() {
    const crop = document.getElementById('add-crop-name').value;
    if (!crop) { showToast('⚠️ Please select a crop first'); return; }

    const hintEl = document.getElementById('ai-price-hint');
    hintEl.innerHTML = `<div class="ai-typing"><span></span><span></span><span></span></div>`;
    hintEl.classList.remove('hidden');

    setTimeout(() => {
      const sugg = AppData.aiSuggestions[crop];
      const market = AppData.marketPrices.find(m => m.crop === crop);
      if (sugg && market) {
        hintEl.innerHTML = `
          🤖 <strong>AI Suggestion: ${formatINR(sugg.suggest)}/Qtl</strong><br>
          <span style="font-size:12px;color:var(--text-secondary)">${sugg.reason} ${sugg.action}</span>
        `;
        document.getElementById('add-price').value = sugg.suggest;
      } else {
        hintEl.innerHTML = `🤖 Market average: ${market ? formatINR(market.price) : 'N/A'}/Qtl`;
      }
    }, 1500);
  },

  // -------- OFFERS --------
  renderOffers(filter) {
    const f = filter || this.offerFilter;
    const list = document.getElementById('farmer-offers-list');
    if (!list) return;

    let offers = [...AppData.farmerOffers];
    if (f !== 'all') offers = offers.filter(o => o.status === f);

    document.getElementById('farmer-offers-count').textContent =
      AppData.farmerOffers.filter(o => o.status === 'pending').length;

    if (offers.length === 0) {
      list.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📭</div>
          <h3>${Lang.t('No offers found', 'कोई ऑफर नहीं मिले')}</h3>
          <p>${Lang.t('Check back soon!', 'जल्द ही वापस चेक करें!')}</p>
        </div>`;
      return;
    }

    list.innerHTML = offers.map(o => `
      <div class="offer-card" id="offer-${o.id}">
        <div class="offer-top">
          <div class="offer-crop">
            <span class="offer-crop-icon">${AppData.cropEmojis[o.crop] || '🌿'}</span>
            <div>
              <div class="offer-crop-name">${o.crop}</div>
              <div class="offer-by">by ${o.buyerName} ${renderStars(o.buyerRating)}</div>
            </div>
          </div>
          <span class="offer-status status-${o.status}">${this._statusLabel(o.status)}</span>
        </div>
        <div class="offer-body">
          <div>
            <div class="offer-price">${formatINR(o.offerPrice)}/Qtl</div>
            <div class="offer-qty">${o.qty} Quintals • ${o.time}</div>
          </div>
          <div style="font-size:12px;color:var(--text-muted)">Total: ${formatINR(o.offerPrice * o.qty)}</div>
        </div>
        ${o.status === 'pending' ? `
          <div class="offer-actions">
            <button class="btn-accept" onclick="FarmerApp.respondOffer('${o.id}','accepted')">
              ✅ ${Lang.t('Accept', 'स्वीकार करें')}
            </button>
            <button class="btn-reject" onclick="FarmerApp.respondOffer('${o.id}','rejected')">
              ❌ ${Lang.t('Reject', 'अस्वीकार करें')}
            </button>
          </div>` : ''}
        ${o.status === 'accepted' ? `
          <div class="offer-rating">
            <small>${Lang.t('Rate this buyer:', 'इस खरीदार को रेट करें:')}</small>
            <div class="stars" style="margin-top:4px">${this._rateStarsHTML(o.id)}</div>
          </div>` : ''}
      </div>
    `).join('');
  },

  _statusLabel(s) {
    return { pending: '⏳ Pending', accepted: '✅ Accepted', rejected: '❌ Rejected' }[s] ||
           { pending: '⏳ लंबित', accepted: '✅ स्वीकृत', rejected: '❌ अस्वीकृत' }[s] || s;
  },

  filterOffers(f) {
    this.offerFilter = f;
    document.querySelectorAll('.offers-filter .filter-chip').forEach(c => c.classList.remove('active'));
    event.target.classList.add('active');
    this.renderOffers(f);
  },

  respondOffer(id, response) {
    const offer = AppData.farmerOffers.find(o => o.id === id);
    if (!offer) return;
    offer.status = response;
    this.renderOffers();
    const msg = response === 'accepted'
      ? `✅ Offer from ${offer.buyerName} accepted!`
      : `❌ Offer from ${offer.buyerName} rejected.`;
    showToast(msg);

    // Add notification for buyer
    AppData.buyerNotifications.unshift({
      text: `${response === 'accepted' ? '✅' : '❌'} Farmer ${response} your offer for ${offer.crop}.`,
      time: 'Just now',
      unread: true
    });
  },

  _rateStarsHTML(offerId) {
    return [1,2,3,4,5].map(i =>
      `<span class="star" style="font-size:22px;cursor:pointer" onclick="FarmerApp.rateBuyer('${offerId}',${i})">★</span>`
    ).join('');
  },

  rateBuyer(offerId, stars) {
    showToast(`⭐ You rated this buyer ${stars}/5!`);
    const offer = AppData.farmerOffers.find(o => o.id === offerId);
    if (offer) {
      const card = document.getElementById(`offer-${offerId}`);
      if (card) {
        const starsDiv = card.querySelector('.offer-rating .stars');
        if (starsDiv) starsDiv.innerHTML = renderStars(stars) + ' Rated!';
      }
    }
  },

  // -------- PROFILE --------
  renderProfile() {
    // Rate buyers section
    const rateSection = document.getElementById('farmer-rate-buyer');
    if (rateSection) {
      rateSection.innerHTML = AppData.buyersToRate.map((b, idx) => `
        <div class="rate-card">
          <div class="rate-card-left">
            <span class="rate-avatar">${b.avatar}</span>
            <div>
              <div class="rate-name">${b.name}</div>
              <div class="rate-meta">Purchased: ${b.purchase}</div>
            </div>
          </div>
          <div class="stars" id="rate-buyer-stars-${idx}">
            ${[1,2,3,4,5].map(s =>
              `<span class="star" data-val="${s}" onclick="FarmerApp.submitRate(this,'buyer','${idx}')">★</span>`
            ).join('')}
          </div>
        </div>
      `).join('');
    }
    // Reviews
    const revList = document.getElementById('farmer-reviews');
    if (revList) {
      revList.innerHTML = AppData.farmerReviews.map(r => `
        <div class="review-card">
          <div class="review-top">
            <div class="review-user">
              <span class="review-avatar">${r.avatar}</span>
              <div>
                <div class="review-name">${r.user}</div>
                <div class="review-date">${r.date}</div>
              </div>
            </div>
            <div class="review-stars">${'⭐'.repeat(r.rating)}</div>
          </div>
          <div class="review-text">"${r.text}"</div>
        </div>
      `).join('');
    }
  },

  submitRate(starEl, target, idx) {
    const val = parseInt(starEl.dataset.val);
    const container = starEl.parentElement;
    container.querySelectorAll('.star').forEach((s, i) => {
      s.classList.toggle('active', i < val);
    });
    showToast(`⭐ Rated ${val}/5 — Thank you!`);
  }
};
