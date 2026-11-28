/* VelloreTech enquiry popup + Supabase sender
   Used by index.html and enquiry.html through window.VTEnquiry.submit(payload, options) */
(function () {
  'use strict';

  var CSS =
    '#vtModal{position:fixed;inset:0;z-index:1000000;display:flex;align-items:center;justify-content:center;padding:20px;' +
    'background:rgba(11,27,77,.45);opacity:0;visibility:hidden;transition:opacity .25s ease,visibility .25s ease}' +
    '#vtModal.open{opacity:1;visibility:visible}' +
    '.vt-card{width:100%;max-width:410px;text-align:center;background:#fff;border-radius:20px;padding:36px 28px 26px;' +
    'box-shadow:0 24px 60px rgba(11,27,77,.3);position:relative;font-family:inherit}' +
    '#vtModal.open .vt-card{animation:vtCardPop .45s cubic-bezier(.2,1.4,.4,1) both}' +
    '@keyframes vtCardPop{0%{opacity:0;transform:scale(.6)}100%{opacity:1;transform:scale(1)}}' +
    '.vt-icon{width:68px;height:68px;margin:0 auto 18px;border-radius:50%;display:grid;place-items:center;font-size:2rem;' +
    'font-weight:800;color:#fff;background:linear-gradient(135deg,#2f6df0,#7b3fe4)}' +
    '#vtModal[data-state="success"] .vt-icon{background:#16a34a}' +
    '#vtModal[data-state="error"] .vt-icon{background:#dc2626}' +
    '.vt-title{font-size:1.35rem;font-weight:800;color:#14224d;margin:0 0 8px}' +
    '.vt-text{font-size:.95rem;line-height:1.5;color:#5a6b87;margin:0 0 6px}' +
    '.vt-ticket{display:inline-block;margin:6px 0 4px;padding:3px 10px;border-radius:6px;background:#eef3ff;color:#14338f;' +
    'font-family:monospace;font-size:.82rem}' +
    '.vt-actions{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:20px}' +
    '.vt-btn{border:0;cursor:pointer;font:inherit;font-weight:700;color:#fff;padding:11px 30px;border-radius:999px;' +
    'background:linear-gradient(90deg,#2f6df0,#7b3fe4);text-decoration:none;display:inline-block;font-size:.95rem}' +
    '.vt-btn:hover{opacity:.92}' +
    '.vt-btn-ghost{background:#fff;color:#14224d;border:1px solid #d5dbe8}' +
    '.vt-spinner{width:30px;height:30px;border-radius:50%;border:4px solid rgba(255,255,255,.35);border-top-color:#fff;' +
    'animation:vtSpin .8s linear infinite}' +
    '@keyframes vtSpin{to{transform:rotate(360deg)}}' +
    /* icon pop + expanding ring on success, shake on error */
    '.vt-icon{position:relative}' +
    '#vtModal[data-state="success"] .vt-icon{animation:vtIconPop .55s cubic-bezier(.2,1.7,.4,1) both}' +
    '@keyframes vtIconPop{0%{transform:scale(0)}100%{transform:scale(1)}}' +
    '#vtModal[data-state="success"] .vt-icon::after{content:"";position:absolute;inset:0;border-radius:50%;' +
    'border:3px solid #16a34a;animation:vtRing .75s ease-out .1s forwards;opacity:0}' +
    '@keyframes vtRing{0%{transform:scale(1);opacity:.85}100%{transform:scale(2.1);opacity:0}}' +
    '#vtModal[data-state="error"] .vt-icon{animation:vtShake .5s ease both}' +
    '@keyframes vtShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-9px)}40%{transform:translateX(9px)}60%{transform:translateX(-6px)}80%{transform:translateX(6px)}}' +
    /* confetti burst */
    '.vt-burst{position:absolute;left:50%;top:70px;width:0;height:0;pointer-events:none;z-index:2}' +
    '.vt-burst i{position:absolute;left:-4px;top:-6px;width:8px;height:12px;border-radius:2px;opacity:0;' +
    'animation:vtBurst .95s cubic-bezier(.15,.8,.3,1) forwards}' +
    '@keyframes vtBurst{0%{opacity:1;transform:translate(0,0) rotate(0) scale(.4)}' +
    '70%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy)) rotate(var(--rot)) scale(1)}}' +
    '@media (prefers-reduced-motion:reduce){.vt-spinner{animation-duration:2s}' +
    '#vtModal.open .vt-card,#vtModal .vt-icon,#vtModal .vt-icon::after,.vt-burst i{animation:none!important;opacity:1}}';

  var modal, icon, title, text, ticketEl, doneBtn, waBtn;
  var busy = false;
  var succeeded = false;
  var closeCb = null;
  var lastFocus = null;

  function build() {
    if (modal) return;

    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    modal = document.createElement('div');
    modal.id = 'vtModal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-live', 'polite');
    modal.innerHTML =
      '<div class="vt-card">' +
        '<div class="vt-icon" id="vtIcon"></div>' +
        '<h3 class="vt-title" id="vtTitle"></h3>' +
        '<p class="vt-text" id="vtText"></p>' +
        '<div class="vt-ticket" id="vtTicket" style="display:none"></div>' +
        '<div class="vt-actions" id="vtActions">' +
          '<a class="vt-btn vt-btn-ghost" id="vtWa" target="_blank" rel="noopener noreferrer" style="display:none">Chat on WhatsApp</a>' +
          '<button type="button" class="vt-btn" id="vtDone">Done</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);

    icon = modal.querySelector('#vtIcon');
    title = modal.querySelector('#vtTitle');
    text = modal.querySelector('#vtText');
    ticketEl = modal.querySelector('#vtTicket');
    doneBtn = modal.querySelector('#vtDone');
    waBtn = modal.querySelector('#vtWa');

    doneBtn.addEventListener('click', close);
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('open')) close();
    });
  }

  function vibrate(pattern) {
    try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (e) {}
  }

  // Confetti burst around the tick icon + phone vibration
  function celebrate() {
    vibrate([60, 40, 60, 40, 160]);
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var card = modal.querySelector('.vt-card');
    var old = card.querySelector('.vt-burst');
    if (old) old.remove();

    var box = document.createElement('div');
    box.className = 'vt-burst';
    var colors = ['#2f6df0', '#7b3fe4', '#16a34a', '#f59e0b', '#ef4444', '#06b6d4'];
    var count = 32;
    for (var i = 0; i < count; i++) {
      var s = document.createElement('i');
      var ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      var dist = 90 + Math.random() * 95;
      s.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
      s.style.setProperty('--dy', Math.sin(ang) * dist + 'px');
      s.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
      s.style.background = colors[i % colors.length];
      s.style.animationDelay = (Math.random() * 80) + 'ms';
      box.appendChild(s);
    }
    card.appendChild(box);
    setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 1300);
  }

  function show(state, heading, message, opts) {
    opts = opts || {};
    build();
    var prevState = modal.dataset.state;
    modal.dataset.state = state;
    title.textContent = heading;
    text.textContent = message;

    if (state === 'loading') icon.innerHTML = '<span class="vt-spinner"></span>';
    else if (state === 'success') icon.innerHTML = '&#10003;';
    else icon.innerHTML = '&#10007;';

    if (opts.ticketId && state === 'success') {
      ticketEl.textContent = 'Ticket: ' + opts.ticketId;
      ticketEl.style.display = 'inline-block';
    } else {
      ticketEl.style.display = 'none';
    }

    if (opts.whatsappUrl && state === 'success') {
      waBtn.href = opts.whatsappUrl;
      waBtn.style.display = 'inline-block';
    } else {
      waBtn.style.display = 'none';
    }

    doneBtn.parentNode.style.display = state === 'loading' ? 'none' : 'flex';

    if (!modal.classList.contains('open')) {
      lastFocus = document.activeElement;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    if (state !== 'loading') doneBtn.focus();

    if (state === 'success' && prevState !== 'success') celebrate();
    if (state === 'error' && prevState !== 'error') vibrate(220);
  }

  function close() {
    if (busy || !modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';

    var cb = succeeded ? closeCb : null;   // reset the form only after a successful submit
    succeeded = false;
    closeCb = null;

    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    if (typeof cb === 'function') cb();
  }

  function submit(payload, options) {
    options = options || {};
    if (busy) return Promise.resolve();

    closeCb = options.onClose || null;
    succeeded = false;

    var backend = window.VTEnquiryBackend;
    if (!backend || typeof backend.submit !== 'function' || !backend.isConfigured || !backend.isConfigured()) {
      console.error('enquiry-form.js: Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
      show('error', 'Database not configured yet',
        'Supabase credentials are missing. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file and rebuild.');
      return Promise.resolve();
    }

    busy = true;
    show('loading', 'Saving your enquiry...', 'Please wait a moment.');

    return backend.submit(payload).then(function (res) {
      return res && res.ok ? { sent: true, ticketId: res.ticketId } : { sent: false, err: res && res.message };
    }, function (err) {
      console.error('Enquiry send failed:', err);
      return { sent: false, err: err && err.message ? err.message : 'Network error' };
    }).then(function (res) {
      busy = false;

      if (!res.sent) {
        succeeded = false;
        show('error', 'Something went wrong',
          res.err || 'Your enquiry could not be saved. Please check your internet connection and try again.');
        return;
      }

      succeeded = true;
      var who = payload && payload.name ? 'Thank you, ' + payload.name + '. ' : 'Thank you. ';
      try {
        show('success', 'Enquiry Submitted!',
          who + 'Your details have been saved. Our VELLORETECH team will reach you within 15 minutes.',
          { ticketId: res.ticketId || options.ticketId, whatsappUrl: options.whatsappUrl });
      } catch (e) { console.error('Popup error:', e); }

      // A failure in the mascot animation must never turn a sent enquiry into an error
      try {
        if (typeof options.onSuccess === 'function') options.onSuccess();
      } catch (e) { console.warn('onSuccess failed (ignored):', e); }
    });
  }

  window.VTEnquiry = { submit: submit };
})();
 