function escapeHtml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

const TOOL_CATEGORY_MAP = {
  'threat-intelligence-analyzer': 'threat-analysis',
  'ip-reputation-lookup': 'threat-analysis',
  'hash-identifier': 'threat-analysis',
  'phishing-url-scanner': 'threat-analysis',
  'vulnerability-scanner': 'threat-analysis',
  'network-port-scanner': 'network-security',
  'ssl-certificate-checker': 'network-security',
  'firewall-rule-analyzer': 'network-security',
  'router-security-auditor': 'network-security',
  'security-policy-generator': 'business-security',
  'incident-response-plan-builder': 'business-security',
  'employee-security-awareness-quiz': 'business-security',
  'cve-search-tool': 'business-security',
  'password-strength-checker': 'personal-security',
  'dark-web-exposure-checker': 'personal-security',
  'email-header-analyzer': 'personal-security'
};

const TOOL_LOADING_COPY = {
  'threat-intelligence-analyzer': 'Analyzing threat telemetry and correlating tactics...',
  'password-strength-checker': 'Evaluating credential resilience and weakness patterns...',
  'hash-identifier': 'Scanning digest fingerprints and malware-style patterns...',
  'ip-reputation-lookup': 'Reviewing reputation signals and suspicious IP context...',
  'phishing-url-scanner': 'Scanning URL deception signals and redirect risk...',
  'cve-search-tool': 'Reviewing vulnerability intelligence and severity context...',
  'network-port-scanner': 'Inspecting exposed services and network risk posture...',
  'ssl-certificate-checker': 'Reviewing certificate trust, age, and transport posture...',
  'email-header-analyzer': 'Tracing relay paths and spoofing indicators...',
  'dark-web-exposure-checker': 'Reviewing exposure patterns and recovery implications...',
  'firewall-rule-analyzer': 'Inspecting access paths and risky rule behavior...',
  'vulnerability-scanner': 'Assessing common misconfigurations and exposure signals...',
  'router-security-auditor': 'Reviewing home network hardening and device safety...',
  'security-policy-generator': 'Generating a polished security policy document...',
  'employee-security-awareness-quiz': 'Scoring responses and preparing coaching guidance...',
  'incident-response-plan-builder': 'Generating a structured incident response plan...'
};

function localPasswordScore(password) {
  let score = 0;
  const notes = [];
  if (password.length >= 14) score += 3; else if (password.length >= 10) score += 2; else if (password.length >= 8) score += 1; else notes.push('Use at least 12-14 characters.');
  if (/[a-z]/.test(password)) score += 1; else notes.push('Add lowercase letters.');
  if (/[A-Z]/.test(password)) score += 1; else notes.push('Add uppercase letters.');
  if (/\d/.test(password)) score += 1; else notes.push('Add numbers.');
  if (/[^A-Za-z0-9]/.test(password)) score += 1; else notes.push('Add symbols.');
  if (/(.)\1\1/.test(password)) notes.push('Avoid repeated characters or simple patterns.');
  if (/password|qwerty|1234|admin|welcome/i.test(password)) notes.push('Avoid common words and predictable patterns.');
  return { rating: score >= 6 ? 'Strong' : score >= 4 ? 'Moderate' : 'Weak', notes };
}

function setInlineStatus(kind, title, message) {
  const banner = document.getElementById('localAssist');
  if (!banner) return;
  banner.className = `support-banner status-banner status-${kind}`;
  banner.innerHTML = `<strong>${escapeHtml(title)}</strong><div class="helper">${escapeHtml(message)}</div>`;
}

function clearInlineStatus() {
  const banner = document.getElementById('localAssist');
  if (!banner) return;
  banner.className = 'support-banner status-banner hidden';
  banner.innerHTML = '';
}

function isLikelyDomain(value) {
  return /^(?=.{3,253}$)(?!-)[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(value);
}

function isLikelyIpv4(value) {
  return /^(25[0-5]|2[0-4]\d|1?\d?\d)(\.(25[0-5]|2[0-4]\d|1?\d?\d)){3}$/.test(value);
}

function isLikelyUrl(value) {
  try {
    const parsed = new URL(value.startsWith('http') ? value : `https://${value}`);
    return Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

function validateConfigInput(config) {
  const errors = [];
  (config.fields || []).forEach((field) => {
    const element = document.getElementById(field.name);
    const value = element ? element.value.trim() : '';
    if (field.required && !value) {
      errors.push(`${field.label} is required.`);
      return;
    }
    if (!value) return;
    if (field.type === 'password' && value.length < 8) {
      errors.push(`${field.label} should be at least 8 characters.`);
    }
    if (field.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)) {
      errors.push(`${field.label} must be a valid email address.`);
    }
    if (field.name.includes('domain') && !isLikelyDomain(value)) {
      errors.push(`${field.label} should look like a valid domain.`);
    }
    if (field.name.includes('url') && !isLikelyUrl(value)) {
      errors.push(`${field.label} should look like a valid URL.`);
    }
    if (field.name === 'ip' && !isLikelyIpv4(value)) {
      errors.push(`${field.label} should look like a valid IPv4 address.`);
    }
  });
  return errors;
}

function formatResultForExport(result, config) {
  const metrics = Array.isArray(result.structuredData)
    ? result.structuredData.map((item) => `${item.label}: ${item.value}`).join('\n')
    : '';
  return [
    config.title,
    '',
    `Severity: ${result.severity || 'Informational'}`,
    result.headline || '',
    result.summary || '',
    '',
    metrics ? `Metrics\n${metrics}\n` : '',
    `Findings\n${(result.keyFindings || []).map((item) => `- ${item}`).join('\n')}`,
    '',
    `Recommended Actions\n${(result.recommendedActions || []).map((item) => `- ${item}`).join('\n')}`,
    '',
    `Details\n${(result.supportingDetails || []).map((item) => `- ${item}`).join('\n')}`
  ].filter(Boolean).join('\n');
}

function renderQuiz(config) {
  const form = document.getElementById('toolForm');
  form.innerHTML = `<div class="support-banner"><strong>Interactive employee training</strong><div class="helper">Answer each question and AegisOS will score the quiz instantly with coaching notes.</div></div><div id="quizMount"></div><div class="inline-actions stacked-actions"><button class="button analyze-button pulse-button" type="submit">Score Quiz</button><button class="ghost-button" type="button" id="clearBtn">Reset Quiz</button></div>`;
  const quizMount = document.getElementById('quizMount');
  quizMount.innerHTML = config.questions.map((q, i) => `<section class="quiz-question"><h3>${i + 1}. ${escapeHtml(q.question)}</h3><div class="quiz-options">${q.options.map((opt, j) => `<label class="quiz-option"><input type="radio" name="quiz-${i}" value="${j}"><span>${escapeHtml(opt)}</span></label>`).join('')}</div></section>`).join('');
  document.getElementById('clearBtn').addEventListener('click', () => { form.reset(); document.getElementById('resultShell').classList.add('hidden'); });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let correct = 0;
    const findings = [];
    config.questions.forEach((q, i) => {
      const picked = document.querySelector(`input[name="quiz-${i}"]:checked`);
      if (picked && Number(picked.value) === q.answer) correct += 1;
      findings.push(`Question ${i + 1}: ${q.explanation}`);
    });
    renderAnalysisResult({ headline: `${correct}/${config.questions.length} correct`, severity: correct === config.questions.length ? 'Low' : correct >= config.questions.length * 0.7 ? 'Medium' : 'High', summary: `The participant scored ${correct} out of ${config.questions.length}. Use the notes below to reinforce safer day-to-day behavior.`, keyFindings: findings, recommendedActions: ['Review missed concepts in your next awareness session.', 'Repeat the quiz quarterly to build security habits.', 'Pair training with phishing simulations and password manager adoption.'], supportingDetails: ['Quiz topics covered phishing, passwords, MFA, incident reporting, and public Wi-Fi use.'], structuredData: [{ label: 'Quiz Score', value: `${correct}/${config.questions.length}` }, { label: 'Knowledge Rating', value: correct >= config.questions.length * 0.8 ? 'Strong' : correct >= config.questions.length * 0.6 ? 'Developing' : 'Needs Coaching' }, { label: 'Suggested Cadence', value: 'Quarterly refreshers' }] }, config);
  });
}

function buildUserContent(config) {
  const values = {};
  (config.fields || []).forEach((field) => {
    const element = document.getElementById(field.name);
    values[field.label] = element ? element.value.trim() : '';
  });
  return JSON.stringify(values, null, 2);
}

function renderAnalysisResult(result, config) {
  const shell = document.getElementById('resultShell');
  shell.classList.remove('hidden');
  const listHeadings = shell.querySelectorAll('.list-card h3');
  const headingDefaults = [config.findings || 'Key Findings', config.actions || 'Recommended Actions', config.details || 'Details'];
  listHeadings.forEach((heading, index) => {
    if (!heading.textContent.trim()) heading.textContent = headingDefaults[index] || 'Details';
  });
  const severity = String(result.severity || 'Informational');
  const badge = document.getElementById('severityBadge');
  badge.className = `severity-badge severity-${severity.toLowerCase()}`;
  badge.textContent = `Severity: ${severity}`;
  const metrics = document.getElementById('metricGrid');
  const summary = document.getElementById('summaryText');
  const findings = document.getElementById('findingsList');
  const actions = document.getElementById('actionsList');
  const details = document.getElementById('detailsList');
  let rerunButton = document.getElementById('rerunBtn');
  let copyButton = document.getElementById('copyBtn');
  let exportButton = document.getElementById('exportBtn');
  if (!rerunButton) {
    rerunButton = document.createElement('button');
    rerunButton.id = 'rerunBtn';
    rerunButton.type = 'button';
    rerunButton.className = 'ghost-button rerun-button';
    rerunButton.textContent = 'Run Another Analysis';
    rerunButton.addEventListener('click', () => {
      document.getElementById('resultShell').classList.add('hidden');
      document.getElementById('toolForm')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    shell.appendChild(rerunButton);
  }
  if (!copyButton) {
    copyButton = document.createElement('button');
    copyButton.id = 'copyBtn';
    copyButton.type = 'button';
    copyButton.className = 'ghost-button rerun-button';
    copyButton.textContent = 'Copy Results';
    shell.appendChild(copyButton);
  }
  if (!exportButton) {
    exportButton = document.createElement('button');
    exportButton.id = 'exportBtn';
    exportButton.type = 'button';
    exportButton.className = 'ghost-button rerun-button';
    exportButton.textContent = 'Export Results';
    shell.appendChild(exportButton);
  }
  if (config.mode === 'document') {
    const sections = Array.isArray(result.sections) ? result.sections : [];
    summary.textContent = result.summary || 'Document generated.';
    metrics.innerHTML = `<div class="metric-card"><h3>Document</h3><p>${escapeHtml(result.title || config.title)}</p></div><div class="metric-card"><h3>Security Focus</h3><p>${escapeHtml(severity)}</p></div><div class="metric-card"><h3>Sections</h3><p>${sections.length}</p></div>`;
    findings.innerHTML = sections.map((s) => `<li><strong>${escapeHtml(s.heading)}:</strong> ${escapeHtml(s.content)}</li>`).join('');
    actions.innerHTML = (result.recommendedActions || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('');
    details.innerHTML = `<li>${escapeHtml(result.title || config.title)}</li>`;
    if (config.downloadName) {
      const text = [result.title || config.title, '', result.summary || '', '', ...sections.map((s) => `${s.heading}\n${s.content}\n`), 'Recommended Actions', ...((result.recommendedActions || []).map((item) => `- ${item}`))].join('\n');
      const row = document.getElementById('downloadRow');
      const btn = document.getElementById('downloadBtn');
      row.classList.remove('hidden');
      btn.onclick = () => {
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = config.downloadName;
        link.click();
        URL.revokeObjectURL(url);
      };
    }
    return;
  }
  summary.textContent = `${result.headline || config.title}. ${result.summary || ''}`.trim();
  const structured = Array.isArray(result.structuredData) ? result.structuredData.slice(0, 3) : [];
  metrics.innerHTML = structured.map((item) => `<div class="metric-card"><h3>${escapeHtml(item.label)}</h3><p>${escapeHtml(item.value)}</p></div>`).join('');
  findings.innerHTML = (result.keyFindings || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  actions.innerHTML = (result.recommendedActions || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  details.innerHTML = (result.supportingDetails || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  copyButton.onclick = async () => {
    const text = formatResultForExport(result, config);
    await navigator.clipboard.writeText(text);
    copyButton.textContent = 'Copied';
    window.setTimeout(() => { copyButton.textContent = 'Copy Results'; }, 1500);
  };
  exportButton.onclick = () => {
    const text = formatResultForExport(result, config);
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${config.slug}-results.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };
}

async function runAnalysis(event, config) {
  event.preventDefault();
  clearInlineStatus();
  const errors = validateConfigInput(config);
  if (errors.length) {
    setInlineStatus('warning', 'Review your input', errors[0]);
    return;
  }
  const loading = document.getElementById('loadingState');
  const loadingTitle = document.getElementById('loadingTitle');
  const loadingCopy = document.getElementById('loadingCopy');
  if (loadingTitle) loadingTitle.textContent = config.title;
  if (loadingCopy) loadingCopy.textContent = TOOL_LOADING_COPY[config.slug] || 'Scanning and preparing structured guidance...';
  if (event.submitter) event.submitter.disabled = true;
  loading.classList.remove('hidden');
  const systemPrompt = config.mode === 'document'
    ? ['You are AegisOS, a professional enterprise security platform assistant.', 'Create polished professional cybersecurity documentation using clear headings and practical language.', 'Do not claim live scans, live threat feeds, or external lookups unless the user provided that evidence.', 'Return valid JSON only using this schema:', '{', '  "title": "string",', '  "summary": "string",', '  "severity": "Critical|High|Medium|Low|Informational",', '  "sections": [{"heading":"string","content":"string"}],', '  "recommendedActions": ["string"]', '}', config.prompt, config.schemaHint || ''].join('\n')
    : ['You are AegisOS, a professional enterprise security platform assistant.', 'Analyze the user input carefully and provide a concise but polished security assessment.', 'Do not claim live scans, active exploitation, live threat feeds, or real-time reputation lookups unless the user explicitly supplied that evidence.', 'Return valid JSON only using this schema:', '{', '  "headline": "string",', '  "severity": "Critical|High|Medium|Low|Informational",', '  "summary": "string",', '  "keyFindings": ["string"],', '  "recommendedActions": ["string"],', '  "supportingDetails": ["string"],', '  "structuredData": [{"label":"string","value":"string"}]', '}', config.prompt, config.schemaHint || ''].join('\n');
  try {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemPrompt,
        userContent: buildUserContent(config),
        toolType: config.title,
        toolCategory: TOOL_CATEGORY_MAP[config.slug] || 'threat-analysis'
      })
    });
    const rawPayload = await response.text();
    let payload = {};
    if (rawPayload) {
      try {
        payload = JSON.parse(rawPayload);
      } catch {
        throw new Error('AegisOS received an unreadable response from the secure backend.');
      }
    }
    if (!response.ok) throw new Error(payload?.error || 'AegisOS could not complete this analysis right now.');
    const raw = payload?.content;
    if (!raw) throw new Error('No content returned by the model.');
    const cleaned = raw.match(/```(?:json)?\s*([\s\S]*?)```/i)?.[1] || raw;
    let parsedResult;
    try {
      parsedResult = JSON.parse(cleaned);
    } catch {
      throw new Error('AegisOS returned analysis text in an unexpected format. Please retry.');
    }
    renderAnalysisResult(parsedResult, config);
  } catch (error) {
    renderAnalysisResult({ headline: 'AegisOS could not complete this request', severity: 'Informational', summary: error.message || 'An unexpected error occurred.', keyFindings: ['The secure analysis service did not return a usable response.'], recommendedActions: ['Retry in a moment.', 'If the issue continues, verify the Vercel project has the OpenAI environment variable configured server-side.'], supportingDetails: ['Your browser never needs or sees the API key. Requests are routed through the secure AegisOS serverless backend.'], structuredData: [{ label: 'Status', value: 'Request failed' }] }, config);
  } finally {
    loading.classList.add('hidden');
    if (event.submitter) event.submitter.disabled = false;
  }
}

function buildForm(config) {
  const form = document.getElementById('toolForm');
  if (config.mode === 'quiz') { renderQuiz(config); return; }
  const fieldsHtml = (config.fields || []).map((field) => {
    const wrapperClass = field.type === 'textarea' ? 'field-full' : '';
    const required = field.required ? 'required' : '';
    if (field.type === 'textarea') return `<div class="${wrapperClass}"><label for="${field.name}">${field.label}</label><textarea id="${field.name}" name="${field.name}" rows="${field.rows || 8}" placeholder="${escapeHtml(field.placeholder || '')}" ${required}></textarea></div>`;
    if (field.type === 'select') return `<div><label for="${field.name}">${field.label}</label><select id="${field.name}" name="${field.name}" ${required}>${field.options.map((option) => `<option value="${escapeHtml(option)}">${escapeHtml(option)}</option>`).join('')}</select></div>`;
    return `<div><label for="${field.name}">${field.label}</label><input id="${field.name}" name="${field.name}" type="${field.type || 'text'}" placeholder="${escapeHtml(field.placeholder || '')}" ${required}></div>`;
  }).join('');
  form.innerHTML = `<h2>Tool Workspace</h2><p class="helper terminal-helper">Enter your data below and AegisOS will generate a structured result.</p><div class="field-grid">${fieldsHtml}</div><div id="localAssist" class="support-banner status-banner hidden"></div><div class="inline-actions stacked-actions"><button class="button analyze-button pulse-button" type="submit">Run Analysis</button><button class="ghost-button" type="button" id="clearBtn">Clear</button></div><p class="helper terminal-helper">Requests are processed through the secure AegisOS serverless backend.</p>`;
  const passwordField = document.getElementById('password');
  const localAssist = document.getElementById('localAssist');
  if (passwordField && localAssist) {
    const updateLocal = () => {
      const result = localPasswordScore(passwordField.value);
      localAssist.classList.remove('hidden');
      localAssist.innerHTML = `<strong>Instant strength preview: ${result.rating}</strong><div class="helper">${result.notes.length ? result.notes.join(' ') : 'This password already shows strong baseline characteristics.'}</div>`;
    };
    passwordField.addEventListener('input', updateLocal);
  }
  document.getElementById('clearBtn').addEventListener('click', () => {
    form.reset();
    clearInlineStatus();
    document.getElementById('resultShell').classList.add('hidden');
    const row = document.getElementById('downloadRow');
    if (row) row.classList.add('hidden');
  });
  form.addEventListener('submit', (event) => runAnalysis(event, config));
}

document.addEventListener('DOMContentLoaded', () => {
  const configElement = document.getElementById('tool-config');
  if (!configElement) return;
  const config = JSON.parse(configElement.textContent);
  document.querySelector('[data-tool-directory]')?.remove();
  const loading = document.getElementById('loadingState');
  if (loading) {
    loading.innerHTML = `<div class="spinner matrix-spinner"></div><div><strong id="loadingTitle">${escapeHtml(config.title)}</strong><div class="helper" id="loadingCopy">${escapeHtml(TOOL_LOADING_COPY[config.slug] || 'Scanning and preparing structured guidance...')}</div></div>`;
  }
  buildForm(config);
});
