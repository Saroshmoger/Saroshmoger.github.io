export const CANDIDATE = {
  fullName: 'Sarosh Korga Moger',
  shortName: 'Sarosh Moger',
  roleLine: 'SDE-1 · Cloud Automation & Validation',
  subRoleLine: 'QA Automation (SDET) & AI Quality Engineer',
  location: 'Bengaluru, Karnataka, India',
  email: 'saroshmogers@gmail.com',
  phone: '+91 8867278718',
  phoneHref: 'tel:+918867278718',
  linkedin: 'https://www.linkedin.com/in/sarosh-moger02002',
  github: 'https://github.com/Saroshmoger',
  resumeUrl: '/Sarosh_Korga_Moger_Resume_1page_SDE1.pdf',
  resumeFilename: 'Sarosh_Korga_Moger_Resume_1page_SDE1.pdf',
};

export interface SelectedWorkItem {
  id: string;
  title: string;
  eyebrow: string;
  metric: string;
  description: string;
  tags: string[];
  span: 'wide' | 'narrow';
  motif: 'pipeline' | 'mfa' | 'gitops' | 'digest' | 'agents' | 'ai';
}

export const SELECTED_WORKS: SelectedWorkItem[] = [
  {
    id: 'kr-validation',
    title: 'Cloud Automation & Validation Framework',
    eyebrow: 'kr_validation · OLA Krutrim Cloud',
    metric: '~15 Jenkins CI Envs · 30,000+ Scale Reqs',
    description:
      'Scaled the Python / PyTest cloud validation framework across ~15 environments in Jenkins CI: added Block Storage (KBS) sanity validators, onboarded Kubernetes (KKS) and Octavia Load Balancer suites onto staging/prod via INI configs, refactored VM Sandbox for dynamic host resolution with skip guards, and executed 30,000+ scale requests across SSO/OAuth & LLM inference endpoints.',
    tags: ['Python', 'PyTest', 'Jenkins CI', 'Kubernetes (KKS)', 'KBS', 'Octavia LB'],
    span: 'wide',
    motif: 'pipeline',
  },
  {
    id: 'iam-mfa',
    title: 'Async PyTest IAM MFA & Security Suite',
    eyebrow: 'Security Automation · OLA Krutrim',
    metric: '700+ LOC · 5 Files · 11 Async Tests',
    description:
      'Engineered an end-to-end IAM MFA & user-status module in async PyTest delivering 11 async tests (enrollment, TOTP verification, backup-code login, unenrollment, block/unblock), a reusable IAMMFAManager with TOTP OTP generation and token refresh, session-scoped conftest.py fixtures, and password-policy checks.',
    tags: ['Async PyTest', 'IAMMFAManager', 'TOTP', 'OAuth/SSO', 'conftest.py'],
    span: 'narrow',
    motif: 'mfa',
  },
  {
    id: 'sanity-dashboard',
    title: 'Sanity & Release Progress Dashboard + K8s GitOps',
    eyebrow: 'Full-Stack & DevOps · OLA Krutrim',
    metric: 'ArgoCD GitOps · Qwen3.5-9B Chatbot',
    description:
      'Built full-stack features with Python, Flask, SQLAlchemy, Next.js, and React—shipping P0 bug tracking, priority-sorted service views, unit tests, DB fixes, and a Qwen3.5-9B chatbot upgrade. Containerized and deployed to Kubernetes via ArgoCD with v2 auth-proxy handling and Jenkins sync.',
    tags: ['Flask', 'SQLAlchemy', 'Next.js', 'React', 'Kubernetes', 'ArgoCD'],
    span: 'narrow',
    motif: 'gitops',
  },
  {
    id: 'summary-report',
    title: 'Automation Testing Summary Report App',
    eyebrow: 'Production Internal Tool · OLA Krutrim',
    metric: 'Quota-Safe Snapshots · systemd & Nginx',
    description:
      'Built and productionized a Flask, APScheduler, SQLite, React 18, and Google Sheets API reporting platform featuring responsive public/admin dashboards, Gmail-compatible HTML email digests, snapshot-based scheduled reporting within Sheets API read quotas, P0/P1 tracking, and Linux deployment via systemd and Nginx.',
    tags: ['Flask', 'APScheduler', 'SQLite', 'React 18', 'Google Sheets API', 'Nginx'],
    span: 'wide',
    motif: 'digest',
  },
  {
    id: 'multi-agent-qa',
    title: 'Multi-Agent Cloud Status Page QA',
    eyebrow: 'AI Quality Engineering · OLA Krutrim',
    metric: '8 AI Agents Orchestrated',
    description:
      'Led 8 AI agents automating test execution, defect triage, and reporting for a customer-facing cloud status page while maintaining IAM, VPC, VM (SSH, ping, remote exec, instance-by-ID), and Block Storage validation fixtures across production cloud regions.',
    tags: ['Multi-Agent QA', 'Python', 'PyTest', 'Selenium', 'Postman', 'Jira RCA'],
    span: 'wide',
    motif: 'agents',
  },
  {
    id: 'ai-research',
    title: 'MedicareAI & Local-GenAI-Search',
    eyebrow: 'Applied AI Projects · IJETS Published',
    metric: 'VQA Medical Reports · Llama 3 + Qdrant RAG',
    description:
      'MedicareAI integrates Machine Learning and Visual Question Answering so clinicians can query medical images and generate AI medical reports (published in IJETS, Mar 2024). Local-GenAI-Search is a retrieval-augmented generative search engine over local files built with Llama 3 and Qdrant.',
    tags: ['Machine Learning', 'VQA', 'Llama 3', 'Qdrant', 'RAG', 'LangChain'],
    span: 'narrow',
    motif: 'ai',
  },
];

export interface ArsenalColumn {
  id: string;
  category: string;
  accent: string;
  items: string[];
}

export const TECHNICAL_ARSENAL: ArsenalColumn[] = [
  {
    id: 'testing',
    category: 'TESTING & AUTOMATION',
    accent: 'from-amber-300 to-amber-500',
    items: [
      'PyTest (async, fixtures, markers)',
      'Selenium',
      'Postman',
      'REST API Testing',
      'Performance & Scale',
      'Security (OAuth/SSO)',
      'MFA / TOTP Automation',
      'Multi-Agent QA Orchestration',
      'Allure',
      'ReportPortal',
    ],
  },
  {
    id: 'fullstack',
    category: 'BACKEND & FULL-STACK',
    accent: 'from-slate-200 to-slate-400',
    items: [
      'Python',
      'JavaScript',
      'SQL',
      'Flask',
      'FastAPI',
      'Pydantic',
      'React & Next.js',
      'SQLAlchemy',
      'APScheduler',
      'PostgreSQL & MySQL',
      'MongoDB & SQLite',
    ],
  },
  {
    id: 'cloud',
    category: 'CLOUD, DEVOPS & AI',
    accent: 'from-amber-200 to-orange-400',
    items: [
      'Kubernetes',
      'IAM & VPC',
      'VMs & Load Balancers',
      'Block & Object Storage',
      'Billing & LLM Inference',
      'Docker & Harbor',
      'Jenkins & ArgoCD',
      'Nginx & systemd',
      'Git, GitHub & Jira',
      'LangChain, Llama 3 & Qdrant',
    ],
  },
];

export interface JourneyMilestone {
  id: string;
  period: string;
  title: string;
  organization: string;
  summary: string;
  highlights: string[];
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'krutrim-sde1',
    period: 'Sep 2026 – Dec 2026',
    title: 'Software Development Engineer 1 — Cloud Automation & Validation',
    organization: 'OLA Krutrim (Cloud)',
    summary:
      'Scaled the Python/PyTest validation framework across ~15 environments in Jenkins CI (Block Storage sanity validators; Kubernetes and Octavia Load Balancer suites onboarded to staging/production), executed 30,000+ scale requests across IAM, VPC, VM and Kubernetes suites, led 8 AI agents for QA execution, triage and reporting, and shipped a Flask/Next.js Sanity & Release Progress Dashboard deployed to Kubernetes via ArgoCD.',
    highlights: ['~15 Jenkins CI envs', '30,000+ scale requests', '8 AI agents', 'ArgoCD GitOps'],
  },
  {
    id: 'krutrim-intern',
    period: 'Dec 2025 – Sep 2026',
    title: 'Validation & Automation Intern',
    organization: 'OLA Krutrim (Cloud)',
    summary:
      'Built end-to-end IAM MFA automation in async PyTest (700+ lines, 11 test cases: enrollment, TOTP verification, backup-code sign-in, unenrollment, user block/unblock), validated VM and Block Storage services across regions, and productionized Flask/React reporting dashboards with P0/P1 tracking on Linux via systemd and Nginx.',
    highlights: ['Async PyTest', 'IAM MFA / TOTP', 'Selenium & Postman', 'Flask dashboards'],
  },
  {
    id: 'skypoint',
    period: 'Jan 2025 – Jun 2025',
    title: 'Full Stack Intern',
    organization: 'Skypoint',
    summary:
      'Developed and optimized Python backend modules and REST APIs integrating MySQL and MongoDB; took part in Git code reviews, API integration testing and backend deployments.',
    highlights: ['Python', 'REST APIs', 'MySQL', 'MongoDB'],
  },
  {
    id: 'helpy-moto',
    period: 'Jul 2024 – Dec 2024',
    title: 'Research & Development Intern',
    organization: 'Helpy Moto',
    summary:
      'Analyzed automotive testing data and delivered technical reports and presentations for cross-functional teams.',
    highlights: ['Testing data analysis', 'Technical reporting'],
  },
];
