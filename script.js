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
  // 2. Scroll Progress & Navigation
  // =========================================================
  const scrollProgress = document.getElementById('scroll-progress');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  function updateScrollProgress() {
    if (!scrollProgress) return;
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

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
  // 3. Interactive Neural Embedding Canvas
  // =========================================================
  const canvas = document.getElementById('neural-canvas');
  let triggerCanvasPulse = () => {};

  if (canvas && canvas.getContext && !reducedMotion) {
    const ctx = canvas.getContext('2d');
    const pointer = { x: -9999, y: -9999 };
    const pulses = [];
    let nodes = [];
    let width = 0;
    let height = 0;

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(68, Math.max(28, Math.floor((width * height) / 23000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.8 + 1.2
      }));
    }

    triggerCanvasPulse = (x, y) => {
      pulses.push({
        x: typeof x === 'number' ? x : width * 0.5,
        y: typeof y === 'number' ? y : height * 0.35,
        radius: 10,
        alpha: 0.7
      });
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener(
      'pointermove',
      (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      },
      { passive: true }
    );
    window.addEventListener('click', (e) => {
      if (e.target.closest('button, a, input, textarea, .modal-dialog, .cmdk-dialog')) {
        return;
      }
      triggerCanvasPulse(e.clientX, e.clientY);
    });

    resizeCanvas();

    function drawNetwork() {
      ctx.clearRect(0, 0, width, height);
      const isLight = root.getAttribute('data-theme') === 'light';
      const nodeColor = isLight ? 'rgba(2, 132, 199, 0.5)' : 'rgba(56, 189, 248, 0.6)';
      const lineBase = isLight ? '2, 132, 199' : '56, 189, 248';
      const maxDist = 145;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const dxp = n.x - pointer.x;
        const dyp = n.y - pointer.y;
        const distP = Math.hypot(dxp, dyp);
        if (distP < 150 && distP > 1) {
          const force = (150 - distP) / 150;
          n.x += (dxp / distP) * force * 1.1;
          n.y += (dyp / distP) * force * 1.1;
        }

        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
        n.x = Math.max(0, Math.min(width, n.x));
        n.y = Math.max(0, Math.min(height, n.y));

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * 0.24;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.radius += 6;
        p.alpha -= 0.018;
        if (p.alpha <= 0) {
          pulses.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${lineBase}, ${p.alpha.toFixed(2)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      window.requestAnimationFrame(drawNetwork);
    }

    window.requestAnimationFrame(drawNetwork);
  }

  // =========================================================
  // 4. Live Client-Side RAG Console ("ask-parth.rag")
  // =========================================================
  const ragFeed = document.getElementById('rag-feed');
  const ragForm = document.getElementById('rag-form');
  const ragInput = document.getElementById('rag-input');
  const ragClear = document.getElementById('rag-clear');
  const ragChips = document.querySelectorAll('.rag-chip');

  const KNOWLEDGE_CHUNKS = [
    {
      keywords: ['salesforce', 'junior', 'intern', 'swe', 'experience', 'work', 'git', 'code review'],
      source: 'Experience • Salesforce (Feb 2026 – Aug 2026)',
      answer:
        'At Salesforce (Regina, SK | Feb 2026 – Aug 2026), Parth worked as a Junior Software Engineer developing, debugging, testing, and maintaining software features using Git-based workflows, code reviews, issue tracking, and iterative delivery.'
    },
    {
      keywords: ['offklass', 'startup', 'enactus', 'offline', 'android', 'llama', 'rural', 'grades', 'edtech', 'td', 'desjardins', 'award'],
      source: 'Startup • Offklass & Enactus Regina (2024 – Nov 2026)',
      answer:
        'Offklass is an offline-first AI learning startup for Grades 3–11 built with React Native, Expo, and local Llama.cpp inference on Android—delivering lessons, quizzes, flashcards, and an AI tutor without internet. Through Enactus Regina (2024 – Nov 2026), the team earned 2nd place in both the TD Ready Commitment and Desjardins Challenges.'
    },
    {
      keywords: ['askian', 'rag', 'campus', 'gpt', 'gpt-4o', 'nextjs', 'firebase', 'citation', 'q&a'],
      source: 'Featured Project • Askian AI',
      answer:
        'Askian AI is a source-grounded Campus Q&A Assistant built with Next.js, GPT-4o, RAG, and Firebase. It retrieves over university web content and supports image input, persistent memory, inline citations, and safeguarded responses.'
    },
    {
      keywords: ['medilink', 'health', 'emergency', 'sns', 'aws', 'dynamodb', 'streamlit', 'triage', 'sms'],
      source: 'Featured Project • MediLink AI',
      answer:
        'MediLink AI is an emergency healthcare triage assistant built with Streamlit, AWS SNS, and DynamoDB. It evaluates symptom inputs, sends automated SMS alerts for high-risk cases, and persists summaries for rapid follow-up.'
    },
    {
      keywords: ['fraudguard', 'phishing', 'agentforce', 'banking', 'security', 'iot', 'anomaly', 'sensor'],
      source: 'Security & ML • FraudGuardAI & IoT Anomaly Detector',
      answer:
        'In security and telemetry, Parth built FraudGuardAI (a phishing-detection chatbot on Salesforce Agentforce for banking safety) and IoT Anomaly Detector (a real-time ML dashboard in Python, Scikit-learn, and Streamlit).'
    },
    {
      keywords: ['stack', 'skill', 'language', 'python', 'typescript', 'react', 'cloud', 'tech', 'langchain', 'tensorflow'],
      source: 'Technical Skills Matrix',
      answer:
        'Languages: Python, TypeScript/JS, SQL, C++, HTML/CSS. AI/ML: LLMs, RAG, LangChain, Transformers, Scikit-learn, TensorFlow, Llama.cpp, OpenAI APIs, Vector Search. Web/Mobile: React, Next.js, Node.js, Flask, Streamlit, React Native, Expo, Tailwind CSS. Cloud/Data: AWS (EC2, SNS), Google Cloud, Firebase, MongoDB, DynamoDB, Vercel, WebSockets.'
    },
    {
      keywords: ['hackathon', 'education', 'university', 'regina', 'degree', '2028', 'mongodb', 'gpt-oss'],
      source: 'Education & Hackathons',
      answer:
        'Parth is pursuing a Bachelor’s in Software Systems Engineering at the University of Regina (Expected 2028) and has built at Salesforce Agentforce, MongoDB × Google Cloud, AWS Breaking Barriers, and GPT-OSS hackathons.'
    },
    {
      keywords: ['trainer', 'teach', 'freelance', 'client', 'remote', '2020', '2022'],
      source: 'Experience • AI Trainer & Freelance Engineer',
      answer:
        'Since Jan 2020, Parth has worked as a Freelance AI Developer & Full-Stack Engineer delivering LLM/RAG web & mobile apps across education, healthcare, and finance. Since Jan 2022, he has also taught Python, ML/DL fundamentals, and prompt engineering as an AI Trainer.'
    },
    {
      keywords: ['contact', 'email', 'hire', 'phone', 'github', 'linkedin', 'resume'],
      source: 'Contact & Resume',
      answer:
        'Reach Parth at iparth2166@gmail.com or +1 (306) 999-0255. You can also download his updated resume PDF above or click "Send Email" to compose a message directly.'
    }
  ];

  function appendRagMessage(role, text, citation) {
    if (!ragFeed) return null;
    const box = document.createElement('div');
    box.className = `rag-msg ${role === 'user' ? 'rag-msg-user' : 'rag-msg-bot'}`;

    if (role === 'bot') {
      const meta = document.createElement('div');
      meta.className = 'rag-msg-meta';
      meta.textContent = 'ASK-PARTH.RAG // RETRIEVED';
      box.appendChild(meta);
    }

    const p = document.createElement('p');
    p.textContent = text;
    box.appendChild(p);

    if (citation) {
      const badge = document.createElement('span');
      badge.className = 'rag-citation';
      badge.textContent = `Source: ${citation}`;
      box.appendChild(badge);
    }

    ragFeed.appendChild(box);
    ragFeed.scrollTop = ragFeed.scrollHeight;
    return p;
  }

  function retrieveRagResponse(query) {
    const clean = query.trim().toLowerCase();
    if (!clean) return null;

    // Built-in interactive commands
    if (clean === 'help' || clean === '?') {
      return {
        answer:
          'Commands: "whoami", "ls", "blueprint" (toggle X-Ray schematic), "theme" (dark/light), "pulse" (neural wave), "email" (open composer), or ask any question about Parth!',
        source: 'Interactive Shell'
      };
    }
    if (clean === 'whoami') {
      return {
        answer:
          'Parth Patel — Software & AI Developer (LLM / RAG • Full-Stack & Mobile) based in Regina, SK. Ex-Salesforce Junior SWE & University of Regina SSE student.',
        source: 'Profile Header'
      };
    }
    if (clean === 'ls' || clean === 'ls projects') {
      return {
        answer:
          'Active Systems (5): [1] Offklass (Startup)  [2] Askian AI  [3] MediLink AI  [4] FraudGuardAI  [5] IoT Anomaly Detector.',
        source: 'Project Registry'
      };
    }
    if (clean === 'blueprint') {
      const enabled = toggleBlueprint();
      return {
        answer: `Blueprint X-Ray mode ${enabled ? 'ENABLED' : 'DISABLED'}.`,
        source: 'UI Mode Controller'
      };
    }
    if (clean === 'theme') {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      return {
        answer: `Switched visual theme to ${next.toUpperCase()} mode.`,
        source: 'Theme Engine'
      };
    }
    if (clean === 'pulse') {
      triggerCanvasPulse();
      return {
        answer: 'Emitted neural pulse across the embedding constellation.',
        source: 'Canvas Renderer'
      };
    }
    if (clean === 'email' || clean === 'hire') {
      openEmailModal();
      return {
        answer: 'Opened the email composer modal for iparth2166@gmail.com.',
        source: 'Contact Endpoint'
      };
    }

    let best = null;
    let bestScore = 0;
    KNOWLEDGE_CHUNKS.forEach((chunk) => {
      let score = 0;
      chunk.keywords.forEach((kw) => {
        if (clean.includes(kw)) {
          score += kw.length > 5 ? 3 : 2;
        }
      });
      if (score > bestScore) {
        bestScore = score;
        best = chunk;
      }
    });

    if (!best) {
      return {
        answer:
          'Try asking about Salesforce, Offklass startup, Askian AI, MediLink AI, FraudGuardAI, IoT Anomaly Detector, hackathons, tech stack, or type "help" for terminal commands.',
        source: 'Vector Index Hint'
      };
    }
    return best;
  }

  function handleRagQuery(rawQuery) {
    const query = rawQuery.trim();
    if (!query) return;
    appendRagMessage('user', query);
    triggerCanvasPulse();
    const result = retrieveRagResponse(query);
    if (!result) return;

    const pEl = appendRagMessage('bot', '', result.source);
    if (!pEl) return;

    if (reducedMotion) {
      pEl.textContent = result.answer;
      return;
    }

    const words = result.answer.split(' ');
    let idx = 0;
    const timer = window.setInterval(() => {
      idx += 2;
      pEl.textContent = words.slice(0, idx).join(' ');
      if (ragFeed) ragFeed.scrollTop = ragFeed.scrollHeight;
      if (idx >= words.length) {
        window.clearInterval(timer);
      }
    }, 24);
  }

  if (ragForm && ragInput) {
    ragForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = ragInput.value;
      ragInput.value = '';
      handleRagQuery(q);
    });
  }

  ragChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const q = chip.getAttribute('data-query') || chip.textContent;
      handleRagQuery(q);
    });
  });

  if (ragClear && ragFeed) {
    ragClear.addEventListener('click', () => {
      ragFeed.innerHTML = '';
      appendRagMessage(
        'bot',
        'Vector index reset. Ask anything about Parth’s Salesforce role, Offklass startup, RAG builds, or type "help".',
        'System Ready'
      );
    });
  }

  // =========================================================
  // 5. 3D Tilt Project Cards, Filter & Architecture Inspector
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
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y / rect.height) - 0.5) * -7;
        const ry = ((x / rect.width) - 0.5) * 7;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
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
  // 6. Technical Matrix Domain Highlighter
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
  // 7. Command Palette (Cmd+K / Ctrl+K)
  // =========================================================
  const cmdkTrigger = document.getElementById('cmdk-trigger');
  const cmdkModal = document.getElementById('cmdk-modal');
  const cmdkInput = document.getElementById('cmdk-input');
  const cmdkList = document.getElementById('cmdk-list');
  const cmdkClose = document.getElementById('cmdk-close');
  let cmdkActiveIndex = 0;

  const COMMANDS = [
    {
      title: 'Inspect Startup: Offklass',
      sub: 'Edge AI / Llama.cpp Architecture',
      action: () => openArchModal('offklass')
    },
    {
      title: 'Inspect Project: Askian AI',
      sub: 'Multimodal RAG Pipeline',
      action: () => openArchModal('askian')
    },
    {
      title: 'Inspect Project: MediLink AI',
      sub: 'AWS SNS + DynamoDB Triage',
      action: () => openArchModal('medilink')
    },
    {
      title: 'Inspect Project: FraudGuardAI',
      sub: 'Salesforce Agentforce Security',
      action: () => openArchModal('fraudguard')
    },
    {
      title: 'Inspect Project: IoT Anomaly Detector',
      sub: 'Scikit-learn Telemetry',
      action: () => openArchModal('iot')
    },
    {
      title: 'Send Email to Parth',
      sub: 'Open interactive email composer',
      action: () => openEmailModal()
    },
    {
      title: 'View Resume PDF',
      sub: 'Parth_Patel_Software_AI_Resume_Final.pdf',
      action: () => window.open('Parth_Patel_Software_AI_Resume_Final.pdf', '_blank', 'noopener,noreferrer')
    },
    {
      title: 'Toggle Blueprint X-Ray Mode',
      sub: 'Switch Studio / Schematic Grid view',
      action: () => toggleBlueprint()
    },
    {
      title: 'Toggle Light / Dark Theme',
      sub: 'Switch color theme',
      action: () => applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark')
    },
    {
      title: 'Jump to Experience Timeline',
      sub: 'Salesforce, Enactus Regina, AI Trainer, Freelance',
      action: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
    },
    {
      title: 'Jump to Technical Stack',
      sub: 'Skills, Education & Hackathons',
      action: () => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })
    },
    {
      title: 'Emit Neural Pulse',
      sub: 'Trigger canvas embedding wave',
      action: () => triggerCanvasPulse()
    }
  ];

  function renderCmdk(filterText) {
    if (!cmdkList) return;
    const q = (filterText || '').trim().toLowerCase();
    const matches = COMMANDS.filter(
      (c) =>
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.sub.toLowerCase().includes(q)
    );
    cmdkList.innerHTML = '';
    cmdkActiveIndex = 0;

    matches.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cmdk-item${idx === 0 ? ' is-active' : ''}`;
      btn.setAttribute('role', 'option');
      btn.innerHTML = '';

      const title = document.createElement('span');
      title.className = 'cmdk-item-title';
      title.textContent = item.title;

      const sub = document.createElement('span');
      sub.className = 'cmdk-item-sub';
      sub.textContent = item.sub;

      btn.appendChild(title);
      btn.appendChild(sub);
      btn.addEventListener('click', () => {
        closeCmdk();
        item.action();
      });
      cmdkList.appendChild(btn);
    });
  }

  function openCmdk() {
    if (!cmdkModal) return;
    cmdkModal.hidden = false;
    if (cmdkInput) {
      cmdkInput.value = '';
      renderCmdk('');
      cmdkInput.focus();
    }
  }

  function closeCmdk() {
    if (cmdkModal) cmdkModal.hidden = true;
  }

  if (cmdkTrigger) cmdkTrigger.addEventListener('click', openCmdk);
  if (cmdkClose) cmdkClose.addEventListener('click', closeCmdk);
  if (cmdkModal) {
    cmdkModal.addEventListener('click', (e) => {
      if (e.target === cmdkModal) closeCmdk();
    });
  }
  if (cmdkInput) {
    cmdkInput.addEventListener('input', () => renderCmdk(cmdkInput.value));
    cmdkInput.addEventListener('keydown', (e) => {
      const items = cmdkList ? Array.from(cmdkList.querySelectorAll('.cmdk-item')) : [];
      if (!items.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        cmdkActiveIndex = (cmdkActiveIndex + 1) % items.length;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        cmdkActiveIndex = (cmdkActiveIndex - 1 + items.length) % items.length;
      } else if (e.key === 'Enter') {
        e.preventDefault();
        items[cmdkActiveIndex]?.click();
        return;
      }
      items.forEach((el, i) => el.classList.toggle('is-active', i === cmdkActiveIndex));
    });
  }

  // =========================================================
  // 8. Workable Email Composer & Copy Email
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

  // Global keyboard shortcuts (Cmd/Ctrl+K, Escape)
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdkModal && cmdkModal.hidden) {
        openCmdk();
      } else {
        closeCmdk();
      }
      return;
    }
    if (e.key === 'Escape') {
      closeCmdk();
      closeArchModal();
      closeEmailModal();
      if (mobileNav && mobileNav.classList.contains('open')) {
        mobileNav.classList.remove('open');
        if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
      }
    }
  });
})();
