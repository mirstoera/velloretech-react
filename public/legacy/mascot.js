/**
 * VELLORETECH - Official 3D Interactive Mascot ("Velly")
 * Ultra-Responsive for ALL Devices (Desktop, Tablet, Mobile)
 * 
 * Features:
 * - Autonomous Living Idle Engine: Looks around naturally, glances at badges, headline & user (NEVER static on mobile!)
 * - Real-Time Touch & Pointer Tracking: Follows user's finger on mobile swipes & taps
 * - Gyroscope / Device Orientation: Tilting the phone naturally tilts the robot in 3D
 * - Interactive Tap / Click Reactions: Cheerful bounce, wide smile & waving arms
 * - Dynamic Mobile Camera Framing: Always perfectly scaled without clipping
 * - Clearcoat Physical Materials & Studio Illumination (Three.js r128+)
 */

class VellyMascot {
  constructor(canvasElement, options = {}) {
    this.canvas = canvasElement;
    if (!this.canvas) return;

    this.container = this.canvas.parentElement;
    this.options = Object.assign({
      isCelebrationMode: false,
      enableScroll: true
    }, options);

    this.init();
  }

  renderFallback() {
    const cv = this.canvas;
    const parent = cv.parentElement || cv;
    cv.style.display = 'none';
    if (parent.querySelector('.velly-mascot-fallback')) return;
    const fallback = document.createElement('div');
    fallback.className = 'velly-mascot-fallback';
    fallback.style.cssText = 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;';
    fallback.innerHTML = `
      <svg viewBox="0 0 300 300" style="width:100%;height:100%;max-width:280px;filter:drop-shadow(0 20px 40px rgba(0,122,255,0.25));" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="fbBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFFFFF"/>
            <stop offset="60%" stop-color="#E8E8ED"/>
            <stop offset="100%" stop-color="#D2D2D7"/>
          </linearGradient>
          <linearGradient id="fbVisor" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#121826"/>
            <stop offset="100%" stop-color="#020617"/>
          </linearGradient>
          <radialGradient id="fbEyeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#00F0FF"/>
            <stop offset="50%" stop-color="#007AFF"/>
            <stop offset="100%" stop-color="rgba(0,122,255,0)"/>
          </radialGradient>
        </defs>
        <!-- Antenna rods & glowing orbs -->
        <line x1="115" y1="75" x2="95" y2="35" stroke="#8E8E93" stroke-width="4" stroke-linecap="round"/>
        <circle cx="95" cy="35" r="8" fill="#007AFF"/>
        <circle cx="95" cy="35" r="4" fill="#00F0FF"/>
        <line x1="185" y1="75" x2="205" y2="35" stroke="#8E8E93" stroke-width="4" stroke-linecap="round"/>
        <circle cx="205" cy="35" r="8" fill="#007AFF"/>
        <circle cx="205" cy="35" r="4" fill="#00F0FF"/>
        <!-- Head shell -->
        <rect x="70" y="65" width="160" height="125" rx="40" fill="url(#fbBody)" stroke="#C7C7CC" stroke-width="2"/>
        <!-- Jet black visor -->
        <rect x="90" y="90" width="120" height="72" rx="24" fill="url(#fbVisor)"/>
        <!-- Glowing expressive eyes -->
        <ellipse cx="122" cy="122" rx="14" ry="16" fill="url(#fbEyeGlow)"/>
        <circle cx="122" cy="122" r="9" fill="#00E5FF"/>
        <ellipse cx="178" cy="122" rx="14" ry="16" fill="url(#fbEyeGlow)"/>
        <circle cx="178" cy="122" r="9" fill="#00E5FF"/>
        <!-- Cheerful smile -->
        <path d="M 132 146 Q 150 156 168 146" stroke="#00E5FF" stroke-width="3" stroke-linecap="round" fill="none"/>
        <!-- Torso -->
        <path d="M 95 200 C 95 245, 205 245, 205 200 Z" fill="url(#fbBody)" stroke="#C7C7CC" stroke-width="2"/>
        <circle cx="150" cy="216" r="9" fill="#007AFF"/>
      </svg>
    `;
    parent.appendChild(fallback);
  }

  init() {
    if (typeof THREE === 'undefined') {
      console.warn('Three.js is not loaded, falling back to 2D SVG mascot.');
      this.renderFallback();
      return;
    }

    const cv = this.canvas;
    const fine = matchMedia('(pointer:fine)').matches;
    const rm = matchMedia('(prefers-reduced-motion:reduce)').matches;

    // 1. Renderer Setup with Safe WebGL Fallback
    let R;
    try {
      R = new THREE.WebGLRenderer({
        canvas: cv,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
    } catch (e) {
      console.warn('WebGL is unavailable or restricted. Activating SVG mascot fallback:', e);
      this.renderFallback();
      return;
    }
    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, fine ? 2 : 1.75));
    this.renderer = R;

    // 2. Scene & Camera Setup
    const S = new THREE.Scene();
    const C = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    C.position.set(0, 0.2, 9.5);
    this.scene = S;
    this.camera = C;

    // 3. Physical Materials (Exact reference)
    const M = (c, o) => new THREE.MeshPhysicalMaterial(Object.assign({
      color: c,
      roughness: 0.3,
      clearcoat: 1,
      clearcoatRoughness: 0.15
    }, o || {}));

    const white = M(0xf4f6fa);
    const dark = M(0x0a1022, { roughness: 0.15 });
    const blue = M(0x007aff, { emissive: 0x0040aa, emissiveIntensity: 0.5 });
    const eyeM = M(0xffffff, { roughness: 0.1 });
    const pupM = M(0x0a1022, { roughness: 0.05 });
    const pink = new THREE.MeshBasicMaterial({ color: 0xff8aa5, transparent: true, opacity: 0.45 });
    const hl = new THREE.MeshBasicMaterial({ color: 0xffffff });

    // 4. Geometries & Model Hierarchy
    const sph = new THREE.SphereGeometry(1, 48, 32);
    const root = new THREE.Group();
    const head = new THREE.Group();
    S.add(root);
    root.add(head);

    this.root = root;
    this.head = head;

    const mesh = (g, m, x, y, z, sx, sy, sz, p) => {
      const o = new THREE.Mesh(g, m);
      o.position.set(x, y, z);
      o.scale.set(sx, sy, sz);
      (p || root).add(o);
      return o;
    };

    // Head Shell (Helmet + Dark Visor)
    mesh(sph, white, 0, 0, 0, 1.15, 1.05, 1.09, head);
    mesh(sph, dark, 0, 0.02, 0.75, 0.9, 0.66, 0.5, head);

    // Cyan Ear Pods & Cheeks
    [-1, 1].forEach(s => {
      mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.12, 32), blue, s * 1.2, 0, 0, 1, 1, 1, head).rotation.z = Math.PI / 2;
      mesh(sph, pink, s * 0.66, -0.2, 1.07, 0.12, 0.08, 0.03, head);
    });

    // Top Antenna
    mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.35, 8), white, 0, 1.2, 0, 1, 1, 1, head);
    mesh(sph, blue, 0, 1.42, 0, 0.11, 0.11, 0.11, head);

    // Pear Torso
    mesh(sph, white, 0, -1.75, 0, 0.85, 0.95, 0.7);

    // Floating Arms
    const arms = [-1, 1].map(s => {
      const a = new THREE.Group();
      a.position.set(s * 0.9, -1.35, 0);
      root.add(a);
      mesh(sph, white, s * 0.15, -0.3, 0, 0.18, 0.4, 0.18, a);
      return a;
    });

    // Big Expressive Cartoon Eyes
    const eyes = [-1, 1].map(s => {
      const g = new THREE.Group();
      g.position.set(s * 0.36, 0.12, 1.2);
      head.add(g);
      mesh(sph, eyeM, 0, 0, 0, 0.24, 0.26, 0.12, g);
      const pv = new THREE.Group();
      g.add(pv);
      mesh(sph, pupM, 0, 0, 0.08, 0.12, 0.13, 0.07, pv);
      mesh(sph, hl, 0.04, 0.05, 0.17, 0.03, 0.03, 0.02, pv);
      return { g: g, pv: pv };
    });

    // Eyebrows
    const brows = [-1, 1].map(s => {
      const b = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.24, 12), eyeM, s * 0.36, 0.5, 1.06, 1, 1, 1, head);
      b.rotation.z = Math.PI / 2;
      return b;
    });

    // Smile Mouth
    const mouth = mesh(new THREE.TorusGeometry(0.2, 0.03, 12, 32, Math.PI), eyeM, 0, -0.28, 1.17, 1, 1, 1, head);
    mouth.rotation.z = Math.PI;

    // Lighting
    S.add(new THREE.AmbientLight(0xffffff, 0.85));
    const kl = new THREE.DirectionalLight(0xffffff, 1.15);
    kl.position.set(3, 4, 6);
    S.add(kl);
    const rl = new THREE.PointLight(0x4da3ff, 1.25);
    rl.position.set(-4, 1, 3);
    S.add(rl);

    // Confetti System
    this.setupConfetti();

    // 5. Responsive Resize Handler (Exact camera distance for every phone & tablet)
    const rs = () => {
      const b = cv.parentElement || cv;
      const w = b.clientWidth || 500;
      const h = b.clientHeight || 500;
      R.setSize(w, h, false);
      C.aspect = w / h;

      if (w < 400) {
        C.position.set(0, 0.12, 10.6);
      } else if (w < 600) {
        C.position.set(0, 0.16, 10.0);
      } else if (w < 900) {
        C.position.set(0, 0.18, 9.7);
      } else {
        C.position.set(0, 0.2, 9.5);
      }

      C.updateProjectionMatrix();
    };
    rs();
    window.addEventListener('resize', rs);
    this.handleResize = rs;

    // 6. Interactive Inputs (Mouse, Touch, Gyroscope)
    let cur = null;
    let touchTimeout = null;

    const setCur = (e) => {
      cur = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('pointermove', setCur, { passive: true });

    // Touch & Swipe tracking for phones
    const onTouch = (e) => {
      if (e.touches && e.touches[0]) {
        cur = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        clearTimeout(touchTimeout);
        touchTimeout = setTimeout(() => { cur = null; }, 2200);
      }
    };
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });

    // Tap on Canvas -> Playful Happy Wobble & Waving
    cv.addEventListener('pointerdown', () => {
      pose = P.b;
      setTimeout(() => { if (pose === P.b) pose = P.idle; }, 1800);
    });

    document.addEventListener('mouseleave', () => { cur = null; });

    // Gyroscope / DeviceOrientation (Tilt phone -> robot tilts head)
    let gyroX = 0, gyroY = 0;
    if (window.DeviceOrientationEvent && typeof window.addEventListener === 'function') {
      window.addEventListener('deviceorientation', (e) => {
        if (e.gamma !== null && e.beta !== null) {
          gyroX = Math.max(-1, Math.min(1, e.gamma / 28));
          gyroY = Math.max(-1, Math.min(1, (e.beta - 40) / 30));
        }
      }, { passive: true });
    }

    // Expression Poses
    const P = {
      idle: { smile: 0.38, brow: 0, tilt: 0, exc: 0, wide: 0 },
      a: { smile: 0.85, brow: 0.14, tilt: 0, exc: 0.6, wide: 0.18 },
      b: { smile: 1.0, brow: 0.22, tilt: 0.20, exc: 1.0, wide: 0.28 },
      celebrate: { smile: 1.0, brow: 0.28, tilt: -0.16, exc: 1.25, wide: 0.35 }
    };

    let pose = this.options.isCelebrationMode ? P.celebrate : P.idle;
    let emotionTimeout;
    const st = Object.assign({}, pose);
    this.currentPose = pose;

    // CTA Button Listeners
    const triggerButtons = () => {
      const b1 = document.getElementById('btnHeroSolutions') || document.querySelector('.hero .row a:first-child') || document.querySelector('a[href="#products"]') || document.querySelector('a[href="#solutions"]');
      if (b1) {
        const on = () => { if (pose !== P.celebrate) pose = P.a; };
        const off = () => { if (pose !== P.celebrate) pose = P.idle; };
        ['pointerenter', 'pointerdown', 'touchstart', 'focus'].forEach(n => b1.addEventListener(n, on, { passive: true }));
        ['pointerleave', 'pointercancel', 'touchend', 'blur'].forEach(n => b1.addEventListener(n, off, { passive: true }));
      }

      const b2 = document.getElementById('btnHeroDemo') || document.querySelector('.hero .row a:nth-child(2)') || document.querySelector('a[href*="quote"]') || document.querySelector('a[href="#contact"]');
      if (b2) {
        const on = () => { if (pose !== P.celebrate) pose = P.b; };
        const off = () => { if (pose !== P.celebrate) pose = P.idle; };
        ['pointerenter', 'pointerdown', 'touchstart', 'focus'].forEach(n => b2.addEventListener(n, on, { passive: true }));
        ['pointerleave', 'pointercancel', 'touchend', 'blur'].forEach(n => b2.addEventListener(n, off, { passive: true }));
      }
    };
    triggerButtons();
    setTimeout(triggerButtons, 500);

    this.setEmotion = (emotion) => {
      if (emotion === 'solutions') {
        pose = P.a;
      } else if (emotion === 'demo') {
        pose = P.b;
      } else if (emotion === 'celebrate') {
        this.triggerCelebration();
        return;
      } else if (P[emotion]) {
        pose = P[emotion];
      } else {
        pose = P.idle;
      }
      this.currentPose = pose;
    };

    // Support both mascotInstance.emotion = 'solutions' and method call
    let currentEmotionName = this.options.isCelebrationMode ? 'celebrate' : 'idle';
    Object.defineProperty(this, 'emotion', {
      get() { return currentEmotionName; },
      set(val) {
        currentEmotionName = val;
        this.setEmotion(val);
      }
    });

    this.triggerCelebration = () => {
      this.setEmotion('celebrate');
      if (this.confettiGroup) {
        this.confettiGroup.visible = true;
        this.confettiParticles.forEach(p => {
          p.mesh.position.y = 3.0 + Math.random() * 2.5;
        });
      }
      clearTimeout(emotionTimeout);
      emotionTimeout = setTimeout(() => {
        this.setEmotion('idle');
      }, 7000);
    };

    // Alias celebrate() to triggerCelebration() for backwards compatibility
    this.celebrate = () => {
      this.triggerCelebration();
    };

    // Math & Animation Helpers
    const L = (a, b, k) => a + (b - a) * k;
    const cl = (v, a, b) => Math.max(a, Math.min(b, v));
    const v3 = new THREE.Vector3();
    const clk = new THREE.Clock();
    const A = rm ? 0 : 1;
    let vis = true;
    let bp = -1;
    let nb = 2;
    let bb = cv.getBoundingClientRect();

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(e => { vis = e[0].isIntersecting; }).observe(cv);
    }

    // 3D->2D screen projection for gaze targeting
    function aim(o) {
      o.getWorldPosition(v3);
      v3.project(C);
      return {
        x: ((v3.x + 1) / 2) * cv.clientWidth + bb.left,
        y: ((1 - v3.y) / 2) * cv.clientHeight + bb.top
      };
    }

    // Autonomous Living Idle Gaze State (Never frozen on phone!)
    let targetGazeX = 0, targetGazeY = 0;
    let smoothGazeX = 0, smoothGazeY = 0;
    let nextIdleShift = 1.5;

    // Main 60fps Animation Loop
    const tick = () => {
      requestAnimationFrame(tick);
      if (!vis) return;

      const dt = Math.min(clk.getDelta(), 0.05);
      const T = clk.elapsedTime;
      const k = 1 - Math.exp(-dt * 8);
      bb = cv.getBoundingClientRect();

      let sc = 0;
      if (this.options.enableScroll && typeof window !== 'undefined') {
        sc = Math.min(window.scrollY / (window.innerHeight || 1), 1.5);
      }

      let hx = 0, hy = 0;

      // Autonomous Lifelike Gaze when user is not actively touching screen
      if (!cur) {
        if (T > nextIdleShift) {
          nextIdleShift = T + 2.0 + Math.random() * 2.8;
          const r = Math.random();
          if (r < 0.32) {
            // Glance left toward headline
            targetGazeX = -0.55 - Math.random() * 0.25;
            targetGazeY = 0.05 + Math.random() * 0.15;
          } else if (r < 0.60) {
            // Glance right toward "Payslips ready" badge
            targetGazeX = 0.52 + Math.random() * 0.25;
            targetGazeY = -0.1 + Math.random() * 0.15;
          } else if (r < 0.80) {
            // Glance down toward CTA buttons
            targetGazeX = -0.2 + Math.random() * 0.35;
            targetGazeY = 0.55 + Math.random() * 0.25;
          } else {
            // Friendly direct look at user!
            targetGazeX = (Math.random() - 0.5) * 0.15;
            targetGazeY = (Math.random() - 0.5) * 0.12;
          }
        }

        smoothGazeX += (targetGazeX - smoothGazeX) * 0.05;
        smoothGazeY += (targetGazeY - smoothGazeY) * 0.05;

        // Rich living head movement + breathing + subtle phone gyro
        hx = smoothGazeX * 0.75 + Math.sin(T * 1.3) * 0.14 + gyroX * 0.45;
        hy = smoothGazeY * 0.55 + Math.cos(T * 1.6) * 0.10 + gyroY * 0.35;
      } else {
        const h = aim(head);
        hx = cl((cur.x - h.x) / (window.innerWidth * 0.5), -1, 1);
        hy = cl((cur.y - h.y) / (window.innerHeight * 0.5), -1, 1);
      }

      for (const n in st) st[n] = L(st[n], pose[n], k);

      head.rotation.y = L(head.rotation.y, hx * 0.48, k);
      head.rotation.x = L(head.rotation.x, hy * 0.32 + sc * 0.22, k);
      head.rotation.z = L(head.rotation.z, -st.tilt + Math.sin(T * 1.1) * 0.04, k);

      // Blinking cycle (160ms)
      if (A) {
        if (bp < 0 && T > nb) bp = 0;
        if (bp >= 0) {
          bp += dt / 0.16;
          if (bp >= 1) {
            bp = -1;
            nb = T + 2.2 + Math.random() * 2.8;
          }
        }
      }
      const by = bp >= 0 ? Math.max(0.08, 1 - Math.sin(Math.PI * bp)) : 1;

      // Realistic Eye Gaze Movement (Works on Touch, Mouse, and Idle Gaze!)
      eyes.forEach(e => {
        let pupilTargetX = 0;
        let pupilTargetY = 0;

        if (cur) {
          const s = aim(e.g);
          const dx = cur.x - s.x;
          const dy = cur.y - s.y;
          const d = Math.hypot(dx, dy) || 1;
          const m = Math.min(d / 250, 1) * 0.1;
          pupilTargetX = (dx / d) * m;
          pupilTargetY = (-dy / d) * m;
        } else {
          // Autonomous eye looking on phone!
          pupilTargetX = smoothGazeX * 0.08 + gyroX * 0.035;
          pupilTargetY = -smoothGazeY * 0.065 - gyroY * 0.03;
        }

        e.pv.position.x = L(e.pv.position.x, pupilTargetX, k);
        e.pv.position.y = L(e.pv.position.y, pupilTargetY, k);
        e.g.scale.set(1 + st.wide, by * (1 + st.wide), 1);
      });

      // Smile mouth & blush
      mouth.scale.set(0.9 + 0.35 * st.smile, 0.35 + 0.9 * st.smile, 1);
      pink.opacity = 0.32 + 0.42 * st.smile;

      // Eyebrows
      brows.forEach((b, i) => {
        const s = i ? 1 : -1;
        b.position.y = 0.5 + st.brow + (!cur ? Math.sin(T * 2 + i) * 0.02 : 0);
        b.rotation.z = Math.PI / 2 + s * st.exc * 0.14;
      });

      // Cheerful Arm Movement & Celebration Wave
      const up = Math.max(0, st.exc - 0.5) * 2;
      arms.forEach((a, i) => {
        const s = i ? 1 : -1;
        a.rotation.z = s * (up * (2.1 + A * Math.sin(T * 7) * 0.25) + A * Math.sin(T * 1.5 + i) * 0.09);
        a.position.y = -1.35 + Math.sin(T * 1.5 + i) * 0.04;
      });

      // Body Floating & Elevation
      root.position.y = 0.55 + A * (Math.sin(T * 1.6) * 0.09 + st.exc * Math.abs(Math.sin(T * 5)) * 0.08) - sc * 0.5;
      root.rotation.y = L(root.rotation.y, sc * 0.35 + Math.sin(T * 0.8) * 0.05, k);

      // Confetti update
      if (this.confettiGroup && this.confettiGroup.visible) {
        this.confettiParticles.forEach(p => {
          p.mesh.position.y += p.vy;
          p.mesh.position.x += p.vx;
          p.mesh.rotation.x += p.rotSpeedX;
          p.mesh.rotation.y += p.rotSpeedY;
          if (p.mesh.position.y < -3.0) {
            p.mesh.position.y = 3.0 + Math.random();
          }
        });
      }

      R.render(S, C);
    };

    tick();
  }

  setupConfetti() {
    this.confettiGroup = new THREE.Group();
    this.confettiGroup.visible = false;
    this.scene.add(this.confettiGroup);

    const colors = [0x007aff, 0x38bdf8, 0x34c759, 0xffd60a, 0xff375f, 0xaf52de];
    const confettiGeo = new THREE.PlaneGeometry(0.08, 0.15);

    this.confettiParticles = [];
    for (let i = 0; i < 90; i++) {
      const color = colors[Math.floor(Math.random() * colors.length)];
      const mat = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(confettiGeo, mat);

      mesh.position.set(
        (Math.random() - 0.5) * 6,
        Math.random() * 5 - 2,
        (Math.random() - 0.5) * 4
      );
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);

      this.confettiParticles.push({
        mesh,
        vy: -0.02 - Math.random() * 0.03,
        vx: (Math.random() - 0.5) * 0.015,
        rotSpeedX: (Math.random() - 0.5) * 0.1,
        rotSpeedY: (Math.random() - 0.5) * 0.1
      });
      this.confettiGroup.add(mesh);
    }
  }
}

// Global exposure
window.VellyMascot = VellyMascot;

// Auto-initialize on hero canvas or #gl canvas
if (typeof document !== 'undefined') {
  function autoInitMascot() {
    const canvas = document.getElementById('threeHeroCanvas') || document.getElementById('gl');
    if (canvas && !window.heroMascot) {
      window.heroMascot = new VellyMascot(canvas, { enableScroll: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoInitMascot);
  } else {
    autoInitMascot();
  }
}
