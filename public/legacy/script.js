/**
 * VELLORETECH — ULTRA-INTERACTIVE EXPERIENCE ENGINE
 * Custom Cursor + Magnetic Buttons + Lenis Smooth Scroll
 * Particle Constellation + Cinematic Reveals + Counter Animations
 * Horizontal Scroll Gallery + 3D Tilt + Live POS Simulator
 */

(function () {
  'use strict';

  // =================================================================
  // 0. UTILITY: Reduced Motion Detection
  // =================================================================
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

  // =================================================================
  // 1. CUSTOM CURSOR WITH MAGNETIC ATTRACTION
  // =================================================================
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');

  if (cursorDot && cursorRing && !isTouchDevice && !prefersReducedMotion) {
    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    // Smooth cursor follower with lerp
    function animateCursor() {
      dotX += (mouseX - dotX) * 0.25;
      dotY += (mouseY - dotY) * 0.25;
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;

      cursorDot.style.left = dotX + 'px';
      cursorDot.style.top = dotY + 'px';
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';

      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover state on clickable interactive elements
    const hoverTargets = document.querySelectorAll('a, button, .btn, .card-tilt-3d, .faq-question-btn, .industry-tab-chip, .btn-demo-action, select');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorDot.classList.add('hovering');
        cursorRing.classList.add('hovering');
      });
      el.addEventListener('mouseleave', () => {
        cursorDot.classList.remove('hovering');
        cursorRing.classList.remove('hovering');
      });
    });

    // Hide custom cursor inside genuine text input fields so native caret is unobstructed
    const textInputs = document.querySelectorAll('input, textarea');
    textInputs.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorDot.classList.add('text-input');
        cursorRing.classList.add('text-input');
      });
      el.addEventListener('mouseleave', () => {
        cursorDot.classList.remove('text-input');
        cursorRing.classList.remove('text-input');
      });
    });

    document.addEventListener('mousedown', () => cursorDot.classList.add('clicking'));
    document.addEventListener('mouseup', () => cursorDot.classList.remove('clicking'));

    // Magnetic button attraction
    const magneticBtns = document.querySelectorAll('.btn-magnetic');
    magneticBtns.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const bx = e.clientX - rect.left - rect.width / 2;
        const by = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${bx * 0.3}px, ${by * 0.3}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
      });
    });
  }

  // =================================================================
  // 2. SCROLL PROGRESS INDICATOR
  // =================================================================
  const progressFill = document.querySelector('.scroll-progress-fill');

  function updateScrollProgress() {
    if (!progressFill) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    progressFill.style.width = progress + '%';
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });

  // =================================================================
  // 3. PARTICLE CONSTELLATION CANVAS
  // =================================================================
  const particleCanvas = document.getElementById('particleConstellationCanvas');

  if (particleCanvas && !prefersReducedMotion) {
    const ctx = particleCanvas.getContext('2d');
    let canvasW, canvasH;
    let particles = [];
    let particleMouseX = 0, particleMouseY = 0;
    const PARTICLE_COUNT = isTouchDevice ? 30 : 60;
    const CONNECTION_DIST = 130;

    function resizeParticleCanvas() {
      canvasW = window.innerWidth;
      canvasH = window.innerHeight;
      particleCanvas.width = canvasW;
      particleCanvas.height = canvasH;
    }
    resizeParticleCanvas();
    window.addEventListener('resize', resizeParticleCanvas);

    document.addEventListener('mousemove', (e) => {
      particleMouseX = e.clientX;
      particleMouseY = e.clientY;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * canvasW;
        this.y = Math.random() * canvasH;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 1.5 + 0.5;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvasW) this.vx *= -1;
        if (this.y < 0 || this.y > canvasH) this.vy *= -1;

        // Gentle attraction toward mouse
        const dx = particleMouseX - this.x;
        const dy = particleMouseY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          this.vx += dx * 0.00008;
          this.vy += dy * 0.00008;
        }

        // Dampen velocity
        this.vx *= 0.999;
        this.vy *= 0.999;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 113, 227, 0.35)';
        ctx.fill();
      }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(new Particle());
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvasW, canvasH);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 113, 227, ${0.12 * (1 - dist / CONNECTION_DIST)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }

        // Connect to mouse
        const dx = particleMouseX - particles[i].x;
        const dy = particleMouseY - particles[i].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 180) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particleMouseX, particleMouseY);
          ctx.strokeStyle = `rgba(0, 113, 227, ${0.2 * (1 - dist / 180)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        particles[i].update();
        particles[i].draw();
      }

      requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }

  // =================================================================
  // 4. CINEMATIC SCROLL REVEAL SYSTEM (Optimized for Mobile & Desktop)
  // =================================================================
  // Auto-tag all cards and major blocks with scroll-reveal class
  document.querySelectorAll('.value-prop-card, .product-showcase-item, .comparison-card, .why-pillar-card, .process-step-item, .faq-item-card, .contact-layout-grid, .cta-box-card').forEach((card, idx) => {
    card.classList.add('scroll-reveal-card');
    card.style.transitionDelay = `${(idx % 3) * 0.08}s`;
  });

  const revealElements = document.querySelectorAll('.reveal-text, .reveal-line, .reveal-scale, .reveal-clip, .stagger-children, .scroll-reveal-card');

  if (!prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Clear any inline transitionDelay once revealed so mouse hover has instant 0ms latency
          setTimeout(() => {
            if (entry.target.classList.contains('revealed')) {
              entry.target.style.transitionDelay = '0s';
            }
          }, 800);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    // Instant entrance cascade for Hero elements on page load
    setTimeout(() => {
      document.querySelectorAll('.hero-section .reveal-text, .hero-section .reveal-line, .hero-section .reveal-scale, .hero-section .stagger-children').forEach(el => {
        el.classList.add('revealed');
      });
    }, 120);
  } else {
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  // Split text into animated characters for .reveal-text elements
  document.querySelectorAll('.reveal-text').forEach(el => {
    const text = el.textContent.trim();
    if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', text);
    el.textContent = '';
    const words = text.split(' ');
    words.forEach((word, wi) => {
      const wordSpan = document.createElement('span');
      wordSpan.className = 'word';
      wordSpan.setAttribute('aria-hidden', 'true');
      word.split('').forEach((char, ci) => {
        const charSpan = document.createElement('span');
        charSpan.className = 'char';
        charSpan.textContent = char;
        charSpan.style.transitionDelay = `${(wi * 3 + ci) * 0.025}s`;
        wordSpan.appendChild(charSpan);
      });
      el.appendChild(wordSpan);
    });
  });

  // =================================================================
  // 5. ANIMATED NUMBER COUNTERS (Instant mobile threshold)
  // =================================================================
  const counterElements = document.querySelectorAll('.counter-number');

  function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = 1800;
    const startTime = performance.now();
    const isDecimal = String(target).includes('.');

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;

      el.textContent = prefix + (isDecimal ? current.toFixed(2) : Math.round(current).toLocaleString('en-IN')) + suffix;

      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (!prefersReducedMotion) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    counterElements.forEach(el => counterObserver.observe(el));
  } else {
    counterElements.forEach(el => {
      const target = el.dataset.target;
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      el.textContent = prefix + target + suffix;
    });
  }

  // =================================================================
  // 6. NAVIGATION & MOBILE DRAWER
  // =================================================================
  const navbar = document.querySelector('.navbar');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileDrawer = document.getElementById('mobileNavDrawer');
  const drawerBackdrop = document.querySelector('.mobile-nav-backdrop');
  const drawerLinks = document.querySelectorAll('.mobile-nav-drawer a');
  const sectionNavLinks = document.querySelectorAll(
    '.navbar nav .nav-menu-link[href^="#"], .mobile-nav-drawer .nav-menu-link[href^="#"]'
  );
  const sectionNavTargets = Array.from(new Map(
    Array.from(sectionNavLinks, link => [link.hash, document.querySelector(link.hash)])
      .filter(([, target]) => target)
  ).values());
  const productsSection = document.getElementById('products');

  function getDocumentTop(element) {
    let top = 0;
    let current = element;
    while (current) {
      top += current.offsetTop;
      current = current.offsetParent;
    }
    return top;
  }

  sectionNavTargets.sort((a, b) => getDocumentTop(a) - getDocumentTop(b));

  function updateActiveNavigation() {
    if (!sectionNavTargets.length) return;

    const scrollPosition = window.scrollY + (navbar?.offsetHeight || 0) + 24;
    let activeTarget = null;
    sectionNavTargets.forEach(target => {
      if (getDocumentTop(target) <= scrollPosition) activeTarget = target;
    });

    if (productsSection && scrollPosition > getDocumentTop(productsSection) + productsSection.offsetHeight) {
      activeTarget = null;
    }

    sectionNavLinks.forEach(link => {
      if (activeTarget && link.hash === `#${activeTarget.id}`) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNavigation();
  }, { passive: true });
  window.addEventListener('resize', updateActiveNavigation, { passive: true });
  updateActiveNavigation();

  if (mobileToggle && mobileDrawer && drawerBackdrop) {
    const mobileNavMedia = window.matchMedia('(max-width: 900px)');

    function setToggleIcon(iconName) {
      if (window.lucide && typeof window.lucide.createSvgIcon === 'function') {
        mobileToggle.innerHTML = '';
        mobileToggle.appendChild(window.lucide.createSvgIcon(iconName, { class: 'lucide-base', 'aria-hidden': 'true' }));
      } else {
        mobileToggle.innerHTML = `<i data-lucide="${iconName}"></i>`;
      }
    }

    function setDrawerOpen(isOpen, restoreFocus = true) {
      mobileDrawer.classList.toggle('open', isOpen);
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
      mobileDrawer.inert = !isOpen;
      drawerBackdrop.hidden = !isOpen;
      document.body.classList.toggle('nav-drawer-open', isOpen);
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      mobileToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      setToggleIcon(isOpen ? 'x' : 'menu');

      if (isOpen) {
        drawerLinks[0]?.focus();
      } else if (restoreFocus && mobileNavMedia.matches) {
        mobileToggle.focus();
      }
    }

    mobileToggle.addEventListener('click', () => {
      setDrawerOpen(mobileToggle.getAttribute('aria-expanded') !== 'true');
    });
    drawerBackdrop.addEventListener('click', () => setDrawerOpen(false));
    drawerLinks.forEach(link => link.addEventListener('click', () => setDrawerOpen(false)));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileDrawer.classList.contains('open')) {
        setDrawerOpen(false);
      }
    });
    mobileNavMedia.addEventListener('change', (event) => {
      if (!event.matches && mobileDrawer.classList.contains('open')) {
        setDrawerOpen(false, false);
        document.querySelector('.navbar nav .nav-menu-link')?.focus();
      }
    });
  }

  // =================================================================
  // 7. INTERACTIVE 3D MASCOT CHARACTER ("Velly")
  // =================================================================
  function initHeroMascot() {
    const canvasElement = document.getElementById('threeHeroCanvas');
    if (canvasElement && typeof VellyMascot !== 'undefined' && !window.heroMascot) {
      window.heroMascot = new VellyMascot(canvasElement, { enableScroll: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeroMascot);
  } else {
    initHeroMascot();
  }

  // =================================================================
  // 8. 3D TILT CARDS WITH SPECULAR GLARE (Desktop) & TACTILE TOUCH (Mobile)
  // =================================================================
  if (!prefersReducedMotion) {
    if (!isTouchDevice) {
      const tiltCards = document.querySelectorAll('.card-tilt-3d, .product-showcase-item');
      tiltCards.forEach(card => {
        let glare = card.querySelector('.glare-overlay');
        if (!glare) {
          glare = document.createElement('div');
          glare.className = 'glare-overlay';
          card.appendChild(glare);
        }

        const mockup = card.querySelector('.mockup-window-frame');

        card.addEventListener('mouseenter', () => {
          // Immediately zero out any scroll reveal transition delay for snappy response
          card.style.transitionDelay = '0s';
          card.style.transition = 'transform 0.08s ease-out, box-shadow 0.25s ease-out';
          if (mockup) {
            mockup.style.transitionDelay = '0s';
            mockup.style.transition = 'transform 0.12s ease-out, box-shadow 0.25s ease-out';
          }
        });

        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const cx = rect.width / 2, cy = rect.height / 2;

          const normX = (x - cx) / cx;
          const normY = (y - cy) / cy;

          const rX = normY * -7;
          const rY = normX * 7;

          card.style.transform = `perspective(1000px) rotateX(${rX.toFixed(2)}deg) rotateY(${rY.toFixed(2)}deg) translateY(-6px) scale(1.012)`;

          // Parallax depth for the inner software mockup window
          if (mockup) {
            mockup.style.transform = `perspective(800px) translateZ(16px) rotateX(${(normY * -3).toFixed(2)}deg) rotateY(${(normX * 3).toFixed(2)}deg)`;
          }

          const gX = (x / rect.width) * 100;
          const gY = (y / rect.height) * 100;
          glare.style.background = `radial-gradient(circle at ${gX.toFixed(1)}% ${gY.toFixed(1)}%, rgba(255,255,255,0.4) 0%, transparent 60%)`;
          glare.style.opacity = '1';
        });

        card.addEventListener('mouseleave', () => {
          card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
          card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)';
          if (mockup) {
            mockup.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
            mockup.style.transform = 'perspective(800px) translateZ(0px) rotateX(0deg) rotateY(0deg)';
          }
          glare.style.opacity = '0';
        });
      });
    } else {
      // Tactile spring press feedback for mobile phone screens
      document.querySelectorAll('.card-tilt-3d, .value-prop-card, .comparison-card, .why-pillar-card, .process-step-item').forEach(card => {
        card.addEventListener('touchstart', () => {
          card.style.transform = 'scale(0.975) translateY(2px)';
          card.style.transition = 'transform 0.12s ease';
        }, { passive: true });
        card.addEventListener('touchend', () => {
          card.style.transform = 'scale(1) translateY(0)';
          card.style.transition = 'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)';
        }, { passive: true });
        card.addEventListener('touchcancel', () => {
          card.style.transform = 'scale(1) translateY(0)';
        }, { passive: true });
      });
    }
  }

  // =================================================================
  // 9. GSAP SCROLL ANIMATIONS
  // =================================================================
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !prefersReducedMotion) {
    gsap.registerPlugin(ScrollTrigger);

    // MacBook lid 3D unfold
    const laptop = document.querySelector('.device-laptop-frame');
    if (laptop) {
      gsap.fromTo(laptop,
        { rotateX: 30, scale: 0.88, opacity: 0.6 },
        { rotateX: 0, scale: 1, opacity: 1, scrollTrigger: { trigger: laptop, start: 'top 88%', end: 'top 40%', scrub: 1.5 } }
      );
    }

    // Horizontal scroll pinned gallery for Why section (Desktop / Laptop)
    const hScrollSection = document.querySelector('.horizontal-scroll-section');
    const hScrollTrack = document.querySelector('.horizontal-scroll-track');
    if (hScrollSection && hScrollTrack && window.innerWidth >= 900) {
      const totalScrollWidth = hScrollTrack.scrollWidth - window.innerWidth + 200;
      gsap.to(hScrollTrack, {
        x: -totalScrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: hScrollSection,
          start: 'top top',
          end: () => `+=${totalScrollWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1
        }
      });
    }

    // Parallax floating orbs
    document.querySelectorAll('.parallax-float').forEach(orb => {
      const speed = orb.dataset.speed || 0.3;
      gsap.to(orb, {
        y: () => window.innerHeight * speed * -1,
        scrollTrigger: { trigger: orb.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
  }

  // =================================================================
  // 10. INTERACTIVE POS SIMULATOR
  // =================================================================
  const industryTabs = document.querySelectorAll('.industry-tab-chip');
  const posTitleEl = document.getElementById('posIndustryTitle');
  const posDescEl = document.getElementById('posIndustryDesc');
  const posTableBody = document.getElementById('posTableBody');
  const posBadgeTag = document.getElementById('posBadgeTag');
  const posTotalEl = document.getElementById('posTotalAmount');

  const industryData = {
    textile: { badge: 'TEXTILE & GARMENTS POS', title: 'Barcode & Multi-Attribute Matrix Sizing', desc: 'Engineered for silk showrooms, boutiques and garment distributors.', total: '₹18,450', items: [
      { name: 'Kanchipuram Pure Silk Saree', code: 'SKU-SLK-401', meta: 'Color: Crimson / Size: Free', qty: '1', price: '₹14,200' },
      { name: 'Men Classic Cotton Linen Shirt', code: 'SKU-SHT-882', meta: 'Color: Navy / Size: 42 (XL)', qty: '2', price: '₹3,200' },
      { name: 'Designer Stitched Kurti Set', code: 'SKU-KRT-109', meta: 'Color: Sage / Size: L', qty: '1', price: '₹1,050' }
    ]},
    restaurant: { badge: 'RESTAURANT & CAFÉ POS', title: 'Kitchen Order Ticket (KOT) & Table Management', desc: 'Direct captain mobile ordering, kitchen display sync and table management.', total: '₹2,680', items: [
      { name: 'Special Mutton Dum Biryani', code: 'KOT #104', meta: 'Table 08 • Less Spice', qty: '2', price: '₹960' },
      { name: 'Tandoori Platter (Chef Special)', code: 'KOT #104', meta: 'Kitchen: Tandoor Stn', qty: '1', price: '₹1,240' },
      { name: 'Fresh Lime Soda / Mint Cooler', code: 'KOT #105', meta: 'Station: Beverage', qty: '4', price: '₹480' }
    ]},
    bakery: { badge: 'BAKERY & CONFECTIONERY POS', title: 'Weighing Scale Integration & Expiry Tracking', desc: 'Direct RS232 weighing scale reading, batch expiry labels, cake bookings.', total: '₹1,420', items: [
      { name: 'Special Cashew Halwa', code: 'SCALE AUTO', meta: '0.700 kg (Net Weight)', qty: '0.7 kg', price: '₹560' },
      { name: 'Custom Fondant Birthday Cake', code: 'TOKEN #42', meta: 'Advance ₹400 • Balance', qty: '1.5 kg', price: '₹650' },
      { name: 'Artisan Butter Cookies Box', code: 'BATCH B-204', meta: '7 Day Shelf Life', qty: '2 pkts', price: '₹210' }
    ]},
    retail: { badge: 'RETAIL STORE POS', title: 'Rapid 1D/2D Barcode Scanning & Loyalty', desc: 'High-speed checkout, loyalty points, split payment, supplier PO.', total: '₹3,890', items: [
      { name: 'Premium Wireless Headphones', code: 'SCAN', meta: '1 Yr Warranty', qty: '1', price: '₹2,890' },
      { name: 'Fast Charging Adapter 65W GaN', code: 'SCAN', meta: 'USB-C Dual Output', qty: '1', price: '₹850' },
      { name: 'Braided Cable 2M', code: 'SCAN', meta: 'Space Grey', qty: '1', price: '₹150' }
    ]},
    supermarket: { badge: 'SUPERMARKET & PROVISION', title: 'Multi-Counter Cashier & Combo Deals', desc: 'Heavy footfall supermarkets. Multi-till reconciliation, BOGO combos.', total: '₹4,120', items: [
      { name: 'Cold Pressed Sesame Oil 2L', code: '8901030823', meta: 'Provision Aisle 03', qty: '1', price: '₹780' },
      { name: 'Organic Basmati Rice 5kg', code: '8902519001', meta: 'Grains & Pulses', qty: '2', price: '₹1,980' },
      { name: 'Dry Fruits Assortment', code: '8901725112', meta: 'Festive Combo Applied', qty: '1', price: '₹1,360' }
    ]},
    general: { badge: 'GENERAL BUSINESS INVOICING', title: 'Full GST E-Invoicing & Multi-Branch', desc: 'Hardware, electricals, wholesale traders and distribution firms.', total: '₹48,500', items: [
      { name: 'Industrial Pump 5HP', code: 'HSN: 841370', meta: 'GST 18% • Serial OK', qty: '1', price: '₹32,500' },
      { name: 'Armored Cable 50M', code: 'HSN: 854449', meta: 'Copper 4-Core 6sq.mm', qty: '50 m', price: '₹12,500' },
      { name: 'Digital Starter Panel', code: 'HSN: 853710', meta: 'Auto Cutoff', qty: '1', price: '₹3,500' }
    ]}
  };

  function renderPosRows(items) {
    if (!posTableBody) return;
    posTableBody.innerHTML = '';
    items.forEach(item => {
      const tr = document.createElement('tr');
      tr.className = 'pos-table-row';
      tr.style.borderBottom = '1px solid rgba(0,0,0,0.05)';
      tr.innerHTML = `
        <td style="padding:12px 14px;font-weight:600;color:#1D1D1F"><div>${item.name}</div><div style="font-size:0.73rem;color:#86868B">${item.meta}</div></td>
        <td style="padding:12px 14px;font-family:var(--font-mono);font-size:0.78rem;color:#007AFF">${item.code}</td>
        <td style="padding:12px 14px;text-align:center;color:#1D1D1F">${item.qty}</td>
        <td style="padding:12px 14px;text-align:right;font-weight:700;color:#1D1D1F">${item.price}</td>`;
      posTableBody.appendChild(tr);
    });
  }

  // Init first tab
  if (posTableBody) renderPosRows(industryData.textile.items);

  industryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      industryTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const key = tab.dataset.industry;
      const d = industryData[key];
      if (d && posTableBody) {
        if (posBadgeTag) posBadgeTag.textContent = d.badge;
        if (posTitleEl) posTitleEl.textContent = d.title;
        if (posDescEl) posDescEl.textContent = d.desc;
        if (posTotalEl) posTotalEl.textContent = d.total;
        renderPosRows(d.items);
      }
    });
  });

  // Live POS interaction buttons
  const toast = document.getElementById('posToastFeedback');
  function posToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.style.background = '#34C759';
    toast.style.display = 'block';
    setTimeout(() => { toast.style.display = 'none'; }, 3000);
  }

  document.getElementById('btnSimAddItem')?.addEventListener('click', () => {
    if (!posTableBody || !posTotalEl) return;
    const tr = document.createElement('tr');
    tr.style.cssText = 'border-bottom:1px solid rgba(0,0,0,0.05);background:rgba(0,113,227,0.04);animation:fadeIn 0.3s ease';
    tr.innerHTML = `
      <td style="padding:12px 14px;font-weight:700;color:#007AFF">
        <div style="display:flex;align-items:center;gap:6px;">
          <i data-lucide="zap" style="width:14px;height:14px"></i> Rapid Barcode Scanned
        </div>
        <div style="font-size:0.73rem;color:#86868B">Instant SKU Lookup (0.12s)</div>
      </td>
      <td style="padding:12px 14px;font-family:var(--font-mono);font-size:0.78rem;color:#007AFF">SKU-LIVE</td>
      <td style="padding:12px 14px;text-align:center;color:#1D1D1F">1</td>
      <td style="padding:12px 14px;text-align:right;font-weight:700;color:#34C759">+₹850</td>`;
    posTableBody.prepend(tr);
    const total = Number(posTotalEl.textContent.replace(/[^\d.]/g, ''));
    if (Number.isFinite(total)) {
      posTotalEl.textContent = `₹${(total + 850).toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })}`;
    }
    if (window.lucide) window.lucide.createIcons({ root: tr });
    posToast('Item scanned in 0.12s via Barcode Scanner');
  });

  document.getElementById('btnSimPrint')?.addEventListener('click', () => posToast('Thermal Receipt Printed in 1.2 Seconds'));
  document.getElementById('btnSimWhatsApp')?.addEventListener('click', () => posToast('GST Invoice PDF sent to Customer WhatsApp'));

  // =================================================================
  // 11. FAQ ACCORDION
  // =================================================================
  document.querySelectorAll('.faq-question-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item-card');
      const wasOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item-card').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  // =================================================================
  // 13. CONTACT FORM VALIDATION & PERSISTENCE
  // =================================================================
  const contactForm = document.getElementById('projectEnquiryForm');
  const successBanner = document.getElementById('formSuccessBanner');
  const failureBanner = document.getElementById('formFailureBanner');

  function escapeHTML(str) {
    return String(str || '').replace(/[&<>'"]/g, tag => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[tag] || tag));
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      const fields = {
        fullName: { el: document.getElementById('fullName'), test: v => v.trim().length > 0, msg: 'Please enter your full name.' },
        businessName: { el: document.getElementById('businessName'), test: v => v.trim().length > 0, msg: 'Please enter your business name.' },
        emailAddress: { el: document.getElementById('emailAddress'), test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Please enter a valid email.' },
        phoneNumber: { el: document.getElementById('phoneNumber'), test: v => /^[0-9+\-\s]{8,15}$/.test(v.trim()), msg: 'Please enter a valid phone number.' },
        serviceInterested: { el: document.getElementById('serviceInterested'), test: v => v.length > 0, msg: 'Please select a service.' },
        projectDescription: { el: document.getElementById('projectDescription'), test: v => v.trim().length >= 8, msg: 'Please describe your project (min 8 chars).' }
      };

      failureBanner?.classList.remove('is-visible');
      successBanner?.classList.remove('is-visible');

      Object.values(fields).forEach(f => {
        if (!f.test(f.el.value)) {
          f.el.classList.add('error');
          const err = f.el.parentElement.querySelector('.field-error-msg');
          if (err) { err.textContent = f.msg; err.classList.add('visible'); }
          valid = false;
        } else {
          f.el.classList.remove('error');
          const err = f.el.parentElement.querySelector('.field-error-msg');
          if (err) err.classList.remove('visible');
        }
      });

      if (!valid) {
        if (failureBanner) {
          failureBanner.textContent = 'Please review the highlighted fields before submitting.';
          failureBanner.classList.add('is-visible');
        }
        return;
      }

      const ticketId = 'VT-LEAD-' + Math.floor(100000 + Math.random() * 900000);
      const nameVal = fields.fullName.el.value.trim();
      const bizVal = fields.businessName.el.value.trim();
      const emailVal = fields.emailAddress.el.value.trim();
      const phoneVal = fields.phoneNumber.el.value.trim();
      const svcVal = fields.serviceInterested.el.value;
      const descVal = fields.projectDescription.el.value.trim();

      // Real Data Persistence (localStorage)
      const leadRecord = {
        ticketId,
        date: new Date().toISOString(),
        fullName: nameVal,
        businessName: bizVal,
        email: emailVal,
        phone: phoneVal,
        service: svcVal,
        description: descVal,
        status: 'Lead Registered'
      };

      try {
        const stored = JSON.parse(localStorage.getItem('velloretech_leads') || '[]');
        stored.unshift(leadRecord);
        localStorage.setItem('velloretech_leads', JSON.stringify(stored.slice(0, 50)));
      } catch (err) {
        console.warn('LocalStorage error:', err);
      }

      // Success Display with Sanitized Inputs
      if (successBanner) {
        const waMsg = encodeURIComponent(`Hello VelloreTech, I registered Enquiry ${ticketId} for ${svcVal} (${bizVal}). Please review my project.`);
        const waUrl = `https://wa.me/919443210987?text=${waMsg}`;

        successBanner.innerHTML = `
          <div style="width: 100%;">
            <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; margin-bottom: 6px;">
              <strong>🎉 Enquiry Registered Successfully!</strong>
              <span style="font-family: monospace; font-size: 0.82rem; background: #C8E6C9; padding: 2px 8px; border-radius: 4px;">Ticket: ${escapeHTML(ticketId)}</span>
            </div>
            <p style="margin: 0 0 10px; font-size: 0.88rem; line-height: 1.5;">
              Thank you, <strong>${escapeHTML(nameVal)}</strong>! Your enquiry for <strong>${escapeHTML(svcVal)}</strong> (${escapeHTML(bizVal)}) is confirmed. Our engineering desk will contact you at <strong>${escapeHTML(phoneVal)}</strong> within 15 minutes.
            </p>
            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding: 6px 14px; font-size: 0.82rem; display: inline-flex; align-items: center; gap: 6px;">
                <i data-lucide="send" class="lucide-xs"></i> Open WhatsApp Chat
              </a>
              <button type="button" class="btn btn-outline" onclick="window.print()" style="padding: 6px 14px; font-size: 0.82rem;">
                <i data-lucide="printer" class="lucide-xs"></i> Print Reference
              </button>
            </div>
          </div>
        `;
        if (window.lucide) window.lucide.createIcons({ root: successBanner });
        successBanner.classList.add('is-visible');
        successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      contactForm.reset();
      const svcSelect = document.getElementById('serviceInterested');
      if (svcSelect) {
        svcSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  }

})();
