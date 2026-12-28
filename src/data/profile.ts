export const SITE_URL = 'https://avishek.ami.bd';

export interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  detail: string;
  layer: 'client' | 'edge' | 'core' | 'store';
}

export interface ProjectScreenshot {
  src: string;
  label: string;
  alt: string;
  caption: string;
  presentation?: 'wide' | 'panel';
  width?: number;
  height?: number;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  status: 'Live' | 'Open Source' | 'Research' | 'Client Delivery';
  summary: string;
  problem: string;
  architectureSummary: string;
  highlights: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
  archNodes: ArchNode[];
  screenshots?: ProjectScreenshot[];
  links: {
    live?: string;
    github?: string;
  };
  seoKeywords: string[];
}

export const PROFILE = {
  name: 'Avishek Das',
  firstName: 'Avishek',
  lastName: 'Das',
  handle: 'notavishek',
  role: 'Software Engineer',
  headline: 'Co-Founder & Software Engineer at QbitKernels',
  motto: 'He who can have patience can have what he will.',
  photoPath: '/avishek.jpg',
  location: 'Chattogram, Bangladesh',
  timezone: 'Asia/Dhaka',
  email: 'avishekdas4203@gmail.com',
  phone: '+880 1537-360065',
  availability: 'Open to remote software engineering roles',
  siteUrl: SITE_URL,
  cvPath: '/Avishek_Das_CV.pdf',
  links: {
    github: 'https://github.com/notavishek',
    linkedin: 'https://www.linkedin.com/in/avishek-das-234247277/',
    qbitkernels: 'https://qbitkernels.com',
  },
  about:
    'Software Engineer and B.Sc. CSE graduate building full-stack web platforms, Node.js microservices, Chrome MV3 extensions, and multilingual NLP models. Co-Founder at QbitKernels, focused on clean architecture, application security, and automated testing.',
} as const;

export const EXPERIENCE = [
  {
    role: 'Co-Founder & Software Engineer',
    organization: 'QbitKernels',
    orgUrl: 'https://qbitkernels.com',
    period: 'Nov 2026 — Present',
    location: 'Chattogram, Bangladesh · Remote',
    summary:
      'Co-founded a software engineering studio building custom web platforms, backend systems, and responsive UI from initial architecture through deployment.',
    highlights: [
      'Designed and built full-stack web applications, reusable UI component libraries, and backend API workflows.',
      'Built and launched the MRSL Web Portal (mrsl.iiuc.ac.bd) for IIUC’s Materials Research & Simulation Lab (Dept. of EEE), bringing together faculty supervisors, researchers, current students, global alumni, publications, and lab milestones.',
      'Set frontend engineering conventions, code review practices, and deployment pipelines across studio projects.',
    ],
    featuredLink: {
      label: 'MRSL Web Portal',
      url: 'https://mrsl.iiuc.ac.bd',
    },
  },
] as const;

export const EDUCATION = {
  institution: 'International Islamic University Chittagong (IIUC)',
  shortName: 'IIUC',
  degree: 'B.Sc. in Computer Science & Engineering',
  period: '2022 — 2025',
  location: 'Chattogram, Bangladesh',
  thesisTitle: 'Multi-task Fusion Framework for Tri-lingual Bangla Hate Speech Detection',
  thesisSupervisor: 'Prof. Dr. Md. Monirul Islam',
  thesisRepo: 'https://github.com/notavishek/thesis',
  thesisSummary:
    'Fine-tuned xlm-roberta-base (270M parameters) in PyTorch & Hugging Face Transformers for joint Hate Type, Target Group, and Severity classification across Bangla, English, and Banglish on a curated, deduplicated, leak-free corpus of 90,710 samples unified from 6 benchmark datasets.',
} as const;

export const CERTIFICATIONS = [
  {
    title: 'Machine Learning with Python',
    issuer: 'Enhancing Digital Government & Economy (EDGE), Bangladesh Computer Council (ICT Division)',
    conductedBy: 'IICT, CUET',
    issued: 'June 2026',
    duration: '80-hour intensive program',
    credentialId: 'EDGE-DSTS-119-11821-00004',
    verifyUrl:
      'https://training.edge.gov.bd/storage/certificate/student-training/certificate_6a3a10cfab59d6.42639660.pdf',
  },
] as const;

export const SKILLS = [
  {
    group: 'Languages',
    items: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'C', 'C++', 'C#', 'SQL', 'HTML5', 'CSS3', 'LaTeX'],
  },
  {
    group: 'Frontend & Interactive',
    items: ['React', 'Next.js', 'Vue 3', 'Vite', 'Tailwind CSS', 'HTML5 Canvas API', 'Web Audio API', 'Recharts'],
  },
  {
    group: 'Backend, Data & Cloud',
    items: [
      'Node.js',
      'Express 5',
      'REST APIs',
      'PostgreSQL',
      'Upstash Redis (Lua)',
      'Supabase Realtime',
      'Docker',
      'Vercel Serverless',
      'Render',
      'Nodemailer (SMTP)',
    ],
  },
  {
    group: 'AI, ML & NLP',
    items: [
      'PyTorch',
      'Hugging Face Transformers',
      'XLM-RoBERTa',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'OpenCV',
      'Groq Llama 3.3',
      'Gemini API',
    ],
  },
  {
    group: 'Systems & Security',
    items: [
      'Chrome Extensions (MV3)',
      'SSE Stream Interception',
      'Argon2id & HMAC-SHA256',
      'AES-256-GCM & OAuth PKCE',
      'Rate Limiting & CSP',
      'Automated Testing (node:test)',
      'Git & System Architecture',
    ],
  },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'dotpost',
    index: '01',
    title: 'dOTPost',
    tagline: 'Open-source Email OTP verification engine with Redis Lua atomic verification, AES-256-GCM encrypted senders, and a live Deliverability Studio.',
    category: 'Backend · Security · Multi-Tenant SaaS',
    year: '2026',
    status: 'Live',
    summary:
      'Drop-in 6-digit Email OTP verification engine in Node.js (Express 5, Nodemailer, Upstash Redis, PostgreSQL) powering both a zero-account self-hosted track and a multi-tenant SaaS at dotpost.asf.run.',
    problem:
      'Teams either pay recurring email SaaS fees or roll fragile OTP tables vulnerable to parallel verification race conditions, alias flooding, and spam-folder deliverability drops.',
    architectureSummary:
      'Express 5 API backed by Upstash Redis Lua EVAL for indivisible single-use challenge verification, PostgreSQL for AES-256-GCM encrypted sender credentials and 7-day delivery traces, Google Workspace STARTTLS delivery, and a zero-framework web studio.',
    highlights: [
      'Binds crypto.randomInt 6-digit codes to 128-bit challenge IDs with HMAC-SHA256 and executes verify, attempt counting (<= 5), and single-use deletion atomically in one Upstash Redis Lua EVAL script, eliminating 20-way TOCTOU race conditions.',
      'Built full multi-tenant SaaS auth and vaulting: Argon2id password hashing, HS256 JWT with rotating refresh cookies, Google PKCE and GitHub OAuth, Cloudflare Turnstile signup checks, AES-256-GCM encrypted SMTP senders, and scoped otp_live API keys.',
      'Hardened delivery and abuse protection with Gmail dot/+alias normalization, sliding-window IP/recipient rate limits, 24-hour lockouts, 12 inline-CSS templates with sanitize-html allowlisting, live SPF/DKIM/DMARC DNS inspection, and spam-score X-Ray.',
      'Verified by 104 automated node:test tests covering 20-way parallel verify races, OAuth takeover protection, cross-tenant isolation, API-key privilege scoping, PostgreSQL TLS verification, XSS sanitization, and DNS/template scoring.',
    ],
    stack: ['Node.js 20+', 'Express 5', 'Upstash Redis (Lua)', 'PostgreSQL', 'Argon2id / AES-256-GCM', 'Docker', 'Vercel', 'node:test'],
    metrics: [
      { label: 'Automated Tests', value: '104 passing' },
      { label: 'Verify Engine', value: 'Atomic Redis Lua' },
      { label: 'Deploy Tracks', value: 'SaaS + Self-Host' },
      { label: 'Studio & DNS', value: '12 Templates + X-Ray' },
    ],
    archNodes: [
      {
        id: 'caller',
        label: 'Backend & Web Studio',
        sublabel: 'POST /otp/send & /verify',
        detail: 'Two-endpoint integration for any server plus a zero-framework web UI covering interactive OTP sandbox, 12-template Studio, API Keys, and per-sender Delivery Traces.',
        layer: 'client',
      },
      {
        id: 'api',
        label: 'Express 5 API & Auth',
        sublabel: 'Argon2id · PKCE · Turnstile',
        detail: 'Handles scoped otp_live keys, Google PKCE/GitHub OAuth, HS256 JWT rotating refresh sessions, Gmail dot/+alias normalization, and sliding-window rate limits.',
        layer: 'edge',
      },
      {
        id: 'redis-pg',
        label: 'Redis Lua + PostgreSQL',
        sublabel: 'Lua EVAL · AES-256-GCM',
        detail: 'Runs indivisible Lua verify/destroy scripts in Upstash Redis (immune to 20-way parallel races) while PostgreSQL stores AES-256-GCM encrypted senders and 7-day logs.',
        layer: 'store',
      },
      {
        id: 'smtp',
        label: 'Gmail SMTP & DNS X-Ray',
        sublabel: 'Port 587 · SPF/DKIM/DMARC',
        detail: 'Dispatches clean HTML + plaintext OTPs over STARTTLS with live SPF/DKIM/DMARC inspection, spam-score grading, and per-sender trace timelines.',
        layer: 'core',
      },
    ],
    screenshots: [
      {
        src: '/projects/dotpost-overview.png',
        label: 'Overview & Flow',
        alt: 'dOTPost homepage showing the 6-digit OTP verification overview and interactive Lock, Clean, Deliver, Verify delivery flow diagram',
        caption: 'Live overview at dotpost.asf.run showcasing the 4-stage Lock, Clean, Deliver, and Verify pipeline designed for Primary Inbox delivery.',
      },
      {
        src: '/projects/dotpost-studio.png',
        label: 'Template Studio',
        alt: 'dOTPost Template Studio with 12 built-in templates, Custom HTML option, live Desktop/360px/Dark inbox preview, and Grade A (100/100) Deliverability X-Ray',
        caption: 'Template Studio featuring 12 built-in templates, allowlisted Custom HTML mode, live inbox preview toggles, and Grade A (100/100) Deliverability X-Ray.',
      },
    ],
    links: {
      live: 'https://dotpost.asf.run',
      github: 'https://github.com/notavishek/dOTPost',
    },
    seoKeywords: ['dOTPost', 'Email OTP verification engine', 'Node.js Express 5 microservice', 'Upstash Redis Lua', 'PostgreSQL', 'Avishek Das'],
  },
  {
    slug: 'claude-continuity-bridge',
    index: '02',
    title: 'Claude Continuity Bridge',
    tagline: 'Zero-dependency local Node.js server + Manifest V3 Chrome/Brave Side Panel extension for cross-profile AI memory.',
    category: 'Systems · Browser Internals',
    year: '2026',
    status: 'Open Source',
    summary:
      'Local-first memory bridge that captures live claude.ai turns via MAIN-world SSE stream interception into atomic JSON threads and restores context across isolated browser profiles with live git diff injection.',
    problem:
      'Web AI chat histories are siloed per account and browser profile; switching profiles or resetting long sessions forces brittle copy-pasting and loses local repository state.',
    architectureSummary:
      'A zero-dependency loopback HTTP API (127.0.0.1:47800) communicates exclusively with an MV3 Service Worker over constant-time X-Bridge-Token auth, while a MAIN-world fetch wrapper clones SSE streams without disturbing the host page.',
    highlights: [
      'Clones fetch/SSE completion streams in the MAIN world, parsing Anthropic content_block_delta chunks while skipping internal thinking deltas and deduplicating by message ID.',
      'Persists threads with atomic disk writes, timestamped archives, pinning, and full-text search across titles, summaries, and messages.',
      'Embeds live git status and git diff from a local workspace via execFile("git") and injects thread-handoff.md directly onto the composer using DataTransfer.',
      'Hardened loopback boundary: binds strictly to 127.0.0.1, rejects non-extension Origin headers (403), prevents path traversal, and ships with a native node:test suite.',
    ],
    stack: ['Node.js (Zero Deps)', 'Chrome Extension MV3', 'Side Panel API', 'SSE / Fetch API', 'Git CLI', 'node:test'],
    metrics: [
      { label: 'NPM Runtime Deps', value: '0' },
      { label: 'Bind Scope', value: '127.0.0.1 only' },
      { label: 'Auth', value: 'Constant-time' },
      { label: 'Storage', value: 'Atomic JSON' },
    ],
    archNodes: [
      {
        id: 'interceptor',
        label: 'MAIN-World Interceptor',
        sublabel: 'Cloned fetch / SSE',
        detail: 'Intercepts completion streams without altering UI rendering, extracts text deltas, and relays verified payloads via window.postMessage.',
        layer: 'client',
      },
      {
        id: 'extension',
        label: 'MV3 Service Worker',
        sublabel: 'Side Panel + Content Relay',
        detail: 'Coordinates docked Side Panel UI, authenticates to localhost with X-Bridge-Token, and injects handoff files via DataTransfer.',
        layer: 'edge',
      },
      {
        id: 'loopback',
        label: 'Loopback HTTP API',
        sublabel: '127.0.0.1:47800 · Zero Deps',
        detail: 'Built solely on node:http, node:fs, node:crypto, and node:child_process. Enforces strict extension Origin checks and path-traversal protection.',
        layer: 'core',
      },
      {
        id: 'disk-git',
        label: 'Atomic Disk + Local Git',
        sublabel: 'JSON Threads + git diff',
        detail: 'Writes threads and archives atomically to disk and optionally embeds live git status and diff snapshots into one-click Markdown handoffs.',
        layer: 'store',
      },
    ],
    screenshots: [
      {
        src: '/projects/claude-bridge-panel.png',
        label: 'Chrome Side Panel',
        alt: 'Claude Continuity Bridge Chrome Manifest V3 Side Panel connected to 127.0.0.1 showing thread search, recording controls, context summary, Include git diff, and one-click handoff buttons',
        caption: 'Docked Manifest V3 Side Panel connected to 127.0.0.1 showing thread search, live recording controls, optional git diff toggle, and one-click Resume / Markdown handoff actions.',
        presentation: 'panel',
        width: 417,
        height: 565,
      },
    ],
    links: {
      github: 'https://github.com/notavishek/claude-continuity-bridge',
    },
    seoKeywords: ['Claude Continuity Bridge', 'Chrome Extension Manifest V3', 'SSE interceptor', 'Zero dependency Node.js', 'Avishek Das'],
  },
  {
    slug: 'bangla-hate-speech-thesis',
    index: '03',
    title: 'Tri-lingual Multi-task Hate Speech Detection',
    tagline: 'Undergraduate CSE thesis fine-tuning XLM-RoBERTa (270M) across 90,710 Bangla, English, and Banglish samples.',
    category: 'Applied AI · NLP Research',
    year: '2025',
    status: 'Research',
    summary:
      'Multi-task Transformer fusion framework jointly classifying Hate Type, Target Group, and Severity across native Bangla, English, and Romanized Banglish social media text.',
    problem:
      'South Asian online discourse mixes Bangla script, English, and Romanized Banglish in the same thread, while existing datasets are fragmented, imbalanced, and single-task.',
    architectureSummary:
      'Combined 6 benchmark corpora into a deduplicated, zero-leakage 90,710-sample schema, then fine-tuned xlm-roberta-base (270M) with multi-task prediction heads and Weights & Biases tracking.',
    highlights: [
      'Unified 6 datasets (BLP25 Subtask 1B, Bengali Hate v1.0 & v2.0, OLID, ETHOS, BanTH) into a shared schema spanning Hate Type (6 classes), Target Group (4 classes), and ordinal Severity (4 levels).',
      'Eliminated cross-split data leakage, duplicates, and label conflicts across 90,710 cleaned samples (54k train / 36k validation & test) with controlled class imbalance (2.2–2.8x).',
      'Switched the backbone from XLM-RoBERTa Large (550M) to Base (270M) for the 54k training regime, cutting training time by half while reducing overfitting.',
      'Supervised by Prof. Dr. Md. Monirul Islam at International Islamic University Chittagong (IIUC).',
    ],
    stack: ['Python', 'PyTorch', 'Hugging Face Transformers', 'XLM-RoBERTa Base', 'Scikit-learn', 'Pandas', 'W&B'],
    metrics: [
      { label: 'Unified Corpus', value: '90,710 rows' },
      { label: 'Source Datasets', value: '6 merged' },
      { label: 'Backbone', value: '270M params' },
      { label: 'Data Leakage', value: '0 duplicates' },
    ],
    archNodes: [
      {
        id: 'corpora',
        label: '6 Source Corpora',
        sublabel: 'Bangla · English · Banglish',
        detail: 'Ingests BLP25 1B, Bengali Hate v1/v2, OLID, ETHOS, and BanTH across native script and Romanized text.',
        layer: 'client',
      },
      {
        id: 'unify',
        label: 'Schema Unification',
        sublabel: '90,710 Clean Samples',
        detail: 'Strips artifacts, resolves label conflicts, removes exact/near duplicates, and builds stratified zero-leakage splits.',
        layer: 'edge',
      },
      {
        id: 'xlmr',
        label: 'XLM-RoBERTa Base',
        sublabel: '270M · Dropout 0.2',
        detail: 'Shared cross-lingual Transformer encoder fine-tuned on GPU with checkpointing and W&B telemetry.',
        layer: 'core',
      },
      {
        id: 'heads',
        label: 'Multi-task Heads',
        sublabel: 'Type · Target · Severity',
        detail: 'Jointly outputs Hate Type category, Target Group classification, and ordinal Severity level from one inference pass.',
        layer: 'store',
      },
    ],
    links: {
      github: 'https://github.com/notavishek/thesis',
    },
    seoKeywords: ['Bangla Hate Speech Detection', 'XLM-RoBERTa multi-task', 'Banglish NLP thesis', 'IIUC CSE', 'Avishek Das'],
  },
  {
    slug: 'mrsl-web-portal',
    index: '04',
    title: 'MRSL Web Portal — IIUC',
    tagline: 'Centralized institutional research portal for the Materials Research & Simulation Lab (Dept. of EEE, IIUC).',
    category: 'Production Delivery · QbitKernels',
    year: '2026',
    status: 'Client Delivery',
    summary:
      'Production web platform built and launched through QbitKernels for IIUC’s Materials Research & Simulation Lab, organizing faculty supervisors, researchers, current students, global alumni, publications, and lab milestones.',
    problem:
      'Academic research labs often scatter publications, alumni rosters, faculty profiles, and project updates across disconnected spreadsheets and static pages.',
    architectureSummary:
      'Structured full-stack web platform and responsive UI built for clear navigation across publication catalogs, member directories, and lab updates.',
    highlights: [
      'Delivered end-to-end as Co-Founder & Software Engineer at QbitKernels from architectural planning and UI/UX design through live launch at mrsl.iiuc.ac.bd.',
      'Organized multi-role academic directories (faculty supervisors, researchers, current students, and global alumni) alongside publications and lab milestones.',
      'Officially recognized at the university launch event before IIUC’s Vice Chancellor, Pro-Vice Chancellor, Registrar, and Treasurer.',
    ],
    stack: ['Full-Stack Web', 'System Architecture', 'Responsive UI/UX', 'Production Deployment'],
    metrics: [
      { label: 'Institution', value: 'IIUC (Dept. EEE)' },
      { label: 'Delivery', value: 'QbitKernels' },
      { label: 'Status', value: 'Live in Production' },
      { label: 'Domain', value: 'mrsl.iiuc.ac.bd' },
    ],
    archNodes: [
      {
        id: 'directory',
        label: 'Academic Directory',
        sublabel: 'Faculty · Students · Alumni',
        detail: 'Structured profiles connecting supervisors, active lab researchers, and global alumni cohorts.',
        layer: 'client',
      },
      {
        id: 'publications',
        label: 'Research & Milestones',
        sublabel: 'Publications Index',
        detail: 'Organizes laboratory research outputs, institutional achievements, and lab milestones for clear discovery.',
        layer: 'edge',
      },
      {
        id: 'ui',
        label: 'Responsive UI System',
        sublabel: 'Editorial Academic Design',
        detail: 'Built for accessible, fast-loading navigation across desktop and mobile devices for faculty and prospective students.',
        layer: 'core',
      },
      {
        id: 'prod',
        label: 'Institutional Hosting',
        sublabel: 'mrsl.iiuc.ac.bd',
        detail: 'Deployed to IIUC’s official subdomain with clean maintainability and handover support from QbitKernels.',
        layer: 'store',
      },
    ],
    screenshots: [
      {
        src: '/projects/mrsl-hero.png',
        label: 'Portal Homepage',
        alt: 'MRSL Web Portal homepage for IIUC Materials Research and Simulation Lab showing live member metrics, alumni reach, and ISI/SCOPUS publication quartile breakdown',
        caption: 'Live homepage at mrsl.iiuc.ac.bd featuring live lab member counts, alumni reach, ISI/SCOPUS publication quartile metrics, and news ticker.',
      },
      {
        src: '/projects/mrsl-publications.png',
        label: 'Publications Index',
        alt: 'MRSL Web Portal searchable publications directory with year, research area, type filters, and SCOPUS Q1 journal badges',
        caption: 'Searchable and filterable publications directory organized by year, research area, publication type, and journal indexing badges.',
      },
    ],
    links: {
      live: 'https://mrsl.iiuc.ac.bd',
    },
    seoKeywords: ['MRSL Web Portal', 'mrsl.iiuc.ac.bd', 'QbitKernels', 'IIUC research portal', 'Avishek Das'],
  },
  {
    slug: 'cv-forge',
    index: '05',
    title: 'CV Forge',
    tagline: 'Browser-based LaTeX CV builder with real-time .tex synthesis, AI suggestions, and zero-dependency Python PDF proxy.',
    category: 'Developer Tools · LaTeX · AI',
    year: '2026',
    status: 'Live',
    summary:
      'Self-hosted LaTeX resume builder shipped on a custom domain (cvforge.pro.bd) allowing engineers to draft, refine with LLM suggestions, preview inline, and compile publication-grade LaTeX PDFs without installing TeX.',
    problem:
      'LaTeX produces clean, parser-friendly resumes, yet installing a multi-gigabyte TeX distribution or fighting CORS blocks in browser compilers adds unnecessary friction.',
    architectureSummary:
      'Zero-build Vue 3 reactive client updates a customizable LaTeX template on every keystroke, sends rendered source to a stdlib-only Python proxy that inlines custom cv.sty macros, and streams compiled PDFs back from latexonline.cc.',
    highlights: [
      'Reactive Vue 3 form with conditional section omission so empty sections stay out of both the live .tex preview and compiled PDF.',
      'Zero third-party Python dependencies: custom http.server + urllib proxy inlines cv.sty at compile time and bypasses browser CORS cleanly.',
      'Integrated LLM content suggestions (Groq Llama 3.3 / Gemini) to sharpen professional summaries, experience highlights, and project bullets.',
      'Deployed live on Render with a custom .pro.bd domain and bundled Inter typography.',
    ],
    stack: ['Vue 3', 'Python 3 (stdlib)', 'LaTeX', 'Groq Llama 3.3', 'Gemini API', 'Render'],
    metrics: [
      { label: 'Python Deps', value: '0 (stdlib only)' },
      { label: 'CV Sections', value: '6 dynamic' },
      { label: 'Domain', value: 'cvforge.pro.bd' },
      { label: 'Build Step', value: 'Zero-build Vue 3' },
    ],
    archNodes: [
      {
        id: 'form',
        label: 'Vue 3 Reactive Form',
        sublabel: 'Live {{placeholder}} Engine',
        detail: 'Updates LaTeX source on every keystroke and conditionally strips empty sections before compilation.',
        layer: 'client',
      },
      {
        id: 'llm',
        label: 'AI Suggestion Assist',
        sublabel: 'Groq Llama 3.3 / Gemini',
        detail: 'Generates concise, role-aligned bullet improvements and summary drafts directly within form fields.',
        layer: 'edge',
      },
      {
        id: 'proxy',
        label: 'Python Stdlib Proxy',
        sublabel: 'http.server · cv.sty Inliner',
        detail: 'Inlines custom LaTeX style definitions into the payload and forwards requests server-side to avoid CORS errors.',
        layer: 'core',
      },
      {
        id: 'latex',
        label: 'LaTeX Online Compiler',
        sublabel: 'PDF Binary Stream',
        detail: 'Compiles the self-contained .tex document and streams application/pdf back to an inline preview iframe and one-click download.',
        layer: 'store',
      },
    ],
    screenshots: [
      {
        src: '/projects/cv-forge-editor.png',
        label: 'LaTeX Editor',
        alt: 'CV Forge Vue 3 form editor with live LaTeX source preview, AI Suggest button, and PDF compiler controls',
        caption: 'Reactive Vue 3 resume form paired with live LaTeX source rendering, AI content suggestions, compiler log, and one-click PDF export.',
      },
    ],
    links: {
      live: 'https://www.cvforge.pro.bd/',
      github: 'https://github.com/notavishek/CV-Forge',
    },
    seoKeywords: ['CV Forge', 'LaTeX CV Builder', 'Vue 3 Python', 'cvforge.pro.bd', 'Avishek Das'],
  },
  {
    slug: 'typeshooter',
    index: '06',
    title: 'TypeShooter',
    tagline: '60fps HTML5 Canvas typing space shooter with real-time 1v1 WebSocket multiplayer and procedural audio.',
    category: 'Real-Time Web · Interactive Systems',
    year: '2026',
    status: 'Live',
    summary:
      'Browser arcade typing game where each accurate keystroke fires projectiles at advancing alien waves, featuring Normal, escalating Survival, and real-time online 1v1 Versus rooms over Supabase Realtime.',
    problem:
      'Standard typing tests feel passive, while high-frequency 60fps Canvas games inside React suffer from stale closures, frame drops, and heavy multiplayer server overhead.',
    architectureSummary:
      'Decoupled custom HTML5 Canvas loop synced with React 19 via a hybrid useRef + state pattern, procedural Web Audio API sound synthesis (zero audio file payloads), and serverless 6-letter room-code multiplayer on Supabase Realtime Broadcast.',
    highlights: [
      'Eliminated stale-closure bugs in high-frequency Canvas frame loops by pairing mutable refs with targeted React HUD state updates.',
      'Built serverless 1v1 online Versus rooms (6-letter join codes, synchronized countdowns, live progress broadcasts) using Supabase Realtime WebSockets with zero database tables required.',
      'Synthesized laser, impact, and explosion SFX procedurally via the Web Audio API and rendered post-game WPM-over-time analytics graphs directly on Canvas.',
      'Curated 90 tiered paragraphs across 3 difficulty levels with persistent global leaderboard tracking and zero-config Vercel CI/CD.',
    ],
    stack: ['React 19', 'Vite', 'HTML5 Canvas API', 'Web Audio API', 'Supabase Realtime', 'Vercel'],
    metrics: [
      { label: 'Game Modes', value: '3 (incl. 1v1)' },
      { label: 'Frame Target', value: '60 fps Canvas' },
      { label: 'Audio Assets', value: '0 KB (Procedural)' },
      { label: 'Paragraph Pool', value: '90 tiered' },
    ],
    archNodes: [
      {
        id: 'input',
        label: 'Typing Engine Hook',
        sublabel: 'useTypingEngine · useRef',
        detail: 'Tracks keystrokes, accuracy, WPM samples, and pendingBullets without triggering stale closures inside requestAnimationFrame.',
        layer: 'client',
      },
      {
        id: 'canvas',
        label: 'Canvas Game Engine',
        sublabel: '60fps Loop · Homing AI',
        detail: 'Drives procedural starfield, homing alien waves, auto-aimed projectile physics, and particle explosions.',
        layer: 'core',
      },
      {
        id: 'audio',
        label: 'Web Audio Synthesizer',
        sublabel: 'Procedural SFX',
        detail: 'Generates firing, hit, and explosion tones in real time using oscillator nodes with zero network asset latency.',
        layer: 'edge',
      },
      {
        id: 'realtime',
        label: 'Supabase Realtime',
        sublabel: 'WebSocket Broadcast',
        detail: 'Synchronizes 6-letter multiplayer room handshakes, countdown ticks, and live race completion bars across players globally.',
        layer: 'store',
      },
    ],
    screenshots: [
      {
        src: '/projects/typeshooter-menu.png',
        label: 'Game Lobby',
        alt: 'TypeShooter landing menu with Normal Mode, Survival Mode, Versus Mode, and Leaderboard',
        caption: 'Mode selection lobby offering Normal, Survival, real-time 1v1 Versus multiplayer rooms, and global leaderboard.',
      },
      {
        src: '/projects/typeshooter-gameplay.png',
        label: 'Canvas Engine',
        alt: 'TypeShooter live 60fps HTML5 Canvas gameplay with spaceship, alien wave enemies, HUD stats, and typing prompt',
        caption: '60fps HTML5 Canvas gameplay loop tracking WPM, accuracy, streak, and advancing alien waves in real time.',
      },
    ],
    links: {
      live: 'https://type-shooter.vercel.app',
      github: 'https://github.com/notavishek/TypeShooter',
    },
    seoKeywords: ['TypeShooter', 'React HTML5 Canvas game', 'Supabase Realtime multiplayer', 'Web Audio API', 'Avishek Das'],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
