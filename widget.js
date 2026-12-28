/* JPA 360° Sovereign Retail-Rechner Floating Widget v2.0 (Draggable, Zero-Overlap, Shadow-DOM isolated, 0 Cookies) */
(function () {
  if (window.__JPA360_WIDGET_MOUNTED__) return;
  window.__JPA360_WIDGET_MOUNTED__ = true;

  var scriptEl = document.currentScript;
  var posPref = (scriptEl && scriptEl.getAttribute('data-position')) || 'right';
  var srcTag = encodeURIComponent((scriptEl && scriptEl.getAttribute('data-src')) || 'hauptdomain_widget');
  var targetUrl = 'https://rechner.jp-aring-advisory.de/?src=' + srcTag;
  var STORAGE_KEY = 'jpa360_widget_pos_v2';

  var host = document.createElement('div');
  host.id = 'jpa360-rechner-widget-host';
  host.style.cssText = 'position:fixed;z-index:2147482000;touch-action:none;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,Arial,sans-serif;';
  document.body.appendChild(host);

  var shadow = host.attachShadow({ mode: 'open' });
  shadow.innerHTML = [
    '<style>',
    ':host{all:initial;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,Arial,sans-serif}',
    '.wrap{display:flex;flex-direction:column;align-items:flex-end}',
    '.pill-row{display:inline-flex;align-items:center;border-radius:999px;background:rgba(18,19,22,.94);backdrop-filter:blur(12px);color:#F7F5F0;border:1px solid rgba(212,168,83,.55);box-shadow:0 10px 28px rgba(12,14,18,.30);overflow:hidden;transition:box-shadow .18s ease,opacity .18s ease}',
    '.pill-row:hover{box-shadow:0 14px 34px rgba(12,14,18,.42)}',
    '.grip{display:inline-flex;align-items:center;justify-content:center;padding:10px 7px 10px 11px;cursor:grab;color:#d4a853;font-size:13px;line-height:1;letter-spacing:-1px;user-select:none;touch-action:none}',
    '.grip:active{cursor:grabbing}',
    '.pill{display:inline-flex;align-items:center;gap:8px;padding:10px 14px 10px 4px;background:transparent;color:#F7F5F0;border:none;cursor:pointer;font-size:12.5px;font-weight:700;letter-spacing:.2px}',
    '.dot{width:7px;height:7px;border-radius:999px;background:#d4a853;box-shadow:0 0 0 3px rgba(212,168,83,.24);flex:0 0 auto}',
    '.badge{font-size:10px;padding:2px 6px;border-radius:999px;background:rgba(212,168,83,.18);color:#e6c78b;font-weight:700}',
    '.min-btn{border:none;border-left:1px solid rgba(255,255,255,.12);background:transparent;color:#a8a29e;padding:10px 10px;cursor:pointer;font-size:12px;line-height:1;transition:color .15s}',
    '.min-btn:hover{color:#fff}',
    '.pill-row.minimized .pill-txt,.pill-row.minimized .badge,.pill-row.minimized .min-btn{display:none}',
    '.pill-row.minimized .pill{padding:10px 12px 10px 4px}',
    '.panel{display:none;width:320px;max-width:calc(100vw - 24px);background:#ffffff;color:#121316;border-radius:18px;border:1px solid rgba(18,19,22,.14);box-shadow:0 22px 54px rgba(12,14,18,.30);padding:16px 18px 18px;margin-bottom:10px;box-sizing:border-box}',
    '.panel.open{display:block;animation:jpaFade .18s ease}',
    '@keyframes jpaFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}',
    '.head{display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:8px;cursor:grab;touch-action:none}',
    '.head:active{cursor:grabbing}',
    '.kicker{font-size:10px;letter-spacing:1.4px;text-transform:uppercase;color:#9a7228;font-weight:800;display:flex;align-items:center;gap:6px}',
    '.drag-hint{font-size:9.5px;color:#78716c;font-weight:600;letter-spacing:0;text-transform:none}',
    '.title{font-size:15px;font-weight:800;line-height:1.25;margin-top:2px;color:#121316}',
    '.sub{font-size:11.5px;color:#57534e;line-height:1.4;margin:0 0 8px}',
    '.close{border:none;background:#f1f5f9;color:#121316;width:26px;height:26px;border-radius:999px;font-size:16px;line-height:1;cursor:pointer;flex:0 0 auto}',
    '.lbl{display:flex;justify-content:space-between;font-size:12px;font-weight:600;color:#454A54;margin:10px 0 4px}',
    'input[type=range]{width:100%;accent-color:#9E7B43;cursor:pointer;margin:0}',
    '.res{margin-top:12px;padding:11px 12px;border-radius:12px;background:#F7F5F0;border:1px solid rgba(18,19,22,.08);display:flex;justify-content:space-between;align-items:center;gap:8px}',
    '.res-lbl{font-size:11.5px;color:#454A54;font-weight:600;line-height:1.3}',
    '.res-val{font-size:18px;font-weight:800;color:#9B1C2E;white-space:nowrap}',
    '.cta{display:block;text-align:center;margin-top:12px;padding:11px 14px;border-radius:10px;background:#121316;color:#F7F5F0;text-decoration:none;font-size:12.5px;font-weight:700;transition:background .18s}',
    '.cta:hover{background:#23262E}',
    '.foot{margin-top:8px;font-size:10.5px;color:#6E737E;text-align:center}',
    '@media (max-width:480px){.pill{padding:9px 10px 9px 4px;font-size:11.5px}.badge{display:none}}',
    '</style>',
    '<div class="wrap">',
    '  <div class="panel" id="panel" role="dialog" aria-label="JPA 360° Margen-Schnellrechner">',
    '    <div class="head" id="panelDrag" title="Zum Verschieben ziehen">',
    '      <div><div class="kicker"><span>⋮⋮</span> JPA 360° · Hands-on Check <span class="drag-hint">(verschiebbar)</span></div><div class="title">Was kostet dich dein Rabatt?</div></div>',
    '      <button type="button" class="close" id="closeBtn" aria-label="Schließen">×</button>',
    '    </div>',
    '    <p class="sub">19+ Jahre Verkaufsfläche statt Theorie: Prüfe in 60 Sek. Rabattverlust &amp; Rohertrag (DB I).</p>',
    '    <div class="lbl"><span>Monatsumsatz</span><strong id="vRev">45.000 €</strong></div>',
    '    <input type="range" id="rRev" min="10000" max="250000" step="5000" value="45000" />',
    '    <div class="lbl"><span>Durchschn. Rabatt</span><strong id="vDisc">15 %</strong></div>',
    '    <input type="range" id="rDisc" min="0" max="40" step="1" value="15" />',
    '    <div class="res"><span class="res-lbl">Verlorener Rohertrag<br/>pro Monat (DB I)</span><span class="res-val" id="vLoss">−6.750 €</span></div>',
    '    <a class="cta" href="' + targetUrl + '" target="_blank" rel="noopener noreferrer">Alle 10 Retail-Rechner öffnen (0 €) →</a>',
    '    <div class="foot">Frei verschiebbar · 0 Cookies · 100 % lokal</div>',
    '  </div>',
    '  <div class="pill-row" id="pillRow">',
    '    <span class="grip" id="pillGrip" title="Widget frei verschieben" aria-hidden="true">⋮⋮</span>',
    '    <button type="button" class="pill" id="toggleBtn" aria-expanded="false">',
    '      <span class="dot"></span><span class="pill-txt">Margen-Rechner</span><span class="badge">0 €</span>',
    '    </button>',
    '    <button type="button" class="min-btn" id="minBtn" title="Kompakt anzeigen" aria-label="Minimieren">−</button>',
    '  </div>',
    '</div>'
  ].join('');

  var panel = shadow.getElementById('panel');
  var pillRow = shadow.getElementById('pillRow');
  var pillGrip = shadow.getElementById('pillGrip');
  var panelDrag = shadow.getElementById('panelDrag');
  var toggleBtn = shadow.getElementById('toggleBtn');
  var closeBtn = shadow.getElementById('closeBtn');
  var minBtn = shadow.getElementById('minBtn');
  var rRev = shadow.getElementById('rRev');
  var rDisc = shadow.getElementById('rDisc');
  var vRev = shadow.getElementById('vRev');
  var vDisc = shadow.getElementById('vDisc');
  var vLoss = shadow.getElementById('vLoss');

  // --- SMART ZERO-OVERLAP POSITIONING + DRAG & DROP (MOUSE & TOUCH, VIEWPORT-CLAMPED) ---
  var PAD = 12;
  var wasDragged = false;

  function clampCoords(left, top) {
    var rect = host.getBoundingClientRect();
    var w = rect.width || 180;
    var h = rect.height || 44;
    var maxL = Math.max(PAD, window.innerWidth - w - PAD);
    var maxT = Math.max(PAD, window.innerHeight - h - PAD);
    return {
      left: Math.min(Math.max(PAD, left), maxL),
      top: Math.min(Math.max(PAD, top), maxT)
    };
  }

  function applyCoords(left, top, save) {
    var c = clampCoords(left, top);
    host.style.right = 'auto';
    host.style.bottom = 'auto';
    host.style.left = Math.round(c.left) + 'px';
    host.style.top = Math.round(c.top) + 'px';
    if (save) {
      try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(c)); } catch (_e) {}
    }
  }

  function setSafeDefaultPosition() {
    var saved = null;
    try { saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || 'null'); } catch (_e) {}
    if (saved && typeof saved.left === 'number' && typeof saved.top === 'number') {
      applyCoords(saved.left, saved.top, false);
      return;
    }
    var isMobile = window.innerWidth < 768;
    var rect = host.getBoundingClientRect();
    var w = rect.width || 185;
    var h = rect.height || 44;
    // Sicher oberhalb von MobileBottomNav (84px) & desktop bottom-right CTA (88px) — verdeckt niemals Buttons!
    if (isMobile) {
      applyCoords(12, window.innerHeight - h - 92, false);
    } else if (posPref === 'left') {
      applyCoords(20, Math.round(window.innerHeight * 0.42), false);
    } else {
      applyCoords(window.innerWidth - w - 20, window.innerHeight - h - 92, false);
    }
  }

  function bindDragHandle(handleEl) {
    var dragging = false;
    var startX = 0, startY = 0, origL = 0, origT = 0;

    handleEl.addEventListener('pointerdown', function (e) {
      if (e.target && (e.target.id === 'closeBtn' || e.target.id === 'minBtn')) return;
      dragging = true;
      wasDragged = false;
      startX = e.clientX;
      startY = e.clientY;
      var r = host.getBoundingClientRect();
      origL = r.left;
      origT = r.top;
      if (handleEl.setPointerCapture) {
        try { handleEl.setPointerCapture(e.pointerId); } catch (_e) {}
      }
    });

    handleEl.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      var dy = e.clientY - startY;
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) wasDragged = true;
      if (wasDragged) {
        applyCoords(origL + dx, origT + dy, false);
      }
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      if (wasDragged) {
        var r = host.getBoundingClientRect();
        applyCoords(r.left, r.top, true);
      }
      if (handleEl.releasePointerCapture) {
        try { handleEl.releasePointerCapture(e.pointerId); } catch (_e) {}
      }
    }
    handleEl.addEventListener('pointerup', endDrag);
    handleEl.addEventListener('pointercancel', endDrag);
  }

  bindDragHandle(pillGrip);
  bindDragHandle(pillRow);
  bindDragHandle(panelDrag);

  requestAnimationFrame(setSafeDefaultPosition);
  window.addEventListener('resize', function () {
    var r = host.getBoundingClientRect();
    applyCoords(r.left, r.top, false);
  });

  // --- RECHNER-LOGIK ---
  function fmt(n) { return Math.round(n).toLocaleString('de-DE') + ' €'; }
  function upd() {
    var rev = Number(rRev.value) || 0;
    var disc = Number(rDisc.value) || 0;
    vRev.textContent = fmt(rev);
    vDisc.textContent = disc + ' %';
    vLoss.textContent = '−' + fmt(rev * (disc / 100));
  }
  rRev.addEventListener('input', upd);
  rDisc.addEventListener('input', upd);
  upd();

  function setOpen(state) {
    if (state) {
      pillRow.classList.remove('minimized');
      panel.classList.add('open');
      toggleBtn.setAttribute('aria-expanded', 'true');
      requestAnimationFrame(function () {
        var r = host.getBoundingClientRect();
        applyCoords(r.left, r.top, false);
      });
    } else {
      panel.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  }

  function trackEvt(name) {
    try {
      fetch('https://jpa360-cloud-linux.vercel.app/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        body: JSON.stringify({ event: name, property: 'HAUPTSEITE', page_url: window.location.href, referrer: document.referrer || '' })
      }).catch(function () {});
    } catch (_e) {}
  }

  toggleBtn.addEventListener('click', function () {
    if (wasDragged) { wasDragged = false; return; }
    if (pillRow.classList.contains('minimized')) {
      pillRow.classList.remove('minimized');
      return;
    }
    var opening = !panel.classList.contains('open');
    setOpen(opening);
    if (opening) trackEvt('widget_open');
  });
  minBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    setOpen(false);
    pillRow.classList.add('minimized');
  });
  closeBtn.addEventListener('click', function () { setOpen(false); });
  var ctaEl = shadow.querySelector('.cta');
  if (ctaEl) ctaEl.addEventListener('click', function () { trackEvt('widget_cta_click'); });

  // Cookiefreie B2B-Unternehmenserkennung + First-Party Analytics inkl. SPA-Route-Tracking für HAUPTSEITE (DSGVO Art. 6 Abs. 1 lit. f · 0 Cookies)
  var lastSentUrl = '';
  function sendB2bSignal() {
    try {
      var cur = window.location.href;
      if (!cur || cur === lastSentUrl) return;
      lastSentUrl = cur;
      trackEvt('pageview');
      fetch('https://jpa360-cloud-linux.vercel.app/api/b2b-visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        body: JSON.stringify({
          property: 'HAUPTSEITE',
          page_url: cur,
          referrer: document.referrer || ''
        })
      }).catch(function () {});
    } catch (_e) {}
  }
  sendB2bSignal();
  try {
    var origPush = history.pushState;
    if (typeof origPush === 'function') {
      history.pushState = function () {
        var r = origPush.apply(this, arguments);
        setTimeout(sendB2bSignal, 120);
        return r;
      };
    }
    window.addEventListener('popstate', function () { setTimeout(sendB2bSignal, 120); });
  } catch (_e2) {}
})();
