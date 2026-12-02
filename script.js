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
