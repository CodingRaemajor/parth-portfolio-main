(function () {
  const root = document.documentElement;
  const reducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // =========================================================
  // 1. Theme & Blueprint X-Ray Mode
  // =========================================================
  const themeToggle = document.getElementById('theme-toggle');
  const sunIcon = document.getElementById('icon-sun');
  const moonIcon = document.getElementById('icon-moon');
  const blueprintToggle = document.getElementById('blueprint-toggle');
  let syncSpaceAnimation = () => {};

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    const isLight = theme === 'light';
    if (sunIcon && moonIcon) {
      sunIcon.style.display = isLight ? 'none' : 'block';
      moonIcon.style.display = isLight ? 'block' : 'none';
    }
    if (themeToggle) {
      themeToggle.setAttribute(
        'aria-label',
        isLight ? 'Switch to dark mode' : 'Switch to light mode'
      );
    }
    syncSpaceAnimation();
  }

  const savedTheme = localStorage.getItem('portfolio-theme');
  const prefersLight =
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: light)').matches;
  applyTheme(savedTheme || (prefersLight ? 'light' : 'dark'));

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  function toggleBlueprint(forceState) {
    const current = root.getAttribute('data-mode') === 'blueprint';
    const next = typeof forceState === 'boolean' ? forceState : !current;
    root.setAttribute('data-mode', next ? 'blueprint' : 'studio');
    if (blueprintToggle) {
      blueprintToggle.setAttribute('aria-pressed', String(next));
    }
    return next;
  }

  if (blueprintToggle) {
    blueprintToggle.addEventListener('click', () => toggleBlueprint());
  }

  // =========================================================
  // 2. Navigation & Scroll Reveal
  // =========================================================
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle(
                'active',
                link.getAttribute('href') === `#${id}`
              );
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Scroll reveal
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px 40px 0px' }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // =========================================================
  // 2.5 Universe Canvas (Planets, Galaxy, Stars & Meteors)
  // =========================================================
  const spaceCanvas = document.getElementById('space-canvas');

  if (spaceCanvas && spaceCanvas.getContext && !reducedMotion) {
    const ctx = spaceCanvas.getContext('2d');
    const STAR_TINTS = [
      '244, 246, 255',
      '199, 210, 254',
      '165, 180, 252',
      '253, 232, 200'
    ];
    const parallax = { targetX: 0, targetY: 0, x: 0, y: 0 };
    let stars = [];
    let galaxySpecks = [];
    let meteors = [];
    let width = 0;
    let height = 0;
    let rafId = null;
    let nextMeteorAt = 0;

    function createUniverseObjects() {
      const count = Math.min(185, Math.max(85, Math.floor((width * height) / 10000)));
      stars = Array.from({ length: count }, (_, idx) => {
        const depth = Math.random() * 0.88 + 0.12;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: (Math.random() * 1.15 + 0.38) * (0.6 + depth * 0.55),
          depth,
          baseAlpha: Math.random() * 0.55 + 0.25,
          twinkleSpeed: Math.random() * 0.0022 + 0.0008,
          twinklePhase: Math.random() * Math.PI * 2,
          tint: STAR_TINTS[Math.floor(Math.random() * STAR_TINTS.length)],
          isAnchor: idx % 17 === 0 && depth > 0.65
        };
      });

      galaxySpecks = Array.from({ length: 76 }, (_, i) => {
        const arm = i % 2 === 0 ? 0 : Math.PI;
        const dist = Math.pow(Math.random(), 0.75);
        const angle = arm + dist * 3.1 + (Math.random() - 0.5) * 0.55;
        return {
          angle,
          dist,
          size: Math.random() * 1.3 + 0.4,
          alpha: (1 - dist * 0.65) * (Math.random() * 0.45 + 0.2)
        };
      });
    }

    function resizeSpace() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      spaceCanvas.width = Math.floor(width * dpr);
      spaceCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createUniverseObjects();
    }

    /** Draw a 4-point starlight flare on anchor stars. */
    function drawStarFlare(x, y, size, alpha, tint) {
      ctx.save();
      ctx.strokeStyle = `rgba(${tint}, ${(alpha * 0.65).toFixed(3)})`;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(x - size, y);
      ctx.lineTo(x + size, y);
      ctx.moveTo(x, y - size);
      ctx.lineTo(x, y + size);
      ctx.stroke();
      ctx.restore();
    }

    /** Draw a distant spiral galaxy cluster. */
    function drawGalaxy(cx, cy, radius, now) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.42);
      ctx.scale(1, 0.44);

      const core = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
      core.addColorStop(0, 'rgba(224, 231, 255, 0.34)');
      core.addColorStop(0.28, 'rgba(167, 139, 250, 0.18)');
      core.addColorStop(0.65, 'rgba(99, 102, 241, 0.07)');
      core.addColorStop(1, 'rgba(99, 102, 241, 0)');
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();

      const spin = now * 0.000045;
      for (let i = 0; i < galaxySpecks.length; i++) {
        const sp = galaxySpecks[i];
        const a = sp.angle + spin;
        const px = Math.cos(a) * sp.dist * radius * 0.92;
        const py = Math.sin(a) * sp.dist * radius * 0.92;
        ctx.beginPath();
        ctx.arc(px, py, sp.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 231, 255, ${sp.alpha.toFixed(3)})`;
        ctx.fill();
      }
      ctx.restore();
    }

    /** Draw a shaded 3D sphere with optional atmospheric bands and rim glow. */
    function drawLitSphere(x, y, r, opts) {
      const halo = ctx.createRadialGradient(x, y, r * 0.72, x, y, r * 1.65);
      halo.addColorStop(0, opts.halo);
      halo.addColorStop(1, 'rgba(5, 7, 17, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(x, y, r * 1.65, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.clip();

      const body = ctx.createRadialGradient(
        x - r * 0.38,
        y - r * 0.38,
        r * 0.06,
        x + r * 0.16,
        y + r * 0.16,
        r * 1.18
      );
      body.addColorStop(0, opts.lit);
      body.addColorStop(0.5, opts.mid);
      body.addColorStop(0.84, opts.shadow);
      body.addColorStop(1, '#040611');
      ctx.fillStyle = body;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);

      if (opts.banded) {
        ctx.translate(x, y);
        ctx.rotate(-0.34);
        const bandY = [-0.46, -0.18, 0.14, 0.42];
        bandY.forEach((offset, idx) => {
          ctx.fillStyle = idx % 2 === 0
            ? 'rgba(224, 231, 255, 0.07)'
            : 'rgba(15, 23, 42, 0.18)';
          ctx.fillRect(-r * 1.6, r * offset, r * 3.2, r * 0.16);
        });
      }
      ctx.restore();
    }

    /** Draw a ringed planet with front/back ring clipping and an orbiting moon. */
    function drawRingedPlanet(cx, cy, r, now, alpha) {
      const moonAngle = now * 0.00038;
      const orbitRx = r * 2.15;
      const orbitRy = r * 0.68;
      const tilt = -0.34;
      const mx = Math.cos(moonAngle) * orbitRx;
      const my = Math.sin(moonAngle) * orbitRy;
      const moonScreenX = cx + mx * Math.cos(tilt) - my * Math.sin(tilt);
      const moonScreenY = cy + mx * Math.sin(tilt) + my * Math.cos(tilt);
      const moonBehind = Math.sin(moonAngle) < 0;

      const drawRingHalf = (startAngle, endAngle) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tilt);

        const bands = [
          { rx: r * 1.95, ry: r * 0.48, w: r * 0.14, color: 'rgba(165, 180, 252, 0.34)' },
          { rx: r * 1.64, ry: r * 0.4, w: r * 0.11, color: 'rgba(199, 210, 254, 0.24)' },
          { rx: r * 1.38, ry: r * 0.33, w: r * 0.06, color: 'rgba(129, 140, 248, 0.22)' }
        ];
        bands.forEach((b) => {
          ctx.beginPath();
          ctx.ellipse(0, 0, b.rx, b.ry, 0, startAngle, endAngle);
          ctx.strokeStyle = b.color;
          ctx.lineWidth = b.w;
          ctx.stroke();
        });
        ctx.restore();
      };

      const drawMoon = () => {
        drawLitSphere(moonScreenX, moonScreenY, Math.max(4, r * 0.15), {
          halo: 'rgba(199, 210, 254, 0.16)',
          lit: '#e2e8f0',
          mid: '#64748b',
          shadow: '#1e293b',
          banded: false
        });
      };

      ctx.save();
      ctx.globalAlpha = alpha;
      drawRingHalf(Math.PI, Math.PI * 2);
      if (moonBehind) drawMoon();

      drawLitSphere(cx, cy, r, {
        halo: 'rgba(129, 140, 248, 0.24)',
        lit: '#c7d2fe',
        mid: '#4c52a8',
        shadow: '#15193a',
        banded: true
      });

      drawRingHalf(0, Math.PI);
      if (!moonBehind) drawMoon();
      ctx.restore();
    }

    function spawnMeteor(now) {
      const fromLeft = Math.random() < 0.55;
      const startX = fromLeft ? Math.random() * width * 0.6 : width * (0.4 + Math.random() * 0.55);
      const startY = Math.random() * height * 0.35;
      const angle = fromLeft ? 0.52 + Math.random() * 0.2 : Math.PI - (0.52 + Math.random() * 0.2);
      const speed = 10 + Math.random() * 4;
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: 90 + Math.random() * 55,
        life: 0,
        maxLife: 38 + Math.random() * 14
      });
      nextMeteorAt = now + 4200 + Math.random() * 4500;
    }

    function drawSpace(now) {
      if (document.hidden || root.getAttribute('data-theme') === 'light') {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      parallax.x += (parallax.targetX - parallax.x) * 0.035;
      parallax.y += (parallax.targetY - parallax.y) * 0.035;
      const scrollY = window.scrollY || 0;

      // 1. Distant spiral galaxy
      drawGalaxy(
        width * 0.56 + parallax.x * 10,
        height * 0.16 - scrollY * 0.04 + parallax.y * 8,
        Math.min(130, Math.max(70, width * 0.1)),
        now
      );

      // 2. Twinkling universe stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.y -= 0.07 * s.depth;
        s.x += 0.02 * s.depth;
        if (s.y < -22) s.y = height + 22;
        if (s.x > width + 22) s.x = -22;

        const px = s.x + parallax.x * s.depth * 18;
        const py = s.y + parallax.y * s.depth * 18;
        const twinkle = 0.65 + 0.35 * Math.sin(now * s.twinkleSpeed + s.twinklePhase);
        const alpha = Math.min(1, s.baseAlpha * twinkle);

        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.tint}, ${alpha.toFixed(3)})`;
        ctx.fill();

        if (s.isAnchor) {
          drawStarFlare(px, py, s.r * 3.6, alpha, s.tint);
        }
      }

      // 3. Distant cosmic exoplanets along scroll depth
      ctx.save();
      ctx.globalAlpha = 0.56;
      drawLitSphere(
        width * 0.09 + parallax.x * 14,
        height * 0.82 - scrollY * 0.09 + parallax.y * 12,
        Math.min(36, Math.max(20, width * 0.028)),
        {
          halo: 'rgba(217, 119, 145, 0.18)',
          lit: '#e6a59e',
          mid: '#72425e',
          shadow: '#1b122b',
          banded: false
        }
      );
      drawLitSphere(
        width * 0.9 + parallax.x * 16,
        height * 1.08 - scrollY * 0.13 + parallax.y * 12,
        Math.min(30, Math.max(18, width * 0.024)),
        {
          halo: 'rgba(125, 211, 252, 0.18)',
          lit: '#bae6fd',
          mid: '#3b6496',
          shadow: '#0d1833',
          banded: false
        }
      );
      ctx.restore();

      // 4. Hero Ringed Exoplanet & Orbiting Moon
      const isCompact = width < 900;
      const planetR = isCompact ? Math.max(32, width * 0.065) : Math.min(76, width * 0.056);
      const planetX = (isCompact ? width * 0.84 : width * 0.83) + parallax.x * 24;
      const planetY = (isCompact ? height * 0.16 : height * 0.31) - scrollY * 0.16 + parallax.y * 20;
      drawRingedPlanet(planetX, planetY, planetR, now, isCompact ? 0.52 : 0.88);

      // 5. Periodic shooting stars
      if (!nextMeteorAt) nextMeteorAt = now + 2000;
      if (now >= nextMeteorAt && meteors.length < 1) {
        spawnMeteor(now);
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life += 1;

        const progress = m.life / m.maxLife;
        if (progress >= 1) {
          meteors.splice(i, 1);
          continue;
        }

        const fade = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;
        const mag = Math.hypot(m.vx, m.vy) || 1;
        const tailX = m.x - (m.vx / mag) * m.len;
        const tailY = m.y - (m.vy / mag) * m.len;

        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(244, 246, 255, ${(0.88 * fade).toFixed(3)})`);
        grad.addColorStop(0.35, `rgba(165, 180, 252, ${(0.42 * fade).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(147, 164, 255, 0)');

        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(drawSpace);
    }

    syncSpaceAnimation = () => {
      if (document.hidden || root.getAttribute('data-theme') === 'light') {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        ctx.clearRect(0, 0, width, height);
        return;
      }
      if (rafId === null) {
        rafId = window.requestAnimationFrame(drawSpace);
      }
    };

    window.addEventListener('resize', resizeSpace);
    window.addEventListener(
      'pointermove',
      (e) => {
        if (!width || !height) return;
        parallax.targetX = (e.clientX / width - 0.5) * -1;
        parallax.targetY = (e.clientY / height - 0.5) * -1;
      },
      { passive: true }
    );
    document.addEventListener('visibilitychange', syncSpaceAnimation);

    resizeSpace();
    syncSpaceAnimation();
  }

  // =========================================================
  // 3. Project Cards, Filter & Architecture Inspector
  // =========================================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const archModal = document.getElementById('arch-modal');
  const archTitle = document.getElementById('arch-modal-title');
  const archKicker = document.getElementById('arch-modal-kicker');
  const archBody = document.getElementById('arch-modal-body');
  const closeArchBtn = document.getElementById('close-arch-modal');

  const PROJECT_ARCHITECTURES = {
    offklass: {
      kicker: 'EdTech Startup • Offline-First Edge AI',
      title: 'Offklass — Offline AI Learning Platform',
      summary:
        'An offline-first EdTech startup built for Grades 3–11 in rural and low-connectivity communities, running lessons, quizzes, flashcards, and a local AI tutor directly on Android devices.',
      tags: ['Startup', 'React Native', 'Expo', 'Llama.cpp', 'On-Device AI'],
      steps: [
        {
          name: '01. Offline Curriculum Pack',
          detail: 'Stores Grade 3–11 structured lessons, quizzes, and flashcards locally with zero network dependency.'
        },
        {
          name: '02. Cross-Platform Mobile Client',
          detail: 'React Native + Expo UI delivers fast navigation, progress tracking, and interactive study flows on Android.'
        },
        {
          name: '03. Local Llama.cpp Inference',
          detail: 'Quantized language model executes directly on-device via Llama.cpp so students get instant AI tutoring offline.'
        }
      ]
    },
    askian: {
      kicker: 'Featured System • Multimodal RAG',
      title: 'Askian AI — Campus Q&A Assistant',
      summary:
        'A source-grounded student assistant over university web content featuring retrieval-augmented generation, image input, persistent memory, inline citations, and safeguarded responses.',
      tags: ['Next.js', 'GPT-4o', 'RAG', 'Firebase'],
      steps: [
        {
          name: '01. University Content Ingestion',
          detail: 'Curated campus pages and resources indexed for semantic retrieval with source metadata.'
        },
        {
          name: '02. Multimodal + RAG Orchestration',
          detail: 'Combines user text or image queries with retrieved context chunks and persistent conversation memory in Firebase.'
        },
        {
          name: '03. Safeguarded Cited Generation',
          detail: 'GPT-4o synthesizes grounded answers with explicit source citations and safety guardrails.'
        }
      ]
    },
    medilink: {
      kicker: 'Featured System • Cloud Health Triage',
      title: 'MediLink AI — Emergency Healthcare Assistant',
      summary:
        'A triage-style healthcare assistant that evaluates symptom inputs, dispatches SMS alerts for high-risk emergencies, and persists case summaries for rapid retrieval.',
      tags: ['Streamlit', 'AWS SNS', 'DynamoDB'],
      steps: [
        {
          name: '01. Symptom Intake & Risk Scoring',
          detail: 'Streamlit interface captures structured symptom descriptions and assesses urgency levels.'
        },
        {
          name: '02. High-Risk Alert Dispatch',
          detail: 'Critical cases immediately trigger SMS notifications via AWS SNS to speed up emergency response.'
        },
        {
          name: '03. Low-Latency Record Persistence',
          detail: 'Triage summaries are stored in Amazon DynamoDB for instant retrieval and medical follow-up.'
        }
      ]
    },
    fraudguard: {
      kicker: 'AI Security • Enterprise Agent',
      title: 'FraudGuardAI — Phishing Detection Assistant',
      summary:
        'Conversational phishing-detection assistant built on Salesforce Agentforce to help identify social-engineering patterns and protect banking workflows.',
      tags: ['Salesforce Agentforce', 'AI Security'],
      steps: [
        {
          name: '01. Suspicious Message Intake',
          detail: 'Users submit suspicious SMS, email, or banking prompts for inspection.'
        },
        {
          name: '02. Agentforce Reasoning Flow',
          detail: 'Evaluates urgency cues, spoofing indicators, and known phishing heuristics.'
        },
        {
          name: '03. Actionable Risk Guidance',
          detail: 'Returns clear threat assessment and safe next steps to prevent account compromise.'
        }
      ]
    },
    iot: {
      kicker: 'Machine Learning • Telemetry',
      title: 'IoT Anomaly Detector — Sensor Monitoring',
      summary:
        'Real-time analytics dashboard powered by Scikit-learn and Streamlit to surface abnormal sensor readings and operational anomalies in IoT streams.',
      tags: ['Python', 'Scikit-learn', 'Streamlit'],
      steps: [
        {
          name: '01. Sensor Stream Ingestion',
          detail: 'Collects continuous telemetry series across temperature, vibration, or device metrics.'
        },
        {
          name: '02. ML Outlier Scoring',
          detail: 'Scikit-learn anomaly detection models flag deviations from normal baseline distributions.'
        },
        {
          name: '03. Live Operator Dashboard',
          detail: 'Streamlit visualizes time-series trends and highlights anomalous events for rapid inspection.'
        }
      ]
    }
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter');
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');

      projectCards.forEach((card) => {
        const cats = (card.getAttribute('data-category') || '').split(' ');
        card.classList.toggle(
          'is-hidden',
          filter !== 'all' && !cats.includes(filter)
        );
      });
    });
  });

  function openArchModal(projectKey) {
    const data = PROJECT_ARCHITECTURES[projectKey];
    if (!data || !archModal || !archBody || !archTitle || !archKicker) return;

    archKicker.textContent = data.kicker;
    archTitle.textContent = data.title;
    archBody.innerHTML = '';

    const summary = document.createElement('p');
    summary.className = 'arch-summary';
    summary.textContent = data.summary;
    archBody.appendChild(summary);

    const stepsWrap = document.createElement('div');
    stepsWrap.className = 'arch-steps';
    data.steps.forEach((step) => {
      const row = document.createElement('div');
      row.className = 'arch-step';
      const strong = document.createElement('strong');
      strong.textContent = step.name;
      const span = document.createElement('span');
      span.textContent = step.detail;
      const inner = document.createElement('div');
      inner.appendChild(strong);
      inner.appendChild(span);
      row.appendChild(inner);
      stepsWrap.appendChild(row);
    });
    archBody.appendChild(stepsWrap);

    const tagsRow = document.createElement('div');
    tagsRow.className = 'project-tags';
    data.tags.forEach((t) => {
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = t;
      tagsRow.appendChild(tag);
    });
    archBody.appendChild(tagsRow);

    archModal.hidden = false;
  }

  function closeArchModal() {
    if (archModal) archModal.hidden = true;
  }

  document.querySelectorAll('.inspect-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      openArchModal(btn.getAttribute('data-project'));
    });
  });

  projectCards.forEach((card) => {
    const projectKey = card.getAttribute('data-project');
    card.addEventListener('click', () => openArchModal(projectKey));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openArchModal(projectKey);
      }
    });

    if (!reducedMotion) {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    }
  });

  if (closeArchBtn) {
    closeArchBtn.addEventListener('click', closeArchModal);
  }
  if (archModal) {
    archModal.addEventListener('click', (e) => {
      if (e.target === archModal) closeArchModal();
    });
  }

  // =========================================================
  // 4. Technical Matrix Domain Highlighter
  // =========================================================
  const domainButtons = document.querySelectorAll('.domain-btn');
  const skillPills = document.querySelectorAll('.pill[data-domains]');

  domainButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const domain = btn.getAttribute('data-domain');
      domainButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      skillPills.forEach((pill) => {
        if (domain === 'all') {
          pill.classList.remove('is-highlighted', 'is-dimmed');
          return;
        }
        const domains = (pill.getAttribute('data-domains') || '').split(' ');
        const match = domains.includes(domain);
        pill.classList.toggle('is-highlighted', match);
        pill.classList.toggle('is-dimmed', !match);
      });
    });
  });

  // =========================================================
  // 5. Workable Email Composer & Copy Email
  // =========================================================
  const openEmailModalBtn = document.getElementById('open-email-modal');
  const heroEmailTrigger = document.getElementById('hero-email-trigger');
  const emailModal = document.getElementById('email-modal');
  const closeEmailModalBtn = document.getElementById('close-email-modal');
  const senderNameInput = document.getElementById('sender-name');
  const senderEmailInput = document.getElementById('sender-email');
  const emailSubjectInput = document.getElementById('email-subject');
  const emailMessageInput = document.getElementById('email-message');
  const emailStatus = document.getElementById('email-status');
  const sendGmailBtn = document.getElementById('send-gmail-btn');
  const sendMailtoBtn = document.getElementById('send-mailto-btn');
  const copyDraftBtn = document.getElementById('copy-draft-btn');
  const copyEmailBtn = document.getElementById('copy-email');
  const targetEmail = 'iparth2166@gmail.com';

  function setEmailStatus(text, isError) {
    if (!emailStatus) return;
    emailStatus.textContent = text;
    emailStatus.classList.toggle('is-error', Boolean(isError));
  }

  function buildEmailPayload() {
    const name = senderNameInput ? senderNameInput.value.trim() : '';
    const replyEmail = senderEmailInput ? senderEmailInput.value.trim() : '';
    const subject =
      (emailSubjectInput ? emailSubjectInput.value.trim() : '') ||
      'Portfolio Inquiry';
    const rawMessage = emailMessageInput ? emailMessageInput.value.trim() : '';

    if (!rawMessage) {
      setEmailStatus('Please enter a brief message before sending.', true);
      if (emailMessageInput) emailMessageInput.focus();
      return null;
    }

    const sig = [];
    if (name) sig.push(`From: ${name}`);
    if (replyEmail) sig.push(`Reply-To: ${replyEmail}`);
    const body = sig.length
      ? `${rawMessage}\n\n---\n${sig.join('\n')}`
      : rawMessage;

    return { subject, body };
  }

  function openEmailModal() {
    if (!emailModal) return;
    emailModal.hidden = false;
    setEmailStatus('', false);
    if (senderNameInput) senderNameInput.focus();
  }

  function closeEmailModal() {
    if (emailModal) emailModal.hidden = true;
  }

  if (openEmailModalBtn) {
    openEmailModalBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openEmailModal();
    });
  }
  if (heroEmailTrigger) {
    heroEmailTrigger.addEventListener('click', openEmailModal);
  }
  if (closeEmailModalBtn) {
    closeEmailModalBtn.addEventListener('click', closeEmailModal);
  }
  if (emailModal) {
    emailModal.addEventListener('click', (e) => {
      if (e.target === emailModal) closeEmailModal();
    });
  }

  if (sendGmailBtn) {
    sendGmailBtn.addEventListener('click', () => {
      const payload = buildEmailPayload();
      if (!payload) return;
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(targetEmail)}&su=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.body)}`;
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      setEmailStatus('Opened Gmail compose in a new tab.', false);
    });
  }

  if (sendMailtoBtn) {
    sendMailtoBtn.addEventListener('click', () => {
      const payload = buildEmailPayload();
      if (!payload) return;
      window.location.href = `mailto:${targetEmail}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.body)}`;
      setEmailStatus('Opening your default mail app...', false);
    });
  }

  if (copyDraftBtn) {
    copyDraftBtn.addEventListener('click', async () => {
      const payload = buildEmailPayload();
      const textToCopy = payload
        ? `To: ${targetEmail}\nSubject: ${payload.subject}\n\n${payload.body}`
        : targetEmail;
      try {
        await navigator.clipboard.writeText(textToCopy);
        setEmailStatus(
          payload
            ? 'Copied recipient and message draft to clipboard!'
            : 'Copied email address to clipboard!',
          false
        );
      } catch {
        setEmailStatus(`Copy failed — email directly at ${targetEmail}`, true);
      }
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(targetEmail);
        copyEmailBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copy';
        }, 1800);
      } catch {
        window.location.href = `mailto:${targetEmail}`;
      }
    });
  }

  // Global keyboard shortcut (Escape)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeArchModal();
      closeEmailModal();
      if (mobileNav && mobileNav.classList.contains('open')) {
        mobileNav.classList.remove('open');
        if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
      }
    }
  });
})();
