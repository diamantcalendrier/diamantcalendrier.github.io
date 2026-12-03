/* DIAMANT · Calendrier de l'Avent 2026
   Version GitHub Pages : état généré par GitHub Actions dans state.json,
   déblocage, compte à rebours, progression, ouverture des cases et animations. */
(function () {
  'use strict';

  var GIFTS = Array.isArray(window.DIAMANT_GIFTS) ? window.DIAMANT_GIFTS : [];
  var FINAL_MESSAGE = window.DIAMANT_FINAL_MESSAGE || '';
  var LOCKED_MESSAGE = window.DIAMANT_LOCKED_MESSAGE || 'Patience… Cette surprise n\'est pas encore prête à être découverte ❤️';
  var STORAGE_KEY = 'diamant-advent-2026-opened';
  var PREVIEW_KEY = 'diamant-advent-2026-preview';
  var STATIC_PREVIEW_CODE = '76000';
  var YEAR = 2026;
  var MONTH = 12;
  var DAYS = 24;

  var els = {
    grid: document.getElementById('calendarGrid'),
    progressLabel: document.getElementById('progressLabel'),
    progressFill: document.getElementById('progressFill'),
    progressTrack: document.getElementById('progressTrack'),
    nextLabel: document.getElementById('nextLabel'),
    todayBadge: document.getElementById('todayBadge'),
    modeNotice: document.getElementById('modeNotice'),
    modal: document.getElementById('surpriseModal'),
    backdrop: document.getElementById('modalBackdrop'),
    card: document.getElementById('modalCard'),
    close: document.getElementById('modalClose'),
    particles: document.getElementById('modalParticles'),
    day: document.getElementById('modalDay'),
    emoji: document.getElementById('modalEmoji'),
    message: document.getElementById('modalMessage'),
    gift: document.getElementById('modalGift'),
    detail: document.getElementById('modalDetail'),
    media: document.getElementById('modalMedia'),
    final: document.getElementById('modalFinal'),
    toast: document.getElementById('toast'),
    snow: document.getElementById('snow'),
    stars: document.getElementById('stars'),
    previewToggle: document.getElementById('previewToggle'),
    previewModal: document.getElementById('previewModal'),
    previewBackdrop: document.getElementById('previewBackdrop'),
    previewClose: document.getElementById('previewClose'),
    previewForm: document.getElementById('previewForm'),
    previewCode: document.getElementById('previewCode'),
    previewError: document.getElementById('previewError'),
    previewLogout: document.getElementById('previewLogout')
  };

  var state = {
    serverNow: Date.now(),
    anchorServer: Date.now(),
    anchorPerf: 0,
    availableDay: 0,
    openings: [],
    verified: false,
    preview: false
  };
  var opened = loadOpened();
  var lastAvailable = -1;
  var toastTimer = null;

  /* ---------------- Utilitaires ---------------- */
  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeColor(color) {
    return /^#[0-9a-fA-F]{3,8}$/.test(String(color || '')) ? color : '#f4dc93';
  }

  function pad(number) { return String(number).padStart(2, '0'); }

  function formatDuration(ms) {
    if (!Number.isFinite(ms) || ms <= 0) return '00h 00min 00s';
    var total = Math.floor(ms / 1000);
    var days = Math.floor(total / 86400);
    var hours = Math.floor((total % 86400) / 3600);
    var minutes = Math.floor((total % 3600) / 60);
    var seconds = total % 60;
    return (days > 0 ? days + 'j ' : '') + pad(hours) + 'h ' + pad(minutes) + 'min ' + pad(seconds) + 's';
  }

  /* Minuits de décembre 2026 en Europe/Paris (secours si la fonction est absente) */
  function parisMidnightUtc(year, month, day) {
    var formatter = new Intl.DateTimeFormat('fr-FR', {
      timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
    });
    var target = Date.UTC(year, month - 1, day, 0, 0, 0);
    var guess = target;
    for (var i = 0; i < 4; i += 1) {
      var parts = {};
      formatter.formatToParts(new Date(guess)).forEach(function (item) {
        if (item.type !== 'literal') parts[item.type] = item.value;
      });
      var localAsUtc = Date.UTC(
        Number(parts.year), Number(parts.month) - 1, Number(parts.day),
        Number(parts.hour), Number(parts.minute), Number(parts.second)
      );
      var correction = target - localAsUtc;
      if (correction === 0) break;
      guess += correction;
    }
    return guess;
  }

  function buildClientState(nowMs) {
    var openings = [];
    for (var day = 1; day <= DAYS; day += 1) openings.push(parisMidnightUtc(YEAR, MONTH, day));
    var available = 0;
    openings.forEach(function (time) { if (time <= nowMs) available += 1; });
    return { serverNow: nowMs, availableDay: available, openings: openings };
  }

  function countAvailable(openings, nowMs) {
    var count = 0;
    openings.forEach(function (time) { if (time <= nowMs) count += 1; });
    return count;
  }

  async function fetchState() {
    try {
      var response = await fetch('state.json', { cache: 'no-store' });
      if (response.ok) {
        var data = await response.json();
        if (data && Array.isArray(data.openings) && data.openings.length === DAYS) {
          /* state.json peut être en retard si GitHub Actions tarde à tourner.
             L'en-tête Date de la réponse donne l'heure serveur réelle. */
          var headerNow = Date.parse(response.headers.get('date') || '');
          var trustedNow = Number.isFinite(headerNow) ? headerNow : Number(data.serverNow);
          if (Number.isFinite(trustedNow)) {
            data.serverNow = trustedNow;
            data.availableDay = countAvailable(data.openings, trustedNow);
            data.verified = true;
            return data;
          }
        }
      }
    } catch (_) { /* état généré indisponible */ }
    try {
      var timeResponse = await fetch('https://worldtimeapi.org/api/timezone/Europe/Paris', { cache: 'no-store' });
      if (timeResponse.ok) {
        var timeData = await timeResponse.json();
        var remoteNow = Number(timeData.unixtime) * 1000 || Date.parse(timeData.datetime);
        if (Number.isFinite(remoteNow)) {
          var fallback = buildClientState(remoteNow);
          fallback.verified = false;
          return fallback;
        }
      }
    } catch (_) { /* réseau indisponible */ }
    var local = buildClientState(Date.now());
    local.verified = false;
    return local;
  }

  function applyState(data) {
    state.serverNow = data.serverNow;
    state.anchorServer = data.serverNow;
    state.anchorPerf = performance.now();
    state.availableDay = data.availableDay;
    state.openings = data.openings || [];
    state.verified = Boolean(data.verified);
    state.preview = Boolean(data.preview) || localStorage.getItem(PREVIEW_KEY) === '1';
    els.modeNotice.hidden = state.verified;
    els.previewToggle.setAttribute('aria-pressed', state.preview ? 'true' : 'false');
    els.previewToggle.classList.toggle('preview-toggle--on', state.preview);
    els.previewLogout.hidden = !state.preview;
  }

  /* Horloge monotone ancrée sur l'heure du serveur : modifier l'horloge du
     téléphone ou du navigateur ne peut pas avancer le calendrier localement. */
  function now() { return state.anchorServer + (performance.now() - state.anchorPerf); }

  function currentAvailable() {
    if (state.preview) return DAYS;
    if (!state.openings.length) return state.availableDay;
    var time = now();
    var count = 0;
    for (var i = 0; i < state.openings.length; i += 1) {
      if (state.openings[i] <= time) count += 1;
    }
    return count;
  }

  function openingOf(day) {
    return state.openings[day - 1] || parisMidnightUtc(YEAR, MONTH, day);
  }

  function loadOpened() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (!Array.isArray(raw)) return new Set();
      return new Set(raw.filter(function (day) {
        return Number.isInteger(day) && day >= 1 && day <= DAYS;
      }));
    } catch (_) { return new Set(); }
  }

  function saveOpened() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(opened).sort(function (a, b) { return a - b; })));
    } catch (_) { /* stockage indisponible */ }
  }

  function showToast(html) {
    els.toast.innerHTML = html;
    els.toast.classList.add('toast--show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.classList.remove('toast--show'); }, 4500);
  }

  /* ---------------- Rendu ---------------- */
  function renderGrid() {
    els.grid.innerHTML = GIFTS.map(function (gift) {
      var kind = ((gift.day - 1) % 6) + 1;
      var delay = (gift.day * 0.11).toFixed(2) + 's';
      return '<button class="door fx-kind-' + kind + '" type="button" data-day="' + Number(gift.day) + '" ' +
        'data-fx="' + Number(gift.day) + '" aria-label="Case ' + Number(gift.day) + '" ' +
        'style="--fx-delay:' + delay + ';--fx-accent:' + safeColor(gift.accent) + '">' +
        '<span class="door__glow"></span>' +
        '<span class="door__number">' + pad(Number(gift.day)) + '</span>' +
        '<span class="door__sparkle" aria-hidden="true">✦</span>' +
        '<span class="door__state">Verrouillé</span>' +
        '</button>';
    }).join('');
  }

  function updateDoors() {
    var available = currentAvailable();
    Array.prototype.forEach.call(els.grid.querySelectorAll('.door'), function (button) {
      var day = Number(button.getAttribute('data-day'));
      var locked = day > available;
      button.classList.toggle('door--locked', locked);
      button.classList.toggle('door--available', !locked);
      button.classList.toggle('door--today', !locked && day === available && available <= DAYS);
      button.classList.toggle('door--opened', opened.has(day) && !locked);
      var label = button.querySelector('.door__state');
      if (label) label.textContent = locked ? 'Verrouillé' : (opened.has(day) ? 'Déjà ouvert' : 'Ouvrir');
      button.setAttribute('aria-label', 'Case ' + day + ' — ' + (locked ? 'verrouillée' : 'disponible'));
    });
  }

  function updateProgress() {
    var available = currentAvailable();
    var discovered = Array.from(opened).filter(function (day) { return day <= available; }).length;
    els.progressLabel.textContent = discovered + ' / ' + DAYS + ' surprises découvertes';
    els.progressFill.style.width = ((discovered / DAYS) * 100).toFixed(1) + '%';
    els.progressTrack.setAttribute('aria-valuenow', String(discovered));

    var next = state.openings[available];
    if (next) {
      els.nextLabel.textContent = formatDuration(next - now());
    } else {
      els.nextLabel.textContent = 'Toutes les surprises sont disponibles ✨';
    }
  }

  function updateTodayBadge() {
    if (state.preview) {
      els.todayBadge.textContent = 'ACCÈS PRIVÉ · TOUTES LES CASES VISIBLES';
      return;
    }
    var available = currentAvailable();
    if (available === 0) {
      els.todayBadge.textContent = 'OUVERTURE LE 1ER DÉCEMBRE À MINUIT';
    } else if (available <= DAYS) {
      els.todayBadge.textContent = 'TA SURPRISE DU JOUR EST DISPONIBLE !';
    } else {
      els.todayBadge.textContent = 'LE GRAND FINAL EST DISPONIBLE ✨';
    }
  }

  /* Un média n'est affiché que s'il existe réellement. Tant qu'aucun fichier,
     lien, code ou texte n'est renseigné, la case reste propre : ni bouton
     « bientôt disponible », ni message d'attente. */
  function renderMedia(gift, day) {
    var media = gift.media || {};
    var type = media.type;
    if (!type) return '';

    var source = media.file
      ? 'assets/' + encodeURIComponent(media.file)
      : (media.url || '');
    var caption = media.caption ? '<figcaption>' + escapeHtml(media.caption) + '</figcaption>' : '';

    if (type === 'image') {
      return source
        ? '<figure class="media-figure"><img src="' + escapeHtml(source) + '" alt="Surprise du jour ' + day + '" loading="lazy">' + caption + '</figure>'
        : '';
    }
    if (type === 'video') {
      return source
        ? '<figure class="media-figure"><video controls playsinline preload="metadata"><source src="' + escapeHtml(source) + '"></video>' + caption + '</figure>'
        : '';
    }
    if (type === 'audio') {
      return source
        ? '<figure class="media-figure"><audio controls preload="metadata"><source src="' + escapeHtml(source) + '"></audio>' + caption + '</figure>'
        : '';
    }
    if (type === 'text') {
      return media.text ? '<p class="media-text">' + escapeHtml(media.text) + '</p>' : '';
    }
    if (type === 'promo') {
      return media.promo
        ? '<div class="promo-box"><span>CODE PROMO</span><code>' + escapeHtml(media.promo) + '</code>' +
          '<button type="button" class="media-button" data-copy="' + escapeHtml(media.promo) + '">Copier</button></div>'
        : '';
    }
    if (type === 'link' || type === 'action') {
      if (!media.link) return '';
      var label = media.action || 'Ouvrir la surprise';
      return '<a class="media-button" href="' + escapeHtml(media.link) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(label) + '</a>';
    }
    return '';
  }

  function spawnParticles(count) {
    els.particles.innerHTML = '';
    for (var i = 0; i < count; i += 1) {
      var particle = document.createElement('span');
      particle.className = 'particle';
      particle.textContent = Math.random() > 0.52 ? '✦' : '•';
      particle.style.left = (Math.random() * 100).toFixed(2) + '%';
      particle.style.setProperty('--size', (3 + Math.random() * 7).toFixed(1) + 'px');
      particle.style.setProperty('--delay', (Math.random() * 1.4).toFixed(2) + 's');
      particle.style.setProperty('--duration', (1.8 + Math.random() * 2.4).toFixed(2) + 's');
      els.particles.appendChild(particle);
    }
  }

  function openGift(day) {
    if (day > currentAvailable()) return;
    var gift = GIFTS[day - 1];
    if (!gift) return;

    opened.add(day);
    saveOpened();
    updateDoors();
    updateProgress();

    els.day.textContent = pad(day);
    els.emoji.textContent = gift.emoji || '🎁';
    els.message.textContent = gift.message || '';
    els.gift.textContent = gift.gift || '';
    els.detail.textContent = '✦ ' + (gift.detail || '');

    var kind = ((day - 1) % 6) + 1;
    els.card.className = 'modal__card fx-kind-' + kind + (day === DAYS ? ' modal__card--final' : ' modal__card--default');
    els.card.style.setProperty('--fx-accent', safeColor(gift.accent));
    els.card.style.setProperty('--fx-delay', (day * 0.11).toFixed(2) + 's');

    els.final.hidden = day !== DAYS;
    els.final.textContent = day === DAYS ? FINAL_MESSAGE : '';
    els.media.innerHTML = renderMedia(gift, day);

    els.modal.hidden = false;
    document.body.classList.add('modal-open');
    spawnParticles(day === DAYS ? 120 : 40);
    els.close.focus();
  }

  function closeModal() {
    els.modal.hidden = true;
    document.body.classList.remove('modal-open');
    els.particles.innerHTML = '';
  }

  function onGridClick(event) {
    var button = event.target.closest('.door');
    if (!button) return;
    var day = Number(button.getAttribute('data-day'));
    if (day > currentAvailable()) {
      showToast(
        escapeHtml(LOCKED_MESSAGE) +
        '<small>Ouvre dans ' + escapeHtml(formatDuration(openingOf(day) - now())) + '</small>'
      );
      return;
    }
    openGift(day);
  }

  function buildSnow() {
    var flakes = [];
    for (var i = 0; i < 58; i += 1) {
      var flake = document.createElement('span');
      flake.className = 'flake';
      flake.textContent = i % 5 === 0 ? '✦' : '❄';
      flake.style.left = (Math.random() * 100).toFixed(2) + '%';
      flake.style.setProperty('--size', (6 + Math.random() * 12).toFixed(1) + 'px');
      flake.style.setProperty('--duration', (9 + Math.random() * 15).toFixed(1) + 's');
      flake.style.setProperty('--delay', (-Math.random() * 20).toFixed(1) + 's');
      flake.style.setProperty('--drift', (Math.random() * 160 - 80).toFixed(0) + 'px');
      flake.style.opacity = (0.35 + Math.random() * 0.55).toFixed(2);
      flakes.push(flake.outerHTML);
    }
    els.snow.innerHTML = flakes.join('');
  }

  function buildStars() {
    var stars = [];
    for (var i = 0; i < 34; i += 1) {
      var star = document.createElement('span');
      star.className = 'star';
      star.style.left = (Math.random() * 100).toFixed(2) + '%';
      star.style.top = (Math.random() * 70).toFixed(2) + '%';
      star.style.setProperty('--duration', (1.8 + Math.random() * 3.4).toFixed(1) + 's');
      star.style.setProperty('--delay', (-Math.random() * 4).toFixed(1) + 's');
      stars.push(star.outerHTML);
    }
    els.stars.innerHTML = stars.join('');
  }

  function tick() {
    var available = currentAvailable();
    if (available !== lastAvailable) {
      lastAvailable = available;
      updateDoors();
    }
    updateProgress();
    updateTodayBadge();
  }

  async function refresh() {
    try {
      applyState(await fetchState());
    } catch (_) {
      /* on conserve le dernier état connu */
    }
    tick();
  }

  /* ---------------- Initialisation ---------------- */
  buildSnow();
  buildStars();
  renderGrid();
  updateDoors();
  tick();
  refresh();

  setInterval(tick, 1000);
  setInterval(refresh, 30000);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) refresh();
  });

  els.grid.addEventListener('click', onGridClick);
  els.close.addEventListener('click', closeModal);
  els.backdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    if (!els.previewModal.hidden) closePreviewModal();
    else if (!els.modal.hidden) closeModal();
  });

  els.media.addEventListener('click', function (event) {
    var button = event.target.closest('[data-copy]');
    if (!button) return;
    var code = button.getAttribute('data-copy');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(function () {
        showToast('Code copié ✨');
      }).catch(function () { showToast('Ton code : ' + escapeHtml(code)); });
    } else {
      showToast('Ton code : ' + escapeHtml(code));
    }
  });

  /* ---------------- Accès privé ---------------- */
  function openPreviewModal() {
    els.previewError.hidden = true;
    els.previewModal.hidden = false;
    document.body.classList.add('modal-open');
    els.previewCode.focus();
  }

  function closePreviewModal() {
    els.previewModal.hidden = true;
    document.body.classList.remove('modal-open');
  }

  function sendPreview(payload) {
    if (payload && payload.logout) {
      localStorage.removeItem(PREVIEW_KEY);
      return { ok: true, data: { preview: false } };
    }
    if (payload && String(payload.code || '') === STATIC_PREVIEW_CODE) {
      localStorage.setItem(PREVIEW_KEY, '1');
      return { ok: true, data: { preview: true } };
    }
    return { ok: false, data: { error: 'Code incorrect.' } };
  }

  els.previewToggle.addEventListener('click', openPreviewModal);
  els.previewClose.addEventListener('click', closePreviewModal);
  els.previewBackdrop.addEventListener('click', closePreviewModal);

  els.previewForm.addEventListener('submit', async function (event) {
    event.preventDefault();
    var button = els.previewForm.querySelector('button[type="submit"]');
    els.previewError.hidden = true;
    button.disabled = true;
    var result = await sendPreview({ code: els.previewCode.value });
    button.disabled = false;
    if (!result.ok) {
      els.previewError.textContent = result.data.error || 'Code incorrect.';
      els.previewError.hidden = false;
      els.previewCode.focus();
      return;
    }
    els.previewCode.value = '';
    closePreviewModal();
    await refresh();
    showToast('Accès privé activé ✨');
  });

  els.previewLogout.addEventListener('click', async function () {
    await sendPreview({ logout: true });
    await refresh();
    closePreviewModal();
    showToast('Accès privé retiré');
  });
})();
