/* ============================================================
   FARMCONNECT AI — BUYER.JS
   All buyer dashboard logic
   ============================================================ */

const BuyerApp = {
  currentPage: 'browse',
  activeBidCrop: null,

  init() {
    this.navigate('browse');
    this.renderCrops(AppData.allCrops);
    this.renderBids();
    this.renderBuyerMarket();
    this.renderBuyerProfile();
    Notifications.initBadges();
    setTimeout(() => ChartEngine.drawDefault('buyerPriceTrendChart', true), 300);
  },

  navigate(page) {
    this.currentPage = page;
    document.querySelectorAll('#buyer-pages .page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('#buyer-nav .nav-item').forEach(n => n.classList.remove('active'));

    const pageId = `buyer-${page}`;
    const target = document.getElementById(pageId);
    if (target) {
      target.classList.add('active');
      target.classList.add('slide-up');
      setTimeout(() => target.classList.remove('slide-up'), 350);
    }

    const navMap = { browse: 0, offers: 1, market: 2, profile: 3 };
    const navItems = document.querySelectorAll('#buyer-nav .nav-item');
    if (navItems[navMap[page]]) navItems[navMap[page]].classList.add('active');

    if (page === 'market') this.renderBuyerMarket();
    if (page === 'profile') this.renderBuyerProfile();
    if (page === 'offers') this.renderBids();
  },

  // -------- BROWSE CROPS --------
  renderCrops(crops) {
    const grid = document.getElementById('crops-grid');
    if (!grid) return;
    if (crops.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <div class="empty-state-icon">🔍</div>
          <h3>${Lang.t('No crops found', 'कोई फसल नहीं मिली')}</h3>
          <p>${Lang.t('Try changing your filters', 'अपने फ़िल्टर बदलें')}</p>
        </div>`;
      return;
    }
    grid.innerHTML = crops.map(c => `
      <div class="crop-card">
        <span class="crop-emoji">${AppData.cropEmojis[c.crop] || '🌿'}</span>
        <div class="crop-name">${c.crop}</div>
        <div class="crop-farmer">
          <span>${c.farmerName}</span>
          <span class="crop-farmer-rating"> ${renderStars(c.farmerRating)}</span>
        </div>
        <div class="crop-location">📍 ${c.location}</div>
        <div class="crop-price">${formatINR(c.price)}/Qtl</div>
        <div class="crop-qty">Available: ${c.qty} Qtl</div>
        <button class="crop-bid-btn" onclick="BuyerApp.openBidModal('${c.id}')">
          🤝 ${Lang.t('Place Bid', 'बोली लगाएं')}
        </button>
      </div>
    `).join('');
  },

  filterCrops() {
    const search   = (document.getElementById('crop-search')?.value   || '').toLowerCase();
    const cropType = (document.getElementById('filter-crop')?.value   || '');
    const locType  = (document.getElementById('filter-location')?.value || '');
    const priceRng = (document.getElementById('filter-price')?.value  || '');

    let results = AppData.allCrops.filter(c => {
      const matchSearch = !search ||
        c.crop.toLowerCase().includes(search) ||
        c.farmerName.toLowerCase().includes(search) ||
        c.location.toLowerCase().includes(search);

      const matchCrop = !cropType || c.crop === cropType;

      const matchLoc  = !locType  || c.locationKey === locType ||
        c.location.toLowerCase().includes(locType.toLowerCase());

      let matchPrice = true;
      if (priceRng === 'low')  matchPrice = c.price < 2000;
      if (priceRng === 'mid')  matchPrice = c.price >= 2000 && c.price <= 4000;
      if (priceRng === 'high') matchPrice = c.price > 4000;

      return matchSearch && matchCrop && matchLoc && matchPrice;
    });

    this.renderCrops(results);
  },

  // -------- BID MODAL --------
  openBidModal(cropId) {
    const crop = AppData.allCrops.find(c => c.id === cropId);
    if (!crop) return;
    this.activeBidCrop = crop;

    const info = document.getElementById('bid-crop-info');
    if (info) {
      info.innerHTML = `
        ${AppData.cropEmojis[crop.crop] || '🌿'} <strong>${crop.crop}</strong>
        &nbsp;•&nbsp; Farmer: ${crop.farmerName} ${renderStars(crop.farmerRating)}
        &nbsp;•&nbsp; Listed: ${formatINR(crop.price)}/Qtl
        &nbsp;•&nbsp; Available: ${crop.qty} Qtl
      `;
    }
    document.getElementById('bid-price').value = '';
    document.getElementById('bid-qty').value   = '';
    document.getElementById('bid-modal').classList.remove('hidden');
  },

  closeBidModal() {
    document.getElementById('bid-modal').classList.add('hidden');
    this.activeBidCrop = null;
  },

  submitBid() {
    const crop  = this.activeBidCrop;
    const price = parseInt(document.getElementById('bid-price').value);
    const qty   = parseInt(document.getElementById('bid-qty').value);

    if (!price || price < 1) { showToast('⚠️ Enter a valid offer price'); return; }
    if (!qty   || qty < 1)   { showToast('⚠️ Enter quantity needed'); return; }
    if (qty > crop.qty)      { showToast(`⚠️ Only ${crop.qty} Qtl available`); return; }

    const newBid = {
      id: 'b' + Date.now(),
      crop: crop.crop,
      farmerName: crop.farmerName,
      farmerRating: crop.farmerRating,
      offerPrice: price,
      qty,
      status: 'pending',
      time: 'Just now',
      location: crop.location
    };
    AppData.buyerBids.unshift(newBid);

    // Add corresponding offer to farmer
    AppData.farmerOffers.unshift({
      id: 'fo' + Date.now(),
      listingId: crop.id,
      crop: crop.crop,
      buyerName: document.getElementById('buyer-name').textContent,
      buyerRating: 4.5,
      offerPrice: price,
      qty,
      status: 'pending',
      time: 'Just now'
    });

    this.closeBidModal();
    this.renderBids();
    showToast(`✅ Offer of ${formatINR(price)}/Qtl placed for ${crop.crop}!`);

    // Notification for farmer
    AppData.farmerNotifications.unshift({
      text: `New offer! ${formatINR(price)}/Qtl for your ${crop.crop} listing.`,
      time: 'Just now',
      unread: true
    });

    // Notification for buyer
    AppData.buyerNotifications.unshift({
      text: `Your bid of ${formatINR(price)}/Qtl for ${crop.crop} was sent to ${crop.farmerName}.`,
      time: 'Just now',
      unread: true
    });

    const badge = document.getElementById('buyer-notif-badge');
    if (badge) {
      badge.style.display = 'flex';
      badge.textContent = parseInt(badge.textContent || 0) + 1;
    }
  },

  // -------- MY BIDS --------
  renderBids() {
    const list = document.getElementById('buyer-bids-list');
    if (!list) return;
    const bids = AppData.buyerBids;
    if (bids.length === 0) {
      list.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📋</div>
          <h3>${Lang.t('No bids yet', 'अभी कोई बोली नहीं')}</h3>
          <p>${Lang.t('Browse crops and place an offer!', 'फसलें देखें और ऑफर दें!')}</p>
        </div>`;
      return;
    }
    list.innerHTML = bids.map(b => `
      <div class="offer-card">
        <div class="offer-top">
          <div class="offer-crop">
            <span class="offer-crop-icon">${AppData.cropEmojis[b.crop] || '🌿'}</span>
            <div>
              <div class="offer-crop-name">${b.crop}</div>
              <div class="offer-by">${Lang.t('from', 'से')} ${b.farmerName} ${renderStars(b.farmerRating)}</div>
            </div>
          </div>
          <span class="offer-status status-${b.status}">${this._bidStatusLabel(b.status)}</span>
        </div>
        <div class="offer-body">
          <div>
            <div class="offer-price">${formatINR(b.offerPrice)}/Qtl</div>
            <div class="offer-qty">${b.qty} Qtl • ${b.time}</div>
          </div>
          <div style="font-size:12px;color:var(--text-muted)">📍 ${b.location}</div>
        </div>
        ${b.status === 'accepted' ? `
          <div class="offer-rating" style="margin-top:12px">
            <small>${Lang.t('Rate this farmer:', 'इस किसान को रेट करें:')}</small>
            <div class="stars" style="margin-top:4px" id="bid-rate-${b.id}">
              ${[1,2,3,4,5].map(s =>
                `<span class="star" style="font-size:22px;cursor:pointer" onclick="BuyerApp.rateFarmer('${b.id}',${s})">★</span>`
              ).join('')}
            </div>
          </div>` : ''}
      </div>
    `).join('');
  },

  _bidStatusLabel(s) {
    const en = { pending: '⏳ Pending', accepted: '✅ Accepted', rejected: '❌ Rejected' };
    return en[s] || s;
  },

  rateFarmer(bidId, stars) {
    showToast(`⭐ Rated this farmer ${stars}/5!`);
    const starsDiv = document.getElementById(`bid-rate-${bidId}`);
    if (starsDiv) {
      starsDiv.innerHTML = renderStars(stars) + ' <span style="font-size:12px">Rated!</span>';
    }
  },

  // -------- MARKET (BUYER) --------
  renderBuyerMarket() {
    // Ticker
    const ticker = document.getElementById('buyer-market-ticker');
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
    const list = document.getElementById('buyer-market-prices');
    if (list) {
      list.innerHTML = AppData.marketPrices.map(m => {
        const diff = m.price - m.prev;
        const pct  = ((Math.abs(diff) / m.prev) * 100).toFixed(1);
        const ai   = AppData.aiSuggestions[m.crop];
        return `
          <div class="market-item" onclick="BuyerApp.selectMarketCrop('${m.crop}')">
            <span class="market-item-icon">${AppData.cropEmojis[m.crop] || '🌿'}</span>
            <div class="market-item-info">
              <div class="market-item-name">${m.crop}</div>
              <div class="market-item-loc">📍 ${m.location}</div>
              ${ai ? `<div style="font-size:11px;color:#6366f1;margin-top:2px">🤖 AI: ${formatINR(ai.suggest)}</div>` : ''}
            </div>
            <div class="market-item-price">
              <div class="market-price-val" style="color:var(--amber)">${formatINR(m.price)}</div>
              <div class="market-price-unit">/Quintal</div>
              <div class="market-trend ${m.trend}">${m.trend === 'up' ? '▲' : '▼'} ${pct}%</div>
            </div>
          </div>
        `;
      }).join('');
    }
  },

  selectMarketCrop(cropName) {
    ChartEngine.update('buyerPriceTrendChart', cropName, true);
  },

  // -------- BUYER PROFILE --------
  renderBuyerProfile() {
    const rateSection = document.getElementById('buyer-rate-farmer');
    if (rateSection) {
      rateSection.innerHTML = AppData.farmersToRate.map((f, idx) => `
        <div class="rate-card">
          <div class="rate-card-left">
            <span class="rate-avatar">${f.avatar}</span>
            <div>
              <div class="rate-name">${f.name}</div>
              <div class="rate-meta">${Lang.t('Sold:', 'बेचा:')} ${f.crop}</div>
            </div>
          </div>
          <div class="stars" id="rate-farmer-stars-${idx}">
            ${[1,2,3,4,5].map(s =>
              `<span class="star" data-val="${s}" onclick="BuyerApp.submitRateFarmer(this,${idx})">★</span>`
            ).join('')}
          </div>
        </div>
      `).join('');
    }

    const revList = document.getElementById('buyer-reviews');
    if (revList) {
      revList.innerHTML = AppData.buyerReviews.map(r => `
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

  submitRateFarmer(starEl, idx) {
    const val = parseInt(starEl.dataset.val);
    const container = starEl.parentElement;
    container.querySelectorAll('.star').forEach((s, i) => {
      s.classList.toggle('active', i < val);
    });
    showToast(`⭐ Farmer rated ${val}/5 — Thank you!`);
  }
};
