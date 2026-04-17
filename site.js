window.AEGIS_TOOLS = [
  { slug: 'threat-intelligence-analyzer', file: 'threat-intelligence-analyzer.html', title: 'Threat Intelligence Analyzer', icon: 'TI', difficulty: 'Intermediate', category: 'threat-analysis', summary: 'Classify attacks, severity, MITRE mapping, systems, and response steps.' },
  { slug: 'ip-reputation-lookup', file: 'ip-reputation-lookup.html', title: 'IP Reputation Lookup', icon: 'IP', difficulty: 'Intermediate', category: 'threat-analysis', summary: 'Review IP risk indicators, context, and likely reputation concerns.' },
  { slug: 'hash-identifier', file: 'hash-identifier.html', title: 'Hash Identifier', icon: 'HX', difficulty: 'Beginner', category: 'threat-analysis', summary: 'Identify likely hash families and suspicious malware-style patterns.' },
  { slug: 'phishing-url-scanner', file: 'phishing-url-scanner.html', title: 'Phishing URL Scanner', icon: 'URL', difficulty: 'Beginner', category: 'threat-analysis', summary: 'Assess deceptive links, redirects, and phishing-style domain signals.' },
  { slug: 'vulnerability-scanner', file: 'vulnerability-scanner.html', title: 'Vulnerability Scanner', icon: 'VULN', difficulty: 'Intermediate', category: 'threat-analysis', summary: 'Review likely web misconfigurations and exposure gaps by domain.' },
  { slug: 'network-port-scanner', file: 'network-port-scanner.html', title: 'Network Port Scanner', icon: 'NET', difficulty: 'Intermediate', category: 'network-security', summary: 'Interpret common open ports and understand likely service risks.' },
  { slug: 'ssl-certificate-checker', file: 'ssl-certificate-checker.html', title: 'SSL Certificate Checker', icon: 'SSL', difficulty: 'Beginner', category: 'network-security', summary: 'Review validity, expiration risk, and likely certificate posture.' },
  { slug: 'firewall-rule-analyzer', file: 'firewall-rule-analyzer.html', title: 'Firewall Rule Analyzer', icon: 'FW', difficulty: 'Intermediate', category: 'network-security', summary: 'Spot risky allow rules, weak segmentation, and misconfigurations.' },
  { slug: 'router-security-auditor', file: 'router-security-auditor.html', title: 'Router Security Auditor', icon: 'RTR', difficulty: 'Beginner', category: 'network-security', summary: 'Audit home router setup and get non-technical hardening guidance.' },
  { slug: 'security-policy-generator', file: 'security-policy-generator.html', title: 'Security Policy Generator', icon: 'POL', difficulty: 'Intermediate', category: 'business-security', summary: 'Create professional policy documents for real business use.' },
  { slug: 'incident-response-plan-builder', file: 'incident-response-plan-builder.html', title: 'Incident Response Plan Builder', icon: 'IR', difficulty: 'Intermediate', category: 'business-security', summary: 'Generate a custom response plan tailored to your organization.' },
  { slug: 'employee-security-awareness-quiz', file: 'employee-security-awareness-quiz.html', title: 'Employee Awareness Quiz', icon: 'QUIZ', difficulty: 'Beginner', category: 'business-security', summary: 'Test phishing, password, and day-to-day security knowledge.' },
  { slug: 'cve-search-tool', file: 'cve-search-tool.html', title: 'CVE Search Tool', icon: 'CVE', difficulty: 'Intermediate', category: 'business-security', summary: 'Search vulnerabilities by keyword, product, or CVE identifier.' },
  { slug: 'password-strength-checker', file: 'password-strength-checker.html', title: 'Password Strength Checker', icon: 'PW', difficulty: 'Beginner', category: 'personal-security', summary: 'Rate password resilience and get practical improvement guidance.' },
  { slug: 'dark-web-exposure-checker', file: 'dark-web-exposure-checker.html', title: 'Dark Web Exposure Checker', icon: 'DW', difficulty: 'Beginner', category: 'personal-security', summary: 'Understand what email or domain exposure could really mean.' },
  { slug: 'email-header-analyzer', file: 'email-header-analyzer.html', title: 'Email Header Analyzer', icon: 'MAIL', difficulty: 'Intermediate', category: 'personal-security', summary: 'Detect spoofing, relay anomalies, and phishing indicators fast.' }
];

window.renderToolDirectory = function renderToolDirectory(currentSlug) {
  const mount = document.querySelector('[data-tool-directory]');
  if (!mount) return;
  mount.innerHTML = `<h3>All AegisOS Tools</h3><div class="tool-directory-grid">${window.AEGIS_TOOLS.map((tool) => `<a class="directory-card ${tool.slug === currentSlug ? 'active' : ''}" href="${tool.file}"><strong>${tool.title}</strong></a>`).join('')}</div>`;
};

function createLoader() {
  const loader = document.createElement('div');
  loader.className = 'page-loader';
  loader.innerHTML = `<div><div class="loader-mark">AO</div><div class="loader-copy"><strong>AegisOS</strong><div>Preparing secure workspace...</div></div></div>`;
  document.body.prepend(loader);
  let hasFinished = false;
  const finishLoader = () => {
    if (hasFinished) return;
    hasFinished = true;
    document.body.classList.add('is-ready');
  };
  setTimeout(finishLoader, 2200);
  if (document.readyState !== 'complete') {
    window.addEventListener('load', finishLoader, { once: true });
  }
}

function initNav() {
  const headerInner = document.querySelector('.site-header-inner');
  const nav = document.querySelector('.main-nav');
  if (!headerInner || !nav || headerInner.querySelector('.nav-toggle')) return;
  const toggle = document.createElement('button');
  toggle.className = 'nav-toggle';
  toggle.type = 'button';
  toggle.setAttribute('aria-label', 'Toggle navigation');
  toggle.innerHTML = '<span></span>';
  headerInner.appendChild(toggle);
  toggle.addEventListener('click', () => document.body.classList.toggle('menu-open'));
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => document.body.classList.remove('menu-open')));
}

function initReveal() {
  document.querySelectorAll('section, .tool-card, .stat-card, .trust-card, .testimonial-card, .price-card, .how-card, .signup-card, .workspace-card').forEach((element) => element.classList.add('reveal'));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('in-view');
    });
  }, { threshold: 0.12, rootMargin: '40px' });
  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
}

function animateNumber(element, endValue) {
  const duration = 900;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const current = Math.floor(endValue * progress);
    element.textContent = current.toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initCounters() {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const target = entry.target;
      if (target.dataset.counted) return;
      target.dataset.counted = 'true';
      animateNumber(target, Number(target.dataset.count || '0'));
    });
  }, { threshold: 0.25 });
  document.querySelectorAll('[data-count]').forEach((el) => counterObserver.observe(el));
  const threatCounter = document.querySelector('[data-threat-counter]');
  if (threatCounter) {
    let current = Number(threatCounter.dataset.start || '1247');
    threatCounter.textContent = current.toLocaleString();
    setInterval(() => {
      current += Math.floor(Math.random() * 4) + 1;
      threatCounter.textContent = current.toLocaleString();
    }, 3200);
  }
}

function initBackgroundCanvas(matrixMode) {
  const canvas = document.createElement('canvas');
  canvas.className = `canvas-layer ${matrixMode ? 'matrix-layer' : 'particles-layer'}`;
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d', { alpha: true });
  let width = 0;
  let height = 0;
  let running = true;
  let rafId = 0;
  let lastTime = 0;
  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
  };
  resize();
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(resize, 120);
  });
  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
    if (running) {
      lastTime = 0;
      rafId = requestAnimationFrame(draw);
    } else {
      cancelAnimationFrame(rafId);
    }
  });

  let draw;
  if (matrixMode) {
    const chars = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&';
    const fontSize = 16;
    let drops = [];
    const resetDrops = () => {
      const columns = Math.max(1, Math.floor(width / fontSize));
      drops = Array.from({ length: columns }, () => Math.random() * height / fontSize);
    };
    resetDrops();
    window.addEventListener('resize', resetDrops);
    draw = (now) => {
      if (!running) return;
      if (now - lastTime < 50) {
        rafId = requestAnimationFrame(draw);
        return;
      }
      lastTime = now;
      ctx.fillStyle = 'rgba(3,7,11,0.12)';
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(103,240,255,0.42)';
      ctx.font = `${fontSize}px Consolas`;
      for (let i = 0; i < drops.length; i += 1) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > height && Math.random() > 0.985) drops[i] = 0;
        drops[i] += 0.55;
      }
      rafId = requestAnimationFrame(draw);
    };
  } else {
    const count = window.innerWidth < 768 ? 18 : 26;
    const particles = Array.from({ length: count }, () => ({ x: Math.random() * width, y: Math.random() * height, r: Math.random() * 1.8 + 0.8, dx: (Math.random() - 0.5) * 0.18, dy: (Math.random() - 0.5) * 0.18 }));
    draw = (now) => {
      if (!running) return;
      if (now - lastTime < 40) {
        rafId = requestAnimationFrame(draw);
        return;
      }
      lastTime = now;
      ctx.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        particle.x += particle.dx;
        particle.y += particle.dy;
        if (particle.x < 0 || particle.x > width) particle.dx *= -1;
        if (particle.y < 0 || particle.y > height) particle.dy *= -1;
        ctx.beginPath();
        ctx.fillStyle = 'rgba(125,255,181,0.14)';
        ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        ctx.fill();
      });
      rafId = requestAnimationFrame(draw);
    };
  }
  rafId = requestAnimationFrame(draw);
}

function toolCardMarkup(tool) {
  return `<article class="tool-card"><div class="tool-card-top"><div class="tool-icon">${tool.icon}</div><div><h3>${tool.title}</h3><p>${tool.summary}</p></div></div><div class="tool-card-meta"><span class="badge ${tool.difficulty.toLowerCase()}">${tool.difficulty}</span><a class="button tool-card-launch" href="${tool.file}">Launch Tool</a></div></article>`;
}

function initToolTabs() {
  const grid = document.getElementById('landingToolGrid');
  const tabRow = document.getElementById('toolTabs');
  if (!grid || !tabRow) return;
  const renderCategory = (category) => {
    grid.classList.add('is-fading');
    window.setTimeout(() => {
      grid.innerHTML = window.AEGIS_TOOLS.filter((tool) => tool.category === category).map(toolCardMarkup).join('');
      grid.classList.remove('is-fading');
    }, 140);
  };
  renderCategory('threat-analysis');
  tabRow.querySelectorAll('[data-tool-tab]').forEach((button) => {
    button.addEventListener('click', () => {
      tabRow.querySelectorAll('[data-tool-tab]').forEach((tab) => tab.classList.remove('active'));
      button.classList.add('active');
      renderCategory(button.dataset.toolTab);
    });
  });
}

async function submitEmailToFormspree(email, source) {
  const response = await fetch('https://formspree.io/f/xqewzypq', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ email, source })
  });
  if (!response.ok) throw new Error('Form submission failed.');
}

function initSignup() {
  const signupForm = document.getElementById('signupForm');
  if (!signupForm) return;
  const signupEmail = document.getElementById('signupEmail');
  const signupStatus = document.getElementById('signupStatus');
  signupForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const email = signupEmail.value.trim();
    if (!email) {
      signupStatus.textContent = 'Enter an email address to stay updated.';
      return;
    }
    signupStatus.textContent = 'Submitting...';
    try {
      await submitEmailToFormspree(email, 'AegisOS landing page');
      signupStatus.textContent = 'Success. You are on the AegisOS early access list.';
      signupForm.reset();
    } catch {
      signupStatus.textContent = 'Unable to submit right now. Please try again.';
    }
  });
}

function initComingSoonModal() {
  const modal = document.getElementById('comingSoonModal');
  if (!modal) return;
  const notifyForm = document.getElementById('notifyForm');
  const notifyEmail = document.getElementById('notifyEmail');
  const notifyStatus = document.getElementById('notifyStatus');
  const openModal = (tier) => {
    const eyebrow = modal.querySelector('.eyebrow');
    if (eyebrow) eyebrow.textContent = `AegisOS ${tier}`;
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    notifyStatus.textContent = 'Join the launch list for Pro and Business updates.';
  };
  const closeModal = () => {
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  };
  document.querySelectorAll('[data-coming-soon]').forEach((button) => {
    button.addEventListener('click', () => openModal(button.dataset.comingSoon));
  });
  modal.querySelectorAll('[data-close-modal]').forEach((element) => {
    element.addEventListener('click', closeModal);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
  });
  notifyForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const email = notifyEmail.value.trim();
    if (!email) {
      notifyStatus.textContent = 'Enter an email address to be notified.';
      return;
    }
    notifyStatus.textContent = 'Submitting...';
    try {
      await submitEmailToFormspree(email, 'AegisOS pricing modal');
      notifyStatus.textContent = 'You are on the launch list. We will notify you when AegisOS Pro opens in June 2026.';
      notifyForm.reset();
    } catch {
      notifyStatus.textContent = 'Unable to submit right now. Please try again.';
    }
  });
}

function initInstallPrompt() {
  const installButton = document.getElementById('installButton');
  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;
    if (installButton) installButton.classList.remove('hidden');
  });
  if (!installButton) return;
  installButton.addEventListener('click', async () => {
    if (!deferredPrompt) {
      installButton.textContent = 'Install from browser menu';
      return;
    }
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installButton.textContent = 'Installed or dismissed';
  });
}

function decorateToolPage() {
  const configElement = document.getElementById('tool-config');
  if (!configElement) return;
  const config = JSON.parse(configElement.textContent);
  document.body.classList.add('tool-page');
  const hero = document.querySelector('.hero');
  const heroCopy = hero?.querySelector('.hero-grid > div:first-child');
  if (hero && heroCopy && !hero.querySelector('.tool-hero-badge')) {
    const badge = document.createElement('div');
    badge.className = 'tool-hero-badge';
    badge.innerHTML = '<div class="tool-hero-icon">' + (config.icon || 'AO') + '</div><div><strong>' + config.title + '</strong><span>' + config.summary + '</span></div>';
    heroCopy.insertBefore(badge, heroCopy.querySelector('.eyebrow')?.nextSibling || heroCopy.firstChild);
  }
  const heroActions = document.querySelector('.hero-actions');
  if (heroActions && !heroActions.querySelector('[data-back-home]')) {
    const link = document.createElement('a');
    link.href = 'index.html';
    link.className = 'ghost-button';
    link.dataset.backHome = 'true';
    link.textContent = 'Back to Landing Page';
    heroActions.prepend(link);
  }
  if (!document.querySelector('.tool-status-bar')) {
    const statusBar = document.createElement('div');
    statusBar.className = 'tool-status-bar';
    statusBar.textContent = 'AegisOS v1.0 \u2014 Secure Connection Established \uD83D\uDFE2';
    document.body.appendChild(statusBar);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  createLoader();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  const isToolPage = Boolean(document.getElementById('tool-config'));
  document.body.classList.add(isToolPage ? 'tool-page' : 'landing-page');
  initNav();
  initReveal();
  initCounters();
  initInstallPrompt();
  initSignup();
  initComingSoonModal();
  initToolTabs();
  decorateToolPage();
  initBackgroundCanvas(false);
  initBackgroundCanvas(true);
});
