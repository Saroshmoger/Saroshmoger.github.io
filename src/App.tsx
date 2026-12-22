import React, { useEffect, useRef, useState } from 'react';
import { CANDIDATE } from './data/portfolioData';

const ROLES = ['cloud automation', 'QA automation (SDET)', 'Python backend', 'AI quality'];

const TERMINAL = [
  '$ pytest kr_validation/ -k "iam_mfa" -q',
  '...........                                      [100%]',
  '11 passed in 42.18s',
  '',
  '$ pytest kr_validation/ --env staging,prod --scale 30000',
  'IAM ✓  VPC ✓  VM ✓  KKS ✓  KBS ✓  Octavia LB ✓',
  '30,000+ requests · 0 surprises',
  '',
  '$ sarosh --status',
  'available immediately · Bengaluru, India',
];

const WORK = [
  {
    n: '01',
    title: 'Fifteen environments. One framework.',
    meta: 'OLA Krutrim · kr_validation · Jenkins CI',
    body: 'I worked on the Python/PyTest framework the team used to validate cloud services before and after releases. I added sanity checks for Block Storage (KBS), brought the Kubernetes (KKS) and Octavia Load Balancer suites into staging and production using per-environment config files, and ran scale tests of more than 30,000 requests against IAM, VPC, VM and Kubernetes, including the SSO/OAuth and LLM inference endpoints.',
    tech: 'Python · PyTest · Jenkins · Kubernetes · Block Storage · Load Balancers',
    big: '30,000+',
    bigLabel: 'requests in the largest scale test',
  },
  {
    n: '02',
    title: 'Breaking MFA on purpose, so users don’t.',
    meta: 'OLA Krutrim · 700+ lines · 11 async tests',
    body: 'Multi-factor authentication is easy to break and annoying to test by hand, so I automated it: enrollment, TOTP verification, signing in with a backup code, unenrollment, blocking and unblocking users. The shared steps live in one helper class (IAMMFAManager) with session-scoped fixtures in conftest.py, so each test only describes the part that is different.',
    tech: 'Async PyTest · IAM · TOTP · OAuth/SSO · conftest.py',
    big: '11/11',
    bigLabel: 'async MFA tests passing',
  },
  {
    n: '03',
    title: 'Dashboards people actually read.',
    meta: 'OLA Krutrim · Flask · Next.js · ArgoCD',
    body: 'The team needed one place to see how a release was going, so I built a Sanity & Release Progress Dashboard (Flask, SQLAlchemy, Next.js, React) tracking P0 bugs and priority services, containerised it, and deployed it to Kubernetes through ArgoCD. Then I replaced hand-made test summaries with an app that sends an HTML email digest on a schedule, reading Google Sheets through saved snapshots to stay within the API quota. It runs on a Linux VM behind systemd and Nginx — and kept running after I stopped watching it.',
    tech: 'Flask · Next.js · React · Kubernetes · ArgoCD · APScheduler · Nginx',
    big: 'P0',
    bigLabel: 'bugs tracked in one place',
  },
  {
    n: '04',
    title: 'Eight AI agents. I was the adult in the room.',
    meta: 'OLA Krutrim · customer-facing status page',
    body: 'For the cloud status page, I coordinated 8 AI agents that helped run tests, sort through failures and put reports together. My job was checking their output and keeping the underlying fixtures (IAM, VPC, VM, block storage) working across production regions, including VM checks over SSH and ping.',
    tech: 'Python · PyTest · Selenium · Postman · Jira',
    big: '8',
    bigLabel: 'AI agents coordinated for QA',
  },
];

const EXPERIENCE = [
  ['Sep – Dec 2026', 'SDE-1, Cloud Automation & Validation', 'OLA Krutrim (Cloud)', 'Validation framework across ~15 Jenkins environments, 30,000+ request scale tests, status-page QA agents, release dashboard.'],
  ['Dec 2025 – Sep 2026', 'Validation & Automation Intern', 'OLA Krutrim (Cloud)', 'IAM MFA suite, VM and block storage testing across regions, first reporting dashboards.'],
  ['Jan – Jun 2025', 'Full Stack Intern', 'Skypoint', 'Python backend modules and REST APIs with MySQL and MongoDB, code reviews, API testing, deployments.'],
  ['Jul – Dec 2024', 'Research & Development Intern', 'Helpy Moto', 'Automotive testing data analysis and technical reporting.'],
] as const;

const SKILLS = [
  'Python', 'PyTest', 'Kubernetes', 'Jenkins', 'Flask', 'FastAPI', 'React', 'Next.js',
  'Selenium', 'Docker', 'ArgoCD', 'PostgreSQL', 'MongoDB', 'LangChain', 'Llama 3', 'Qdrant',
  'OAuth / SSO', 'TOTP', 'Nginx', 'Postman', 'SQL', 'Git', 'Jira', 'systemd',
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Terminal() {
  const [lines, setLines] = useState<string[]>([]);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLines(TERMINAL);
      return;
    }
    let i = 0;
    let timer: number;
    const tick = () => {
      i += 1;
      setLines(TERMINAL.slice(0, i));
      if (i < TERMINAL.length) timer = window.setTimeout(tick, TERMINAL[i - 1] === '' ? 350 : 520);
      else timer = window.setTimeout(() => { i = 0; setLines([]); timer = window.setTimeout(tick, 600); }, 5200);
    };
    timer = window.setTimeout(tick, 500);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <div className="overflow-hidden rounded-xl border border-white/15 bg-black/70 shadow-[0_30px_80px_rgba(0,0,0,0.55)] backdrop-blur">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#FF5A1F]" />
        <span className="h-3 w-3 rounded-full bg-[#E8B33D]" />
        <span className="h-3 w-3 rounded-full bg-[#7EE787]" />
        <span className="ml-3 font-mono text-xs text-white/50">sarosh@krutrim-cloud: ~/kr_validation</span>
      </div>
      <pre className="min-h-[248px] whitespace-pre-wrap px-4 py-4 font-mono text-[12.5px] leading-[1.75] text-[#C9F7C5] sm:text-[13px]" aria-label="Terminal showing passing PyTest runs">
        {lines.join('\n')}
        <span className="cursor-blink text-[#FF5A1F]">▋</span>
      </pre>
    </div>
  );
}

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (t: number) => {
        const p = Math.min((t - start) / 1400, 1);
        setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{val.toLocaleString('en-IN')}{suffix}</span>;
}

export const App: React.FC = () => {
  useReveal();
  const [role, setRole] = useState(0);
  const [open, setOpen] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const id = window.setInterval(() => setRole((r) => (r + 1) % ROLES.length), 2200);
    return () => window.clearInterval(id);
  }, []);

  const onHeroMove = (e: React.MouseEvent) => {
    const el = heroRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <div className="min-h-screen bg-[#131009] text-[#F4EDE1]">
      <div className="grain" aria-hidden="true" />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-3 focus:py-2 focus:text-black">
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-40 mix-blend-difference">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-5 text-white sm:px-8">
          <a href="#top" className="font-mono text-sm font-medium tracking-wide">SAROSH MOGER<span className="text-[#FF5A1F]">.</span></a>
          <nav className="flex items-center gap-6 font-mono text-[13px]" aria-label="Primary">
            <a href="#work" className="hidden hover:text-[#FF5A1F] sm:inline">WORK</a>
            <a href="#experience" className="hidden hover:text-[#FF5A1F] sm:inline">EXPERIENCE</a>
            <a href="#contact" className="hidden hover:text-[#FF5A1F] sm:inline">CONTACT</a>
            <a href={CANDIDATE.resumeUrl} download={CANDIDATE.resumeFilename} className="border border-white/60 px-3 py-1.5 transition hover:bg-white hover:text-black">RÉSUMÉ ↓</a>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* HERO */}
        <section id="top" ref={heroRef} onMouseMove={onHeroMove} className="hero-glow relative overflow-hidden">
          <div className="mx-auto max-w-[1240px] px-5 pb-16 pt-28 sm:px-8 sm:pt-36">
            <p className="reveal font-mono text-[13px] uppercase tracking-[0.18em] text-[#FF5A1F]">
              ● Available immediately — Bengaluru, India
            </p>
            <h1 className="mt-6 font-serif font-medium leading-[0.92]">
              <span className="reveal block text-[17vw] sm:text-[118px] lg:text-[148px]">SAROSH</span>
              <span className="reveal outline-text block text-[17vw] sm:text-[118px] lg:text-[148px]">MOGER</span>
            </h1>

            <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <div className="reveal">
                <p className="text-2xl leading-snug sm:text-[32px]">
                  I test cloud software with Python —{' '}
                  <span className="font-serif italic text-[#FF5A1F]">{ROLES[role]}</span>
                  <span className="cursor-blink text-[#FF5A1F]">_</span>
                </p>
                <p className="mt-5 max-w-[58ch] text-[17px] leading-[1.65] text-[#D8CFBE]">
                  Most recently an SDE-1 on the cloud team at OLA Krutrim, writing PyTest frameworks for IAM,
                  Kubernetes, VMs and block storage across about fifteen environments. I interned on the same team
                  first, so I know the codebase from both sides: writing the tests, and fixing what they found.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#work" className="bg-[#FF5A1F] px-6 py-3.5 font-mono text-sm font-medium text-black transition hover:-translate-y-0.5 hover:bg-[#F4EDE1]">
                    SEE THE WORK ↓
                  </a>
                  <a href={`mailto:${CANDIDATE.email}`} className="border border-[#F4EDE1]/40 px-6 py-3.5 font-mono text-sm transition hover:-translate-y-0.5 hover:border-[#FF5A1F] hover:text-[#FF5A1F]">
                    EMAIL ME
                  </a>
                </div>
                <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/15 pt-7">
                  {[
                    { v: <Counter to={15} suffix="" />, l: 'environments in Jenkins CI' },
                    { v: <Counter to={30000} suffix="+" />, l: 'requests in one scale test' },
                    { v: <Counter to={8} suffix="" />, l: 'AI agents coordinated' },
                  ].map((s) => (
                    <div key={s.l}>
                      <p className="font-serif text-4xl text-white sm:text-5xl">{s.v}</p>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#A79B86]">{s.l}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="reveal relative">
                <img
                  src="/sarosh-hero-studio.jpg"
                  alt="Sarosh Moger"
                  className="aspect-[4/3] w-full rotate-1 rounded-lg object-cover object-[50%_28%] shadow-[24px_24px_0_#FF5A1F]"
                  loading="eager"
                />
                <div className="relative z-10 -mt-16 ml-2 mr-6 sm:-mt-20 sm:ml-[-24px]">
                  <Terminal />
                </div>
              </div>
            </div>
          </div>

          <div className="marquee border-y border-[#FF5A1F] bg-[#FF5A1F] py-3 text-black" aria-hidden="true">
            <div className="marquee-track font-mono text-sm font-semibold uppercase tracking-[0.14em]">
              {Array.from({ length: 2 }).map((_, i) => (
                <span key={i} className="pr-2">
                  Python ✦ PyTest ✦ Kubernetes ✦ Jenkins ✦ IAM / MFA ✦ Flask ✦ Next.js ✦ ArgoCD ✦ Selenium ✦ LangChain ✦ Llama 3 ✦ Qdrant ✦&nbsp;
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* WORK */}
        <section id="work" className="bg-[#F4EDE1] text-[#1C1A17]">
          <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
            <div className="reveal flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-serif text-5xl font-medium leading-none sm:text-7xl">Work I’m<br /><em className="text-[#C2410C]">proud of</em></h2>
              <p className="max-w-[36ch] font-mono text-[13px] leading-relaxed text-[#55504A]">
                OLA KRUTRIM CLOUD · DEC 2025 – DEC 2026 · INTERN → SDE-1 · CLICK A ROW TO OPEN IT
              </p>
            </div>

            <div className="mt-12 border-t-2 border-[#1C1A17]">
              {WORK.map((w, i) => {
                const isOpen = open === i;
                return (
                  <article key={w.n} className="border-b border-[#1C1A17]/25">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="group grid w-full grid-cols-[52px_1fr_auto] items-baseline gap-3 py-6 text-left sm:grid-cols-[80px_1fr_auto] sm:gap-6"
                    >
                      <span className="font-mono text-sm text-[#C2410C]">({w.n})</span>
                      <span className={`font-serif text-[26px] font-medium leading-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-[40px] ${isOpen ? 'text-[#C2410C]' : ''}`}>
                        {w.title}
                      </span>
                      <span className={`font-serif text-3xl transition-transform duration-300 ${isOpen ? 'rotate-45 text-[#C2410C]' : ''}`}>+</span>
                    </button>
                    <div className={`work-panel ${isOpen ? 'open' : ''}`}>
                      <div className="grid gap-8 pb-10 pl-[52px] pr-1 sm:grid-cols-[1fr_220px] sm:pl-[104px]">
                        <div className="max-w-[64ch]">
                          <p className="font-mono text-[13px] uppercase tracking-wider text-[#55504A]">{w.meta}</p>
                          <p className="mt-3 text-[17px] leading-[1.65]">{w.body}</p>
                          <p className="mt-4 font-mono text-[13px] text-[#C2410C]">{w.tech}</p>
                        </div>
                        <div className="hidden text-right sm:block">
                          <p className="font-serif text-6xl font-medium text-[#C2410C]">{w.big}</p>
                          <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#55504A]">{w.bigLabel}</p>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="reveal mt-14 grid gap-8 md:grid-cols-3">
              {[
                ['Tests other people can re-run', 'Shared fixtures, clear names, config per environment instead of hard-coded values.'],
                ['The boring paths too', 'Backup-code login, a blocked user, a VM that doesn’t answer on SSH. Those become support tickets.'],
                ['Results people read', 'A passing run nobody looks at doesn’t help anyone decide whether to release. Hence the dashboards.'],
              ].map(([t, b], i) => (
                <div key={t} className="border-t-2 border-[#1C1A17] pt-4">
                  <p className="font-mono text-[13px] text-[#C2410C]">0{i + 1}</p>
                  <h3 className="mt-2 font-serif text-2xl font-medium">{t}</h3>
                  <p className="mt-2 leading-[1.6] text-[#44403A]">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE + SKILLS */}
        <section id="experience" className="bg-[#131009]">
          <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
            <h2 className="reveal font-serif text-5xl font-medium leading-none sm:text-7xl">The <em className="text-[#FF5A1F]">road</em> so far</h2>
            <div className="mt-12">
              {EXPERIENCE.map(([period, role, org, body]) => (
                <article key={period + role} className="reveal group grid gap-2 border-t border-white/15 py-7 transition-colors hover:bg-white/[0.03] sm:grid-cols-[200px_1fr_1.2fr] sm:gap-8 sm:px-4">
                  <p className="font-mono text-[13px] uppercase tracking-wider text-[#FF5A1F]">{period}</p>
                  <div>
                    <h3 className="font-serif text-2xl font-medium leading-tight group-hover:text-[#FF5A1F]">{role}</h3>
                    <p className="mt-1 text-[#A79B86]">{org}</p>
                  </div>
                  <p className="leading-[1.65] text-[#D8CFBE]">{body}</p>
                </article>
              ))}
            </div>

            <div className="reveal mt-20">
              <p className="font-mono text-[13px] uppercase tracking-[0.18em] text-[#FF5A1F]">Arsenal — hover to inspect</p>
              <p className="mt-5 font-serif text-[30px] font-medium leading-[1.35] sm:text-[42px]">
                {SKILLS.map((s, i) => (
                  <span key={s}>
                    <span className="skill-word cursor-default transition-colors hover:text-[#FF5A1F]">{s}</span>
                    {i < SKILLS.length - 1 && <span className="text-[#5C5344]"> · </span>}
                  </span>
                ))}
              </p>
            </div>

            <div className="reveal mt-20 grid gap-8 border-t border-white/15 pt-10 md:grid-cols-2">
              <div>
                <p className="font-mono text-[13px] uppercase tracking-wider text-[#FF5A1F]">College projects</p>
                <p className="mt-3 max-w-[56ch] leading-[1.65] text-[#D8CFBE]">
                  <strong className="text-white">MedicareAI</strong> — ask questions about a medical image, get a draft
                  report back (ML + visual question answering). <strong className="text-white">Local-GenAI-Search</strong> —
                  search your own files and ask questions over them, with Llama 3 and Qdrant.
                </p>
              </div>
              <div>
                <p className="font-mono text-[13px] uppercase tracking-wider text-[#FF5A1F]">Paper & education</p>
                <p className="mt-3 max-w-[56ch] leading-[1.65] text-[#D8CFBE]">
                  <em className="font-serif text-white">“Beyond Imagery: AI-Enhanced Diagnostic Assistant for Cancer and
                  Tumor Diagnosis using Radiology Imaging”</em> — IJETS, March 2024. B.E. Computer Science, VTU, 2024 (CGPA 7.82).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="bg-[#FF5A1F] text-black">
          <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
            <p className="reveal font-mono text-[13px] uppercase tracking-[0.18em]">Next role · can start immediately</p>
            <h2 className="reveal mt-4 font-serif text-[13vw] font-medium leading-[0.95] sm:text-[92px]">
              Let’s break<br /><em>something</em> together.
            </h2>
            <p className="reveal mt-6 max-w-[58ch] text-[17px] leading-[1.65]">
              Hiring for QA automation, Python backend or AI quality work? Email is the fastest way to reach me.
              Happy to walk through any of the work above, including the messy parts.
            </p>
            <a
              href={`mailto:${CANDIDATE.email}`}
              className="reveal mt-9 inline-block break-all border-b-4 border-black font-serif text-[26px] font-medium leading-tight transition hover:bg-black hover:px-3 hover:text-[#FF5A1F] sm:text-[44px]"
            >
              {CANDIDATE.email}
            </a>
            <p className="reveal mt-9 flex flex-wrap gap-x-7 gap-y-3 font-mono text-sm">
              <a href={CANDIDATE.phoneHref} className="underline underline-offset-4 hover:bg-black hover:text-[#FF5A1F]">{CANDIDATE.phone}</a>
              <a href={CANDIDATE.linkedin} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:bg-black hover:text-[#FF5A1F]">LINKEDIN ↗</a>
              <a href={CANDIDATE.github} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:bg-black hover:text-[#FF5A1F]">GITHUB ↗</a>
              <a href={CANDIDATE.resumeUrl} download={CANDIDATE.resumeFilename} className="underline underline-offset-4 hover:bg-black hover:text-[#FF5A1F]">RÉSUMÉ (PDF) ↓</a>
            </p>
          </div>
          <footer className="border-t border-black/30">
            <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-2 px-5 py-6 font-mono text-[12px] uppercase tracking-wider sm:px-8">
              <p>© {new Date().getFullYear()} Sarosh Korga Moger — Bengaluru</p>
              <p>Tests passing · 11/11 · No surprises</p>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
};

export default App;
