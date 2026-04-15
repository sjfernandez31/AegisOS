const CACHE_NAME = 'aegisos-v2';
const PRECACHE_URLS = [
  'index.html',
  'app.html',
  'shared.css',
  'site.js',
  'tool.js',
  'manifest.json',
  'icon.svg',
  'icon-192.png',
  'icon-512.png',
  'threat-intelligence-analyzer.html',
  'password-strength-checker.html',
  'hash-identifier.html',
  'ip-reputation-lookup.html',
  'phishing-url-scanner.html',
  'cve-search-tool.html',
  'network-port-scanner.html',
  'ssl-certificate-checker.html',
  'email-header-analyzer.html',
  'dark-web-exposure-checker.html',
  'firewall-rule-analyzer.html',
  'vulnerability-scanner.html',
  'router-security-auditor.html',
  'security-policy-generator.html',
  'employee-security-awareness-quiz.html',
  'incident-response-plan-builder.html'
];
self.addEventListener('install', (event) => { event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))); self.skipWaiting(); });
self.addEventListener('activate', (event) => { event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))); self.clients.claim(); });
self.addEventListener('fetch', (event) => { if (event.request.method !== 'GET') return; event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => { if (!response || response.status !== 200 || response.type !== 'basic') return response; const clone = response.clone(); caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)); return response; }).catch(() => caches.match('index.html')))); });

