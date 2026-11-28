/* VelloreTech - circular product carousel (3D ring)
   Fills <section id="catalog"> in index.html.

   EDIT HERE:
   - Product photos : put files in the "products" folder (names below). Extra photos: ifp-2.jpg, ifp-3.jpg ... shown in View Details.
   - Product video  : set  video: 'products/ifp-demo.mp4'  or a YouTube link on any product.
   - Trust section  : fill LOGOS / TESTIMONIALS with REAL clients only (they stay hidden while empty). */
(function () {
  'use strict';

  var GROUPS = ['All', 'Hardware', 'Software', 'Bundles', 'Books & Learning', 'Competition'];

  var PRODUCTS = [
    { name: 'VelloreTech Interactive Flat Panel (IFP)', cat: 'Classroom Hardware', group: 'Hardware', icon: 'monitor-smartphone', hue: 215, img: '/products/ifp.png', video: '',
      short: '4K UHD smart boards in 55", 65", 75" and 86" sizes with 50-point multi-touch.',
      points: ['Google EDLA-certified 4K UHD display', 'Sizes: 55", 65", 75" and 86"', '50-point multi-touch', 'Octa-core processor, 8GB DDR5 RAM, 128GB storage', 'Android and Windows support', 'Built-in 48MP camera and microphone'] },
    { name: 'VelloreTech AI', cat: 'AI Teaching Software', group: 'Software', icon: 'sparkles', hue: 265, img: '/products/ai.png', video: '',
      short: 'An AI teaching assistant for lesson planning, doubts and question papers.',
      points: ['Lesson planning in minutes', 'Instant doubt resolution', 'Step-by-step equation solving', 'AI question paper generation', 'Smart Write: handwriting and formula recognition'] },
    { name: 'VelloreTech AI Classroom', cat: 'Integrated Classroom Suite', group: 'Bundles', icon: 'school', hue: 190, img: '/products/ai-classroom.png', video: '',
      short: 'All-in-one smart classroom: flat panel, AI software and K-12 content together.',
      points: ['Interactive Flat Panel included', 'VelloreTech AI software included', 'K-12 digital content included', 'One package, one point of support'] },
    { name: 'VelloreTech K-12 Digital Content', cat: 'Curriculum & App', group: 'Software', icon: 'book-open-check', hue: 150, img: '/products/k12.png', video: '',
      short: 'Bilingual curriculum content for CBSE, ICSE and major State Boards.',
      points: ['English and Hindi', 'CBSE, ICSE and major Indian State Boards', '50,000+ animated and anchor-based video lessons', '2M+ resources, 100,000+ practice questions', '10,000+ interactive tools', 'NCERT integration'] },
    { name: 'VelloreTech Digital Library', cat: 'Digital Library', group: 'Books & Learning', icon: 'library', hue: 335, img: '/products/digital-library.png', video: '',
      short: 'A bilingual school library platform with e-books and audiobooks.',
      points: ['Hindi and English', '5,000+ e-books and 2,000+ audiobooks', 'Animated audio-visual e-books', 'Offline and online access', 'Reading progress tracking'] },
    { name: 'VelloreTech AI Course', cat: 'Student Certification', group: 'Books & Learning', icon: 'award', hue: 295, img: '/products/ai-course.png', video: '',
      short: 'Practical AI skills certification for students.',
      points: ['40+ AI tools covered', '40+ videos', '60+ hands-on projects', 'Animations, videos, posters, websites and games'] }
  ];

  // Key highlights shown below the product carousel.
  var HIGHLIGHTS = [
    { icon: 'award', title: 'Google EDLA Certified', desc: '4K UHD smart boards in 55" to 86" sizes with multi-touch.' },
    { icon: 'sparkles', title: 'AI Teaching Assistant', desc: 'Lesson plans, instant doubts & question paper creation.' },
    { icon: 'globe', title: 'Bilingual Curriculum', desc: 'CBSE, ICSE & State Boards in English and Hindi.' },
    { icon: 'headphones', title: 'Single-Point Support', desc: 'On-site installation, teacher training & campus support.' }
  ];
  // Real clients only. Example: LOGOS = [{src:'clients/school1.png', alt:'ABC School'}]
  var LOGOS = [];
  // Real feedback only. Example: TESTIMONIALS = [{text:'...', who:'Name', role:'Principal, ABC School'}]
  var TESTIMONIALS = [];

  var root = document.getElementById('catalog');
  if (!root) return;

  var list = PRODUCTS.slice(), N = list.length, STEP = 360 / N, cur = 0, rot = 0, R = 520;
  var cards = [], dots = [], group = 'All', mediaToken = 0;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function svc(p) { return encodeURIComponent(p.name); }
  var EXTS = ['png', 'jpg', 'jpeg', 'webp', 'PNG', 'JPG', 'JPEG'];
  function baseOf(p) { return p.img.replace(/\.\w+$/, ''); }
  // tries name.png, name.jpg, name.jpeg, name.webp ... until one loads
  function tryImage(el, base) {
    var k = 0;
    el.onerror = function () {
      k++;
      if (k < EXTS.length) el.src = base + '.' + EXTS[k];
      else el.remove();
    };
    el.onload = function () { if (el.parentNode) el.parentNode.classList.add('has-img'); };
    el.src = base + '.' + EXTS[0];
  }
  function icons() { try { if (window.lucide && lucide.createIcons) lucide.createIcons(); } catch (e) {} }
  function counts(g) { return g === 'All' ? PRODUCTS.length : PRODUCTS.filter(function (p) { return p.group === g; }).length; }

  /* ---------- static markup ---------- */
  var chipsHtml = GROUPS.map(function (g) {
    return counts(g) ? '<button type="button" class="vc-chip' + (g === 'All' ? ' on' : '') + '" data-g="' + esc(g) + '">' + esc(g) + ' <b>' + counts(g) + '</b></button>' : '';
  }).join('');

  var statsHtml = '<div class="vc-stats">' + HIGHLIGHTS.map(function (h) {
    return '<div class="vc-stat">' +
      '<div class="vc-stat-icon"><i data-lucide="' + esc(h.icon) + '" class="lucide-sm"></i></div>' +
      '<strong>' + esc(h.title) + '</strong>' +
      '<span>' + esc(h.desc) + '</span>' +
    '</div>';
  }).join('') + '</div>';

  var logosHtml = LOGOS.length ? '<div class="vc-logos"><p>Trusted by</p><div>' + LOGOS.map(function (l) {
    return '<img src="' + esc(l.src) + '" alt="' + esc(l.alt || '') + '" loading="lazy">';
  }).join('') + '</div></div>' : '';

  var tHtml = TESTIMONIALS.length ? '<div class="vc-testis">' + TESTIMONIALS.map(function (t) {
    return '<figure class="vc-testi"><blockquote>' + esc(t.text) + '</blockquote><figcaption><b>' + esc(t.who) + '</b> ' + esc(t.role || '') + '</figcaption></figure>';
  }).join('') + '</div>' : '';

  root.innerHTML =
    '<div class="container">' +
      '<div class="intro-header-block">' +
        '<span class="section-kicker">Smart Classroom Range</span>' +
        '<h2 class="section-headline">Explore Our Education Products.</h2>' +
        '<p class="body-lead" style="margin:0 auto;">Pick a category, then use Next to move around the circle. View Details shows everything, and Enquire asks about the product on screen.</p>' +
      '</div>' +
      '<div class="vc-chips" id="vcChips" role="tablist" aria-label="Product categories">' + chipsHtml + '</div>' +
      '<div class="vc-stage" id="vcStage" tabindex="0" aria-label="Product carousel"><div class="vc-ring" id="vcRing"></div></div>' +
      '<div class="vc-info" aria-live="polite"><span class="vc-cat" id="vcCat"></span><h3 class="vc-name" id="vcName"></h3><p class="vc-short" id="vcShort"></p></div>' +
      '<div class="vc-controls">' +
        '<button type="button" class="btn btn-secondary vc-btn" id="vcDetails"><i data-lucide="info" class="lucide-sm"></i> View Details</button>' +
        '<a href="#contact" class="btn btn-primary vc-btn" id="vcEnquire"><i data-lucide="send" class="lucide-sm"></i> Enquire</a>' +
        '<div class="vc-nav"><button type="button" class="btn btn-secondary vc-btn" id="vcPrev" aria-label="Previous product">Back</button>' +
        '<button type="button" class="btn btn-primary vc-btn" id="vcNext">Next <i data-lucide="chevron-right" class="lucide-sm"></i></button></div>' +
      '</div>' +
      '<div class="vc-dots" id="vcDots"></div>' +
      statsHtml + logosHtml + tHtml +
    '</div>' +
    '<div class="vc-modal" id="vcModal" role="dialog" aria-modal="true" aria-labelledby="vcMName"><div class="vc-modal-card">' +
      '<button type="button" class="vc-modal-x" id="vcMClose" aria-label="Close">&times;</button>' +
      '<div class="vc-media" id="vcMedia"></div>' +
      '<span class="vc-cat" id="vcMCat"></span><h3 class="vc-name" id="vcMName"></h3><p class="vc-short" id="vcMShort"></p>' +
      '<ul class="vc-points" id="vcMPoints"></ul>' +
      '<a href="#contact" class="btn btn-primary vc-btn" id="vcMEnquire"><i data-lucide="send" class="lucide-sm"></i> Enquire About This Product</a>' +
    '</div></div>';


  var $ = function (id) { return root.querySelector('#' + id); };
  var ring = $('vcRing'), stage = $('vcStage'), modal = $('vcModal'), dotsBox = $('vcDots');

  /* ---------- ring ---------- */
  function build() {
    N = list.length;
    STEP = 360 / N;
    cur = 0; rot = 0;
    ring.innerHTML = list.map(function (p, i) {
      return '<div class="vc-card" data-i="' + i + '" style="--h:' + p.hue + '">' +
        '<div class="vc-art"><i data-lucide="' + p.icon + '"></i></div>' +
        '<img class="vc-img" data-base="' + esc(baseOf(p)) + '" alt="' + esc(p.name) + '" draggable="false">' +
        '<div class="vc-card-label"><span>' + esc(p.cat) + '</span>' + esc(p.name) + '</div></div>';
    }).join('');
    dotsBox.innerHTML = list.map(function (p, i) {
      return '<button type="button" class="vc-dot" data-i="' + i + '" aria-label="Show ' + esc(p.name) + '"></button>';
    }).join('');
    cards = Array.prototype.slice.call(ring.querySelectorAll('.vc-card'));
    Array.prototype.forEach.call(ring.querySelectorAll('.vc-img'), function (im) { tryImage(im, im.getAttribute('data-base')); });
    dots = Array.prototype.slice.call(dotsBox.querySelectorAll('.vc-dot'));
    $('vcNext').disabled = $('vcPrev').disabled = N < 2;
    icons();
    layout();
  }

  function layout() {
    var w = cards[0] ? cards[0].offsetWidth : 280;
    var M = Math.max(N, 5);            // keep the radius sensible when only a few products are shown
    R = Math.round((w / 2) / Math.tan(Math.PI / M) * 1.55);
    cards.forEach(function (c, i) {
      c.style.transform = 'rotateY(' + (i * STEP) + 'deg) translateZ(' + R + 'px)';
    });
    render();
  }

  function dist(i) {
    var d = Math.abs(i - cur) % N;
    return Math.min(d, N - d);
  }

  function render() {
    ring.style.transform = 'translateZ(' + (-R) + 'px) rotateY(' + (-rot * STEP) + 'deg)';
    cards.forEach(function (c, i) {
      var d = dist(i);
      c.classList.toggle('is-active', d === 0);
      c.style.opacity = d === 0 ? 1 : d === 1 ? 0.7 : d === 2 ? 0.4 : 0.15;
      c.style.pointerEvents = d <= 2 ? 'auto' : 'none';
      c.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
    });
    dots.forEach(function (d, i) { d.classList.toggle('on', i === cur); });

    var p = list[cur];
    $('vcCat').textContent = p.cat;
    $('vcName').textContent = p.name;
    $('vcShort').textContent = p.short;
    $('vcEnquire').setAttribute('data-service', svc(p));
  }

  // rot keeps counting, so the ring always keeps turning the same way (no rewind)
  function step(n) { if (N < 2) return; rot += n; cur = ((rot % N) + N) % N; render(); }
  function go(i) {
    var d = (((i - cur) % N) + N) % N;
    if (d > N / 2) d -= N;
    step(d);
  }

  /* ---------- details popup (photos / video) ---------- */
  function videoHtml(u) {
    var m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/);
    if (m) return '<div class="vc-video"><iframe src="https://www.youtube.com/embed/' + m[1] + '" title="Product video" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>';
    return '<div class="vc-video"><video controls playsinline preload="metadata" src="' + esc(u) + '"></video></div>';
  }

  function loadMedia(p) {
    var box = $('vcMedia'), token = ++mediaToken;
    if (p.video) { box.innerHTML = videoHtml(p.video); return; }

    box.innerHTML = '<div class="vc-gal-main" style="--h:' + p.hue + '"><div class="vc-art"><i data-lucide="' + p.icon + '"></i></div></div>';
    icons();

    var sources = [p.img].concat(Array.isArray(p.extraImgs) ? p.extraImgs : []);
    var found = [];
    var pending = sources.length;
    sources.forEach(function (src) {
      var im = new Image();
      im.onload = function () { found.push(src); done(); };
      im.onerror = done;
      im.src = src;
    });
    function done() {
      if (--pending) return;
      if (token !== mediaToken || !found.length) return;
      found.sort(function (a, b) { return sources.indexOf(a) - sources.indexOf(b); });
      box.innerHTML = '<div class="vc-gal-main"><img src="' + esc(found[0]) + '" alt="' + esc(p.name) + '" id="vcGalImg"></div>' +
        (found.length > 1 ? '<div class="vc-gal-thumbs">' + found.map(function (s, i) {
          return '<button type="button" class="' + (i ? '' : 'on') + '" data-s="' + esc(s) + '" aria-label="Photo ' + (i + 1) + '"><img src="' + esc(s) + '" alt=""></button>';
        }).join('') + '</div>' : '');
    }
  }

  function openModal() {
    var p = list[cur];
    $('vcMCat').textContent = p.cat;
    $('vcMName').textContent = p.name;
    $('vcMShort').textContent = p.short;
    $('vcMPoints').innerHTML = p.points.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
    $('vcMEnquire').setAttribute('data-service', svc(p));
    loadMedia(p);
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    $('vcMClose').focus();
  }
  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    $('vcMedia').innerHTML = '';   // also stops any playing video
    mediaToken++;
  }

  /* ---------- events ---------- */
  $('vcNext').addEventListener('click', function () { step(1); });
  $('vcPrev').addEventListener('click', function () { step(-1); });
  $('vcDetails').addEventListener('click', openModal);
  $('vcMClose').addEventListener('click', closeModal);
  $('vcMEnquire').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) { closeModal(); return; }
    var t = e.target.closest ? e.target.closest('.vc-gal-thumbs button') : null;
    if (t) {
      var big = modal.querySelector('#vcGalImg');
      if (big) big.src = t.getAttribute('data-s');
      Array.prototype.forEach.call(t.parentNode.children, function (b) { b.classList.toggle('on', b === t); });
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
  stage.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  });
  dotsBox.addEventListener('click', function (e) {
    var d = e.target.closest ? e.target.closest('.vc-dot') : null;
    if (d) go(+d.getAttribute('data-i'));
  });
  ring.addEventListener('click', function (e) {
    var c = e.target.closest ? e.target.closest('.vc-card') : null;
    if (c) { var i = +c.getAttribute('data-i'); if (i !== cur) go(i); }
  });
  $('vcChips').addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.vc-chip') : null;
    if (!b) return;
    group = b.getAttribute('data-g');
    Array.prototype.forEach.call(this.children, function (c) { c.classList.toggle('on', c === b); });
    list = group === 'All' ? PRODUCTS.slice() : PRODUCTS.filter(function (p) { return p.group === group; });
    build();
  });

  // swipe / drag
  var sx = null;
  stage.addEventListener('pointerdown', function (e) { sx = e.clientX; });
  window.addEventListener('pointerup', function (e) {
    if (sx === null) return;
    var dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  });
  window.addEventListener('pointercancel', function () { sx = null; });

  window.addEventListener('resize', layout);
  window.addEventListener('load', layout);
  build();
})();