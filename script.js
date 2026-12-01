(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const sunIcon = document.getElementById('icon-sun');
  const moonIcon = document.getElementById('icon-moon');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const copyEmailBtn = document.getElementById('copy-email');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  // Theme initialization and toggle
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
      themeToggle.setAttribute(
        'title',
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
      const current = root.getAttribute('data-theme') || 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // Mobile menu drawer
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileNav.classList.contains('open')) {
        mobileNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Project filtering
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter');
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');

      projectCards.forEach((card) => {
        const categories = (card.getAttribute('data-category') || '').split(' ');
        const shouldShow = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });

  // One-click copy email
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'iparth2166@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copy';
        }, 1800);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Scroll reveal animation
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

  // Active nav highlighting on scroll
  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const href = link.getAttribute('href');
              link.classList.toggle('active', href === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Email composer modal
  const openEmailModalBtn = document.getElementById('open-email-modal');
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

    const signatureParts = [];
    if (name) signatureParts.push(`From: ${name}`);
    if (replyEmail) signatureParts.push(`Reply-To: ${replyEmail}`);
    const body = signatureParts.length
      ? `${rawMessage}\n\n---\n${signatureParts.join('\n')}`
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
    if (!emailModal) return;
    emailModal.hidden = true;
    if (openEmailModalBtn) openEmailModalBtn.focus();
  }

  if (openEmailModalBtn && emailModal) {
    openEmailModalBtn.addEventListener('click', (event) => {
      event.preventDefault();
      openEmailModal();
    });
  }

  if (closeEmailModalBtn) {
    closeEmailModalBtn.addEventListener('click', closeEmailModal);
  }

  if (emailModal) {
    emailModal.addEventListener('click', (event) => {
      if (event.target === emailModal) {
        closeEmailModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !emailModal.hidden) {
        closeEmailModal();
      }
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
      const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.body)}`;
      window.location.href = mailtoUrl;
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
})();
