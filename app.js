/* ============================================
   CorperLink — app.js
   Shared interactions across all 5 screens
   ============================================ */

(function () {
  'use strict';

  /* ================================================================
     1. MOCK DATA
     ================================================================ */
  const mockListings = [
    {
      id: 1, type: "housing", title: "Self-Contained Flat Near LASG Secretariat",
      state: "Lagos", lga: "Surulere", price: 85000, priceUnit: "year",
      rating: 4.6, reviewCount: 24, verified: true,
      amenities: ["Electricity", "Water", "WiFi", "Security"],
      image: "https://airealent.ng/wp-content/uploads/2024/10/WhatsApp-Image-2024-10-25-at-17.30.01-827x1024.jpeg"
    },
    {
      id: 2, type: "housing", title: "Shared Hostel for Corps Members — Wuse 2",
      state: "Abuja", lga: "Wuse", price: 45000, priceUnit: "year",
      rating: 4.2, reviewCount: 61, verified: true,
      amenities: ["Electricity", "Water", "Parking"],
      image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2e/4a/b2/53/caption.jpg?w=1200&h=-1&s=1"
    },
    {
      id: 3, type: "ppa", title: "IT Support Intern — Access Bank, Kano Branch",
      state: "Kano", lga: "Kano Municipal", field: "Banking / Finance",
      skills: ["IT Support", "MS Office", "Customer Service"],
      rating: 4.8, reviewCount: 18, verified: true,
      image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/775292249.jpg?k=ffd8b559528c82f114c9d048877592d8a505206fdda2135c43ce1846c6620fc0&o="
    },
    {
      id: 4, type: "housing", title: "Corpers Lodge — 3mins to PHC Camp",
      state: "Rivers", lga: "Port Harcourt", price: 60000, priceUnit: "year",
      rating: 3.9, reviewCount: 42, verified: false,
      amenities: ["Water", "Security"],
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/New_Male_Hostel_B%2C_UNIVERSITY_of_Maiduguri%2C_BORNO_STATE_Nigeria.jpg/1280px-New_Male_Hostel_B%2C_UNIVERSITY_of_Maiduguri%2C_BORNO_STATE_Nigeria.jpg"
    },
    {
      id: 5, type: "ppa", title: "Primary School Teacher — Kaduna State",
      state: "Kaduna", lga: "Kaduna North", field: "Education",
      skills: ["Teaching", "Lesson Planning", "Child Development"],
      rating: 4.1, reviewCount: 29, verified: true,
      image: "https://cdn.guardian.ng/wp-content/uploads/2024/11/IMG-20241102-WA0019.jpg"
    },
    {
      id: 6, type: "housing", title: "Mini Flat — Ibadan, close to UCH",
      state: "Oyo", lga: "Ibadan North", price: 70000, priceUnit: "year",
      rating: 4.4, reviewCount: 37, verified: true,
      amenities: ["Electricity", "Water", "WiFi", "CCTV"],
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR14v66MT9PGs2Eux_Xxa0WiGh3JIhyNvmFkA&s"
    }
  ];

  /* ================================================================
     2. STATE / LGA DATA
     ================================================================ */
  const stateLGAs = {
    "Lagos": ["Ikeja", "Surulere", "Yaba", "Lekki", "Mushin", "Alimosho", "Epe", "Badagry", "Lagos Island", "Festac"],
    "Abuja": ["Garki", "Wuse", "Asokoro", "Maitama", "Kubwa", "Dutse", "Kuje", "Bwari", "Gwagwalada", "Karshi"],
    "Kano":   ["Kano Municipal", "Nassarawa", "Dala", "Fagge", "Gwale", "Tarauni", "Ungogo", "Kumbotso"],
    "Rivers": ["Port Harcourt", "Obio-Akpor", "Eleme", "Bonny", "Okrika", "Oyigbo", "Emohua"],
    "Kaduna": ["Kaduna North", "Kaduna South", "Chikun", "Igabi", "Kubau", "Zaria", "Kafanchan"],
    "Oyo":    ["Ibadan North", "Ibadan South", "Ibadan North-East", "Oyo", "Iseyin", "Ogbomosho"],
    "Ogun":   ["Abeokuta", "Ikeja", "Ijebu-Ode", "Sagamu", "Ilaro", "Ikenne"],
    "Rivers": ["Port Harcourt", "Eleme", "Phalga", "Obio-Akpor", "Okrika", "Bonny"],
    "Enugu":  ["Enugu North", "Enugu South", "Nsukka", "Udi", "Awgu", "Ezeagu"],
    "Benue":  ["Makurdi", "Gboko", "Otukpo", "Gwer", "Katsina-Ala", "Konshisha"],
    "Katsina":["Katsina", "Daura", "Funtua", "Malumfashi", "Kankara", "Bakori"],
    "Delta":  ["Asaba", "Warri", "Sapele", "Ughelli", "Akwukwu", "Burutu"],
    "Akwa Ibom":["Uyo", "Ikot Ekpene", "Eket", "Oron", "Abak", "Ibesikpo-Asutan"],
    "Anambra":["Awka", "Nnewi", "Onitsha", "Ekwusigo", "Idemili", "Ogbaru"],
    "Cross River":["Calabar", "Ikom", "Ogoja", "Bakassi", "Yakurr", "Biase"],
    "Bayelsa":["Yenagoa", "Brass", "Ogbia", "Sagbama", "Kolokuma"],
    "Edo":    ["Benin City", "Auchi", "Ekpoma", "Auchi", "Ubiaja", "Okada"],
    "Imo":    ["Owerri", "Orlu", "Okigwe", "Mbaise", "Nkwerre", "Ngor-Okpala"],
    "Plateau":["Jos", "Barkin Ladi", "Pankshin", "Bokkos", "Langtang"],
    "Borno":  ["Maiduguri", "Biu", "Dikwa", "Gwoza", "Konduga", "Jere"],
    "Sokoto": ["Sokoto", "Wamako", "Dange Shuni", "Rabah", "Kebbe"],
    "Adamawa":["Yola", "Numan", "Gombi", "Mubi", "Jada", "Hong"],
    "Niger":  ["Minna", "Bida", "Suleja", "Kontagora", "Lapai"],
    "Jigawa": ["Dutse", "Birnin Kudu", "Hadejia", "Gumel", "Kazaure"],
    "Osun":   ["Osogbo", "Ile-Ife", "Ilesha", "Ede", "Iwo", "Oshogbo"],
    "Ondo":   ["Akure", "Ondo City", "Owo", "Ikare", "Ore", "Okitipupa"],
    "Kwara":  ["Ilorin", "Offa", "Omu-Aran", "Jebba", "Maiyema"],
    "Bauchi": ["Bauchi", "Azare", "Misau", "Ganjuwa", "Darazo"],
    "Gombe":  ["Gombe", "Kumo", "Bajoga", "Dukku", "Kwami"],
    "Ekiti":  ["Ado-Ekiti", "Ikere", "Ijero", "Ikole", "Oye"],
    "Abia":   ["Umuahia", "Aba", "Arochukwu", "Ohafia", "Isuikwuato"],
    "Taraba": ["Jalingo", "Wukari", "Mubi", "Yorro", "Takum"],
    "Kebbi":  ["Birnin Kebbi", "Argungu", "Yauri", "Zauro", "Bagudo"],
    "Zamfara":["Gusau", "Kaura Namoda", "Anka", "Bungudu", "Tsafe"],
    "Ebonyi": ["Abakaliki", "Onueke", "Afikpo", "Bende", "Ishiagu"],
    "Nasarawa":["Lafia", "Keffi", "Akwanga", "Wamba", "Nasarawa Eggon"],
    "Yobe":   ["Damaturu", "Potiskum", "Gabdara", "Fika", "Bade"],
    "Pendebi":["Makurdi"], "Kogi": ["Lokoja", "Okene", "Ajaokuta", "Kabba", "Bassa"]
  };

  /* ================================================================
     3. TOAST
     ================================================================ */
  function showToast(message, type) {
    var t = document.createElement('div');
    t.className = 'toast toast-' + (type || 'success');
    t.textContent = message;
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add('visible'); });
    setTimeout(function () {
      t.classList.remove('visible');
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 300);
    }, 3000);
  }

  /* ================================================================
     4. MOBILE HAMBURGER
     ================================================================ */
  (function initHamburger() {
    var ham = document.querySelector('.hamburger');
    if (!ham) return;
    var navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;
    ham.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      ham.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
    });
  })();

  /* ================================================================
     5. STATS COUNTER ANIMATION
     ================================================================ */
  function animateCounter(el, target) {
    var duration = 1500;
    var start = null;
    function step(timestamp) {
      if (!start) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCounter(entry.target, parseInt(entry.target.dataset.target));
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  var statsEl = document.querySelectorAll('.stat-number');
  statsEl.forEach(function (el) { counterObserver.observe(el); });

  /* ================================================================
     16. SAVE LISTING (HEART TOGGLE)
     ================================================================ */
  (function initSaveButtons() {
    document.querySelectorAll('.btn-save').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        this.classList.toggle('saved');
        this.textContent = this.classList.contains('saved') ? '♥' : '♡';
        this.style.color = this.classList.contains('saved') ? '#E53E3E' : '';
        showToast(this.classList.contains('saved')
          ? 'Listing saved to your dashboard.'
          : 'Listing removed from saved.',
          'success');
      });
    });
  })();

  /* ================================================================
     16b. HERO SEARCH BAR TAB SWITCH
     ================================================================ */
  (function initSearchTabs() {
    var pill = document.querySelector('.search-pill');
    if (!pill) return;
    pill.querySelectorAll('.tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        pill.querySelectorAll('.tab-btn').forEach(function (b) {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        this.classList.add('active');
        this.setAttribute('aria-selected', 'true');
      });
    });
  })();

  /* ================================================================
     7. SEARCH — DYNAMIC LGA FILTERING
     ================================================================ */
  var cachedLGAs = {};

  function initLGAFilter() {
    var stateSelect = document.getElementById('state-select');
    var lgaSelect   = document.getElementById('lga-select');
    if (!stateSelect || !lgaSelect) return;

    stateSelect.addEventListener('change', function () {
      var state = this.value;
      lgaSelect.innerHTML = '';
      if (!state || !stateLGAs[state]) {
        var emptyOption = document.createElement('option');
        emptyOption.textContent = 'All LGAs';
        emptyOption.value = '';
        lgaSelect.appendChild(emptyOption);
        return;
      }
      cachedLGAs[state] = stateLGAs[state] || [];
      var allOpt = document.createElement('option');
      allOpt.textContent = 'All LGAs';
      allOpt.value = '';
      lgaSelect.appendChild(allOpt);
      cachedLGAs[state].forEach(function (lga) {
        var opt = document.createElement('option');
        opt.textContent = lga;
        opt.value = lga;
        lgaSelect.appendChild(opt);
      });
    });
  }

  /* ================================================================
     8. RENDER LISTING CARDS (used on listings.html + detail.html)
     ================================================================ */
  function renderStars(rating) {
    var full = Math.floor(rating);
    var half = rating - full >= 0.5 ? 1 : 0;
    var empty = 5 - full - half;
    var s = '';
    for (var i = 0; i < full; i++)  s += '★';
    if (half) s += '☆';
    for (var i = 0; i < empty; i++) s += '☆';
    return s;
  }

  function buildCardHTML(listing) {
    var isHousing = listing.type === 'housing';
    var verifiedBadge = listing.verified
      ? '<span class="badge badge-verified">✓ Verified</span>'
      : '<span class="badge badge-new">Unverified</span>';
    var metaExtra = isHousing
      ? '<span class="listing-location">📍 ' + listing.lga + ', ' + listing.state + '</span>'
      : '<span class="listing-location">📍 ' + listing.lga + ', ' + listing.state + '</span>';
    var footerExtra = isHousing
      ? '<p class="card-price">₦' + listing.price.toLocaleString() + ' <span>/' + listing.priceUnit + '</span></p>'
      : '<p class="card-price" style="font-size:1rem;color:var(--clr-muted)">' + listing.field + '</p>';
    var amenitiesHTML = isHousing
      ? '<div class="amenity-pills">' + (listing.amenities || []).slice(0, 3).map(function (a) { return '<span>' + a + '</span>'; }).join('') + '</div>'
      : '<div class="amenity-pills">' + (listing.skills || []).slice(0, 3).map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</div>';

    return [
      '<div class="card listing-card" data-id="' + listing.id + '" data-type="' + listing.type + '" data-state="' + listing.state + '" data-price="' + listing.price + '" data-verified="' + listing.verified + '">',
      '  <div class="card-image">',
      '    <img src="' + listing.image + '" alt="' + listing.title + '" loading="lazy">',
      '    ' + verifiedBadge,
      '    <button class="btn-save" aria-label="Save listing">♡</button>',
      '  </div>',
      '  <div class="card-body">',
      '    <div class="card-meta">',
      '      <span class="listing-type">' + (isHousing ? 'Housing' : 'PPA') + '</span>',
              metaExtra,
      '    </div>',
      '    <h3 class="card-title"><a href="detail.html?id=' + listing.id + '">' + listing.title + '</a></h3>',
              footerExtra,
              amenitiesHTML,
      '    <div class="card-footer">',
      '      <div class="rating">' + renderStars(listing.rating) + ' <span>(' + listing.reviewCount + ' reviews)</span></div>',
      '      <a href="detail.html?id=' + listing.id + '" class="btn btn-primary btn-sm">View Details</a>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('');
  }

  function renderListingsInto(container, listings) {
    if (!container) return;
    container.innerHTML = listings.map(buildCardHTML).join('');
    initSaveButtons();
  }

  /* ================================================================
     9. LISTINGS FILTER
     ================================================================ */
  var activeFilters = { type: null, state: '', priceMax: Infinity, verifiedOnly: false };

  function applyFilters() {
    var grid = document.querySelector('.listings-grid');
    if (!grid) return;
    var cards = grid.querySelectorAll('.listing-card');
    var visible = 0;
    cards.forEach(function (card) {
      var typeMatch  = !activeFilters.type   || card.dataset.type === activeFilters.type;
      var stateMatch = !activeFilters.state  || card.dataset.state === activeFilters.state;
      var priceMatch = parseInt(card.dataset.price || 0) <= activeFilters.priceMax;
      var verifiedMatch = !activeFilters.verifiedOnly || card.dataset.verified === 'true';
      var show = typeMatch && stateMatch && priceMatch && verifiedMatch;
      card.classList.toggle('hidden', !show);
      if (show) visible++;
    });
    var countEl = document.getElementById('results-count');
    if (countEl) countEl.textContent = 'Showing ' + visible + ' results';
  }

  (function initFilters() {
    var typeInputs  = document.querySelectorAll('input[name="type-filter"]');
    var stateSelect = document.getElementById('filter-state');
    var maxPrice    = document.getElementById('filter-price');
    var verifiedToggle = document.getElementById('filter-verified');
    var applyBtn    = document.getElementById('apply-filters');
    var resetBtn    = document.getElementById('reset-filters');

    if (typeInputs.length) {
      typeInputs.forEach(function (rb) {
        rb.addEventListener('change', function () { activeFilters.type = this.value; applyFilters(); });
      });
    }
    if (stateSelect) {
      stateSelect.addEventListener('change', function () { activeFilters.state = this.value; applyFilters(); });
    }
    if (maxPrice) {
      maxPrice.addEventListener('input', function () { activeFilters.priceMax = parseInt(this.value, 10) || Infinity; applyFilters(); });
    }
    if (verifiedToggle) {
      verifiedToggle.addEventListener('change', function () { activeFilters.verifiedOnly = this.checked; applyFilters(); });
    }
    if (applyBtn) applyBtn.addEventListener('click', function () { applyFilters(); showToast('Filters applied.', 'success'); });
    if (resetBtn) resetBtn.addEventListener('click', function () {
      activeFilters = { type: null, state: '', priceMax: Infinity, verifiedOnly: false };
      if (maxPrice)  maxPrice.value = '';
      if (verifiedToggle) verifiedToggle.checked = false;
      if (stateSelect)  stateSelect.value = '';
      applyFilters();
      showToast('Filters reset.', 'success');
    });
  })();

  /* ================================================================
     10. LIST / GRID TOGGLE
     ================================================================ */
  (function initViewToggle() {
    var gridBtn  = document.getElementById('view-grid');
    var listBtn  = document.getElementById('view-list');
    var grid     = document.querySelector('.listings-grid');
    if (!gridBtn || !listBtn || !grid) return;

    function goGrid() {
      grid.classList.remove('list-view');
      gridBtn.classList.add('active');
      listBtn.classList.remove('active');
    }
    function goList() {
      grid.classList.add('list-view');
      gridBtn.classList.remove('active');
      listBtn.classList.add('active');
    }
    gridBtn.addEventListener('click', goGrid);
    listBtn.addEventListener('click', goList);
  })();

  /* ================================================================
     11. MAP TOGGLE
     ================================================================ */
  var mapInitialized = false;
  var leafletMap = null;

  (function initMapToggle() {
    var mapBtn = document.getElementById('map-toggle-btn');
    if (!mapBtn) return;

    mapBtn.addEventListener('click', function () {
      var listingGrid = document.querySelector('.listings-grid, .listings-layout');
      var mapPanel    = document.getElementById('map-panel');
      if (mapPanel.classList.toggle('open')) {
        listingGrid.classList.add('map-split');
        mapBtn.textContent = '✕ Hide Map';
        if (!mapInitialized) {
          mapInitialized = true;
          initLeaflet();
        } else if (leafletMap) {
          setTimeout(function () { leafletMap.invalidateSize(); }, 100);
        }
      } else {
        listingGrid.classList.remove('map-split');
        mapBtn.textContent = '🗺 Show Map';
      }
    });
  })();

  function initLeaflet() {
    if (typeof L === 'undefined') {
      showToast('Map library loading…', 'success');
      return;
    }
    leafletMap = L.map('map-canvas').setView([9.082, 8.675], 6);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18
    }).addTo(leafletMap);

    // Add markers from mock data
    var coords = {
      "Lagos":    [6.5244, 3.3792], "Abuja":    [9.0579, 7.4951],
      "Kano":     [12.0022, 8.5910], "Rivers":   [4.8156, 7.0498],
      "Kaduna":   [10.5265, 7.4380], "Oyo":      [7.5027, 3.9473],
      "Ogun":     [7.1475, 3.3619],  "Enugu":    [6.4511, 7.5119],
      "Benue":    [7.7340, 8.7397],  "Katsina":  [12.9895, 7.6176],
    };
    var seen = {};
    (mockListings || []).forEach(function (listing) {
      if (seen[listing.state]) return;
      seen[listing.state] = true;
      var c = coords[listing.state];
      if (!c) return;
      L.marker(c).addTo(leafletMap)
        .bindPopup('<strong>' + listing.state + '</strong><br>' + listing.title)
        .openPopup();
    });
  }

  /* ================================================================
     12. DASHBOARD TAB SWITCHING
     ================================================================ */
  (function initDashTabs() {
    var links = document.querySelectorAll('.sidebar-nav a');
    if (!links.length) return;
    links.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var target = this.dataset.tab;
        if (!target) return;
        document.querySelectorAll('.dash-tab').forEach(function (p) { p.classList.remove('active'); });
        var panel = document.getElementById(target);
        if (panel) panel.classList.add('active');
        links.forEach(function (a) { a.classList.remove('active'); });
        this.classList.add('active');
      });
    });
  })();

  /* ================================================================
     13. COMMUNITY TABS
     ================================================================ */
  (function initCommunityTabs() {
    var tabs = document.querySelectorAll('.community-tab-btn');
    if (!tabs.length) return;
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = this.dataset.tab;
        document.querySelectorAll('.community-tab-content').forEach(function (c) { c.classList.remove('active'); });
        document.querySelectorAll('.community-tab-btn').forEach(function (t) { t.classList.remove('active'); });
        var content = document.getElementById('tab-' + target);
        if (content) { content.classList.add('active'); }
        this.classList.add('active');
      });
    });
  })();

  /* ================================================================
     14. MODALS (Scam Report, Review Modal, etc.)
     ================================================================ */
  var modalStack = [];

  function openModal(id) {
    var overlay = document.getElementById(id);
    if (!overlay) return;
    modalStack.push(id);
    overlay.classList.add('open');
    overlay.addEventListener('click', function onOverlayClick(e) {
      if (e.target === overlay || e.target.classList.contains('modal-close')) {
        closeModal(id);
      }
    });
  }

  function closeModal(id) {
    var overlay = document.getElementById(id);
    if (!overlay) return;
    overlay.classList.remove('open');
  }

  // Scam report form
  (function initScamModal() {
    var scamModal = document.getElementById('scam-modal');
    if (!scamModal) return;
    var scamForm = document.getElementById('scam-form');
    if (scamForm) {
      scamForm.addEventListener('submit', function (e) {
        e.preventDefault();
        closeModal('scam-modal');
        showToast("Report submitted. We'll review within 24 hours. Thank you!", 'success');
        scamForm.reset();
      });
    }
    var openBtn = document.getElementById('open-scam-report');
    if (openBtn) openBtn.addEventListener('click', function () { openModal('scam-modal'); });
  })();

  // Review modal
  (function initReviewModal() {
    var reviewForm = document.getElementById('review-form');
    if (reviewForm) {
      reviewForm.addEventListener('submit', function (e) {
        e.preventDefault();
        closeModal('review-modal');
        showToast('Your review has been submitted — thank you for helping fellow corps members!', 'success');
        reviewForm.reset();
      });
    }
    var openBtn = document.getElementById('open-review-modal');
    if (openBtn) openBtn.addEventListener('click', function () { openModal('review-modal'); });
  })();

  // Generic close buttons
  document.querySelectorAll('.modal-close').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var overlay = this.closest('.modal-overlay');
      if (overlay) overlay.classList.remove('open');
    });
  });

  /* ================================================================
     15. PAGINATION
     ================================================================ */
  (function initPagination() {
    var itemsPerPage = 12;
    var grid = document.getElementById('listings-grid');
    if (!grid) return;
    var allCards   = grid.querySelectorAll('.listing-card');
    var totalPages = Math.max(1, Math.ceil(allCards.length / itemsPerPage));
    var pager      = document.getElementById('pagination');
    if (!pager) return;
    pager.innerHTML = '';
    for (var i = 1; i <= totalPages; i++) {
      var btn = document.createElement('button');
      btn.textContent = i;
      btn.dataset.page = i;
      if (i === 1) btn.classList.add('active');
      btn.addEventListener('click', function () {
        var page = parseInt(this.dataset.page, 10);
        allCards.forEach(function (c) { c.style.display = 'none'; });
        var start = (page - 1) * itemsPerPage;
        var end   = start + itemsPerPage;
        var shown = 0;
        allCards.forEach(function (c) {
          if (shown >= start && shown < end) c.style.display = '';
          shown++;
        });
        pager.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');
      });
      pager.appendChild(btn);
    }
  })();

  /* ================================================================
     16. SEARCH — POPULATE STATE DROPDOWNS ON LISTINGS PAGE
     ================================================================ */
  (function populateStateDropdowns() {
    var selects = [document.getElementById('state-select'), document.getElementById('filter-state')];
    var states  = Object.keys(stateLGAs).sort();
    selects.forEach(function (sel) {
      if (!sel) return;
      var keepFirst = sel.options.length > 0 ? sel.options[0].outerHTML : '';
      sel.innerHTML = '';
      var allOpt = document.createElement('option');
      allOpt.textContent = 'All States';
      allOpt.value = '';
      sel.appendChild(allOpt);
      states.forEach(function (s) {
        var opt = document.createElement('option');
        opt.textContent = s;
        opt.value = s;
        sel.appendChild(opt);
      });
    });
  })();

  /* ================================================================
     17. SEARCH BAR SUBMIT — NAVIGATE TO LISTINGS
     ================================================================ */
  (function initSearchSubmit() {
    var searchForm = document.getElementById('search-bar');
    if (!searchForm) return;
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var type   = (searchForm.querySelector('.tab-btn.active') || {}).textContent || '';
      var state  = (searchForm.querySelector('#state-select').value) || '';
      var lga    = (searchForm.querySelector('#lga-select').value) || '';
      var budget = (searchForm.querySelector('#budget-input').value) || '';
      var url    = 'listings.html?type=' + encodeURIComponent(type.trim().toLowerCase());
      if (state) url += '&state=' + encodeURIComponent(state);
      if (lga)   url += '&lga='   + encodeURIComponent(lga);
      if (budget) url += '&budget=' + encodeURIComponent(budget);
      window.location.href = url;
    });
  })();

  /* ================================================================
     18. READ URL PARAMETERS (listings.page / detail.id)
     ================================================================ */
  function getURLParam(name) {
    var m = new RegExp('[?&]' + name + '=([^&]+)').exec(window.location.search);
    return m ? decodeURIComponent(m[1]) : null;
  }

  (function initDetailPage() {
    var listingId = getURLParam('id');
    if (!listingId) return;
    var listing = mockListings.find(function (l) { return l.id === parseInt(listingId, 10); });
    if (!listing) return;
    // Update page title / header
    var h1 = document.querySelector('.detail-title');
    if (h1) h1.textContent = listing.title;
    var loc = document.querySelector('.detail-location');
    if (loc) loc.textContent = listing.lga + ', ' + listing.state;
  })();

  (function initListingsFromURL() {
    var urlType = getURLParam('type');
    if (urlType) {
      var typeRb = document.querySelector('input[name="type-filter"][value="' + urlType + '"]');
      if (typeRb) { typeRb.checked = true; activeFilters.type = urlType; }
    }
    var urlState = getURLParam('state');
    if (urlState) {
      var sel = document.getElementById('filter-state');
      if (sel) { sel.value = urlState; activeFilters.state = urlState; }
    }
    setTimeout(applyFilters, 50);
    renderListingsInto(document.getElementById('listings-grid'), mockListings);
    setTimeout(initPagination, 50);
  })();

  /* ================================================================
     19. GALLERY LIGHTBOX (detail page)
     ================================================================ */
  (function initGallery() {
    var thumbs = document.querySelectorAll('.gallery-thumb img');
    if (!thumbs.length) return;
    var main = document.querySelector('.gallery-main img');
    thumbs.forEach(function (img) {
      img.addEventListener('click', function () {
        if (!main) return;
        main.src = this.src.replace('w=400', 'w=1200');
        thumbs.forEach(function (t) { t.closest('.gallery-thumb').classList.remove('active'); });
        this.closest('.gallery-thumb').classList.add('active');
      });
    });
  })();

  /* ================================================================
     20. KEYBOARD: ESC closes modals
     ================================================================ */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      modalStack.forEach(function (id) { closeModal(id); });
      modalStack = [];
    }
  });

  /* ================================================================
     21. INIT
     ================================================================ */
  initLGAFilter();
  initSearchTabs();
  initSearchSubmit();
  populateStateDropdowns();
  })();
