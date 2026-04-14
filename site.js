window.AEGIS_TOOLS = [
  { slug: 'threat-intelligence-analyzer', file: 'threat-intelligence-analyzer.html', title: 'Threat Intelligence Analyzer' },
  { slug: 'password-strength-checker', file: 'password-strength-checker.html', title: 'Password Strength Checker' },
  { slug: 'hash-identifier', file: 'hash-identifier.html', title: 'Hash Identifier' },
  { slug: 'ip-reputation-lookup', file: 'ip-reputation-lookup.html', title: 'IP Reputation Lookup' },
  { slug: 'phishing-url-scanner', file: 'phishing-url-scanner.html', title: 'Phishing URL Scanner' },
  { slug: 'cve-search-tool', file: 'cve-search-tool.html', title: 'CVE Search Tool' },
  { slug: 'network-port-scanner', file: 'network-port-scanner.html', title: 'Network Port Scanner' },
  { slug: 'ssl-certificate-checker', file: 'ssl-certificate-checker.html', title: 'SSL Certificate Checker' },
  { slug: 'email-header-analyzer', file: 'email-header-analyzer.html', title: 'Email Header Analyzer' },
  { slug: 'dark-web-exposure-checker', file: 'dark-web-exposure-checker.html', title: 'Dark Web Exposure Checker' },
  { slug: 'firewall-rule-analyzer', file: 'firewall-rule-analyzer.html', title: 'Firewall Rule Analyzer' },
  { slug: 'vulnerability-scanner', file: 'vulnerability-scanner.html', title: 'Vulnerability Scanner' },
  { slug: 'router-security-auditor', file: 'router-security-auditor.html', title: 'Router Security Auditor' },
  { slug: 'security-policy-generator', file: 'security-policy-generator.html', title: 'Security Policy Generator' },
  { slug: 'employee-security-awareness-quiz', file: 'employee-security-awareness-quiz.html', title: 'Employee Security Awareness Quiz' },
  { slug: 'incident-response-plan-builder', file: 'incident-response-plan-builder.html', title: 'Incident Response Plan Builder' }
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
  requestAnimationFrame(() => {
    window.addEventListener('load', () => {
      setTimeout(() => document.body.classList.add('is-ready'), 250);
    });
  });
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
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
}
function animateNumber(element, endValue) {
  const duration = 1200;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const current = Math.floor(endValue * (0.15 + progress * 0.85));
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
  }, { threshold: 0.35 });
  document.querySelectorAll('[data-count]').forEach((el) => counterObserver.observe(el));
  const threatCounter = document.querySelector('[data-threat-counter]');
  if (threatCounter) {
    let current = Number(threatCounter.dataset.start || '1247');
    threatCounter.textContent = current.toLocaleString();
    setInterval(() => {
      current += Math.floor(Math.random() * 4) + 1;
      threatCounter.textContent = current.toLocaleString();
    }, 2800);
  }
}
function initParticles(matrixMode) {
  const canvas = document.createElement('canvas');
  canvas.className = `canvas-layer ${matrixMode ? 'matrix-layer' : 'particles-layer'}`;
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');
  const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
  resize();
  window.addEventListener('resize', resize);
  if (matrixMode) {
    const chars = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&';
    const fontSize = 16;
    let columns = Math.floor(window.innerWidth / fontSize);
    let drops = Array.from({ length: columns }, () => Math.random() * window.innerHeight / fontSize);
    const draw = () => {
      ctx.fillStyle = 'rgba(3,7,11,0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(103,240,255,0.45)';
      ctx.font = `${fontSize}px Consolas`;
      columns = Math.floor(window.innerWidth / fontSize);
      if (drops.length !== columns) drops = Array.from({ length: columns }, () => Math.random() * window.innerHeight / fontSize);
      for (let i = 0; i < drops.length; i += 1) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 0.75;
      }
      requestAnimationFrame(draw);
    };
    draw();
    return;
  }
  const particles = Array.from({ length: 36 }, () => ({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: Math.random() * 2 + 1, dx: (Math.random() - 0.5) * 0.4, dy: (Math.random() - 0.5) * 0.4 }));
  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((particle) => {
      particle.x += particle.dx;
      particle.y += particle.dy;
      if (particle.x < 0 || particle.x > canvas.width) particle.dx *= -1;
      if (particle.y < 0 || particle.y > canvas.height) particle.dy *= -1;
      ctx.beginPath();
      ctx.fillStyle = 'rgba(125,255,181,0.18)';
      ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  };
  draw();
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
      const response = await fetch('https://formspree.io/f/xqewzypq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ email, source: 'AegisOS landing page' })
      });
      if (!response.ok) throw new Error('Form submission failed.');
      signupStatus.textContent = 'Success. You are on the AegisOS early access list.';
      signupForm.reset();
    } catch {
      signupStatus.textContent = 'Unable to submit right now. Please try again.';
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
  document.body.classList.add('tool-page');
  const heroActions = document.querySelector('.hero-actions');
  if (heroActions && !heroActions.querySelector('[data-back-home]')) {
    const link = document.createElement('a');
    link.href = 'index.html';
    link.className = 'ghost-button';
    link.dataset.backHome = 'true';
    link.textContent = 'Back to Landing Page';
    heroActions.prepend(link);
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
  decorateToolPage();
  initParticles(false);
  if (!isToolPage) initParticles(true);
});
