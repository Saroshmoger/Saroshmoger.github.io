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
    accent: 'from-cyan-300 to-sky-400',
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
    accent: 'from-indigo-300 to-violet-400',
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
    accent: 'from-violet-300 to-fuchsia-400',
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
    id: 'krutrim',
    period: 'Dec 2025 – Dec 2026',
    title: 'SDE-1 – Cloud Automation & Validation',
    organization: 'OLA Krutrim (Cloud)',
    summary:
      'Scaled Python/PyTest validation across ~15 Jenkins CI environments, engineered a 700+ line async IAM MFA suite, executed 30,000+ scale requests across SSO/OAuth & LLM inference, led 8 AI QA agents, and shipped full-stack Flask/Next.js dashboards deployed to Kubernetes via ArgoCD.',
    highlights: ['~15 Jenkins Envs', '30,000+ Scale Reqs', '8 AI Agents', 'ArgoCD GitOps'],
  },
  {
    id: 'skypoint',
    period: 'Jan 2025 – Jun 2025',
    title: 'Full Stack Intern',
    organization: 'Skypoint',
    summary:
      'Developed and optimized Python backend modules and REST APIs integrating MySQL and MongoDB to improve data handling and service maintainability. Collaborated in Git code reviews and assisted in API integration testing and backend deployments.',
    highlights: ['Python', 'REST APIs', 'MySQL', 'MongoDB'],
  },
  {
    id: 'ijets',
    period: 'Mar 2024',
    title: 'Published Research Paper',
    organization: 'IJETS · International Journal of Engineering Technology and Sciences',
    summary:
      '“Beyond Imagery: AI-Enhanced Diagnostic Assistant for Cancer & Tumor Diagnosis using Radiology Imaging.” Applied ML and Visual Question Answering to assist clinicians in querying medical imagery.',
    highlights: ['Machine Learning', 'Radiology VQA', 'IJETS Mar 2024'],
  },
  {
    id: 'vtu',
    period: '2024',
    title: 'B.E. in Computer Science Engineering',
    organization: 'Visvesvaraya Technological University (VTU)',
    summary:
      'Graduated with a Bachelor of Engineering in Computer Science Engineering, building applied AI systems including MedicareAI and Local-GenAI-Search.',
    highlights: ['Computer Science', 'Class of 2024'],
  },
];
