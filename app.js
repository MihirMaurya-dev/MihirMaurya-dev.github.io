(() => {
  'use strict';

  // 1. Inject Shared Modals (Interactive Resume + Terminal Shell) & Toast
  function injectSharedUI() {
    if (!document.getElementById('resume-modal')) {
      const resumeWrapper = document.createElement('div');
      resumeWrapper.innerHTML = `
  <div class="modal-overlay" id="resume-modal" aria-hidden="true">
    <div class="resume-window" role="dialog" aria-modal="true" aria-label="Interactive Resume">
      <div class="arch-topbar">
        <div class="arch-title-group">
          <div class="window-dots">
            <span class="dot dot-red" id="close-resume-dot" title="Close"></span>
            <span class="dot dot-yellow"></span>
            <span class="dot dot-green"></span>
          </div>
          <span class="arch-title">Resume — Mihir Maurya</span>
        </div>
        <div class="arch-controls" role="tablist" aria-label="Resume Views">
          <button type="button" class="arch-tab-btn active" id="resume-tab-brief" role="tab" aria-selected="true" title="Quick Overview &amp; Skill Matcher">
            <i class="fa-solid fa-layer-group"></i> Overview
          </button>
          <button type="button" class="arch-tab-btn" id="resume-tab-ats" role="tab" aria-selected="false" title="Interactive Resume &amp; Keyword Highlighter">
            <i class="fa-solid fa-bolt"></i> Full Resume
          </button>
          <button type="button" class="arch-tab-btn" id="resume-tab-pdf" role="tab" aria-selected="false" title="View Embedded Original PDF">
            <i class="fa-regular fa-file-pdf"></i> Original PDF
          </button>
          <button type="button" class="arch-tab-btn" id="zoom-out-btn" title="Decrease Resume Font Size">A-</button>
          <button type="button" class="arch-tab-btn" id="zoom-in-btn" title="Increase Resume Font Size">A+</button>
          <button type="button" class="arch-sim-btn" id="copy-hr-summary-btn" title="Copy Formatted Profile Summary">
            <i class="fa-regular fa-clipboard"></i> Copy Summary
          </button>
          <button type="button" class="arch-tab-btn" id="print-resume-btn" title="Print Clean Resume">
            <i class="fa-solid fa-print"></i>
          </button>
          <a href="Mihir_Maurya_Resume.pdf" download="Mihir_Maurya_Resume.pdf" class="arch-tab-btn" style="color: var(--ink);" title="Download PDF File">
            <i class="fa-solid fa-download"></i> PDF
          </a>
          <button type="button" class="terminal-close" id="close-resume-btn">ESC</button>
        </div>
      </div>

      <div class="hr-quick-strip">
        <div class="hr-quick-items">
          <button type="button" class="hr-meta-pill" data-copy="+91-9415909254" title="Click to copy phone number">
            <i class="fa-solid fa-phone" style="color: var(--success);"></i> +91-9415909254
          </button>
          <button type="button" class="hr-meta-pill" data-copy="chhotuverma2238@gmail.com" title="Click to copy email">
            <i class="fa-regular fa-envelope" style="color: var(--accent);"></i> chhotuverma2238@gmail.com
          </button>
          <button type="button" class="hr-meta-pill" data-copy="https://linkedin.com/in/mihirmauryaa1" title="Click to copy LinkedIn URL">
            <i class="fa-brands fa-linkedin" style="color: var(--accent);"></i> LinkedIn
          </button>
          <span class="hr-meta-pill" style="cursor: default;">
            <i class="fa-solid fa-location-dot" style="color: var(--warn);"></i> Prayagraj · Open to Relocate / Remote
          </span>
        </div>
        <div class="hr-search-wrap">
          <div class="hr-search-box">
            <i class="fa-solid fa-magnifying-glass" style="font-size: 11px; color: var(--ink-muted);"></i>
            <input type="text" id="hr-keyword-input" class="hr-search-input" placeholder="Search skills (e.g., Terraform, OIDC)..." aria-label="Highlight keywords in resume">
            <span class="match-badge" id="hr-match-count">0/0</span>
          </div>
          <button type="button" class="hr-nav-btn" id="hr-prev-match" title="Previous match" aria-label="Previous keyword match">
            <i class="fa-solid fa-chevron-up"></i>
          </button>
          <button type="button" class="hr-nav-btn" id="hr-next-match" title="Next match" aria-label="Next keyword match">
            <i class="fa-solid fa-chevron-down"></i>
          </button>
        </div>
      </div>

      <div class="hr-chips-bar">
        <span style="font-size: 11px; color: var(--ink-muted); font-family: var(--font-mono);">Quick-Scan:</span>
        <button type="button" class="hr-chip" data-kw="Terraform">Terraform</button>
        <button type="button" class="hr-chip" data-kw="Key Vault">Key Vault</button>
        <button type="button" class="hr-chip" data-kw="OIDC">OIDC</button>
        <button type="button" class="hr-chip" data-kw="Azure DevOps">Azure DevOps</button>
        <button type="button" class="hr-chip" data-kw="Self-Hosted">Self-Hosted Agents</button>
        <button type="button" class="hr-chip" data-kw="Hub-Spoke">Hub-Spoke</button>
        <button type="button" class="hr-chip" data-kw="tfsec, Checkov">tfsec / Checkov</button>
        <button type="button" class="hr-chip" data-kw="Docker, Kubernetes">Docker / K8s</button>
        <button type="button" class="hr-chip" data-kw="" id="clear-hr-kw">Clear</button>
      </div>

      <div class="arch-body">
        <div class="hr-brief-panel" id="resume-brief-panel">
          <div class="hr-snapshot-grid">
            <div class="hr-snap-card">
              <span class="hr-snap-label">Availability &amp; Target Roles</span>
              <span class="hr-snap-value">Immediate · Open to Full-Time &amp; Intern</span>
              <span class="hr-snap-sub">Cloud &amp; DevOps, Platform/SRE, Azure IaC</span>
            </div>
            <div class="hr-snap-card">
              <span class="hr-snap-label">Current Experience</span>
              <span class="hr-snap-value">DevOps Insiders (Jan 2026 – Present)</span>
              <span class="hr-snap-sub">Cloud &amp; DevOps Engineer Intern</span>
            </div>
            <div class="hr-snap-card">
              <span class="hr-snap-label">Academic Track</span>
              <span class="hr-snap-value">M.Sc. Computer Science (2026 – 2028)</span>
              <span class="hr-snap-sub">Univ. of Allahabad · B.Sc. Math &amp; CA (2023–26)</span>
            </div>
          </div>

          <div class="hr-scorecard-grid">
            <div class="hr-score-tile">
              <span class="hr-score-num">&lt; 15 min</span>
              <span class="hr-score-title">Modular IaC Speed</span>
              <span class="hr-score-desc">Cut manual Hub-Spoke provisioning from days via reusable Terraform modules.</span>
            </div>
            <div class="hr-score-tile">
              <span class="hr-score-num">0 Secrets</span>
              <span class="hr-score-title">100% Secretless</span>
              <span class="hr-score-desc">Entra ID OIDC Federation &amp; Private Link Key Vault RBAC via IMDS.</span>
            </div>
            <div class="hr-score-tile">
              <span class="hr-score-num">100%</span>
              <span class="hr-score-title">Pre-Merge Policy Gate</span>
              <span class="hr-score-desc">Gitleaks, TruffleHog, tfsec &amp; Checkov SARIF/JUnit checks before deploy.</span>
            </div>
            <div class="hr-score-tile">
              <span class="hr-score-num">5 Systems</span>
              <span class="hr-score-title">Public Proof</span>
              <span class="hr-score-desc">Dual CI/CD, Hub-Spoke, Agentic SRE, Azure CAF &amp; FlexZone live API.</span>
            </div>
          </div>

          <div class="hr-jd-box">
            <div class="hr-jd-header">
              <div class="hr-jd-title">
                <i class="fa-solid fa-crosshairs" style="color: var(--accent);"></i>
                <span>Role &amp; Skill Matcher</span>
              </div>
              <div class="hr-jd-presets">
                <span style="font-size: 11px; color: var(--ink-muted); font-family: var(--font-mono); align-self: center;">Presets:</span>
                <button type="button" class="hr-chip jd-preset-btn" data-preset="devops">Cloud &amp; DevOps</button>
                <button type="button" class="hr-chip jd-preset-btn" data-preset="devsecops">DevSecOps / IaC</button>
                <button type="button" class="hr-chip jd-preset-btn" data-preset="sre">Platform / SRE</button>
                <button type="button" class="hr-chip" id="jd-clear-btn">Clear</button>
              </div>
            </div>
            <textarea id="jd-input" class="hr-jd-textarea" placeholder="Paste any role description or required tech stack here (e.g., Azure, Terraform, OIDC, GitHub Actions, Azure DevOps, Key Vault, tfsec, Checkov, Linux, Python) to check matching skills..." aria-label="Paste role requirements to match skills"></textarea>
            <div class="hr-jd-results" id="jd-results">
              <div class="hr-jd-meter-row">
                <span id="jd-score-text" style="color: var(--ink-muted);">Select a preset or paste requirements above to check skill coverage.</span>
                <span id="jd-hint-text" style="color: var(--accent);">Click any green match pill to highlight it in Full Resume →</span>
              </div>
              <div class="hr-jd-bar-track">
                <div class="hr-jd-bar-fill" id="jd-bar-fill"></div>
              </div>
              <div class="hr-jd-pills" id="jd-matched-pills"></div>
              <div class="hr-jd-pills" id="jd-missing-pills"></div>
            </div>
          </div>

          <div class="hr-action-footer">
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <a href="mailto:chhotuverma2238@gmail.com?subject=Cloud%20%26%20DevOps%20Opportunity%20%E2%80%94%20Mihir%20Maurya" class="btn btn-primary" style="padding: 8px 14px; font-size: 12.5px;">
                <i class="fa-regular fa-paper-plane"></i> Send Email
              </a>
              <button type="button" class="btn btn-secondary" id="brief-copy-note-btn" style="padding: 8px 14px; font-size: 12.5px;">
                <i class="fa-regular fa-clipboard"></i> Copy Summary
              </button>
            </div>
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <button type="button" class="btn btn-secondary" id="brief-goto-ats" style="padding: 8px 14px; font-size: 12.5px;">
                <i class="fa-solid fa-bolt"></i> View Full Resume →
              </button>
              <button type="button" class="btn btn-secondary" id="brief-goto-pdf" style="padding: 8px 14px; font-size: 12.5px;">
                <i class="fa-regular fa-file-pdf"></i> Original PDF
              </button>
            </div>
          </div>
        </div>

        <div class="resume-doc-container hidden" id="resume-ats-content">
          <div class="resume-doc-header">
            <div>
              <div class="resume-doc-name">MIHIR MAURYA</div>
              <div class="resume-doc-role">Cloud &amp; DevOps Engineer · Azure Infrastructure, IaC &amp; DevSecOps</div>
            </div>
            <div class="resume-doc-contact">
              <div>Prayagraj, India · +91-9415909254</div>
              <div>chhotuverma2238@gmail.com</div>
              <div>linkedin.com/in/mihirmauryaa1 · github.com/MihirMaurya-dev</div>
            </div>
          </div>

          <div class="resume-sec-title">Professional Summary</div>
          <p style="color: var(--ink-muted); font-size: 13px;">
            Fresher Cloud &amp; DevOps Engineer pursuing an M.Sc in Computer Science at the University of Allahabad, following a B.Sc in Mathematics and Computer Applications. Hands-on experience architecting Azure Hub-Spoke network infrastructure using modular Terraform, implementing Zero-Secret Azure Key Vault architectures, enforcing IaC security through tfsec, Checkov, Gitleaks, and TruffleHog, and building secretless CI/CD pipelines across GitHub Actions (OIDC) and Azure DevOps (YAML Pipelines &amp; Self-Hosted Build Agents). Comfortable across Linux, Git, and scripting in Python, Bash, and PowerShell, with a growing foundation in Docker, Kubernetes, Prometheus, and Grafana.
          </p>

          <div class="resume-sec-title">Technical Skills</div>
          <div class="resume-skills-grid">
            <strong>Cloud &amp; Infrastructure:</strong>
            <span style="color: var(--ink-muted);">Microsoft Azure, Terraform (Modular IaC, <code>for_each</code>, Remote State Locking), Azure Key Vault (Private Endpoints, RBAC, Soft Delete/Purge Protection), Azure Application Gateway (WAF), Azure Bastion, Azure VNet/NSG, Azure VM, NAT Gateway, Docker (basics), Kubernetes (basics), Prometheus, Grafana</span>
            <strong>CI/CD &amp; Runner Eng:</strong>
            <span style="color: var(--ink-muted);">GitHub Actions (OIDC Workload Identity Federation), Azure DevOps (Multi-Stage YAML Pipelines, Service Connections), Self-Hosted Windows/Linux Agent Pools (JIT PowerShell Bootstrapping, Agentless <code>pool: server</code> Gates), Dynamic Monorepo Matrix</span>
            <strong>Security &amp; FinOps:</strong>
            <span style="color: var(--ink-muted);">tfsec, Checkov (SARIF &amp; JUnit Dashboards), Gitleaks, TruffleHog, TFLint, Terratest, Microsoft Entra ID (RBAC &amp; Managed Identities), Infracost &amp; Azure Retail Prices API, Cloudflare (CDN/DNS)</span>
            <strong>AI, OS &amp; Scripting:</strong>
            <span style="color: var(--ink-muted);">Model Context Protocol (MCP), LangGraph SRE Agents, Linux (Ubuntu), Bash, PowerShell, Python, C++, PHP 8.x, MySQL, REST APIs, Git &amp; GitHub</span>
          </div>

          <div class="resume-sec-title">Experience</div>
          <div class="resume-job-header">
            <span>Cloud &amp; DevOps Engineer Intern — DevOps Insiders</span>
            <span style="font-family: var(--font-mono); font-size: 11.5px; color: var(--ink-muted);">Jan 2026 – Present</span>
          </div>
          <ul class="resume-bullets">
            <li><strong>Modular Hub-Spoke IaC:</strong> Deployed modular Terraform IaC with custom, reusable modules (<code>network</code>, <code>vpn</code>, <code>key_vault</code>) across a Hub-Spoke VNet topology, using <code>for_each</code> maps of objects to dynamically provision subnets and bi-directional peerings, reducing manual provisioning time from days to <strong>under 15 minutes</strong>.</li>
            <li><strong>Zero-Secret Key Vault Architecture:</strong> Engineered dynamic secret injection in Terraform utilizing <code>random_password</code>, <code>azurerm_key_vault_secret</code>, and System-Assigned Managed Identities (IMDS) over Private Endpoints (<code>privatelink.vaultcore.azure.net</code>) with Entra ID RBAC and Purge Protection—eliminating 100% of plaintext credentials from source control.</li>
            <li><strong>Secretless OIDC &amp; Dual CI/CD Pipelines:</strong> Built secretless CI/CD pipelines in GitHub Actions using Workload Identity Federation (OIDC) and migrated local PowerShell automation to multi-stage Azure DevOps YAML pipelines with locked <code>terraform plan -out</code> binary artifacts and live FinOps cost estimation.</li>
            <li><strong>Self-Hosted Build Agent Engineering:</strong> Stood up and maintained private Windows/Linux self-hosted build agent pools (<code>Velociraptor-Agent</code>, <code>T-Rex-Agent</code>); authored JIT PowerShell bootstrapping scripts for security binaries and engineered agentless manual validation gates (<code>pool: server</code>) to prevent idle runner thread locks.</li>
            <li><strong>Pre-Merge DevSecOps Governance:</strong> Embedded <code>tfsec</code>, <code>Checkov</code>, <code>Gitleaks</code>, and <code>TruffleHog</code> into pre-merge CI gates with SARIF and JUnit XML reporting—blocking 100% of misconfigurations before deployment.</li>
            <li><strong>High-Availability Load Balancing &amp; State Isolation:</strong> Load-balanced a dynamic web application across 3 Azure VMs using Azure Application Gateway behind a Cloudflare-managed subdomain with scoped NSGs; restructured Terraform into isolated <code>hub</code>/<code>spoke-dev</code>/<code>spoke-prod</code> remote state files for parallel execution without state-lock conflicts.</li>
          </ul>

          <div class="resume-sec-title">Featured Engineering Projects</div>
          <div class="resume-job-header">
            <span>Enterprise DevOps &amp; Dual CI/CD Ecosystem (master-devsecops-pipeline)</span>
            <span style="font-family: var(--font-mono); font-size: 11.5px; color: var(--ink-muted);">2026</span>
          </div>
          <ul class="resume-bullets">
            <li>Built 4-stage CI/CD pipelines across GitHub Actions (OIDC) &amp; Azure DevOps YAML with monorepo changed-files matrix, self-hosted JIT binary bootstrapping, <code>pool: server</code> approval gates, SARIF/JUnit dashboards, and Azure Retail Prices API FinOps deltas.</li>
          </ul>

          <div class="resume-job-header">
            <span>Azure Hub-Spoke, Key Vault &amp; CAF Modular IaC (azure-hub-spoke-architecture / azure-caf-modular-iac)</span>
            <span style="font-family: var(--font-mono); font-size: 11.5px; color: var(--ink-muted);">2026</span>
          </div>
          <ul class="resume-bullets">
            <li>Architected reusable Azure CAF &amp; Hub-Spoke modules featuring zero-public-IP Azure Bastion TLS jumpboxes, NAT Gateway egress, bi-directional VNet peering, and Private Link Key Vault retrieval via Managed Identity.</li>
          </ul>

          <div class="resume-job-header">
            <span>Agentic AI for DevOps &amp; SRE (agentic-ai-devops)</span>
            <span style="font-family: var(--font-mono); font-size: 11.5px; color: var(--ink-muted);">2026</span>
          </div>
          <ul class="resume-bullets">
            <li>Built autonomous SRE alert triage using Model Context Protocol (MCP) read-only tool servers and LangGraph cyclical agents to draft policy-gated remediation Pull Requests.</li>
          </ul>

          <div class="resume-job-header">
            <span>FlexZone — Fitness Tracking API on Azure (b18g119.online)</span>
            <span style="font-family: var(--font-mono); font-size: 11.5px; color: var(--ink-muted);">Mar 2024 – Present</span>
          </div>
          <ul class="resume-bullets">
            <li>Developed a RESTful API in <strong>PHP 8.x</strong> with a relational <strong>MySQL</strong> schema, serving requests in <strong>under 200ms</strong>.</li>
            <li>Provisioned and secured the <strong>Azure VM</strong> hosting environment via <strong>Terraform</strong>, configuring NSGs to restrict unauthorized ports, and hardened edge delivery via <strong>Cloudflare CDN</strong> (~<strong>30%</strong> faster).</li>
          </ul>

          <div class="resume-sec-title">Education</div>
          <div class="resume-job-header">
            <span>M.Sc, Computer Science — University of Allahabad</span>
            <span style="font-family: var(--font-mono); font-size: 11.5px; color: var(--ink-muted);">2026 – 2028 (In Progress)</span>
          </div>
          <div class="resume-job-header">
            <span>B.Sc, Mathematics &amp; Computer Applications — Ewing Christian College, Allahabad</span>
            <span style="font-family: var(--font-mono); font-size: 11.5px; color: var(--ink-muted);">2023 – 2026</span>
          </div>
        </div>

        <div class="pdf-iframe-container" id="resume-pdf-container">
          <div class="pdf-fallback-bar">
            <span><i class="fa-regular fa-file-pdf" style="color: var(--accent);"></i> Viewing <strong>Mihir_Maurya_Resume.pdf</strong></span>
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <a href="Mihir_Maurya_Resume.pdf" target="_blank" rel="noopener noreferrer" class="arch-tab-btn" style="color: var(--ink);">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> Open PDF in New Tab
              </a>
              <a href="Mihir_Maurya_Resume.pdf" download="Mihir_Maurya_Resume.pdf" class="arch-sim-btn">
                <i class="fa-solid fa-download"></i> Download PDF
              </a>
            </div>
          </div>
          <div class="pdf-frame-wrap">
            <iframe data-src="Mihir_Maurya_Resume.pdf" width="100%" height="100%" style="border: none;" title="Mihir Maurya Resume PDF"></iframe>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="modal-overlay" id="terminal-modal" aria-hidden="true">
    <div class="terminal-window" role="dialog" aria-modal="true" aria-label="Interactive DevOps Terminal">
      <div class="terminal-topbar">
        <div class="window-dots">
          <span class="dot dot-red" id="close-terminal-dot" title="Close"></span>
          <span class="dot dot-yellow"></span>
          <span class="dot dot-green"></span>
        </div>
        <span class="terminal-title">mihir@azure-cloud: ~/portfolio (main) · Tab to autocomplete</span>
        <button type="button" class="terminal-close" id="close-terminal-btn">ESC</button>
      </div>
      <div class="terminal-chips">
        <span class="chip-label">Quick run:</span>
        <button type="button" class="cmd-chip" data-cmd="terraform plan">terraform plan</button>
        <button type="button" class="cmd-chip" data-cmd="keyvault --status">keyvault --status</button>
        <button type="button" class="cmd-chip" data-cmd="agents --status">agents --status</button>
        <button type="button" class="cmd-chip" data-cmd="security --audit">security --audit</button>
        <button type="button" class="cmd-chip" data-cmd="agentic">agentic</button>
        <button type="button" class="cmd-chip" data-cmd="resume">resume</button>
        <button type="button" class="cmd-chip" data-cmd="arch">arch</button>
        <button type="button" class="cmd-chip" data-cmd="net">net</button>
        <button type="button" class="cmd-chip" data-cmd="exp">exp</button>
        <button type="button" class="cmd-chip" data-cmd="clear">clear</button>
      </div>
      <div class="terminal-body" id="terminal-output">
        <div class="term-line term-muted">Welcome to MihirOS v3.0 (Cloud &amp; DevOps Shell). Type <span class="term-info">help</span>, press <span class="term-info">Tab</span> to complete, or click a chip above.</div>
      </div>
      <form class="terminal-input-row" id="terminal-form">
        <span class="term-prompt">mihir@devops</span>:<span class="term-path">~</span>$
        <input type="text" class="terminal-input" id="terminal-input" placeholder="Type a command (e.g., keyvault --status, agentic, resume)..." autocomplete="off" spellcheck="false" aria-label="Terminal command input">
      </form>
    </div>
  </div>

  <div class="toast" id="toast" role="status" aria-live="polite">
    <i class="fa-solid fa-circle-check" style="color: var(--success);"></i>
    <span id="toast-msg">Copied to clipboard!</span>
  </div>`;
      while (resumeWrapper.firstElementChild) {
        document.body.appendChild(resumeWrapper.firstElementChild);
      }
    }
  }

  injectSharedUI();

  // 2. Hover Spotlight Effect
  document.querySelectorAll('.card, .frame').forEach(el => {
    el.addEventListener('mousemove', e => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });

  // 3. Toast Notification Helper
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  let toastTimeout;

  function showToast(message) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  // 4. One-Click Copy Email & Quick-Contact Pills
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = copyEmailBtn.getAttribute('data-email');
      if (!email) return;
      navigator.clipboard.writeText(email).then(() => {
        showToast(`Copied ${email} to clipboard!`);
      });
    });
  }

  document.querySelectorAll('.hr-meta-pill[data-copy]').forEach(pill => {
    pill.addEventListener('click', () => {
      const val = pill.getAttribute('data-copy');
      if (!val) return;
      navigator.clipboard.writeText(val).then(() => {
        showToast(`Copied ${val} to clipboard!`);
      });
    });
  });

  // 5. Mechanical Keyboard Sound Logic + Mute Toggle
  let audioCtx;
  let soundEnabled = localStorage.getItem('sound') !== 'muted';
  const soundToggleBtn = document.getElementById('sound-toggle');
  const soundIcon = document.getElementById('sound-icon');

  function updateSoundIcon() {
    if (!soundIcon) return;
    soundIcon.className = soundEnabled ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
  }
  updateSoundIcon();

  function playClickSound(freq = 3800) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const bufferSize = audioCtx.sampleRate * 0.014;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = freq + (Math.random() * 400 - 200);

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.22, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.014);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      noise.start();
    } catch (_) {
      // Ignore audio autoplay errors if blocked by browser policy
    }
  }

  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      localStorage.setItem('sound', soundEnabled ? 'enabled' : 'muted');
      updateSoundIcon();
      if (soundEnabled) playClickSound(4200);
      showToast(soundEnabled ? 'Mechanical key sounds enabled' : 'Audio muted');
    });
  }

  document.querySelectorAll('a, button, .marquee-tag, .cmd-chip, .arch-node, .hr-chip').forEach(el => {
    el.addEventListener('mousedown', () => playClickSound());
  });

  // 6. Theme Toggle with View Transitions API
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const htmlElement = document.documentElement;

  function syncThemeIcon() {
    if (!themeIcon) return;
    if (htmlElement.classList.contains('light')) {
      themeIcon.classList.remove('fa-sun');
      themeIcon.classList.add('fa-moon');
    } else {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
    }
  }

  if (localStorage.getItem('theme') === 'light') {
    htmlElement.classList.add('light');
  }
  syncThemeIcon();

  function toggleTheme() {
    if (htmlElement.classList.contains('light')) {
      htmlElement.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    } else {
      htmlElement.classList.add('light');
      localStorage.setItem('theme', 'light');
    }
    syncThemeIcon();
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        toggleTheme();
        return;
      }
      const rect = themeToggleBtn.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const endRadius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

      const transition = document.startViewTransition(() => toggleTheme());
      transition.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`] },
          { duration: 520, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
        );
      });
    });
  }

  // 7. Live IST Clock in Telemetry Footer
  const clockEl = document.getElementById('live-clock');
  function updateClock() {
    if (!clockEl) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    clockEl.textContent = `IST ${timeStr} (UTC+5:30)`;
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 8. Skill Filter (Inline on subpages; redirects to projects.html?skill=... on landing page)
  let activeSkill = null;
  const skillTags = document.querySelectorAll('.marquee-tag');
  const filterableItems = document.querySelectorAll('[data-tags]');
  const clearFilterBtn = document.getElementById('clear-filter');
  const filterMatchPill = document.getElementById('filter-match-pill');

  function applySkillFilter(skill, syncUrl = true) {
    activeSkill = (skill && activeSkill === skill) ? null : (skill || null);

    skillTags.forEach(t => {
      t.classList.toggle('active', t.getAttribute('data-skill') === activeSkill);
    });

    let matchCount = 0;
    filterableItems.forEach(item => {
      if (!activeSkill) {
        item.classList.remove('highlighted', 'dimmed');
        return;
      }
      const tags = (item.getAttribute('data-tags') || '').split(',').map(s => s.trim());
      if (tags.includes(activeSkill)) {
        item.classList.add('highlighted');
        item.classList.remove('dimmed');
        matchCount++;
      } else {
        item.classList.remove('highlighted');
        item.classList.add('dimmed');
      }
    });

    if (clearFilterBtn) {
      clearFilterBtn.classList.toggle('visible', Boolean(activeSkill));
    }
    if (filterMatchPill) {
      if (activeSkill) {
        filterMatchPill.textContent = `${activeSkill} · ${matchCount} match${matchCount === 1 ? '' : 'es'}`;
        filterMatchPill.classList.add('visible');
      } else {
        filterMatchPill.classList.remove('visible');
      }
    }

    if (syncUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      if (activeSkill) {
        url.searchParams.set('skill', activeSkill);
      } else {
        url.searchParams.delete('skill');
      }
      window.history.replaceState(null, '', url.toString());
    }
  }

  skillTags.forEach(tag => {
    tag.addEventListener('click', () => {
      const skill = tag.getAttribute('data-skill');
      if (!skill) return;
      if (filterableItems.length === 0) {
        window.location.href = `projects.html?skill=${encodeURIComponent(skill)}`;
        return;
      }
      applySkillFilter(skill, true);
    });
  });

  if (clearFilterBtn) {
    clearFilterBtn.addEventListener('click', () => applySkillFilter(null, true));
  }

  if (filterableItems.length > 0) {
    const initialSkill = new URLSearchParams(window.location.search).get('skill');
    if (initialSkill) {
      applySkillFilter(initialSkill, false);
    }
  }

  // 9. Interactive Resume Modal Logic
  const resumeModal = document.getElementById('resume-modal');
  const openResumeBtns = document.querySelectorAll('#open-resume-btn, [data-open-resume]');
  const expOpenResumeBtn = document.getElementById('exp-open-resume');
  const closeResumeBtn = document.getElementById('close-resume-btn');
  const closeResumeDot = document.getElementById('close-resume-dot');
  const resumeTabBrief = document.getElementById('resume-tab-brief');
  const resumeTabAts = document.getElementById('resume-tab-ats');
  const resumeTabPdf = document.getElementById('resume-tab-pdf');
  const resumeBriefPanel = document.getElementById('resume-brief-panel');
  const resumeAtsContent = document.getElementById('resume-ats-content');
  const resumePdfContainer = document.getElementById('resume-pdf-container');
  const zoomInBtn = document.getElementById('zoom-in-btn');
  const zoomOutBtn = document.getElementById('zoom-out-btn');
  const printResumeBtn = document.getElementById('print-resume-btn');
  const copyHrSummaryBtn = document.getElementById('copy-hr-summary-btn');
  const briefCopyNoteBtn = document.getElementById('brief-copy-note-btn');
  const briefGotoAts = document.getElementById('brief-goto-ats');
  const briefGotoPdf = document.getElementById('brief-goto-pdf');
  const hrKeywordInput = document.getElementById('hr-keyword-input');
  const hrMatchCount = document.getElementById('hr-match-count');
  const hrPrevMatchBtn = document.getElementById('hr-prev-match');
  const hrNextMatchBtn = document.getElementById('hr-next-match');
  const hrChips = document.querySelectorAll('.hr-chip[data-kw]');

  const jdInput = document.getElementById('jd-input');
  const jdScoreText = document.getElementById('jd-score-text');
  const jdBarFill = document.getElementById('jd-bar-fill');
  const jdMatchedPills = document.getElementById('jd-matched-pills');
  const jdMissingPills = document.getElementById('jd-missing-pills');
  const jdClearBtn = document.getElementById('jd-clear-btn');

  let resumeZoom = 13.5;
  let currentResumeTab = 'brief';
  let lastFocusedBeforeModal = null;
  let matchMarks = [];
  let activeMatchIdx = -1;
  const originalAtsHtml = resumeAtsContent ? resumeAtsContent.innerHTML : '';

  function switchResumeTab(tabKey) {
    currentResumeTab = tabKey;
    const tabMap = { brief: resumeTabBrief, ats: resumeTabAts, pdf: resumeTabPdf };
    Object.entries(tabMap).forEach(([k, btn]) => {
      if (!btn) return;
      const active = k === tabKey;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (resumeBriefPanel) resumeBriefPanel.classList.toggle('hidden', tabKey !== 'brief');
    if (resumeAtsContent) resumeAtsContent.classList.toggle('hidden', tabKey !== 'ats');
    if (resumePdfContainer) {
      resumePdfContainer.classList.toggle('active', tabKey === 'pdf');
      if (tabKey === 'pdf') {
        const pdfFrame = resumePdfContainer.querySelector('iframe[data-src]');
        if (pdfFrame && !pdfFrame.getAttribute('src')) {
          pdfFrame.setAttribute('src', pdfFrame.getAttribute('data-src'));
        }
      }
    }
  }

  function openResumeModal(initialTab = 'brief') {
    if (!resumeModal) return;
    lastFocusedBeforeModal = document.activeElement;
    switchResumeTab(initialTab);
    resumeModal.classList.add('open');
    resumeModal.setAttribute('aria-hidden', 'false');
    if (hrKeywordInput && initialTab === 'ats') setTimeout(() => hrKeywordInput.focus(), 50);
  }

  function closeResumeModal() {
    if (!resumeModal) return;
    resumeModal.classList.remove('open');
    resumeModal.setAttribute('aria-hidden', 'true');
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
    }
  }

  openResumeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-open-resume') || 'brief';
      openResumeModal(tab);
    });
  });
  if (expOpenResumeBtn) expOpenResumeBtn.addEventListener('click', () => openResumeModal('ats'));
  if (closeResumeBtn) closeResumeBtn.addEventListener('click', closeResumeModal);
  if (closeResumeDot) closeResumeDot.addEventListener('click', closeResumeModal);

  if (resumeModal) {
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) closeResumeModal();
    });
  }

  if (resumeTabBrief) resumeTabBrief.addEventListener('click', () => switchResumeTab('brief'));
  if (resumeTabAts) resumeTabAts.addEventListener('click', () => switchResumeTab('ats'));
  if (resumeTabPdf) resumeTabPdf.addEventListener('click', () => switchResumeTab('pdf'));
  if (briefGotoAts) briefGotoAts.addEventListener('click', () => switchResumeTab('ats'));
  if (briefGotoPdf) briefGotoPdf.addEventListener('click', () => switchResumeTab('pdf'));

  if (zoomInBtn && resumeAtsContent) {
    zoomInBtn.addEventListener('click', () => {
      switchResumeTab('ats');
      resumeZoom = Math.min(17, resumeZoom + 1);
      resumeAtsContent.style.fontSize = `${resumeZoom}px`;
    });
  }

  if (zoomOutBtn && resumeAtsContent) {
    zoomOutBtn.addEventListener('click', () => {
      switchResumeTab('ats');
      resumeZoom = Math.max(11, resumeZoom - 1);
      resumeAtsContent.style.fontSize = `${resumeZoom}px`;
    });
  }

  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', () => {
      if (currentResumeTab === 'pdf') {
        const pdfWindow = window.open('Mihir_Maurya_Resume.pdf', '_blank');
        if (pdfWindow) pdfWindow.focus();
        return;
      }
      switchResumeTab('ats');
      setTimeout(() => window.print(), 60);
    });
  }

  function copySummaryNote() {
    const summaryText = [
      'PROFILE SUMMARY — MIHIR MAURYA',
      '• Focus: Cloud & DevOps Engineer / Platform & SRE / Azure IaC',
      '• Availability: Immediate (Full-Time / Intern) | Open to Relocate / Remote',
      '• Location: Prayagraj, India | Phone: +91-9415909254 | Email: chhotuverma2238@gmail.com',
      '• Education: M.Sc. Computer Science, University of Allahabad (2026–2028) | B.Sc. Math & CA (2023–2026)',
      '• Core Stack: Microsoft Azure, Modular Terraform (for_each), Azure Key Vault (Secret Zero / Private Link / RBAC), GitHub Actions (OIDC), Azure DevOps (YAML Pipelines & Self-Hosted Agents), tfsec, Checkov, Gitleaks, TruffleHog, Docker/K8s (basics), MCP & LangGraph, Linux, Python, Bash, PowerShell.',
      '• Key Highlights:',
      '  1. Cut Azure Hub-Spoke provisioning time from days to <15 mins via reusable Terraform modules & isolated state files.',
      '  2. Built 100% secretless CI/CD pipelines using Entra ID OIDC Federation & Managed Identities over Private Endpoints.',
      '  3. Configured self-hosted Windows/Linux build agent pools (Velociraptor / T-Rex) with JIT bootstrapping & pool: server gates.',
      '• Portfolio: https://mihirmaurya-dev.github.io/'
    ].join('\n');

    navigator.clipboard.writeText(summaryText).then(() => {
      showToast('Copied profile summary to clipboard!');
    });
  }

  if (copyHrSummaryBtn) copyHrSummaryBtn.addEventListener('click', copySummaryNote);
  if (briefCopyNoteBtn) briefCopyNoteBtn.addEventListener('click', copySummaryNote);

  function focusMatchAt(idx) {
    if (!matchMarks.length) return;
    matchMarks.forEach(m => m.classList.remove('current'));
    activeMatchIdx = ((idx % matchMarks.length) + matchMarks.length) % matchMarks.length;
    const target = matchMarks[activeMatchIdx];
    target.classList.add('current');
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (hrMatchCount) hrMatchCount.textContent = `${activeMatchIdx + 1}/${matchMarks.length}`;
  }

  function highlightResumeKeyword(keyword) {
    if (!resumeAtsContent) return;
    resumeAtsContent.innerHTML = originalAtsHtml;
    matchMarks = [];
    activeMatchIdx = -1;

    const raw = keyword.trim();
    const terms = raw.split(',').map(s => s.trim()).filter(Boolean);

    hrChips.forEach(c => {
      const chipKw = c.getAttribute('data-kw') || '';
      c.classList.toggle('active', chipKw.toLowerCase() === raw.toLowerCase() && raw !== '');
    });

    if (!terms.length) {
      if (hrMatchCount) hrMatchCount.classList.remove('visible');
      if (hrPrevMatchBtn) hrPrevMatchBtn.classList.remove('visible');
      if (hrNextMatchBtn) hrNextMatchBtn.classList.remove('visible');
      return;
    }

    const escaped = terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    const regex = new RegExp(`(${escaped})`, 'gi');

    const walker = document.createTreeWalker(resumeAtsContent, NodeFilter.SHOW_TEXT, null, false);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach(node => {
      if (regex.test(node.nodeValue)) {
        regex.lastIndex = 0;
        const span = document.createElement('span');
        span.innerHTML = node.nodeValue.replace(regex, '<mark class="hr-highlight">$1</mark>');
        node.parentNode.replaceChild(span, node);
      }
    });

    matchMarks = Array.from(resumeAtsContent.querySelectorAll('mark.hr-highlight'));
    if (matchMarks.length > 0) {
      if (hrMatchCount) hrMatchCount.classList.add('visible');
      if (hrPrevMatchBtn) hrPrevMatchBtn.classList.add('visible');
      if (hrNextMatchBtn) hrNextMatchBtn.classList.add('visible');
      focusMatchAt(0);
    } else {
      if (hrMatchCount) {
        hrMatchCount.textContent = '0/0';
        hrMatchCount.classList.add('visible');
      }
      if (hrPrevMatchBtn) hrPrevMatchBtn.classList.remove('visible');
      if (hrNextMatchBtn) hrNextMatchBtn.classList.remove('visible');
    }
  }

  if (hrKeywordInput) {
    hrKeywordInput.addEventListener('input', (e) => {
      switchResumeTab('ats');
      highlightResumeKeyword(e.target.value);
    });
    hrKeywordInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && matchMarks.length) {
        e.preventDefault();
        focusMatchAt(activeMatchIdx + (e.shiftKey ? -1 : 1));
      }
    });
  }

  if (hrPrevMatchBtn) hrPrevMatchBtn.addEventListener('click', () => focusMatchAt(activeMatchIdx - 1));
  if (hrNextMatchBtn) hrNextMatchBtn.addEventListener('click', () => focusMatchAt(activeMatchIdx + 1));

  hrChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const kw = chip.getAttribute('data-kw') || '';
      if (hrKeywordInput) hrKeywordInput.value = kw;
      switchResumeTab('ats');
      highlightResumeKeyword(kw);
    });
  });

  const verifiedSkillsList = [
    { label: 'Microsoft Azure', aliases: ['azure'] },
    { label: 'Terraform', aliases: ['terraform', 'iac', 'infrastructure as code'] },
    { label: 'Azure Key Vault', aliases: ['key vault', 'keyvault', 'secret zero'] },
    { label: 'OIDC Federation', aliases: ['oidc', 'workload identity'] },
    { label: 'GitHub Actions', aliases: ['github actions', 'github'] },
    { label: 'Azure DevOps', aliases: ['azure devops', 'ado', 'yaml pipelines'] },
    { label: 'Self-Hosted Agents', aliases: ['self-hosted', 'build agent', 'runners'] },
    { label: 'tfsec', aliases: ['tfsec'] },
    { label: 'Checkov', aliases: ['checkov'] },
    { label: 'Gitleaks', aliases: ['gitleaks'] },
    { label: 'TruffleHog', aliases: ['trufflehog'] },
    { label: 'TFLint / Terratest', aliases: ['tflint', 'terratest'] },
    { label: 'Infracost / FinOps', aliases: ['infracost', 'finops'] },
    { label: 'Entra ID / RBAC', aliases: ['entra id', 'rbac', 'managed identity', 'managed identities'] },
    { label: 'Private Endpoints', aliases: ['private endpoint', 'private link', 'privatelink'] },
    { label: 'VNet / Hub-Spoke / NSG', aliases: ['vnet', 'hub-spoke', 'hub and spoke', 'nsg', 'peering'] },
    { label: 'Application Gateway', aliases: ['application gateway', 'waf'] },
    { label: 'Azure Bastion', aliases: ['bastion'] },
    { label: 'Cloudflare', aliases: ['cloudflare', 'cdn'] },
    { label: 'Linux (Ubuntu)', aliases: ['linux', 'ubuntu'] },
    { label: 'Bash / PowerShell', aliases: ['bash', 'powershell', 'shell'] },
    { label: 'Python', aliases: ['python'] },
    { label: 'Docker (basics)', aliases: ['docker', 'containers'] },
    { label: 'Kubernetes (basics)', aliases: ['kubernetes', 'k8s'] },
    { label: 'Prometheus / Grafana', aliases: ['prometheus', 'grafana'] },
    { label: 'MCP / LangGraph', aliases: ['mcp', 'model context protocol', 'langgraph', 'agentic'] },
    { label: 'PHP / MySQL / REST', aliases: ['php', 'mysql', 'rest api'] }
  ];

  const adjacentIndustryTerms = [
    'AWS', 'GCP', 'Ansible', 'Helm', 'ArgoCD', 'Jenkins', 'Datadog', 'Splunk', 'Golang', 'Java', 'Kafka', 'Redis'
  ];

  const rolePresets = {
    devops: 'Looking for a Cloud & DevOps Engineer with Microsoft Azure, Terraform (IaC), GitHub Actions (OIDC), Azure DevOps YAML pipelines, Azure Key Vault, Entra ID RBAC, Linux, Bash, PowerShell, and Docker.',
    devsecops: 'Seeking a DevSecOps / Infrastructure Engineer experienced in Terraform, tfsec, Checkov, Gitleaks, TruffleHog, OIDC secretless CI/CD, Azure Key Vault Private Endpoints, VNet NSGs, and FinOps (Infracost).',
    sre: 'Hiring a Platform / SRE Engineer familiar with Azure Hub-Spoke networking, Self-Hosted Agents, Prometheus, Grafana, Kubernetes, Docker, Python, Linux, and Agentic AI / MCP automation.'
  };

  function evaluateRoleRequirements(text) {
    if (!jdScoreText || !jdBarFill || !jdMatchedPills || !jdMissingPills) return;
    const lower = text.toLowerCase().trim();
    if (!lower) {
      jdScoreText.textContent = 'Select a preset or paste requirements above to check skill coverage.';
      jdBarFill.style.width = '0%';
      jdMatchedPills.innerHTML = '';
      jdMissingPills.innerHTML = '';
      return;
    }

    const matched = [];
    verifiedSkillsList.forEach(skill => {
      if (skill.aliases.some(alias => lower.includes(alias))) {
        matched.push(skill);
      }
    });

    const unmatchedAdjacent = [];
    adjacentIndustryTerms.forEach(term => {
      const escaped = term.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      if (new RegExp(`\\b${escaped}\\b`, 'i').test(lower)) {
        unmatchedAdjacent.push(term);
      }
    });

    const totalDetected = matched.length + unmatchedAdjacent.length;
    const pct = totalDetected > 0 ? Math.round((matched.length / totalDetected) * 100) : 0;

    jdBarFill.style.width = `${pct}%`;
    if (totalDetected === 0) {
      jdScoreText.textContent = 'No standard DevOps/Cloud keywords detected yet — try pasting a full requirements list.';
    } else {
      jdScoreText.textContent = `Skill Coverage: ${matched.length} of ${totalDetected} detected skills matched (${pct}%)`;
    }

    jdMatchedPills.innerHTML = '';
    matched.forEach(skill => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'jd-pill-match';
      btn.title = 'Click to highlight in Full Resume';
      btn.innerHTML = `<i class="fa-solid fa-check"></i> ${skill.label}`;
      btn.addEventListener('click', () => {
        const searchTerm = skill.label.split('/')[0].replace(/\(.*?\)/g, '').trim();
        if (hrKeywordInput) hrKeywordInput.value = searchTerm;
        switchResumeTab('ats');
        highlightResumeKeyword(searchTerm);
      });
      jdMatchedPills.appendChild(btn);
    });

    jdMissingPills.innerHTML = '';
    unmatchedAdjacent.forEach(term => {
      const span = document.createElement('span');
      span.className = 'jd-pill-miss';
      span.textContent = `Not listed in resume: ${term}`;
      jdMissingPills.appendChild(span);
    });
  }

  if (jdInput) {
    jdInput.addEventListener('input', (e) => evaluateRoleRequirements(e.target.value));
  }
  document.querySelectorAll('.jd-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const preset = rolePresets[btn.getAttribute('data-preset')];
      if (!preset || !jdInput) return;
      jdInput.value = preset;
      evaluateRoleRequirements(preset);
    });
  });
  if (jdClearBtn && jdInput) {
    jdClearBtn.addEventListener('click', () => {
      jdInput.value = '';
      evaluateRoleRequirements('');
    });
  }

  // 10. Embedded Live Architecture & HCL Workbench (present on blueprints.html)
  const archSection = document.getElementById('architecture');
  let switchArchProject = null;
  let setArchViewMode = null;

  if (archSection) {
    const archModalHeading = document.getElementById('arch-modal-heading');
    const archSubMeta = document.getElementById('arch-sub-meta');
    const simBtnLabel = document.getElementById('sim-btn-label');
    const simulatePipelineBtn = document.getElementById('simulate-pipeline-btn');

    const switchButtons = document.querySelectorAll('.project-switch-btn[data-blueprint]');
    const drawioDiagramImg = document.getElementById('drawio-diagram-img');
    const drawioFilenameLabel = document.getElementById('drawio-filename-label');
    const openDrawioUrlEl = document.getElementById('open-drawio-url');
    const downloadDrawioBtn = document.getElementById('download-drawio-btn');
    const stagePillsBar = document.getElementById('stage-pills');

    const tabSvgBtn = document.getElementById('tab-svg-btn');
    const tabHclBtn = document.getElementById('tab-hcl-btn');
    const tabMermaidBtn = document.getElementById('tab-mermaid-btn');
    const archSvgView = document.getElementById('arch-svg-view');
    const archHclView = document.getElementById('arch-hcl-view');
    const archMermaidView = document.getElementById('arch-mermaid-view');
    const hclFilenameEl = document.getElementById('hcl-filename');
    const hclCodeEl = document.getElementById('hcl-code');
    const mermaidCodeEl = document.getElementById('mermaid-code');
    const copyHclBtn = document.getElementById('copy-hcl-btn');
    const copyMermaidBtn = document.getElementById('copy-mermaid-btn');

    const inspectorTitle = document.getElementById('inspector-title');
    const inspectorStatus = document.getElementById('inspector-status');
    const inspectorRepoLink = document.getElementById('inspector-repo-link');
    const inspectorRepoLabel = document.getElementById('inspector-repo-label');
    const inspectorDesc = document.getElementById('inspector-desc');

    let currentArchProject = 'devops';
    let simRunning = false;

    const projectConfigs = {
      devops: {
        heading: 'Enterprise DevOps & Dual CI/CD Ecosystem',
        meta: 'OIDC Federation · Self-Hosted JIT Agents · pool: server Gates',
        simLabel: 'Simulate Pipeline',
        repoUrl: 'https://github.com/MihirMaurya-dev/master-devsecops-pipeline',
        repoLabel: 'master-devsecops-pipeline',
        drawioSvg: 'diagrams/dual-cicd-pipeline.drawio.svg',
        drawioFile: 'diagrams/dual-cicd-pipeline.drawio',
        drawioAlt: 'Enterprise DevOps & Dual CI/CD Ecosystem draw.io architecture diagram',
        drawioEditUrl: 'https://app.diagrams.net/?grid=0&pv=0&border=10&edit=_blank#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',
        stageLabels: [
          ['STAGE 01', 'Diff & Secret Gate'],
          ['STAGE 02', 'JIT Agents & FinOps'],
          ['STAGE 03', 'OIDC & Server Gate'],
          ['STAGE 04', 'Isolated States']
        ],
        hclFilename: 'azure-pipelines.yml — Agentless Gate & OIDC Apply',
        hclCode: `# Secretless OIDC + Self-Hosted JIT + Serverless Approval Gate
stages:
  - stage: Security_And_FinOps
    pool: { name: 'Velociraptor-Agent' }
    steps:
      - powershell: |
          gitleaks detect --source . --config .gitleaks.toml --redact
          tfsec . --format sarif --out tfsec.sarif
          checkov -d . --framework terraform --output junitxml
      - task: AzureCLI@2
        inputs:
          azureSubscription: 'Velociraptor-Auth' # Entra OIDC Service Connection
          scriptType: pscore
          inlineScript: terraform plan -out="$(TF_WORKING_DIR)-plan.tfplan"

  - stage: Manual_Approval_Gate
    pool: server # Zero runner threads locked while awaiting sign-off
    jobs:
      - job: HumanValidation
        steps:
          - task: ManualValidation@1
            inputs: { instructions: 'Verify SARIF + FinOps delta before apply.' }`,
        mermaid: `graph LR
  subgraph S1["1. Monorepo Diff & Secret Gate"]
    A[Git PR / Push] --> B[Changed-Files Matrix]
    B --> C[Gitleaks & TruffleHog]
    C --> D[terraform fmt & TFLint]
  end

  subgraph S2["2. Self-Hosted JIT Agents (Velociraptor / T-Rex)"]
    D --> E[JIT PowerShell Binary Bootstrap]
    E --> F[tfsec & Checkov SARIF/JUnit]
    F --> G[Infracost & Azure Retail Prices API]
  end

  subgraph S3["3. OIDC & Agentless Approval Gate"]
    G --> H[Entra ID OIDC / Velociraptor-Auth]
    H --> I[pool: server ManualValidation@1]
    I --> J[Locked terraform plan -out Artifact]
  end

  subgraph S4["4. Isolated Multi-Env Remote State Apply"]
    J --> K[hub.tfstate]
    J --> L[spoke-dev.tfstate]
    J --> M[spoke-prod.tfstate]
  end`,
        stages: {
          1: {
            title: 'Stage 01: Dynamic Monorepo Diff & Multi-Layered Secret Gate',
            status: 'Secret Scan: 0 Leaks',
            desc: 'Uses <code>tj-actions/changed-files</code> and PowerShell diff scripts to dynamically spawn parallel matrix jobs only for modified directories. Runs <code>Gitleaks</code> (custom <code>.gitleaks.toml</code>) and <code>TruffleHog</code> (<code>--only-verified --fail</code>) with <code>fetch-depth: 0</code> alongside <code>TFLint</code> and <code>terraform fmt -check</code>.'
          },
          2: {
            title: 'Stage 02: Self-Hosted Agent JIT Bootstrapping, SAST & FinOps',
            status: 'Agents: Velociraptor & T-Rex',
            desc: 'Executes on private Windows/Linux self-hosted build agents with resilient PowerShell JIT bootstrapping that downloads and verifies pinned binaries at runtime. Uploads <code>tfsec</code> and <code>Checkov</code> findings to GitHub Security (SARIF) and Azure DevOps Test Dashboards (JUnit XML), and queries the <strong>Azure Retail Prices API</strong> &amp; <code>Infracost</code> for PR cost deltas.'
          },
          3: {
            title: 'Stage 03: Secretless OIDC & Agentless Approval Gate (pool: server)',
            status: 'OIDC & Gate: Verified',
            desc: 'Authenticates via <strong>Microsoft Entra ID OIDC Workload Identity Federation</strong> (<code>ARM_USE_OIDC: true</code>) and dedicated Azure DevOps service connections (<code>Velociraptor-Auth</code>)—eliminating 100% of stored client secrets. Uses agentless <code>pool: server</code> (<code>ManualValidation@1</code>) so self-hosted runner threads are never locked while waiting for approval.'
          },
          4: {
            title: 'Stage 04: Locked Plan Artifact Promotion & Isolated Remote States',
            status: 'State Lock: Active',
            desc: 'Applies strictly from locked <code>terraform plan -out</code> binary artifacts (with cross-platform path slugging). Segregates state files across <code>hub</code>, <code>spoke-dev</code>, and <code>spoke-prod</code> in Azure Blob Storage to allow concurrent pipeline execution without state-lock conflicts.'
          }
        }
      },
      hubspoke: {
        heading: 'Azure Hub-Spoke & Zero-Secret Key Vault Topology',
        meta: 'for_each Subnets · VNet Peering · Private Link Key Vault',
        simLabel: 'Simulate Packet Flow',
        repoUrl: 'https://github.com/MihirMaurya-dev/azure-hub-spoke-architecture',
        repoLabel: 'azure-hub-spoke-architecture',
        drawioSvg: 'diagrams/azure-hub-spoke.drawio.svg',
        drawioFile: 'diagrams/azure-hub-spoke.drawio',
        drawioAlt: 'Azure Hub-Spoke & Zero-Secret Key Vault Topology draw.io architecture diagram',
        drawioEditUrl: 'https://app.diagrams.net/?grid=0&pv=0&border=10&edit=_blank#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',
        stageLabels: [
          ['TIER 01', 'Cloudflare Ingress'],
          ['TIER 02', 'Shared Transit Hub'],
          ['TIER 03', 'Spokes & 3x VMs'],
          ['TIER 04', 'Zero-Secret Key Vault']
        ],
        hclFilename: 'modules/key_vault/main.tf — Zero-Secret Private Endpoint Pattern',
        hclCode: `# Dynamic Subnetting & Zero-Secret Private Endpoint Key Vault
resource "azurerm_subnet" "hub_subnets" {
  for_each             = var.hub_subnet_configs
  name                 = each.key
  resource_group_name  = azurerm_resource_group.hub.name
  virtual_network_name = azurerm_virtual_network.hub.name
  address_prefixes     = [each.value.cidr]
}

resource "azurerm_key_vault" "kv_hub_shared" {
  name                          = "kv-hub-shared-\${var.env}"
  location                      = var.location
  resource_group_name           = azurerm_resource_group.hub.name
  tenant_id                     = data.azurerm_client_config.current.tenant_id
  sku_name                      = "standard"
  rbac_authorization_enabled    = true
  purge_protection_enabled      = true
  soft_delete_retention_days    = 90
  public_network_access_enabled = false
}

resource "azurerm_private_endpoint" "kv_pe" {
  name                = "pe-kv-hub"
  location            = var.location
  resource_group_name = azurerm_resource_group.hub.name
  subnet_id           = azurerm_subnet.hub_subnets["PrivateEndpointSubnet"].id

  private_service_connection {
    name                           = "kv-privatelink"
    private_connection_resource_id = azurerm_key_vault.kv_hub_shared.id
    subresource_names              = ["vault"]
    is_manual_connection           = false
  }
}`,
        mermaid: `graph LR
  subgraph Edge["1. Cloudflare Edge & WAF Ingress"]
    U[Public HTTPS Traffic] --> CF[Cloudflare Subdomain CDN]
    ADM[DevOps Admin] --> BAS[Azure Bastion TLS]
  end

  subgraph Hub["2. Hub VNet (for_each Dynamic Subnets)"]
    CF --> AGW[Application Gateway WAF]
    BAS --> BSUB[AzureBastionSubnet]
    AGW --> VPN[VPN Gateway Transit & Firewall]
  end

  subgraph Spokes["3. Spoke-Dev & Spoke-Prod VNets"]
    VPN == Bi-Directional Peering ==> VMS[3x Load-Balanced Azure VMs]
    BSUB -. Private Admin .-> VMS
  end

  subgraph SecretZero["4. Zero-Secret Azure Key Vault"]
    VMS == System Managed Identity / Private Link ==> KV[Key Vault: RBAC + Purge Protection]
  end`,
        stages: {
          1: {
            title: 'Tier 01: Cloudflare Edge Proxy & Scoped NSG Perimeter',
            status: 'Edge: Cloudflare + NSG',
            desc: 'Exposes the web application securely via a <strong>Cloudflare-managed subdomain</strong> (~30% faster CDN delivery) routing strictly to the Azure Application Gateway. Subnet Network Security Groups (NSGs) block all unauthorized ports and deny direct public SSH/RDP access.'
          },
          2: {
            title: 'Tier 02: Modular Hub VNet with Dynamic for_each Subnetting',
            status: 'Provisioned: <15 Mins',
            desc: 'Custom reusable Terraform <code>network</code> and <code>vpn</code> modules iterate over maps of objects using <code>for_each</code> to dynamically provision <code>ApplicationGatewaySubnet</code>, <code>AzureBastionSubnet</code>, <code>AzureFirewallSubnet</code>, and <code>GatewaySubnet</code> with automated dependency ordering.'
          },
          3: {
            title: 'Tier 03: Multi-Environment Spokes & 3x Load-Balanced Azure VMs',
            status: 'Peering: Gateway Transit',
            desc: 'Wires up automated bi-directional VNet Peering (<code>for_each = local.spokes</code>) across isolated <code>spoke-dev</code> and <code>spoke-prod</code> environments with <code>allow_gateway_transit = true</code>. Load-balances traffic across <strong>3 Azure VMs</strong> equipped with System-Assigned Managed Identities.'
          },
          4: {
            title: 'Tier 04: Zero-Secret Azure Key Vault & Private Endpoint',
            status: 'Secret Zero: Enforced',
            desc: 'Generates dynamic credentials in Terraform (<code>random_password</code> → <code>azurerm_key_vault_secret</code>) stored inside an RBAC-hardened <strong>Azure Key Vault</strong> (<code>Key Vault Secrets Officer/User</code>) with Soft Delete, Purge Protection, and Private DNS resolution (<code>privatelink.vaultcore.azure.net</code>). VMs retrieve secrets in-memory at runtime via IMDS.'
          }
        }
      },
      agentic: {
        heading: 'Agentic AI SRE Triage & Modular Azure CAF',
        meta: 'MCP Server · LangGraph Cyclical Agent · Self-Healing GitOps PRs',
        simLabel: 'Simulate Triage Flow',
        repoUrl: 'https://github.com/MihirMaurya-dev/agentic-ai-devops',
        repoLabel: 'agentic-ai-devops',
        drawioSvg: 'diagrams/agentic-sre-caf.drawio.svg',
        drawioFile: 'diagrams/agentic-sre-caf.drawio',
        drawioAlt: 'Agentic AI SRE Triage & Modular Azure CAF draw.io architecture diagram',
        drawioEditUrl: 'https://app.diagrams.net/?grid=0&pv=0&border=10&edit=_blank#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',
        stageLabels: [
          ['STEP 01', 'Alert Webhook'],
          ['STEP 02', 'MCP Tool Bus'],
          ['STEP 03', 'LangGraph Agent'],
          ['STEP 04', 'GitOps Draft PR']
        ],
        hclFilename: 'mcp_sre_graph.py — Sandboxed Triage & PR Remediation Flow',
        hclCode: `# Agentic SRE Workflow: Webhook -> MCP Context -> LangGraph -> Gated PR
# Paired with reusable Azure CAF modules (azure-caf-modular-iac)

1. [Webhook]   Ingest Prometheus / Azure Monitor anomaly payload
2. [MCP Bus]   Query read-only pod logs, tfstate drift & NSG rules via MCP tools
3. [LangGraph] Cyclical diagnosis node:
               - Correlate failing readiness probe or CAF subnet rule
               - Synthesize minimal HCL / YAML diff against CAF module schema
4. [GitOps PR] Open draft Pull Request -> trigger tfsec + Checkov CI gate
               - Human engineer approves & merges (zero blind production applies)`,
        mermaid: `graph LR
  A[Alert Webhook / Drift Signal] --> B[MCP Tool Server: Read-Only Logs & State]
  B --> C[LangGraph Cyclical Triage Agent]
  C --> D[Draft Remediation PR against CAF Module]
  D --> E[tfsec / Checkov Gate + Human Approval]`,
        stages: {
          1: {
            title: 'Step 01: Telemetry & Drift Signal Ingestion',
            status: 'Signal: Normalized',
            desc: 'Receives structured webhook payloads from Prometheus alerts or Azure Monitor drift notifications, extracting affected resource IDs, timestamps, and severity without granting direct cluster write credentials.'
          },
          2: {
            title: 'Step 02: Model Context Protocol (MCP) Read-Only Tool Bus',
            status: 'MCP: Read-Only Scope',
            desc: 'Exposes standardized <strong>MCP server tools</strong> so the triage agent can inspect pod logs, Terraform state metadata, and Azure NSG/Bastion configurations inside a strict read-only boundary.'
          },
          3: {
            title: 'Step 03: LangGraph Cyclical Root-Cause & CAF Module Synthesis',
            status: 'Agent: Root Cause Verified',
            desc: 'Runs a stateful LangGraph loop to correlate telemetry symptoms with <code>azure-caf-modular-iac</code> module definitions (Bastion jumpbox, NAT Gateway egress, or NSG rules) and synthesize a minimal patch diff.'
          },
          4: {
            title: 'Step 04: Policy-Gated Self-Healing GitOps Pull Request',
            status: 'GitOps: Human-in-Loop',
            desc: 'Commits the proposed remediation exclusively as a <strong>GitOps Pull Request</strong>, automatically triggering the <code>tfsec</code> / <code>Checkov</code> pre-merge pipeline and requiring human approval before any apply runs.'
          }
        }
      },
      caf: {
        heading: 'Azure CAF Modular Infrastructure Framework',
        meta: '7 Composable CAF Modules · Environments/Dev & Prod · Zero Public Compute IPs',
        simLabel: 'Simulate CAF Flow',
        repoUrl: 'https://github.com/MihirMaurya-dev/azure-caf-modular-iac',
        repoLabel: 'azure-caf-modular-iac',
        drawioSvg: 'diagrams/azure-caf-modular-iac.drawio.svg',
        drawioFile: 'diagrams/azure-caf-modular-iac.drawio',
        drawioAlt: 'Azure CAF Modular Infrastructure Framework diagram showing Dev/Prod root callers, 7 reusable modules, Bastion TLS, and NAT Gateway egress',
        drawioEditUrl: 'https://app.diagrams.net/?grid=0&pv=0&border=10&edit=_blank#R7ZxZc6M4EIB%2FDVUzDzOlA1%2BPduxkUpXYrpCZ3dmXlADZVgUQK4SdzK%2FfEpcBXyTGxMnmzbSkBtQfre4WWMMX7tOVIP7iltvU0RCYC2ZreKghBDSEEoHB%2FtBYCFNpyGwaJLJYJDl3JPOLQot7HrVkQUaE4Ktitxl3imf1yZxuCAyLOLQwTkn%2FYrZcxNJuK9f7B2XzRXpmCJIWk1iPc8FDLzmfhjDoAht24maXpLqS%2FsGC2HxVEBGb%2BJIt6QV3uEjuw%2BMeVa14pIG%2BpnoCDV8IzmVBlDa4TxfUUdNdmmwNXVbrn92%2FoJ58nQrJpEPjMUvihDSdj7YjNTwwNdSeqx%2F9P6GgGgIX%2FUsNgVtuhw4RGgLX3kyQQIrQknGHS0FcuuLiMVWhoctMS3QZsXjGPRmR4XARnbP9b8jjPhghG1OaFyXDL5A26KizBtwhktoaAiNvyQT3XOrJQKlPuwxIIBn3NATub4x8w7h%2FryFwRSRdkefcRcYXlF5nZHT5nIIWoULVlEEND1YLJqnhE0u1rgTxNTxYSNdJmmfMcS6y%2B8JgBjuIaHgQSMEfaa4FUtTDZjIZOfkMzlqzXiJPnjqIvrcSySVxmfOs4eEP6iypZJZSThw29zQ8dOhM3UHgE4t585voaAj17KaWVEj6tBMfWMa3jM8V5S6V4llDINGSIvecaNDjw9X6gezhpMsi9zBilDxHybMzzxTv41dDlwnCcethwKm3fHCIt8n4%2FfXoTkMAwDwdd5OJwmM0%2FnV9Nxnfjsb3xgYMwYq5kUZlUiJSC6GuhgdFUIiwksbuPi4SfZeldhNiZYxNbjDWYau1yU3y3CTcJBcMSxyBMkUXPBSMqod5TFcHSQLNkdTqbpCUdSmSBOpAqQJHNl0edpVlj4SUxxyqkdscYjJYlCX7%2FCPumvasmxfl8EyFSsG3IDJ6HwL%2FadOduoR53%2BUsj%2F%2BSCEZMhwYlec7hGpJI2ojftBDGW%2F1mgfNDfhNWBTbvKF7GLWwVuNU3uYW9Ldy2uw1h6wtuv5LbaTS0LnAhMHtdeDS48UUBg%2F1h3jyPqUGtUDCpTHMVEmELwpygEVZt1EX61jU%2BvuVzZRXq6Mxg5X5wmNUhXU5UPzDxqSCSq9Xry%2F2N8bU%2BVknL1GfW0az%2BQwVXz1FoOsxSATR3%2FVA5UHA91RDoWxYNGkEUUmjq5jZE27jdnp0vogi3KyLaUETpcnt%2FRIkKEeXop9Ef3IzWydNk%2BPNmpHKSL%2BrcKpWiwdfzizJ3rbLvPsrsHgwzs4iy%2BTBTwSXmhz2goAEPhUUfVBnDr8%2Ft9XSCzZfElr3vrW1%2B7%2B4qTvaJ68da7olaqq%2F4kgqPeFYjIWSWYG%2FArXdarXavbp%2BX9wzHhZBbXB7ubjLZ0htCculReRjKJRMyJM6DR%2BXuEtBbUtm3bRGttyBmqIjocGx8Ulmgst05byyDSlgGoRn1AxpSZvajWOyB1eg1X5yR7%2BBzbCi3OWCenWQ2OToNSTybCJX5TFXs%2BPEy8NrcJ0SbWQ3aFjI25z%2Fd6t7TJdaCqVmI6%2Bz0%2FNzoLfHIPKoGDVnwGJRAnRhx4WDGHKravkwFW0ZFI%2FBrTOXXTx9bDEeL6Pa2oNvWN9HVm0LXIxVcbLyrMt%2FYVTkS2FmrR4F5PLCqaBml35NQmtG2HwKjuWgo9UY9OAPWNhiT%2BzsbGMupd2tLdehNF3yTVKgOmene35vVLXdgqIpB3%2BJS0Leo%2FBPtTX688mR9EWfDBB6GUMj9tR%2Bcr%2F1M7ya%2Fro3ryXg0VLW%2Bf37eqTLQ%2FWQ6uZlc%2FT6%2Fks8uGgryd1jyaeuHSz7wzUo%2BQlZza%2Bk7GOtXG37wQJ7d7kx0mck1GlnmlT4S8dsYUy4kUXNgGD80dHk3bCafadgN5nxF3dWgrIhZfwH8MK1VkplbZgn%2BzaBztZ8YpQp%2FcfHocKJ%2B%2FroN3jD33rWpmCYpMbRBVi8YG1eFV4vKWzrX02b2GBvOxuuiN1uuD%2BLbxBajkC9JaLLXxLJsARRKL02nN9vRHVJJhcs8FsRJzrZs59qTVES%2B%2BOPlO3WRum2n8YSOtsJ%2B%2BIOb3C610zdhD4TbCMT7QuuWdDdJEjGnuRHr2mnO7Oo8aYDHhVzwOfeIM1pLS4FoDoLNfWW9o3fNxIgVDSOoQ9RbtYV7Pe07Bw8uOnqO19sjn7O8a5bx0bMc7JzlzKWfaJIzv0WfmPxbw0OQ%2FP6tfkdv5qqj4VOuaficHnhSPP%2BdP8iNUofrYdFROu4UBt2lL9XaFyJa7tKxPmfR62CHRq6vaqpGrF1sMZ2Hem8fVq%2FQiDqVNUbQxje4e1ojrrOZrYd8%2FYTkZ5njicjPMqOUfPga8uH%2FkHwMce3sl3W%2BB%2FpbJ6Q%2FzURPBH%2BWWGVuPwP%2Bd%2B5ROOT217z%2FLuDeHPw1ruNCwo3saZ0734eep74gO2jxQh01b%2FB8NSxv7lzd4Qhr2yRYvMzv7SqFOsSkziD7jmxbfTWXzPQiBs7etGjDtLkU0ohy4qMsm1qwZNjGwrdy2pnK358xq9jTrpI8wk1DFT51KbvcNJ08tcuNW9LPOuH3zv4YZE%2BM%2FSGiCdQuf2a390vP1%2BnE8NyjCf8IpNefwTSepGerxifVewlEWK%2BdagQ650515FflK9EuZIGlhbWx7LDMdfv%2FzXUboQKDGFdmsLJOiFvvg%2Bsq5dUdXO%2BIF5tK%2Bz6pLhIIiwSiDjqe6rJOXDmueVuqq5Szd1CdpTtvlQbt43pLieOjc43T92tTb92rges0lj6lTnQeK0Akz%2F3LTapp%2FY9CePQf',
        hclFilename: 'Environments/Prod/main.tf',
        hclCode: `module "rg" {
  source   = "../../modules/resource_group"
  name     = "rg-caf-prod"
  location = var.location
}

module "vnet" {
  source              = "../../modules/virtual_network"
  resource_group_name = module.rg.name
  address_space       = ["10.20.0.0/16"]
}

module "nat" {
  source    = "../../modules/NAT gateway"
  subnet_id = module.subnet.app_id
  pip_id    = module.pip.nat_id
}

module "bastion" {
  source    = "../../modules/bastion"
  subnet_id = module.subnet.bastion_id
  pip_id    = module.pip.bastion_id
}`,
        mermaid: `flowchart LR
  Dev["Environments/Dev"] --> Modules["7 CAF Modules (/modules)"]
  Prod["Environments/Prod"] --> Modules
  Modules --> RG["resource_group + virtual_network"]
  RG --> SNET["subnet + public_ip"]
  SNET --> VM["virtual_machine (Zero Public IP)"]
  SNET --> NAT["NAT gateway (Static Outbound IP)"]
  SNET --> BAS["bastion (AzureBastionSubnet TLS)"]
  BAS -. "Private SSH/RDP" .-> VM
  VM -->|"Outbound SNAT"| NAT`,
        stageLabels: [
          ['Stage 01', 'Env Callers'],
          ['Stage 02', 'Network Modules'],
          ['Stage 03', 'Bastion TLS'],
          ['Stage 04', 'NAT Egress']
        ],
        stages: {
          1: {
            title: 'Stage 01: Isolated Root Environment Callers',
            status: 'State: Isolated Dev/Prod',
            desc: 'Separates <code>Environments/Dev</code> and <code>Environments/Prod</code> root workspaces with independent <code>main.tf</code> and <code>variables.tf</code> inputs so staging changes cannot mutate production state.'
          },
          2: {
            title: 'Stage 02: 7-Module Composable CAF Foundation',
            status: 'Modules: 7 Verified',
            desc: 'Composes <code>resource_group</code>, <code>virtual_network</code>, <code>subnet</code>, <code>public_ip</code>, <code>virtual_machine</code>, <code>bastion</code>, and <code>NAT gateway</code> into repeatable Azure landing zone building blocks.'
          },
          3: {
            title: 'Stage 03: Zero-Public-IP Compute + Azure Bastion',
            status: 'Access: TLS Portal Only',
            desc: 'Workload VMs are provisioned strictly without public IPs inside NSG-segmented private subnets; operators establish encrypted SSH/RDP sessions solely through <code>AzureBastionSubnet</code>.'
          },
          4: {
            title: 'Stage 04: Deterministic NAT Gateway Egress',
            status: 'Egress: Static SNAT IP',
            desc: 'Routes outbound internet traffic from private workloads through a Standard Azure NAT Gateway and Standard Public IP so external allowlists observe a single deterministic egress IP.'
          }
        }
      },
      axion: {
        heading: 'Axion 3-Tier Enterprise Azure Infrastructure',
        meta: 'Parent-Child Modules · Standard_B1s Ubuntu 24.04 · 3 Isolated Tier Subnets',
        simLabel: 'Simulate 3-Tier Flow',
        repoUrl: 'https://github.com/MihirMaurya-dev/axion-enterprise-infra',
        repoLabel: 'axion-enterprise-infra',
        drawioSvg: 'diagrams/axion-enterprise-infra.drawio.svg',
        drawioFile: 'diagrams/axion-enterprise-infra.drawio',
        drawioAlt: 'Axion 3-Tier Enterprise Azure Infrastructure diagram showing Parent-Child Terraform orchestration across Frontend, Backend, and Database subnets',
        drawioEditUrl: 'https://app.diagrams.net/?grid=0&pv=0&border=10&edit=_blank#R5ZtJc6M4FIB%2FDVUzh7i0GC9Hb0lck6TTsXt65pQSILCqMWKEsJP%2B9VMCgTHGgcSO43SfYp7E08Knt0iKgUfLpytBwsUtd6hvIOAJ5hh4bCAEDIS0YMZ%2B0lQIM2nMHBppWSqSnPuShdtCmwcBteWWjAjB19vVXO5vtxoSj%2B4IZjbx6dZ7SvqdOXKRSntmofY1Zd4iaxkCXWIR%2B4cneBzo9gyEQQ84sJsWL0mmS9ePFsTh6y0RcUgo2YqOuM%2BFHkfAA6pK8cQAA0PVBAYeCc7lligrWD6NqK%2BmuzTZBrpsVj8fv6CBfJsKyaRP03dWxI9pNh8dXxp4aBmo46kfgyfGAwMBfDFnVBgITAJJRShYRA0EBj9jof5OA1eQSIrYlokgVWKgy1xP0pFU7PJAJmz4XCStdv6LeVoHI%2BRgSosi%2FfoIGcOugcAtswW%2FmFFvSQNJHQOBWWwFVEaqgazSNysOZGwggNot0DYQuJnPiuWjBfOdi%2Ft09hCYklGhy2n3sl4nEMjnDLwEHaqmEBp4uF4wSWchsVXpWpDQwMOFXPq62GW%2BP8pHiYELu4gYeBhJwX%2FQQgmkqI8tPTUFuQtd0%2B1ruV6FELVMLbkkS%2BY%2FG3h8Tf0VlcxWyonPvMDAY5%2B6agRRSGwWeDfJ0xi280GtqJD0aS9OsIxzGacrypdUimcDAa0lQ%2FBZa2inj%2BvNAu1jXWVRWJwY6XWl15KXK36JZwNdaqTT0nrgGbEffRLsMj8djLbguJ7ejC%2FuBw%2BTu7kC7sv4281ktkNCtGbLRJ36nkRknwf1DDzcpoQIWxf2XoJC67sslVsQqy%2BxCw3GbWiau9DoJaSh0R2GJYhAGaERj0W6wO%2FouhYjcDqMzN4ORgiZVRiBY3BUAxF5evQW9Vbzisnr2FIG0paMB8o4fefih%2BvzdbVx1O%2BLsuQlW4l7luP2iqICn5lQKbiIkq8%2BgCB82jWtLY%2FJhers5Vp3ccuWPtAll8rGzySR9CR20kYYV9rJLbTr7CRsymjRMLwOVWhuodru7KAK%2BxWodk5EKg1W9ajSYMUED5Q7jXTrCDh0dTxO%2B22CrcM5XRIWtKRbZDMUfMUcKkpi6a6IiE6Bau64d1Btd02z0z9bVGHmiWtZPYp3rmd1yZ16VqGCI4vflG%2FmTuzT6HioQmD1e%2FAVqPZbZhWrD1dFHv%2B%2Bo7L4nEasRcn99L74eMOC%2BEm9eHsSe%2BugHmpXxqXpdJwrxAg2NLjdU0BMHxmx9XCp45Uz1erxIxDxWNh0J7qQRHhU7prywjdXjWTxHRdywT0eEH%2BykZbi0AIB%2Bz3rKz6KoD5RifB2dv%2FuU4wOneJ8LktznJugd5rjfDV97Bw32BqA1YnSfDp5MBCARVN1%2BfDlbj65GxsI%2FAFBC7RgS%2FUEtf88v4xpX%2Fj46TOmXn3KBD4yZQpZWO%2FcVX7BbOUMY8tPfiROcRp4gkZH9PGu2afAOjgcJWrrSywfw6S3j2qEm1WhDES6V6Ym8%2F1dOOpDF9hVzOvRHtmFFyzEQR68UxGFdqui0N5pQI1Z8x3Rb9NyhHYe%2BXzd5udMksAhwnkcwpPkSKdO54%2FFJuw1hLN3mugyZk2Cyy3fXQp8cjNcCnwy6t8p7slN0NnHPejFuAcVV9FwMPqrGPag8w17OrjTcSuyOGJabdf%2BvGGP2WCn%2BEPDHqmOVOvcyZz6NBvY15gmf4%2FpVfRXPtSr3FIpmJ3uEHbIMkw1ZR2%2BF9ymUcQC7zS7btBqV%2B667UP9QI%2BCThvtdE8U7SSfq47PaeDRSKYhzxlGO9fMW1zMF4LH3iKMVWuTVXqqO5OCkuUvGeEciccTRzgNHDB%2B0QHjogMeD%2BaD3Pvi8%2FW%2B%2B%2FZQt%2BSf0Pt2O7XeF%2FYrj%2FtP5H0dq964jYkkFkmushzTtr36GKHatj0kQbAKvPXEIHDHZ19vEuPGN%2FdsNp2bRtwn6bUYNbTCWUMzKxgtSKh%2B2s8%2BCxwqcL0ttNJFdGPlgvyK1ZdY%2BizIuI6y%2BysffwJRsDMH3U3oV5w%2FmBXMQ3QUj95wg%2FxRwh3yxzT0%2BXOD%2FBFWZo751vjxM0eHRIvXbZ%2FvM6Q%2Bsag%2FzOkr8pVe8duipZ9co6JPTP6jW1S%2F%2FzXwGKQlau9OFYHsYVP2HonsPn2Z1oEQ5LnwbshZcmJf9%2BamV%2FfqjQLL2dGuhhnDF68Qvkkn6vab6kxwTwe5f2qTFZHP7pG2VTZ52htWRrYCSgsjV%2Fne53VpSXYJFra6e6HGvwXVJigR2OkeTHVZJzQb6%2FxAqvPs7nhU5yrPh%2BrO70l1Hx6d6k9gqyX187D%2BDVTnRrmEdabynajON6WaU%2F0S1Bs7fk8FW1JJha70S6Debb%2FZ2DbX2T971FngHYJ6bqlPi3oeix8H9e5vRforDHBzne32WZCeyAv%2FD5Vp2vzvGZ78Dw%3D%3D',
        hclFilename: 'environments/dev/main.tf',
        hclCode: `module "rg"     { source = "../../modules/rg" }
module "vnet"   { source = "../../modules/vnet" }
module "subnet" { source = "../../modules/subnet" } # 10.0.1.0/24 .. 10.0.3.0/24
module "nsg"    { source = "../../modules/nsg" }

module "compute_pool" {
  source   = "../../modules/vm"
  for_each = var.tier_nodes # axion-ui-vm, telemetry-query-vm, ingestion-vm, db-vm
  vm_size  = "Standard_B1s"
  image    = "Ubuntu-24.04-LTS"
}`,
        mermaid: `flowchart LR
  Dev["environments/dev/main.tf"] --> Mod["1:1 Child Modules"]
  Mod --> FE["Frontend Subnet 10.0.1.0/24: Axion UI VM"]
  FE --> BE["Backend Subnet 10.0.2.0/24: Query + Ingestion VMs"]
  BE --> DB["Database Subnet 10.0.3.0/24: Database VM"]`,
        stageLabels: [
          ['Stage 01', 'Parent Root'],
          ['Stage 02', 'Child Modules'],
          ['Stage 03', '3-Tier Subnets'],
          ['Stage 04', 'NSG Isolation']
        ],
        stages: {
          1: {
            title: 'Stage 01: Parent Environment Orchestration',
            status: 'Root: environments/dev',
            desc: 'Centralizes <code>main.tf</code>, <code>provider.tf</code>, <code>variables.tf</code>, and <code>terraform.tfvars</code> to wire outputs deterministically across network and compute layers.'
          },
          2: {
            title: 'Stage 02: 1:1 Resource Child Modules',
            status: 'Stack: Ubuntu 24.04 LTS',
            desc: 'Encapsulates Resource Group, VNet, Subnet, Public IP, NIC, NSG, and Virtual Machine definitions with reusable outputs instead of monolithic root blocks.'
          },
          3: {
            title: 'Stage 03: Micro-Segmented 3-Tier Topology',
            status: 'CIDR: 10.0.1-3.0/24',
            desc: 'Separates <code>Axion UI VM</code> (10.0.1.0/24), dual Backend <code>Telemetry Query</code> + <code>Ingestion VMs</code> (10.0.2.0/24), and the isolated <code>Database VM</code> (10.0.3.0/24) on <code>Standard_B1s</code> nodes.'
          },
          4: {
            title: 'Stage 04: Inter-Tier NSG Policy & State Hygiene',
            status: 'State: Zero Secrets',
            desc: 'Enforces NSG security rules between Presentation, Processing, and Persistence tiers while excluding local state and credentials from Git via strict <code>.gitignore</code> rules.'
          }
        }
      },
      genesis: {
        heading: 'Genesis Enterprise IaC & Security Framework',
        meta: 'Custom .gitleaks.toml · tflint --recursive · trivy config --tf-vars · Azure Pipelines',
        simLabel: 'Simulate Security Gate',
        repoUrl: 'https://github.com/MihirMaurya-dev/genesis-iac-security-framework',
        repoLabel: 'genesis-iac-security',
        drawioSvg: 'diagrams/genesis-iac-security.drawio.svg',
        drawioFile: 'diagrams/genesis-iac-security.drawio',
        drawioAlt: 'Genesis Enterprise IaC Security Framework diagram showing Gitleaks, TFLint, Trivy config scan, Azure Pipelines, and modular Azure VM provisioning',
        drawioEditUrl: 'https://app.diagrams.net/?grid=0&pv=0&border=10&edit=_blank#R7Ztbk6I4G4B%2FTS7tConaeul5uqqn21Jnd%2Be76YoQMNWBsCFqu79%2BKxAQEEcdD%2B3Mt1fdvCEhefPwnoIA9%2FyPkSTh4qtwKAcIepI5APcBQhAgZART9g9NhFYqXTKHRkaWiJQQXLGwKLRFEFBbFWRESrEu3uYKXnxqSDy6I5jahNNCPy39kzlqkUhbjdzdXyjzFumTLWha5sR%2B96RYBuZ5AGHYgo71mDT7JB3L3B8tiCPWBRFxSKjYivYEF9KsIxAB1a14AGAH6DshwD0phCqI0gb%2Fo0e5VndJ2QANj7s%2FW7%2Bkgfq5IRRTnCZ9VoQvaaqPJlcAd%2BcANT39z4gGNGIRQHAQKCpDySIKEOz8s5T67xPpxY9oEj8EuAsQnFJ7KZnaAASHkvh0LeR7OipAw2zgpFssdkWgYli4kPE0mn8vRXIPRsjBlOZFpnsPge4jQLC3jJTwAYIPnl4ReY8elPD1SrNbJnpKEVvpCc%2BGzyx%2BWtY6k2ylZ9sTgcs8vQKbBLkZJ7NLJx1DoTYpiDFKVKvUAri7XjBFpyGxdetaEq2ShfK5aXYZ571skRi61iMiAHcjJcU7zbVYFLXx3GgmJ3ctt%2BG2jdy8lRZ6aBjJkPiMbwDuf6F8RRWz9eCEMy8AuM%2Bpq1cQhcRmgfccX%2FWteraoFZWKfuzFyyrjXcZrRIVPldSaNKOkSG7MCPXkcr19YdvY3LLIvawYmffMvFteNvCP%2BAZoaBBPWg%2B%2FAN5bRO2dF2DUmQ0AgtDKIzL98jSc1Z4Hw5m%2BGPS%2BTZ5m33dYiNbM5ySg8Y4SmW4QagHcLXJCpG0aWz%2FCwow3LLXPLaz3ogIbOG%2B3rF1sCvKpmbBVwgiWIeqJpWRUAgRf6PogSPB2IDVaOyChZqMKJHgJkg5i5PHDZnSvlaoyjKavLEt%2BZCfNHudEOTRToR6gFsUb3rFg%2BLFrVvtUUVtpc29zSvRG6ic%2BKHdFZBTvZBSthXSimxhIB7VQ%2FRTSKw2kdSyamUU4DU%2BrUcCz3tzFE1fg2byInTtIp3KPwFO5PPGKtZrcOstLsYlbc8dtnc3mdBMo8gGQjjjUJqRRKfIIiM8C7cBp4AppU5%2FGXF4fUxthXOnHTfByl5haqZ%2B9F07l6ghOTaxmp7FarabcWmKbLkWr22hTOD%2Bb1i4X9ntsMqn0WWTCz5fpyCgtjZ0dydybYIralgvtKkzNiu8SU2RVePtKTJs3wJR6ZqHU8cqpaMXKEYzEUtq0HCkoIj2a3ZxZ6NxG6%2FHTSE1ItRCeCAgfbKWliDK37fud5QmbISknOsktZu7XVS06R7WZEku6Ta3KlXSbWfjP1e0xBtZme5MdlE92xk%2FjwfPTy6DkXSevrzr76XWenweT%2B8t9mrjZdCsiQtKY11371819MCraw6rkp%2FGJyQ9xxGG3TXS1qBaykHIW0Ohhc8nMx%2Bzwuf7665IrVpsqXXlEsPcE0LDXBwj%2BQThziGLi%2BJrQQvjzZXSyg7aoNa%2FPT4H7XAedmIQTk%2FHD2Q6s4LF9myiSBkdEkfFNJghzqP5%2Foiu1CD6TjX7pL0Vmu07w%2FPy8xycseFBu3kaHUqyYQ2VUkisqJXGF9LOM%2FfpxZVas3MG2%2FthoNNv3gW05%2B2lVZD%2BogtvWbcLKKu88JlF0VEiU9i1GRJllLkZE2RtypYjooCPmZE55NzuHqfLuZd98%2F8GVL5yd%2FZvOOqM4vML5V%2FTra%2F%2Fbc2eiz1D%2B922i24ev3176ndnT68v9hVX7KhgF%2BS8YVjUP15Rx9eHETcIq%2F016h%2F2YL5wlN2Uw7csmo0%2F0Xe2HRpXzmoxKecSM6LrNSKyoDEhg09%2FTRRl7cF4heZdJq452mUzZvTaSq4Cq06H842Uw%2B8RS8h4sO44jqXavMIHotywT%2FxyEj%2FiuKYx%2BisLpXVI4Xc7j1UCAullxuMsCJz7H%2BA%2FJfScXuznnpyIZsvB0IsdP4%2Fvz1uPlnDNbn02MdYDKubBPK338Hzjpkn28OxpX%2Fk846a939yXCFyIdGlAn%2FjLLD5dKl%2BXGuu4RMRHLf8cPEC5hHxHaJRLDimSmWb9FbcM%2F7sgsy6ALVYxtIlSoYuSD0WvVMeqP9db804sPB7V73KnZPu1u1VjSb3Rt%2FWYRBv1g6i%2BA%2BzD%2BjlFffTd99P99zThMLzbpRaDkJtdJX37Pt227xVdpv2vs5b7x0lE7UpJNrm8oWKCiwz23sxqL5OOctAJfrxc9UDq7aqaOGjMtc54%2BZIxsssb9mo2pzpR7Ee7xWdxH%2B7hPvee1z%2BLPpB7hx8%2Fm%2FoI2rH7WXmbh96%2B5lY9N%2FOts5RG7%2BeZZb0d9y2FVnVpkH2wUTy2yw4xre6OkJf1RifXQym2wldvenOP5K79P27bfwtdgWIwtMWyf7WvKY1qNH%2F525Q6czZuH3rxjHE4l0tmJW8k%2BpZHtf0jfFOkmLB79oBY%2BG%2BnymFb6heInIx3Lcz9DS0fa%2FuQPD%2F4F',
        hclFilename: '.gitleaks.toml + Security Gates',
        hclCode: `[[rules]]
id          = "terraform-cleartext-password"
description = "Detects hardcoded secrets inside .tfvars / .tf files"
regex       = '''(?i)(admin_password|client_secret)\\s*=\\s*["'][^"']+["']'''

# CI Pipeline Verification Steps (azure-pipelines.yml)
# 1. gitleaks detect --config .gitleaks.toml
# 2. tflint --recursive
# 3. trivy config --tf-vars .\\env\\dev\\terraform.tfvars .`,
        mermaid: `flowchart LR
  GL["Custom .gitleaks.toml"] --> TFL["tflint --recursive"]
  TFL --> TRV["trivy config --tf-vars"]
  TRV --> ADO{"azure-pipelines.yml"}
  ADO --> DEV["env/dev Root Layer"]
  DEV --> MOD["RG -> VNET -> SNET / PIP -> VM"]`,
        stageLabels: [
          ['Gate 01', 'Gitleaks Rule'],
          ['Gate 02', 'TFLint + Trivy'],
          ['Gate 03', 'ADO Pipeline'],
          ['Gate 04', 'Azure Modules']
        ],
        stages: {
          1: {
            title: 'Gate 01: Custom .gitleaks.toml Secret Scanning',
            status: 'Secret Scan: Strict',
            desc: 'Applies custom regex rules (<code>terraform-cleartext-password</code>) across commits and <code>.tfvars</code> inputs before code leaves the developer workstation or pipeline agent.'
          },
          2: {
            title: 'Gate 02: Recursive TFLint & Trivy Config Validation',
            status: 'Compliance: Zero Drift',
            desc: 'Runs <code>tflint --recursive</code> for type/naming hygiene and <code>trivy config --tf-vars .\\env\\dev\\terraform.tfvars .</code> to catch permissive NSGs or misconfigured Azure resources early.'
          },
          3: {
            title: 'Gate 03: Multi-Stage Azure DevOps YAML Enforcement',
            status: 'Pipeline: azure-pipelines.yml',
            desc: 'Evaluates security exit codes sequentially before allowing <code>env/dev</code> root workspace execution.'
          },
          4: {
            title: 'Gate 04: Hardened Modular Provisioning (RG -> VM)',
            status: 'Deploy: Guardrailed',
            desc: 'Executes chained child modules (<code>RG</code>, <code>VNET</code>, <code>SNET</code>, <code>PIP</code>, <code>VM</code>) with approved variable bindings and governance tags.'
          }
        }
      },
      masterpipeline: {
        heading: 'Master_PipeLine — Monorepo IaC Matrix & FinOps Gate',
        meta: '.pre-commit-config.yaml · Dynamic GitHub Matrix · Infracost PR Bot · Azure Lock',
        simLabel: 'Simulate Matrix CI',
        repoUrl: 'https://github.com/MihirMaurya-dev/Master_PipeLine',
        repoLabel: 'Master_PipeLine',
        drawioSvg: 'diagrams/master-pipeline-cicd.drawio.svg',
        drawioFile: 'diagrams/master-pipeline-cicd.drawio',
        drawioAlt: 'Master_PipeLine diagram showing pre-commit hooks, GitHub Actions dynamic matrix path detection, Infracost PR delta comment bot, and Azure deploy',
        drawioEditUrl: 'https://app.diagrams.net/?grid=0&pv=0&border=10&edit=_blank#R7Zvdd6I4FMD%2FmjzaAwn48aiorXvaqae6szv70hMhYE4DYUOwdf76PeFLQKzM2Fo7sy899oaE5OaXm3tvAkCW%2F3ItcLi%2B4w5hAGqeoA5AYwChBiDMBAv6naRCPZfG1CFRJktFknMmaVgV2jwIiC0rMiwEf64%2B5nJWfWuIPbInWNiYkUo9Jf2LOnKdSvtm6ekbQr11%2FmZdy0pW2H7yBI%2BD7H0AIq2vOXovLfZx3lb2fLTGDn%2BuiLCDQ0k3xOKMi2wcAQ%2BIKkUToA2BelIDyBKcy4ooL%2FBfLMKUumvKBnDa7vli%2FIIE8ueakFQyktbZYBaTXB9dJgEarQDseurHHY4kEY9zGpJbqgapAQuCUQ9AbRhLHnCfxxGA2l3MJO2MqSC25GILoLYkQmCXCx9AzZoBOLXGAGojLvN3ADgtXpP0MxW7PJAJOoyLpFPdf2OePoMgdBAhZVFWPe%2FTXJCOxX2fqiZuOH%2BKyj0ebwPsU1t1F0tBX8pls8AV2OaRqjh%2F2Otp2qu8swkacpvjmABFlGJ1gEbPayrJIsS2Kn0WOARotJY%2By4pdyphVDA5prt6DGKBRJAV%2FIqUSncABWmUaKcld3TXdQSbP1qYOr8xMMsU%2BZVuAxjeEbYiktmocM%2BoFAI0ZcdUIohDbNPBuk%2F%2FGulEMakOEJC8HIdPrkNchuybcJzKZ%2F6yVHMxt1oKR%2Fvu8W7YDlD2yLi1ZBLPVlq0wr2j4NcoBnGagp6XHl4EfPkb63jJYLIfXEwA1TS8jYt3OJl%2BWCR%2BTjnV%2Fdzdb7qEQPVOf4YAkE4pFPj%2BwD9CoigkWdlbYf42KrL1prXylIzUV%2B9QgZOimuU9NtnQyarIO6zWKtDpDFo8FJQJA7Qt5PsqRdj6OzP4eR1A3mzjS3gKk4xStOX86bk6vQkE6dmKgOjYPXOpdbbHPmk1iVlfUJa9ZyIGB0apfFpXozIWqgU6UzPlQ18KXfYNasaMb48oAcLSzqO9vFQvbt8e30TPN7qClVdTbAlmYgR%2BDMicug9Lo7kGp9xug7L6JcTvOpHSPE1kCUu527LfCEfVXjns6jq4vy4Z4gxl1sKx4Iw6RxJadUNANlqTzRLZn2b1tiFDj7l2xtxfGqY7agmqcB9QwjtbHUbUYwUHuns2TKm%2FFqa6tBn39ZE7BBIKBBQaG8h8Zt5%2BIo35h9feW21gNOzWrZ7GimgP70Gj0LdPxXiSdEO7v7R9nRokfZiMljlcPPxuGDrWIx8ImDY6BxMIju%2Bdz61yabPWK3DfjQq65xwPMJjtpzYcsTf3eFHeNntFfZVPXckIEYVjFttWA%2FZ3VC09Sb6%2F3VmnJ3FuWd1FusoI9Vb7sIBx6OcGB5E70bLh9mfyvrOlzeqIB5trDuv04evl1enNNF3a7bYMGwuTJc%2BxPHOb0LD3Qc6rZwKwtf8mqrwhttKajnKQVfmGdprXHgEUdlrhT2Kv8HtSllstLXX8p%2FhKfHOW036P55kPSxPE5kQ%2FJvioPOfXwgIfkzUGbG51QoZxFnWCa%2B4xwLzFiSm%2F%2BDr6JMbVBLeG3J55r7qzj6iRhcXxmNMfgh23sJbOpt4dS17nn8G9TSv4GN%2Fs3O3NY8nAL69%2FIf80n%2BDA4OOuzgoLKDs5hYfz7Mlt%2BS1rrYD9NFOp19uZ8vLs%2FJcc0B0ZqOAMryT%2BjkmJeezY2IfXxHuVZHaDg9YirBtBSx6zJyw72Ly098JYK6NNlYFsQWRNb7Pgmk4OF5UmcfkJxAv1yKN8JRC99nKehmW8d0eksT4Kw1sStZ%2Fcs4gphhK82WhYziwCa17i8klok3Nwww20b0lz2WOJ3Z9uneM0GbHrMfg3bvRH5MmMRvCGq2i54K6h0P5JptE1iTzo4EwU8Ofw7OgSQc6K5m%2F5DzcAFIQnhJJxDED42WTjpqdNILd6Hmo%2B%2Bs8%2B%2Be5DVP02%2Bhx5qCd5bknRRcLKLPEAUZh6MgoxwFpfeb7pe1LXX4z58Pk8sLgg65gxX5JwyCesczvXq%2F8WrUmYKgFW%2BxS3tUruNVJ7IFDSUwtE3vtVt%2BH5jpnfMoCXfmLDlETi%2B0TGlwHyopzw%2BWf82cr3Hyjt3dv7inmw109s7kQ%2BLvx9kcfo%2BFihssxmMnv%2BP5gUH54MpsIvPhumycv34hlcsuu7z1Il4FpP3NgWiNQ%2FXT3jIaOESg46SuUqxvV4WguC99H0umLgBn%2B2TZvH58XH863noftuN7cKZLB92WDpPR6DAVprvmL%2BWr5nc%2FFCd%2B%2BKg%2Ftrl50HzrYHe9oKbgXbr%2BnVRc7BFpSf75g36lfC7yQuXfWU31%2BxtAYy25GU4CKbaqSMv%2F2ZW9x2Qdai9vdSgE3pbqhpwGyrQdq7nr1Zyn6av83NyElQWN8m86mqH5qTZ149WvLPagTAd5WLUJt4V238ZuPMLHNgdOzVgXZ0r1ODaPb%2F%2BH%2BqxQm1oVQGgOToa63qaOzMuHGj22SdA0Q73LEdSoLjbJ994N%2F6e6QmBvz1R3T6a63qaeR9MfTHUiL30ImLe0%2B%2BgSTf4D',
        hclFilename: '.github/workflows/terraform.yml',
        hclCode: `jobs:
  detect-changes:
    outputs:
      matrix: \${{ steps.set-matrix.outputs.folders }} # Only changed sub-projects
  plan-and-finops:
    needs: detect-changes
    strategy:
      matrix:
        working_dir: \${{ fromJson(needs.detect-changes.outputs.matrix) }}
    steps:
      - run: gitleaks & trufflehog & trivy & tflint
      - uses: infracost/actions/setup@v3 # Cost diff vs baseline
      - uses: actions/github-script@v7     # Post unified Plan + FinOps summary`,
        mermaid: `flowchart LR
  Pre[".pre-commit-config.yaml (v4.4+)"] --> Detect["Git Diff Matrix Path Detection"]
  Detect --> Scan["Gitleaks + TruffleHog + Trivy + TFLint"]
  Scan --> Plan["terraform plan + Infracost PR Bot"]
  Plan --> Apply["Main Merge: Azure Blob Lease + Production Apply"]`,
        stageLabels: [
          ['Stage 01', 'Pre-Commit'],
          ['Stage 02', 'Matrix Diff'],
          ['Stage 03', 'Infracost Bot'],
          ['Stage 04', 'Main Apply']
        ],
        stages: {
          1: {
            title: 'Stage 01: Local Pre-Commit Hooks (.pre-commit-config.yaml)',
            status: 'Local Gate: v4.4+',
            desc: 'Runs <code>trailing-whitespace</code>, <code>end-of-file-fixer</code>, <code>detect-private-key</code>, and <code>pre-commit-terraform</code> locally before commits enter pull requests.'
          },
          2: {
            title: 'Stage 02: Dynamic Git Diff Matrix & Parallel DevSecOps',
            status: 'Matrix: Changed Modules Only',
            desc: 'Detects changed Terraform project folders dynamically inside <code>.github/workflows/terraform.yml</code> and executes <strong>Gitleaks</strong>, <strong>TruffleHog</strong>, <strong>Trivy</strong>, and <strong>TFLint</strong> across only affected stacks.'
          },
          3: {
            title: 'Stage 03: Infracost FinOps Diff & GitHub PR Comment Bot',
            status: 'FinOps: PR Delta Posted',
            desc: 'Generates an <strong>Infracost</strong> monthly cost breakdown against <code>terraform plan</code> and posts unified summaries back to the Pull Request via <code>actions/github-script@v7</code>.'
          },
          4: {
            title: 'Stage 04: Protected Main-Branch Provisioning',
            status: 'Deploy: new/modules/infrastructure',
            desc: 'Acquires remote Azure Storage Blob state leases and applies verified infrastructure definitions (including <code>new/modules/infrastructure</code>) exclusively after merge approval.'
          }
        }
      },
      tflib: {
        heading: 'Terraform Module Library & Azure Load Balancer Lab',
        meta: 'Standard Load Balancer · Health Probes · Azure Pipelines PR Plan · State Lease',
        simLabel: 'Simulate LB Provisioning',
        repoUrl: 'https://github.com/MihirMaurya-dev/Terraform',
        repoLabel: 'Terraform & CI-CD',
        drawioSvg: 'diagrams/terraform-lb-iac.drawio.svg',
        drawioFile: 'diagrams/terraform-lb-iac.drawio',
        drawioAlt: 'Terraform Load Balancer Lab and Azure Pipelines CI-CD automation diagram',
        drawioEditUrl: 'https://app.diagrams.net/?grid=0&pv=0&border=10&edit=_blank#R5Zvdd6K6FsD%2FGh6dBYlYfUSt067rdFzamXPOfekKsMGsBsINoa3nrz8r4UNAHD2jtc7cl6o7YUN2ftkfCTXwJHr7LEiy%2FsJ9YAYyQ0F9A08NhEwDoUKwon9DLrRKaUZ9SAtZLpKcM0mTptDjcQyebMiIEPy12S3grHnXhISwI1h5hEHjOiX9g%2FpynUuHdq33HdBwXd7ZMosWl3jPoeBZXNzPQNgcmr51kzdHpNRV9E%2FXxOevDRHxSSLpC0w446IYR8xjUK341jAdQ%2FU0DTwRnMuGqGyI3ibAlLlbxjbQ7Lj%2B1fgFxPLnVEgqGeTXvBCWQWmPAZMGHrsGGoTqyyMIQQIuIq1pQKLEwGMDmZP73mSqPrkAA5nO35n%2BnFNXELEp1RhoVmnKFWhxwGOp6WBc6PsO%2FpfxvA9GyMcAdVFx%2BQQZ4xt1C058A5ljwkjsgVAS4irlZYcx4%2Br3HEgKuqP3DLFf7%2FE4m1P9BI0RrcF75i%2B1R88fs3x6jYPclAhqiEAZ0zLw%2BHVNJawS4qnWV0GUzrWMWNEcUMYm1WixGVg3iBh4nErBn6HWYgEaYbcwUU0eWIEdjAp5sR4t9MkuJDMSUbYx8PQO2AtI6inlhNEwNvCUQaBGkCbEo3E417%2BmVr8a1AsICW97wbLaYLfB%2Bgw8Aqkm3Sy0lDBuCg39%2FOfrdqmOcNFlXVumGBUrrFhVYaX4R2QbaFbAnbcegT57SnbIXz3eLgxkmlYdlMWyDcnXL4v5vfMwud0BIn2lESMx6GklopwlNDTwuAkLEV7ROPwRG4W%2BWavdtbCakF12MO5btr3LTrGiCnaKB7ZaLJltkiY8E1Qvrwd4PUiTeTma7OEOTaibJvMcOB3BkjjsRjVI30HQgHpEUh4byPyDi%2BeAqVjY6S0LDaIt%2BZHzxEPXD4Z1UY3QUqgU9FI9745lJm%2B7vvYzlXeZ8qGOp541bS0Copx9L6EJMBpD2kvEp03ELuI4PYRxp%2BNsQH7IcVrH0lp6in8HrGU3gO0PdoE1O4AdnMX9HebVWz8fEfd%2FGCLNlUfi82Frme5oaJ2M7eR%2BVUtFxiTVfOoxKJXfidB%2FGfWLJXgBYH00RP3OSJ%2BP%2BRqBtfCVEZtKIo%2FIVVuJ3xIiri4zV%2Fnl56KV2G4%2F8E6nlcdeJgTE3kZntd5zI%2FNgaoGZPZ6p53CEpAHx5LHIpmuSqK%2FehtHYB4EPg%2BvmlM%2FdSlCVSl8zqRdSLk%2FrGUOTdgsst%2B920T7Ag0FwJbS38gmE0A7t1qiD9pv%2BBWgHyYqBgh%2B2q93dkSMz5ZnwYCcZkUSEsO1c%2BfwaJOoGZTrIhVzzkMeE3W6lrbS1Bsv%2B8PsvpkMAI6qQbu4OvLNx0SnGrazYsm7NP72Tfav187H2PcpbR3trK1T3cNPlXwYy7x9mS6X0y9fpt%2Fnt6vqqqn2eq4gCv25VNTpcVg3sDyyrRHg44gvIV2hPBarEQOZMIdHO7k6M96M%2Bwe7pRdXEmalpJxGNw%2Fo6WEJIlWNQ%2B1IkDHXr%2Byem1UbTDvD9G9sejN4hVEenV1JdpX8Ho4NLRGrJnmKQhxn9%2FgCyPt%2BrzI2bkofVZ5XxCcoFlXv2Tj9wN%2BAL9QTvrSCMIJbg14ewYtS7ELAfUPqfDqyFr4xYHyJ%2BGFlZbvr38q2e%2FKorq%2FadTPKI5EDm1dLMSRK2qer9ex9i2VxQv1OdfzqdCF0TnSAZPi45jzqT8zJfaOXmlY%2F%2Bf698%2BqcYt7Jiy7pbf%2FJO5q2Wzy9Q%2BDB3b%2BWD6%2FHe%2Be%2B35a2Kno%2FOw9RZqmPU%2BVdHfYyduTpbUocFc6djW%2Beji6F9ofZXP2KyR03P2FEMYfsji6GA7p5Y7oTtmeCxzI%2B67xf6bD4OaJiJM9dDgT0C0z05fi8yl1GvsBIy72MJIi%2BDVpLEPhE60%2FzPN90WCkjTSwRyNLIC0%2Btivxj2%2BQN57jZO2sPsOGLCVlcgv1Ttnh3zbslcobPMGLQPGB8nCt87IEyudWXEXbi%2BU9IFF%2BoWS57JoqSvDUGdnL6ow4cH7quPBWfs962UzoBw16FTN8MXOnRKOGdHnDlVbxc5vp87KXOhr7yyculO77JmTNLefZxK9e6UDhFRkulDsked2F3Ex35AsXQGQLuqpW5AL1Qt2ccl9GVW2sroq4yildFvXfc7ZfRVHL32gmmws%2FqnNJWCull52POTpt%2BauGX7rct572qqtb4qOSMusHF18ttVFNSW4Ei%2FgHjtlRlI9mQ9HXPwZ3VOV%2B10r71WwstsLeQt5ZvO1idV08EblX8WV6rvfxl4aur5UL8WIGgEEpQmVThBLMXmz%2FqPbf%2F3mL99%2BkqtjhBkU7s24TRWwefQldunWvD8%2FaTSWd80vTUuX%2Bnu5uindFa7uYd1ak7zQe43rUa5su55nNYTejpmF62b9O1uTgv0KlhcGem%2FO9X2jd2i%2BmgCj9Zp4f5VUK3ltX%2BZKDVt%2Fz0F3%2F4D',
        hclFilename: 'terraform-loadbalancer-lab/main.tf',
        hclCode: `resource "azurerm_lb" "standard" {
  name                = "lb-std-prod"
  sku                 = "Standard"
  frontend_ip_configuration { name = "PublicIPAddress" }
}

resource "azurerm_lb_probe" "tcp" {
  loadbalancer_id = azurerm_lb.standard.id
  port            = 80
  protocol        = "Tcp"
}

resource "azurerm_lb_rule" "http" {
  loadbalancer_id                = azurerm_lb.standard.id
  backend_address_pool_ids       = [azurerm_lb_backend_address_pool.pool.id]
  probe_id                       = azurerm_lb_probe.tcp.id
  frontend_port                  = 80
  backend_port                   = 80
}`,
        mermaid: `flowchart LR
  Root["Terraform Monorepo (LB Lab + Azure Demo)"] --> Gates["azure-pipelines-pr.yml (TFLint + Checkov)"]
  Gates --> Lock["Azure Blob Remote State Lease"]
  Lock --> LB["Standard Load Balancer + Public IP"]
  LB --> Probes["TCP Health Probes + LB Rules -> Backend VM Pool"]`,
        stageLabels: [
          ['Stage 01', 'Mono Labs'],
          ['Stage 02', 'PR & State'],
          ['Stage 03', 'Standard LB'],
          ['Stage 04', 'Health Probes']
        ],
        stages: {
          1: {
            title: 'Stage 01: Multi-Lab Terraform Repository Structure',
            status: 'Repos: Terraform + CI-CD',
            desc: 'Combines <code>terraform-loadbalancer-lab</code>, <code>terraform-azure-demo</code>, and <code>resource-group</code> baseline scaffolds with automated Azure Pipelines validation.'
          },
          2: {
            title: 'Stage 02: Azure Pipelines PR Automation & Blob Lease',
            status: 'CI: azure-pipelines-pr.yml',
            desc: 'Runs automated <code>TFLint</code> and <code>Checkov</code> checks alongside <code>CI-CD</code> workflow gates while preventing concurrent state corruption via Azure Storage Blob leases.'
          },
          3: {
            title: 'Stage 03: Standard Load Balancer & Public Frontend IP',
            status: 'SKU: Standard LB',
            desc: 'Provisions an Azure Standard Load Balancer bound to a static Frontend Public IP and dedicated backend address pools across availability zones.'
          },
          4: {
            title: 'Stage 04: Active TCP Health Probes & Traffic Balancing',
            status: 'Probes: Port 80 Active',
            desc: 'Executes periodic TCP health checks against backend VMs and automatically removes unhealthy nodes from active Load Balancer NAT/rule rotation.'
          }
        }
      },
      iis: {
        heading: 'Windows .NET & Azure DevOps IIS Automation',
        meta: 'Velociraptor-Agent · XPlat Cobertura Coverage · Idempotent appcmd.exe Deploy',
        simLabel: 'Simulate IIS Pipeline',
        repoUrl: 'https://github.com/MihirMaurya-dev/azure-devops-iis-automation',
        repoLabel: 'azure-devops-iis',
        drawioSvg: 'diagrams/azure-devops-iis.drawio.svg',
        drawioFile: 'diagrams/azure-devops-iis.drawio',
        drawioAlt: 'Azure DevOps IIS Automation diagram showing Velociraptor-Agent running .NET Core build, XPlat Cobertura code coverage, and idempotent PowerShell appcmd.exe IIS deployment',
        drawioEditUrl: 'https://app.diagrams.net/?grid=0&pv=0&border=10&edit=_blank#R7Ztbb%2BI4FMc%2FjaXdkQY5NuHySIF2KvWCCt2ZeapMcgDvOHHWMQXm06%2BSOCEJodCWUtrdN3J8iS8%2Fn%2FO3HRDtessLxYLZtXRBIIKniruI9hAhGBFiDEP%2BGxKjlVrn3IXQ2BKTllJoHhSNjvR9cHTBxpSSi2K2iRTFtwZsChuGocMEFMpF1u%2Fc1bPE2rJzub8Bn87SN1vYpIyZ82uq5Nw370OE4hZ2rWaS7LG0LpM%2FnDFXLgom5rJA80foSiGV6YcvfYhSaR%2FhDopyYkS7SkpdMKUJ3rILIhru0mAjcr5f%2Fqz%2FCnz9sio01wKSMo9MzCEdj4bQiJ6NEWlMox%2Bd33MFiOAePN4GISJ4CGLy9ZsMNbiI4MvLISK4M9fSY5pLPy2PyHlWRdyGxDyRvo6xEFLFL2z8M5dJHkqISwHyJlO8S9BZExFcu%2BmPEMFdGTfox0AwHT8%2BgopwITjL2ZVjUHquWJTv%2BiqfxILA8dwaLCFrfQ8CIVe5lietTBsfY6BXKXoxPBANooXo2WLGNQwD5kSpC8UCRM9m2hMmecKF6GadpXhiNQlD9CzUSv6CXIoFpE3HZoRy9ok1sSdtYzfr0CI121jOmcfFCtHeNxCPoLkTVc4En%2FqI9gRMoh6EAXO4P72Kn3pWPevUIygNy61AWWWgy0BdgPRAqxUi2NSSQrgyNdSTx8V6ibapyTLLLU9KzMoyq2maVfwU0YicG6iT1N3Icx4%2BhNYG88NR56KPCMZWHpTh7f1dt5%2Bwy7wg4bhz0b8ZbSARLrgnmA%2FxxDKVzhNpIXpWxIUpxyS2nqLD1HdeSh9bNJqSTXoorVu2vUmPWVKGHtNgq0QTLrPUlXPFQSGCb2Cxkyd8PJ7s1gZPxLKreMKHAGofmoS%2F3O1DB4o5mjtQS7LjoRTz7c7SFFZly1O%2Bs11ndNzKm3J8psaogq9hPOsdCwfLTVd7zfSsEwT5ZWBMtRGEOiysD%2B4FAuLcb%2B84M%2Fe4gX69aduN9p6O09qX1bWneB6wKY0psI0NYK1WBbDNgzjAPXhl06iLO4H9C4R0uGKBluprJylzKFRpa%2BxOXo9qUYZ8574biUqCTWvxQEpxlJDuEEorQ3rB%2BZ4amVaL7Ilm4whoAjc9BXdaVvhVXSc4lHPlQJUj1kxNQVcin5vy6EVpQJRKz%2BRU%2Bkz019ZS4M4BsH2inzErCgSLNhHFndEx9A%2FZrn9I3r%2Bf3V9e9Ury58fgqhNJ8FF%2FeIIqqEEbjYm1ueCYPa5PnA%2BsgpqnLoM0hHtElZ7UN6Cj7Vv36hLVY9xGcclDxRYz06%2BNLct7n2szQgRfD5NGrpfGly%2BInH%2BpOWGg5N%2FHkT%2FWuF4pf7Yxf4AgQz6f%2FHHk425M1wcLLhTOFw5FqYXH7Zb1akoH87Hg4SyC8w7CuUjkec5bXzAdd2AGzq%2BjSCGXtEi98nQj6fFpUnpqUojsK4VItRRaO%2BOyFMrwfyMhlE3zhxBCdLsQonlv370969%2BN7u%2BiWu%2F6g9u7E5Q%2BE7sNuOr4MG%2F%2FgNLH3uMECL%2Br9Fl6YndIcUwMqTnpwXQtLneoiGKm%2BbURBZH6H%2FH%2BuTYCL%2BhxBY6WavVntK1Wmk%2BYo%2FeNI%2BGMBdFPZyW474Kiu6PJOFkoV%2BPMkN3V3M614H7KbpjntrhCSNuaYOdZK%2BT1IYi%2BIAS1ilhvHpRbjVZFBGodiWqXhbPdWEcKKZNHiZ7vxQVP7Kxo8w5r7nksno8RG3%2FaU6KXcLmHNGq%2BnzSi%2B0ojWi2NMmddVkZr3v8%2FIwofwvp2aVTPSyNzf9ofXN3%2BvD7Jm7FtO4%2BC%2FQMKo2ZjpzCy2pVXrccSRpGj3XkxJheghrOk8DkXyX47WL3jxVi7ZleFkC6iHWR3uQ86mI%2BR3V0sFvHnHXb381%2BE1V8QSMjOk6BG4z0vwuLPQHYTWvxcxAUvkPqg12HPPgzaAmgPJmwuotd8h3F8PRsd%2FpwfFc53OQB6PZyVKqeSzuOonPq%2BKqderXJSz7txE5Zj%2Fr9%2BAgT8wXrY56Rty31j7laxPMzr87e31pJJSvoBpFWLlBMsuf5hSka%2FfyLaw%2FH3YuBrtYqScPqwTnuL6dpWX1prRym2ypUNJPd1uLvkulWDqETunswurutsu1yNzYvqtOwnv7PcwDLp5PahjcnNRvcg7uOBPOyzT9oCdnZGXMY62zu9EdXZAc3hqI4fB6C4BxqUyfMpULfx4VEv12nZ1smjTh%2F2CZZbUF9v%2BsuspxH0raPk%2Fw68QGCzfniqy3WeigOP7bk%2FCKQ1rf%2BMQfv%2FAg%3D%3D',
        hclFilename: 'azure-pipelines-iis.yml + Deploy.ps1',
        hclCode: `pool:
  name: Default
  demands:
    - Agent.Name -equals Velociraptor-Agent

steps:
  - task: DotNetCoreCLI@2
    inputs:
      command: test
      projects: Practice.slnx
      arguments: '--configuration Release --collect "XPlat Code Coverage"'
  - task: PublishCodeCoverageResults@2
    inputs:
      summaryFileLocation: '**/coverage.cobertura.xml'
  - powershell: '& $env:SystemRoot\\System32\\inetsrv\\appcmd.exe add app /site.name:"Default Web Site" /path:/SimpleApp'`,
        mermaid: `flowchart LR
  Sln["Practice.slnx (MathApp, MathApp.Tests, SimpleApp)"] --> Agent["Velociraptor-Agent"]
  Agent --> Test["DotNetCoreCLI@2 + XPlat Cobertura Coverage"]
  Test --> Art["PublishPipelineArtifact (SimpleApp.zip)"]
  Art --> IIS["PowerShell appcmd.exe -> IIS Default Web Site/SimpleApp"]`,
        stageLabels: [
          ['Stage 01', 'Agent Demand'],
          ['Stage 02', 'Build & Test'],
          ['Stage 03', 'Cobertura Gate'],
          ['Stage 04', 'IIS appcmd']
        ],
        stages: {
          1: {
            title: 'Stage 01: Self-Hosted Windows Pool (Velociraptor-Agent)',
            status: 'Agent: Windows Runner',
            desc: 'Pins Azure Pipelines execution to the self-hosted <code>Velociraptor-Agent</code> runner with local .NET SDK, MSBuild, and IIS administration privileges.'
          },
          2: {
            title: 'Stage 02: .NET Solution Build & Unit Test Suite',
            status: 'Suite: Practice.slnx',
            desc: 'Restores and builds <code>MathApp</code>, <code>MathApp.Tests</code>, and <code>SimpleApp</code> under Release configuration and runs unit tests via <code>DotNetCoreCLI@2</code>.'
          },
          3: {
            title: 'Stage 03: XPlat Cobertura Code Coverage & Zip Artifact',
            status: 'Artifact: coverage.cobertura.xml',
            desc: 'Collects coverage telemetry via <code>--collect "XPlat Code Coverage"</code>, publishes interactive Cobertura reports inside Azure DevOps, and packages <code>SimpleApp.zip</code>.'
          },
          4: {
            title: 'Stage 04: Idempotent IIS Provisioning via appcmd.exe',
            status: 'Host: C:\\inetpub\\wwwroot\\SimpleApp',
            desc: 'Runs idempotent PowerShell scripts invoking <code>appcmd.exe</code> to bind the application pool and physical directory cleanly under <code>Default Web Site/SimpleApp</code>.'
          }
        }
      },
      flexzone: {
        heading: 'FlexZone — Production Cloud API & Cloudflare Edge',
        meta: 'Live at b18g119.online · Cloudflare WAF · Terraform Azure VM · PHP 8.x + MySQL',
        simLabel: 'Trace Live Request',
        repoUrl: 'https://github.com/MihirMaurya-dev/FlexZone',
        repoLabel: 'FlexZone (b18g119.online)',
        drawioSvg: 'diagrams/flexzone-cloud-api.drawio.svg',
        drawioFile: 'diagrams/flexzone-cloud-api.drawio',
        drawioAlt: 'FlexZone production cloud architecture diagram from browser JS frontend through Cloudflare CDN/WAF to Terraform Azure VM PHP 8.x REST API and MySQL 3307',
        drawioEditUrl: 'https://app.diagrams.net/?grid=0&pv=0&border=10&edit=_blank#R5ZpZc%2BI4EMc%2FjatmHpLSwWEeOZPMkgmLk7leUrItgzbCYmQ5gTzsZ9%2BSr%2FgiMAlhyOwbbslCsn%2Fd%2FVdbBu4vVmeSLOeXwqXcQGAmmWvggYEQMBBKDBZ7pLERptaQuTRIbLFJCcEVWxaNjvB96qiCjUgpHordPMGL%2F7okM1oxWA7htHCftn5lrprHVrOZ631O2Wye%2FjMESYtNnLuZFKGf%2FJ%2BBMDCBC9tx84KkYyX9gzlxxUPBRFyyVOye9gUXMlmHL3yqW%2FHQAF1D9wQG7kshVMGUNixWfcr14y49bAONduufrV9SX71sCMUUp%2FE994SHNH0eLa4M3LMN1JrpHyNOVz%2Bi1QFjiAwTGJ2GgcCY3WtTn4vQNRAYMeXTIDAQ6E4uDAQ%2B2NCcQdg5FT5nPv2YDmugUTZyNLXY7AlfRbRwIaN5tH6GIu6DEXIxpXlTcnsfGb12OgePE6knNHRn0VTTxmsqJfGEXOipPYZRny%2BX0V%2FrCXy2zvK9J%2BcTAwHzdBXPjSyW8Twv19bf49wa4vmmy4g4UeuUzYguqp8yNHDvYc4UtZbE0a0PkugR52rBk2aPcd7Plo2BB9uIGLgXKCnuaK4FUtTBdvKscnYPek2vk9gTR4XotJlYRmTB%2BNrAg3PK76lijh6ccDbzDTzg1NMrCJbEYf5sHF0NYCNb1D2Viq42EgfLxJeJO6NiQZVcGwgko6SUrpMRGvHlw5MPd3DSZZ7zX4wS10vcbZYN%2FBzyBhol1Met233Ce7x1Ki5xfTGcGggAmCelP74Yfr4uYdIfX90MRuPudKhJHJwNK2wED2zBiU%2BjN0xk%2BsKQaeBekRsinaTRfA6TZLxRqd2GWL%2BbKkYYN2CzWcUo8bIEo2TCsIQVKEPVF6FkVGpHog9bwQKHA6tpVsBCuFkHFtgHWduxCtn2UPuF%2BIxzYiDwydIAWa04SBUQmxOpTv8J6gNqMqAsW56Lr50GwbaZN%2BWATY16gJMgwqALwXJVDcfnNwMdbtkiwiHzkzMiSTEiX%2Fm2INJl%2FuwQATULmxVPaLSbzVZnx4AKd0U3jSC%2FRi9sFulFVXpBDb3tvYTFHWKitx3eQhbuDz4nE0Dga3e0P1i9ZocC%2B9WwFtVJns5%2FdfppakVDAhWhHCuKtycVdaAHnDpSk0UfI6mw3doNVfMQqFLvMVkodWflnUJ15QgEIpQOrQRpReSMqgr%2BuRetx0%2BzpJBqLmbCJ3z4ZC1l89xr3%2Fx6f%2BFtSMqJ3oMUN1Zvr47I40Z5hAqyeziddkdXU620uz9uIkGkZfexyaGC7PmT5FCnlFFq9BD8nXrID2bbc4rliCV1czu3aLu2r1wCgd0x4atzyURIpTe%2Bpn46jQbOu8GNT0I1F5I9RsvoceHc6V8H2Ei6yESN2o1kvOz9Z5M4Nuxb%2BEDzNwqf%2B8V2SG%2Fs0Fdhubzw4YL0N1Q9XsIqNm3Xe71Iz6ohJxMp7lnAhB%2BBOQ19xRYHkTnAQRjXVjg2xeJjALNO59SSeSidg3bTOWm%2BLgmdLPqWlE7K%2BxspnewNvwels6zu2FOpU4jxac3wW1r8PDaN08KtllcT8EnTbnjO%2B9U4zeb2mk%2FdVuRgGkfSQG3PH%2Fma83Ro6Zri0J9F29J9ZY%2FkTb82e1ihfYIAWGi1M6XBUvhBYe9sUSfOgBYNdGoJDlPggXajtsCzifvX55M4NOxd6bTrlE7rMKxSfwc9fsk8jzP%2FxNKkfaIiqvTlP5MMr4%2BuLmkpScldkOe0b33RTrZaCqny9qkIVVwOqjjgn1Sf3Ae%2BtXqojt9D6SG8ox5Ks3pJED2F6pIiyvzijSRRFqTegSRy7Y2KqJH3o0H3Wg837n7Xjccmhzbtfwv2dyiH2p2tcgi2ar%2BtHkgOLdbBT75Dkom%2FtSdfDy6JZGTQO7qqj8fp6jE%2BFmE5c7rQX%2B0%2BjP4KPlZnNRYO0Y9iEqcbjEF718wSzMlS%2F3TWnPkulXh7frFjHxrbmSE78XIVquhzRxKK0rMCR1E8imPLq3JSpyYl1R0mgGgvmmqntHQLb1E1aI6tHbIVrE1U6beIUprKNvRvvXOPW9IzV%2FDUfKZ2zolNeS%2FDLw9YfOSqgEsnOrNCV0x9S2ahf3838ADELb6Sa90E0ountrdInpvGS0ftSknWuXuXgvm6ELztzqdZTfQduZp9u8hzdl1P5IvGhI3WrmNGxMeL3PxoI6fInu5%2BpNwtut1FzdX7R1rBKvnHk757ax1X5yD%2FY6ibGOwd6vKYsGEeP9T4tlFJBJPB1YtBzzYmJdJzKuuNUM80wA65IOt7uFwQXU6oZAuqD3DEff4IX2qnn7326EuVMdOT0L%2FZlyJ77vx0OtLTWXU8%2FA8%3D',
        hclFilename: 'terraform/vm_nsg.tf + api/metrics.php',
        hclCode: `resource "azurerm_network_security_group" "web_nsg" {
  name = "nsg-flexzone-prod"
  security_rule {
    name                       = "AllowHTTPFromCloudflare"
    priority                   = 100
    access                     = "Allow"
    protocol                   = "Tcp"
    destination_port_range     = "80"
    source_address_prefixes    = var.cloudflare_ipv4_cidrs
  }
}
# PHP 8.x Endpoint Latency: <200ms p95 -> MySQL (flexzone schema, port 3307)`,
        mermaid: `flowchart LR
  UI["Vanilla JS + Chart.js SPA"] --> CF["Cloudflare DNS, SSL & WAF (b18g119.online)"]
  CF --> VM["Terraform Ubuntu Azure VM + Scoped NSG"]
  VM --> API["PHP 8.x REST API (<200ms · BMR/MET · CSV)"]
  API --> DB["MySQL / MariaDB (flexzone :3307)"]`,
        stageLabels: [
          ['Tier 01', 'SPA Client'],
          ['Tier 02', 'Cloudflare Edge'],
          ['Tier 03', 'PHP 8.x API'],
          ['Tier 04', 'MySQL :3307']
        ],
        stages: {
          1: {
            title: 'Tier 01: Browser Client (Vanilla JS ES6+ & Chart.js)',
            status: 'UI: SPA Telemetry',
            desc: 'Delivers interactive workout trends, Mifflin-St Jeor BMR/TDEE calculators, MET calorie estimation, and <code>Intro.js</code> guided onboarding with zero heavy frontend framework overhead.'
          },
          2: {
            title: 'Tier 02: Cloudflare CDN/WAF & Origin NSG Shield',
            status: 'Domain: b18g119.online',
            desc: 'Terminates TLS at Cloudflare edge proxies and restricts Azure VM origin ingress exclusively through Terraform-managed NSG allowlists.'
          },
          3: {
            title: 'Tier 03: PHP 8.x REST API (<200ms Latency)',
            status: 'API: <200ms p95',
            desc: 'Processes RESTful CRUD requests, user sessions, server-side fitness formulas, and streaming CSV data exports under 200ms.'
          },
          4: {
            title: 'Tier 04: Normalized MySQL / MariaDB Persistence (:3307)',
            status: 'DB: flexzone Schema',
            desc: 'Stores relational user profiles, workout logs, and telemetry aggregates inside a dedicated <code>flexzone</code> database bound locally on port <code>3307</code>.'
          }
        }
      },
      medikiosk: {
        heading: 'MediKiosk SIH 26047 — Edge Clinical Triage Pipeline',
        meta: '14-Digit ABHA ID · Multi-LLM Fallback (Groq + Gemini 1.5 Flash) · S-O-A-P · Doctor Queue',
        simLabel: 'Simulate Triage Flow',
        repoUrl: 'https://github.com/MihirMaurya-dev/medikiosk-sih26047',
        repoLabel: 'medikiosk-sih26047',
        drawioSvg: 'diagrams/medikiosk-sih26047.drawio.svg',
        drawioFile: 'diagrams/medikiosk-sih26047.drawio',
        drawioAlt: 'MediKiosk SIH 26047 architecture diagram showing Patient ABHA kiosk intake, FastAPI Groq/Gemini Multi-LLM orchestration, SOAP extraction, and Doctor Panel queue',
        drawioEditUrl: 'https://app.diagrams.net/?grid=0&pv=0&border=10&edit=_blank#R7VtJc%2BI4FP41quocSMkSBnNkTaiGkInpmcmpS9jCaGJbbllkmV8%2FJe82JtBhaTo1N%2FwkPUlP31slAO57rzeCBKspt6kLEHQEswEeAIQgQCghmOxfGhO1lLpmNg0TWkySnLuSBWWixX2fWrJEI0Lwl3K3JXfLswbEoRsE0yIuLY1T1L%2BYLVcx1dALvW8pc1bpzBpMWhbEenIEX%2FvJfABhaEBba8fNHkl5Jf3DFbH5S4lEbBJI9kz73OUi2YfPfapa8RDALlA9IcB9wbkskdIG77VPXSXuirABGu3XP9u%2FoL78GAvJpEvjMc%2FEXdNUHi1XAtxbANRy1I8ptdlXxsMngOAXc3wLEEQQtRTTPgK9NkDQHN%2BiFmy2r9LBAI2y8dECYvKS%2BzLChMtFNFvrx5rHfTBCNqa0SEqGp5OMSCi792OAYDd88y2AYI9YT9S3iyuZrl3JGpPJNBrguuq01bpvBP8RLUQt54Z6zGcAwVn%2F4ao4esAtyQVA8I81XdPCZuKFp%2FuJYCHfUihGYKJKqBrAvZcVk9QMiKVaXwQJAO6tpOcmzUvmuv1s%2FxgutTYiAPdCKfgTLbRoFHXwIhFagb7Ulvqyk9ATvdTQtZ5QRsRj7hvAg1vqPlPJLMWcuMzxAR64dKl2EAbEYr4zib4GWjPb1DMVkr5uBZhWBXgVYDeUe1SKN4BgwiUF5VvCoRl%2FvuQq28FJl1VBXTFKNC3RLidj%2FB7CARolII9bd6uA9%2FQ91DZUwJwP7wGCUCti4747Hw%2Fv5gDBr%2BOZ%2BRUgOBzcDDfAEL4wzyU%2BjY6UiPSEkAFwrwwUIqyk0XgPFwm%2FUaV9oWF1GJu4SfRoAzclupksWKvgCFZR1OdrwahSiTv6shNJ8HxI0o0NJCGs1yEJHgNKu3FE1nK125hqzcaAOUxZwW7vVvEdD2IDSbwgNpZ97oc0Mjc1pjRhJ6qU9ywrNhb20iiSCoBNiYpBI4xg0NVg8LppiO%2BJZNG6YOoNhn58QpmOMN%2Bmr9eRtTuH7bQQxrW2c5sO1NpObV%2FQZsbi54Cr6SXgNlubwIU1wE0BfmrcWisid%2BP2T84smsyL4Jy%2BKhyMfUmeaPyDimdGX44H2k6T4MXhoDVn%2FYfufGhmvr%2F7%2BM28zb4eqIoeRi5xwnMgNvPpG4httnW91blMxGqpN94F2dZRvPYeLtsi%2Fm7IDri19mKDZUYD4LfA5cQ%2BHkaXeofCxeGGVdDQEiyQjPthxRlMyELFHoNRCNBo7BGHngWoqKMtoVUH1GTPFwlUhC4JqNR7SnZKbaeatdZsHcGQr4VFayIKSYRD8%2F65yS4ct5okDeu4kCvucJ%2B4w5xaCT8Lh7%2Fdf%2F7EkQjqEpUUlzP9EwsYHSTgXI4VAecG5kQCzrTo1wp4P2uLtiZIqBj83T72HqJgdvptMh8nOfjw7mZ8N1QZ%2BKhrzrv346vLy5hauNVaapsmjeiL5tL6jTOmTtk81qRMWP%2BVKZMTFWV2%2BfGkdDNxiUcAgvgaH8%2BDJ0d8cJS5XjRMavGoFjUXTNUuERww4nLnPHUkjWqLZm1kuQ3dhztsdLDD1jf9tZbSiohsnymwdKi3Bx45d1TdNC8jjlwSri4uX49KoR63iRtXOksV0c%2BZnX8EkYZx0ZAMOQl2Y9KUYm3JtYjSWbMxa3QbykH3XeYzKwLA0HeYT48HUg0uOoZ2MEj73JdxMWFKhUOzxDykYci4%2F90mklz%2FE3KVvpmSi%2FMU5W1koGZtUT7e9YVAt5KmG3DTv6Ma%2F260zhOc4z2Dc1QbnOfBQTU4zzTiRMF55jEvPftpHibg1NmdW74Xkl3uZ37x1uQHF5Ofh2F30piPpyrVGcz685lyt%2F3ZnTmbXOAd0TYzVqL%2FhhlPq7P7kqhVe914poxnj3RnolCOYH7bUr2LvozCOkAjO7otbwTEjx6O5K8Bsvgj9uVx7DmNI9HPWWTHh6dCmzfjqO5mvH0O562Kj8EeYWf2XqIbBII%2FR4FmqXodY9mURK7Di4s9x34oSelC836t8jj45Y5Hd0NLQcPV1WeNOA%2FHrGbU1NvrQGucqd6u7xkQ4dqAqD7czBThRNFQdsCXHg3RpGJeiMzfFfRP1txzrqcO6%2BOW9NWgdq1CK%2FrK5N%2FJSPX7EeABjB5VUfXIQTXB9CNvO8WRbeOXcu0KQd4KYwPOfBnuHpmv6l6NKJSJ29VbNO096HyIp5a%2BetjNM4JmvMntoo3Qm0n3OMYjuvWpLQFGAcwH8Z5fJVXxnk506iyrCvf2O2%2FDXLKgbi97IVv0UPEb2ZK%2F6cQKsofq5J%2BPiSZ9StXB2vFVp7O35mxlqeudD7L8hcrISfD9424mL2JU1O60PiZz5v%2F7mBICW%2B1yYo6MwxWlylPT330AfzZYR%2FTCw%2F%2BUU%2F4nCzz8Dw%3D%3D',
        hclFilename: 'backend/triage_orchestrator.py',
        hclCode: `@app.post("/api/triage/intake")
async def process_kiosk_session(payload: PatientIntake):
    # Multi-LLM failover: Groq Llama 3.3 (dialogue) + Gemini 1.5 Flash (OCR)
    ocr_context = await gemini_ocr.extract_reports(payload.uploaded_docs)
    socrates_state = await groq_triage.evaluate_red_flags(
        abha_id=payload.abha_id, symptoms=payload.voice_transcript, ocr=ocr_context
    )
    soap_note = synthesize_soap_ayush(socrates_state) # Dashavidha Pariksha + S-O-A-P
    save_session_record("session_data.json", soap_note)
    return {"queue_status": "READY_FOR_DOCTOR", "soap": soap_note}`,
        mermaid: `flowchart LR
  Kiosk["14-Digit ABHA ID + Consent + Voice Intake"] --> OCR["Document Upload -> Gemini 1.5 Flash OCR"]
  Kiosk --> Triage["FastAPI + Groq Llama 3.3 (SOCRATES + AYUSH)"]
  OCR --> Triage
  Triage --> SOAP["Structured S-O-A-P Engine + session_data.json"]
  SOAP --> Doc["Real-Time /doctor-panel Queue & Instant Sign-Off"]`,
        stageLabels: [
          ['Stage 01', 'ABHA & Consent'],
          ['Stage 02', 'Multi-LLM Engine'],
          ['Stage 03', 'SOAP Synthesis'],
          ['Stage 04', 'Doctor Panel']
        ],
        stages: {
          1: {
            title: 'Stage 01: 14-Digit ABHA Verification & Voice/Doc Intake',
            status: 'Identity: ABDM Ready',
            desc: 'Validates patient 14-digit ABHA IDs and consent on a multilingual kiosk, capturing speech transcripts and scanned prescription images for downstream analysis.'
          },
          2: {
            title: 'Stage 02: FastAPI Orchestrator (Groq + Gemini Fallback)',
            status: 'AI: Resilient Failover',
            desc: 'Pairs <strong>Groq Llama 3.3</strong> for ultra-low-latency SOCRATES + AYUSH Dashavidha Pariksha red-flag dialogue with <strong>Google Gemini 1.5 Flash</strong> multimodal OCR.'
          },
          3: {
            title: 'Stage 03: Structured S-O-A-P Note & Red-Flag Extraction',
            status: 'Record: session_data.json',
            desc: 'Normalizes raw symptoms, vitals, and lab scans into structured Subjective, Objective, Assessment, and Plan clinical summaries persisted cleanly for physician review.'
          },
          4: {
            title: 'Stage 04: Real-Time Doctor Queue & 1-Click Sign-Off',
            status: 'Route: /doctor-panel',
            desc: 'Streams prioritized patient triage cards to the clinician dashboard so doctors inspect AI summaries and approve care plans without repetitive intake typing.'
          }
        }
      }
    };

    function renderStagePills(cfg) {
      if (!stagePillsBar || !cfg.stageLabels) return;
      stagePillsBar.innerHTML = cfg.stageLabels.map((pair, idx) => `
        <button type="button" class="stage-pill-btn" data-stage="${idx + 1}">
          <span class="stage-pill-num">${pair[0]}</span>
          <span class="stage-pill-title">${pair[1]}</span>
        </button>
      `).join('');

      stagePillsBar.querySelectorAll('.stage-pill-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          playClickSound(4400);
          selectArchStage(btn.getAttribute('data-stage'));
        });
      });
    }

    function selectArchStage(stageId) {
      if (stagePillsBar) {
        stagePillsBar.querySelectorAll('.stage-pill-btn').forEach(btn => {
          btn.classList.toggle('selected', btn.getAttribute('data-stage') === String(stageId));
        });
      }
      const cfg = projectConfigs[currentArchProject];
      const info = cfg && cfg.stages[stageId];
      if (info) {
        const iconMap = {
          devops: 'fa-layer-group',
          hubspoke: 'fa-network-wired',
          agentic: 'fa-robot',
          caf: 'fa-cubes',
          axion: 'fa-server',
          genesis: 'fa-shield-halved',
          masterpipeline: 'fa-code-branch',
          tflib: 'fa-scale-balanced',
          iis: 'fa-windows',
          flexzone: 'fa-cloud-bolt',
          medikiosk: 'fa-notes-medical'
        };
        const faIcon = iconMap[currentArchProject] || 'fa-diagram-project';
        const faFamily = currentArchProject === 'iis' ? 'fa-brands' : 'fa-solid';
        if (inspectorTitle) inspectorTitle.innerHTML = `<i class="${faFamily} ${faIcon}" style="color: var(--accent);"></i> ${info.title}`;
        if (inspectorStatus) inspectorStatus.textContent = info.status;
        if (inspectorRepoLink) inspectorRepoLink.href = cfg.repoUrl;
        if (inspectorRepoLabel) inspectorRepoLabel.textContent = cfg.repoLabel;
        if (inspectorDesc) inspectorDesc.innerHTML = info.desc;
      }
    }

    setArchViewMode = function (mode) {
      const modes = { svg: tabSvgBtn, hcl: tabHclBtn, mermaid: tabMermaidBtn };
      Object.entries(modes).forEach(([k, btn]) => {
        if (!btn) return;
        const isActive = k === mode;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });
      if (archSvgView) archSvgView.classList.toggle('hidden', mode !== 'svg');
      if (archHclView) archHclView.classList.toggle('active', mode === 'hcl');
      if (archMermaidView) archMermaidView.classList.toggle('active', mode === 'mermaid');
    };

    switchArchProject = function (projectKey, syncUrl = true) {
      if (!projectConfigs[projectKey]) return;
      currentArchProject = projectKey;
      const cfg = projectConfigs[projectKey];

      if (archModalHeading) archModalHeading.textContent = cfg.heading;
      if (archSubMeta) archSubMeta.textContent = cfg.meta;
      if (simBtnLabel) simBtnLabel.textContent = cfg.simLabel;
      if (hclFilenameEl) hclFilenameEl.textContent = cfg.hclFilename;
      if (hclCodeEl) hclCodeEl.textContent = cfg.hclCode;
      if (mermaidCodeEl) mermaidCodeEl.textContent = cfg.mermaid;
      if (drawioDiagramImg && cfg.drawioSvg) {
        drawioDiagramImg.src = cfg.drawioSvg;
        drawioDiagramImg.alt = cfg.drawioAlt || cfg.heading;
      }
      if (drawioFilenameLabel && cfg.drawioSvg) drawioFilenameLabel.textContent = cfg.drawioSvg;
      if (openDrawioUrlEl && cfg.drawioEditUrl) openDrawioUrlEl.href = cfg.drawioEditUrl;
      if (downloadDrawioBtn && cfg.drawioFile) {
        downloadDrawioBtn.href = cfg.drawioFile;
        downloadDrawioBtn.setAttribute('download', cfg.drawioFile.split('/').pop());
      }

      switchButtons.forEach(btn => {
        const key = btn.getAttribute('data-blueprint');
        btn.classList.toggle('active', key === projectKey);
      });

      renderStagePills(cfg);
      selectArchStage(1);

      if (syncUrl && window.history && window.history.replaceState) {
        const url = new URL(window.location.href);
        url.searchParams.set('bp', projectKey);
        window.history.replaceState(null, '', url.toString());
      }
    };

    switchButtons.forEach(btn => {
      const key = btn.getAttribute('data-blueprint');
      if (key) btn.addEventListener('click', () => switchArchProject(key, true));
    });

    if (tabSvgBtn) tabSvgBtn.addEventListener('click', () => setArchViewMode('svg'));
    if (tabHclBtn) tabHclBtn.addEventListener('click', () => setArchViewMode('hcl'));
    if (tabMermaidBtn) tabMermaidBtn.addEventListener('click', () => setArchViewMode('mermaid'));

    if (copyHclBtn && hclCodeEl) {
      copyHclBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(hclCodeEl.textContent).then(() => {
          showToast('Architecture HCL / spec snippet copied!');
        });
      });
    }

    if (copyMermaidBtn && mermaidCodeEl) {
      copyMermaidBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(mermaidCodeEl.textContent).then(() => {
          showToast('Mermaid.js diagram code copied!');
        });
      });
    }

    if (simulatePipelineBtn) {
      simulatePipelineBtn.addEventListener('click', () => {
        if (simRunning) return;
        simRunning = true;
        simulatePipelineBtn.disabled = true;
        setArchViewMode('svg');

        const activePills = stagePillsBar ? stagePillsBar.querySelectorAll('.stage-pill-btn') : [];
        activePills.forEach(p => p.classList.remove('sim-passed'));

        const steps = [1, 2, 3, 4];
        steps.forEach((stage, idx) => {
          setTimeout(() => {
            playClickSound(4300 + idx * 180);
            selectArchStage(stage);
            const currentPill = stagePillsBar ? stagePillsBar.querySelector(`.stage-pill-btn[data-stage="${stage}"]`) : null;
            if (currentPill) currentPill.classList.add('sim-passed');
            if (idx === steps.length - 1) {
              const msgs = {
                devops: 'Pipeline simulation complete: All 4 stages healthy!',
                hubspoke: 'Packet trace complete: Hub-Spoke peering & Key Vault Private Link verified!',
                agentic: 'Agentic SRE trace complete: MCP context -> LangGraph -> Gated PR!',
                caf: 'CAF Modular trace complete: Dev/Prod -> Bastion TLS & NAT Egress verified!',
                axion: 'Axion 3-Tier trace complete: Frontend -> Backend -> Database subnets verified!',
                genesis: 'Genesis Security Gate passed: Gitleaks, TFLint & Trivy clean!',
                masterpipeline: 'Matrix CI trace complete: Pre-commit -> Infracost Bot -> Azure Apply!',
                tflib: 'Load Balancer trace complete: Probes, Rules & Backend Pool healthy!',
                iis: 'IIS Pipeline trace complete: Cobertura Coverage -> appcmd.exe deployed!',
                flexzone: 'FlexZone trace complete: Cloudflare WAF -> PHP 8.x (<200ms) -> MySQL!',
                medikiosk: 'MediKiosk trace complete: ABHA -> Multi-LLM SOAP -> Doctor Queue!'
              };
              showToast(msgs[currentArchProject] || 'Architecture flow trace complete: All stages verified!');
              simRunning = false;
              simulatePipelineBtn.disabled = false;
            }
          }, idx * 600);
        });
      });
    }

    const bpParam = new URLSearchParams(window.location.search).get('bp');
    const initialBp = projectConfigs[bpParam] ? bpParam : 'devops';
    switchArchProject(initialBp, false);
  }

  // 11. Interactive DevOps Terminal (MihirOS v3.0 — Cross-Page Aware)
  const terminalModal = document.getElementById('terminal-modal');
  const openTerminalBtn = document.getElementById('open-terminal-btn');
  const closeTerminalBtn = document.getElementById('close-terminal-btn');
  const closeTerminalDot = document.getElementById('close-terminal-dot');
  const terminalOutput = document.getElementById('terminal-output');
  const terminalForm = document.getElementById('terminal-form');
  const terminalInput = document.getElementById('terminal-input');

  const cmdHistory = [];
  let historyIndex = -1;
  const knownCommands = [
    'help', 'terraform plan', 'keyvault --status', 'agents --status',
    'security --audit', 'resume', 'arch', 'net', 'agentic', 'caf',
    'exp', 'repos', 'skills', 'projects', 'whoami', 'contact', 'home', 'theme', 'clear'
  ];

  function openTerminal() {
    if (!terminalModal) return;
    lastFocusedBeforeModal = document.activeElement;
    terminalModal.classList.add('open');
    terminalModal.setAttribute('aria-hidden', 'false');
    if (terminalInput) setTimeout(() => terminalInput.focus(), 50);
  }

  function closeTerminal() {
    if (!terminalModal) return;
    terminalModal.classList.remove('open');
    terminalModal.setAttribute('aria-hidden', 'true');
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
    }
  }

  if (openTerminalBtn) openTerminalBtn.addEventListener('click', openTerminal);
  if (closeTerminalBtn) closeTerminalBtn.addEventListener('click', closeTerminal);
  if (closeTerminalDot) closeTerminalDot.addEventListener('click', closeTerminal);

  if (terminalModal) {
    terminalModal.addEventListener('click', (e) => {
      if (e.target === terminalModal) closeTerminal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      closeResumeModal();
      if (terminalModal && terminalModal.classList.contains('open')) {
        closeTerminal();
      } else {
        openTerminal();
      }
    } else if (e.key === 'Escape') {
      if (resumeModal && resumeModal.classList.contains('open')) closeResumeModal();
      if (terminalModal && terminalModal.classList.contains('open')) closeTerminal();
    }
  });

  if (terminalInput) {
    terminalInput.addEventListener('keydown', (e) => {
      playClickSound(4400);
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (cmdHistory.length > 0 && historyIndex < cmdHistory.length - 1) {
          historyIndex++;
          terminalInput.value = cmdHistory[cmdHistory.length - 1 - historyIndex];
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex > 0) {
          historyIndex--;
          terminalInput.value = cmdHistory[cmdHistory.length - 1 - historyIndex];
        } else {
          historyIndex = -1;
          terminalInput.value = '';
        }
      } else if (e.key === 'Tab') {
        e.preventDefault();
        const val = terminalInput.value.trim().toLowerCase();
        if (!val) return;
        const match = knownCommands.find(c => c.startsWith(val));
        if (match) terminalInput.value = match;
      }
    });
  }

  function appendLine(htmlContent) {
    if (!terminalOutput) return;
    const div = document.createElement('div');
    div.className = 'term-line';
    div.innerHTML = htmlContent;
    terminalOutput.appendChild(div);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function jumpToBlueprint(key, label) {
    if (archSection && switchArchProject && setArchViewMode) {
      appendLine(`<span class="term-add">✔ Switching Workbench to ${label}...</span>`);
      setTimeout(() => {
        closeTerminal();
        switchArchProject(key, true);
        setArchViewMode('svg');
        archSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 220);
    } else {
      appendLine(`<span class="term-add">✔ Navigating to Blueprints (${label})...</span>`);
      setTimeout(() => {
        window.location.href = `blueprints.html?bp=${encodeURIComponent(key)}`;
      }, 220);
    }
  }

  function runShellCommand(rawCmd) {
    const trimmed = rawCmd.trim();
    const cmd = trimmed.toLowerCase();
    if (!cmd) return;

    cmdHistory.push(trimmed);
    historyIndex = -1;

    appendLine(`<span class="term-prompt">mihir@devops</span>:<span class="term-path">~</span>$ ${trimmed}`);

    if (cmd === 'help') {
      appendLine(
`<span class="term-info">Available Commands:</span>
  <span class="term-add">terraform plan</span>    Simulate modular Hub-Spoke &amp; Key Vault plan
  <span class="term-add">keyvault --status</span> Inspect Zero-Secret Key Vault &amp; Private Link config
  <span class="term-add">agents --status</span>   Check Self-Hosted Build Agents &amp; pool: server gates
  <span class="term-add">security --audit</span>  Run shift-left policy checks (tfsec, Checkov, Gitleaks)
  <span class="term-add">arch</span>              Open Dual CI/CD Pipeline Blueprint
  <span class="term-add">net</span>               Open Azure Hub-Spoke &amp; Key Vault Topology
  <span class="term-add">agentic</span>           Open Agentic AI SRE &amp; Modular CAF Workflow
  <span class="term-add">exp</span>               Navigate to Experience &amp; Governance page
  <span class="term-add">projects</span>          Navigate to Systems &amp; Repositories page
  <span class="term-add">repos</span>             List public GitHub engineering repositories
  <span class="term-add">home</span>              Navigate back to Overview page
  <span class="term-add">resume</span>            Open Interactive Resume Viewer
  <span class="term-add">skills</span>            List core Cloud, IaC, DevSecOps &amp; AI stack
  <span class="term-add">whoami</span>            Display engineer profile &amp; contact details
  <span class="term-add">contact</span>           Copy email address &amp; show social endpoints
  <span class="term-add">theme</span>             Toggle light/dark mode
  <span class="term-add">clear</span>             Clear terminal output`
      );
    } else if (cmd === 'resume' || cmd === 'cv') {
      appendLine(`<span class="term-add">✔ Opening Resume Viewer...</span>`);
      setTimeout(() => {
        closeTerminal();
        openResumeModal('brief');
      }, 220);
    } else if (cmd === 'arch' || cmd === 'diagram') {
      jumpToBlueprint('devops', 'Dual CI/CD & JIT Agents');
    } else if (cmd === 'net' || cmd === 'topology' || cmd === 'hubspoke') {
      jumpToBlueprint('hubspoke', 'Azure Hub-Spoke & Zero-Secret Key Vault');
    } else if (cmd === 'agentic' || cmd === 'mcp') {
      jumpToBlueprint('agentic', 'Agentic SRE & Modular CAF');
    } else if (cmd === 'caf') {
      jumpToBlueprint('caf', 'Azure CAF Modular IaC');
    } else if (cmd === 'exp' || cmd === 'experience') {
      appendLine(`<span class="term-add">✔ Navigating to Experience &amp; Governance...</span>`);
      setTimeout(() => { window.location.href = 'experience.html'; }, 220);
    } else if (cmd === 'projects' || cmd === 'systems') {
      appendLine(`<span class="term-add">✔ Navigating to Systems &amp; Repositories...</span>`);
      setTimeout(() => { window.location.href = 'projects.html'; }, 220);
    } else if (cmd === 'home') {
      appendLine(`<span class="term-add">✔ Navigating to Home...</span>`);
      setTimeout(() => { window.location.href = 'index.html'; }, 220);
    } else if (cmd === 'keyvault --status' || cmd === 'keyvault') {
      appendLine(
`<span class="term-info">[Azure Key Vault — Zero-Secret Architecture]</span>
• Vault URI:         https://kv-hub-shared.vault.azure.net/
• DNS Resolution:    privatelink.vaultcore.azure.net (Public Access: Disabled)
• Auth Model:        Microsoft Entra ID RBAC (Secrets Officer / Secrets User)
• Runtime Retrieval: System-Assigned Managed Identity via IMDS
• Protection:        Soft Delete (90d) + Purge Protection Enabled`
      );
    } else if (cmd === 'agents --status' || cmd === 'agents') {
      appendLine(
`<span class="term-info">[Azure DevOps Self-Hosted Agent Pools &amp; Serverless Gates]</span>
✔ <span class="term-add">Velociraptor-Agent (Windows)</span> : Online · JIT PowerShell (tflint, gitleaks, tfsec)
✔ <span class="term-add">T-Rex-Agent (Linux Ubuntu)</span>   : Online · Native Checkov &amp; Terraform Runner
✔ <span class="term-add">ManualValidation@1 Gate</span>      : pool: server (0 worker threads locked during approval)`
      );
    } else if (cmd === 'skills') {
      appendLine(
`<span class="term-info">[Cloud &amp; IaC]</span>     Microsoft Azure, Modular Terraform (for_each), Azure Key Vault, CAF, Cloudflare
<span class="term-info">[CI/CD &amp; Agents]</span>  GitHub Actions (OIDC), Azure DevOps (YAML), Self-Hosted Agents (JIT)
<span class="term-info">[DevSec &amp; FinOps]</span> tfsec, Checkov, Gitleaks, TruffleHog, TFLint, Terratest, Infracost
<span class="term-info">[AI &amp; Runtime]</span>    MCP Servers, LangGraph SRE Agents, Docker/K8s (basics), Prometheus/Grafana
<span class="term-info">[OS &amp; Scripting]</span>  Linux (Ubuntu), Bash, PowerShell, Python, C++, PHP 8.x &amp; MySQL`
      );
    } else if (cmd === 'repos') {
      appendLine(
`<span class="term-info">[GitHub Repositories &amp; draw.io Blueprints — github.com/MihirMaurya-dev]</span>
01. <span class="term-add">master-devsecops-pipeline</span>    Dual OIDC &amp; ADO YAML CI/CD (type <span class="term-info">arch</span>)
02. <span class="term-add">azure-hub-spoke-architecture</span> Modular Hub-Spoke + Key Vault (type <span class="term-info">net</span>)
03. <span class="term-add">agentic-ai-devops</span>            MCP &amp; LangGraph self-healing SRE (type <span class="term-info">agentic</span>)
04. <span class="term-add">azure-caf-modular-iac</span>        Azure CAF Bastion + NAT Gateway (?bp=caf)
05. <span class="term-add">axion-enterprise-infra</span>       3-Tier Ubuntu B1s Azure IaC (?bp=axion)
06. <span class="term-add">genesis-iac-security</span>         Custom .gitleaks.toml + Trivy (?bp=genesis)
07. <span class="term-add">Master_PipeLine</span>              Matrix Terraform CI + Infracost (?bp=masterpipeline)
08. <span class="term-add">Terraform &amp; CI-CD</span>            Standard LB + PR Pipelines (?bp=tflib)
09. <span class="term-add">azure-devops-iis-automation</span>  .NET Cobertura + IIS appcmd.exe (?bp=iis)
10. <span class="term-add">FlexZone (b18g119.online)</span>    PHP 8.x &amp; MySQL API + Cloudflare (?bp=flexzone)
11. <span class="term-add">medikiosk-sih26047</span>           ABHA Multi-LLM Triage &amp; SOAP (?bp=medikiosk)`
      );
    } else if (cmd === 'whoami') {
      appendLine(
`<strong>Mihir Maurya</strong> — Cloud &amp; DevOps Engineer (Prayagraj, India)
• Role:      Cloud &amp; DevOps Engineer Intern @ DevOps Insiders (Jan 2026 – Present)
• Education: M.Sc. Computer Science @ University of Allahabad (2026–2028)
• Phone:     +91-9415909254 | Email: chhotuverma2238@gmail.com`
      );
    } else if (cmd === 'security --audit') {
      appendLine(
`<span class="term-muted">Running pre-merge DevSecOps gates (fetch-depth: 0)...</span>
✔ <span class="term-add">[gitleaks]</span>   0 secrets detected (.gitleaks.toml rules applied)
✔ <span class="term-add">[trufflehog]</span> 0 verified credentials in git history (--only-verified --fail)
✔ <span class="term-add">[tfsec]</span>      Passed Azure NSG &amp; Key Vault Purge Protection checks (SARIF uploaded)
✔ <span class="term-add">[checkov]</span>    Passed CIS Azure Benchmark (JUnit XML published to ADO Test Dashboard)
✔ <span class="term-add">[finops]</span>     plan.json parsed via Azure Retail Prices API &amp; Infracost`
      );
    } else if (cmd === 'terraform plan') {
      appendLine(`<span class="term-muted">Acquiring state lease in Azure Blob Storage (hub.tfstate)...</span>`);
      setTimeout(() => {
        appendLine(
`<span class="term-add">+ module.network.azurerm_virtual_network.hub</span>                    (for_each: 4 subnets)
<span class="term-add">+ module.spoke_networks["spoke-prod"].azurerm_virtual_network</span>   (peering + gateway transit)
<span class="term-add">+ module.key_vault.azurerm_key_vault.kv_hub_shared</span>              (RBAC + Purge Protection)
<span class="term-add">+ module.key_vault.azurerm_private_endpoint.kv_pe</span>               (privatelink.vaultcore.azure.net)
<span class="term-add">+ azurerm_application_gateway.appgw_waf</span>                         (3x Azure VM Backend Pool)

<span class="term-info">Plan:</span> <span class="term-add">5 to add</span>, 0 to change, 0 to destroy.
<span class="term-muted">✔ Saved binary plan to: $(TF_WORKING_DIR)-plan.tfplan</span>`
        );
      }, 260);
    } else if (cmd === 'contact') {
      navigator.clipboard.writeText('chhotuverma2238@gmail.com');
      appendLine(
`<span class="term-add">✔ Copied chhotuverma2238@gmail.com to your clipboard!</span>
• Phone:    +91-9415909254
• GitHub:   https://github.com/MihirMaurya-dev
• LinkedIn: https://linkedin.com/in/mihirmauryaa1`
      );
      showToast('Copied chhotuverma2238@gmail.com to clipboard!');
    } else if (cmd === 'theme') {
      toggleTheme();
      appendLine(`<span class="term-info">Theme switched to ${htmlElement.classList.contains('light') ? 'Light' : 'Dark'} mode.</span>`);
    } else if (cmd === 'clear') {
      if (terminalOutput) terminalOutput.innerHTML = '';
    } else {
      appendLine(`<span class="term-warn">Command not found: ${trimmed}.</span> Type <span class="term-info">help</span> for available commands.`);
    }
  }

  if (terminalForm) {
    terminalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!terminalInput) return;
      const val = terminalInput.value;
      terminalInput.value = '';
      runShellCommand(val);
    });
  }

  document.querySelectorAll('.cmd-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      runShellCommand(chip.getAttribute('data-cmd') || '');
    });
  });
})();
