import React from 'react';
import { CANDIDATE } from './data/portfolioData';

const WORK = [
  {
    n: '01',
    context: 'OLA Krutrim · kr_validation',
    title: 'Testing Krutrim Cloud across about fifteen environments',
    body: 'I worked on the Python/PyTest framework the team used to validate cloud services before and after releases. I added sanity checks for Block Storage (KBS), brought the Kubernetes (KKS) and Octavia Load Balancer suites into staging and production using per-environment config files, and ran scale tests of more than 30,000 requests against the IAM, VPC, VM and Kubernetes suites, including the SSO/OAuth and LLM inference endpoints.',
    tech: 'Python, PyTest, Jenkins, Kubernetes, block storage, load balancers',
  },
  {
    n: '02',
    context: 'OLA Krutrim · 700+ lines, 11 async tests',
    title: 'Automating the IAM login security flow',
    body: 'Multi-factor authentication is easy to break and annoying to test by hand, so I automated it. The suite covers enrollment, TOTP verification, signing in with a backup code, unenrollment, and blocking and unblocking users. The shared steps live in one helper class (IAMMFAManager) with session-scoped fixtures in conftest.py, so each test only describes the part that is different.',
    tech: 'Async PyTest, IAM, TOTP, OAuth/SSO, conftest.py',
  },
  {
    n: '03',
    context: 'OLA Krutrim · Flask, Next.js, ArgoCD',
    title: 'Dashboards and reports the team actually read',
    body: 'The team needed one place to see how a release was going, so I built a Sanity & Release Progress Dashboard (Flask, SQLAlchemy, Next.js, React) that tracks P0 bugs and lists services in priority order, containerised it, and deployed it to Kubernetes through ArgoCD. Separately, I replaced hand-made test summaries with a small app that collects results, keeps P0/P1 counts up to date, and sends an HTML email digest on a schedule, reading Google Sheets through saved snapshots so it stays within the API quota. It runs on a Linux VM behind systemd and Nginx, and kept running after I stopped watching it.',
    tech: 'Flask, SQLAlchemy, Next.js, React, Kubernetes, ArgoCD, APScheduler, SQLite, Google Sheets API, Nginx',
  },
  {
    n: '04',
    context: 'OLA Krutrim · 8 agents',
    title: 'Using AI agents to help test the cloud status page',
    body: 'For the customer-facing cloud status page, I coordinated 8 AI agents that helped run tests, sort through failures and put reports together. My part was checking their output and keeping the underlying fixtures (IAM, VPC, VM and block storage) working across production regions, including VM checks over SSH and ping.',
    tech: 'Python, PyTest, Selenium, Postman, Jira',
  },
];

const EXPERIENCE = [
  {
    period: 'Sep 2026 – Dec 2026',
    role: 'Software Development Engineer 1, Cloud Automation & Validation',
    org: 'OLA Krutrim (Cloud)',
    body: 'Extended the validation framework across about fifteen Jenkins environments, ran the 30,000+ request scale tests, coordinated the status-page QA agents, and built the release dashboard above.',
  },
  {
    period: 'Dec 2025 – Sep 2026',
    role: 'Validation & Automation Intern',
    org: 'OLA Krutrim (Cloud)',
    body: 'Wrote the IAM MFA suite, tested VM and block storage services across regions with PyTest, Selenium and Postman, tracked bugs in Jira, and built the first reporting dashboards.',
  },
  {
    period: 'Jan 2025 – Jun 2025',
    role: 'Full Stack Intern',
    org: 'Skypoint',
    body: 'Python backend modules and REST APIs backed by MySQL and MongoDB, code reviews on Git, API testing and deployments.',
  },
  {
    period: 'Jul 2024 – Dec 2024',
    role: 'Research & Development Intern',
    org: 'Helpy Moto',
    body: 'Analysed automotive testing data and wrote up the findings for the wider team.',
  },
];

const SKILLS: Array<[string, string]> = [
  ['Testing', 'PyTest (async tests, fixtures, markers), Selenium, Postman, REST API testing, scale and performance testing, OAuth/SSO and MFA/TOTP testing, Allure, ReportPortal'],
  ['Backend and web', 'Python, JavaScript, SQL, Flask, FastAPI, Pydantic, React, Next.js, SQLAlchemy, APScheduler, PostgreSQL, MySQL, MongoDB, SQLite'],
  ['Cloud and tools', 'Kubernetes, Docker, Jenkins, ArgoCD, Harbor, Nginx, systemd, IAM, VPC, virtual machines, load balancers, block and object storage, Git, GitHub, Jira, LangChain, Llama 3, Qdrant'],
];

const link =
  'underline decoration-[#9A3B1E]/50 underline-offset-4 transition-colors hover:text-[#9A3B1E] hover:decoration-[#9A3B1E]';

function Section({ id, label, title, children }: { id: string; label: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8 border-t border-[#E0D9CB] py-12 sm:py-16">
      <div className="grid gap-6 md:grid-cols-[168px_1fr] md:gap-10">
        <p className="font-mono text-[13px] text-[#55504A]">{label}</p>
        <div className="min-w-0">
          <h2 className="font-serif text-[28px] font-medium leading-tight text-[#1C1A17] sm:text-[32px]">{title}</h2>
          {children}
        </div>
      </div>
    </section>
  );
}

export const App: React.FC = () => (
  <div className="min-h-screen bg-[#FBF8F2] text-[#1C1A17]">
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-3 focus:py-2">
      Skip to content
    </a>

    <div className="mx-auto max-w-[1080px] px-6 sm:px-10">
      <header className="flex items-baseline justify-between gap-6 py-7">
        <a href="#top" className="font-serif text-xl font-medium">Sarosh Moger</a>
        <nav className="flex items-baseline gap-6 text-sm text-[#55504A]" aria-label="Primary">
          <a href="#work" className="hidden hover:text-[#9A3B1E] sm:inline">Work</a>
          <a href="#experience" className="hidden hover:text-[#9A3B1E] sm:inline">Experience</a>
          <a href="#contact" className="hidden hover:text-[#9A3B1E] sm:inline">Contact</a>
          <a href={CANDIDATE.resumeUrl} download={CANDIDATE.resumeFilename} className={link}>Résumé (PDF)</a>
        </nav>
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" className="pb-14 pt-6 sm:pb-20 sm:pt-12">
          <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div>
              <p className="font-mono text-[13px] leading-relaxed text-[#55504A]">
                Bengaluru, India — looking for SDET / QA automation and Python backend roles
              </p>
              <h1 className="mt-5 font-serif text-[40px] font-medium leading-[1.08] sm:text-[56px]">
                Hi, I’m Sarosh. I test cloud software with Python.
              </h1>
              <p className="mt-6 max-w-[62ch] text-[17px] leading-[1.65] sm:text-lg">
                Most recently I was an SDE-1 on the cloud team at OLA Krutrim, where I wrote Python and PyTest
                tests for services like IAM, Kubernetes, virtual machines and block storage, across about fifteen
                environments in Jenkins. Before that I interned on the same team, so I know the codebase from both
                sides: writing the tests, and fixing what they found.
              </p>
              <p className="mt-4 max-w-[62ch] text-[17px] leading-[1.65] sm:text-lg">
                I’m now looking for my next role in QA automation (SDET), Python backend, or AI quality work, in
                Bengaluru or remote within India. I can start immediately.
              </p>
              <p className="mt-7 text-[15px] leading-loose">
                <a href={`mailto:${CANDIDATE.email}`} className={link}>Email</a>
                <span className="mx-2 text-[#8A847B]">·</span>
                <a href={CANDIDATE.linkedin} target="_blank" rel="noreferrer" className={link}>LinkedIn ↗</a>
                <span className="mx-2 text-[#8A847B]">·</span>
                <a href={CANDIDATE.github} target="_blank" rel="noreferrer" className={link}>GitHub ↗</a>
                <span className="mx-2 text-[#8A847B]">·</span>
                <a href={CANDIDATE.resumeUrl} download={CANDIDATE.resumeFilename} className={link}>Résumé (PDF)</a>
              </p>
            </div>
            <figure className="lg:mt-14">
              <img
                src="/sarosh-hero-studio.jpg"
                alt="Sarosh Moger"
                className="aspect-[4/3] w-full rounded-[3px] object-cover object-[50%_28%]"
                loading="eager"
              />
              <figcaption className="mt-3 text-[13px] text-[#55504A]">Sarosh Korga Moger, Bengaluru.</figcaption>
            </figure>
          </div>

          <div className="mt-14 grid gap-6 border-t border-[#E0D9CB] pt-8 md:grid-cols-[168px_1fr] md:gap-10">
            <p className="font-mono text-[13px] text-[#55504A]">How I work</p>
            <div className="max-w-[68ch] text-[16px] leading-[1.65]">
              <p>
                Most of my work at Krutrim was unglamorous and necessary: making sure a cloud service behaved the
                same in staging and production, and that when something broke, the test output told you what and
                where. A few things I care about:
              </p>
              <ul className="mt-4 space-y-3">
                <li><strong className="font-semibold">Tests other people can re-run.</strong> Shared fixtures and helpers, clear names, config per environment instead of hard-coded values.</li>
                <li><strong className="font-semibold">Checking the boring paths too.</strong> Login with a backup code, a blocked user trying to sign in, a VM that doesn’t answer on SSH. Those are the cases that become support tickets.</li>
                <li><strong className="font-semibold">Results people actually read.</strong> A passing test run nobody looks at doesn’t help anyone decide whether to release, which is why I kept building dashboards and reports.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Work */}
        <Section id="work" label="01 — Work" title="Work I’m proud of">
          <p className="mt-3 max-w-[62ch] leading-[1.65] text-[#55504A]">
            Most of this is from OLA Krutrim Cloud, where I worked from December 2025 to December 2026, first as an
            intern and then as an SDE-1.
          </p>
          <div className="mt-4">
            {WORK.map((w) => (
              <article key={w.n} className="grid gap-2 border-t border-[#E0D9CB] py-8 first:border-t-0 sm:grid-cols-[56px_1fr] sm:gap-6">
                <p className="font-mono text-[13px] text-[#9A3B1E]">{w.n}</p>
                <div className="max-w-[68ch]">
                  <p className="font-mono text-[13px] text-[#55504A]">{w.context}</p>
                  <h3 className="mt-2 font-serif text-[22px] font-medium leading-snug">{w.title}</h3>
                  <p className="mt-3 leading-[1.65]">{w.body}</p>
                  <p className="mt-3 text-sm text-[#55504A]">{w.tech}</p>
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience" label="02 — Experience" title="Experience">
          <div className="mt-4">
            {EXPERIENCE.map((e) => (
              <article key={e.period + e.role} className="grid gap-1 border-t border-[#E0D9CB] py-6 first:border-t-0 sm:grid-cols-[180px_1fr] sm:gap-8">
                <p className="font-mono text-[13px] leading-relaxed text-[#55504A]">{e.period}</p>
                <div className="max-w-[62ch]">
                  <h3 className="font-semibold leading-snug">{e.role}</h3>
                  <p className="mt-0.5 text-[#55504A]">{e.org}</p>
                  <p className="mt-2 leading-[1.65]">{e.body}</p>
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* Skills */}
        <Section id="skills" label="03 — Skills" title="Skills">
          <p className="mt-3 text-[#55504A]">The tools I’ve used in the work above.</p>
          <dl className="mt-4">
            {SKILLS.map(([label, items]) => (
              <div key={label} className="grid gap-1 border-t border-[#E0D9CB] py-5 first:border-t-0 sm:grid-cols-[180px_1fr] sm:gap-8">
                <dt className="font-mono text-[13px] leading-relaxed text-[#55504A]">{label}</dt>
                <dd className="max-w-[62ch] leading-[1.65]">{items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* Projects */}
        <Section id="projects" label="04 — Projects" title="Projects, a paper, and education">
          <div className="mt-4 max-w-[68ch] space-y-6 leading-[1.65]">
            <p>
              <strong className="font-semibold">MedicareAI.</strong> Ask questions about a medical image and get a
              draft report back, using machine learning and visual question answering. We published a paper on it in
              IJETS in March 2024:{' '}
              <em className="font-serif">“Beyond Imagery: AI-Enhanced Diagnostic Assistant for Cancer and Tumor Diagnosis using Radiology Imaging.”</em>
            </p>
            <p>
              <strong className="font-semibold">Local-GenAI-Search.</strong> A smaller project that searches your own
              files and answers questions from them, using Llama 3 with Qdrant for retrieval.
            </p>
            <p>
              <strong className="font-semibold">Education.</strong> B.E. in Computer Science Engineering,
              Visvesvaraya Technological University (VTU), 2024. CGPA 7.82.
            </p>
          </div>
        </Section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-8 border-t border-[#E0D9CB] py-12 sm:py-16">
          <div className="grid gap-6 md:grid-cols-[168px_1fr] md:gap-10">
            <p className="font-mono text-[13px] text-[#55504A]">05 — Contact</p>
            <div>
              <h2 className="font-serif text-[28px] font-medium leading-tight sm:text-[32px]">Get in touch</h2>
              <p className="mt-4 max-w-[62ch] leading-[1.65]">
                I’m looking for my next role and I can start immediately. If you’re hiring for QA automation, Python
                backend or AI quality work, email is the best way to reach me. I’m happy to talk through any of the
                work on this page, including the parts that were messy.
              </p>
              <p className="mt-7">
                <a href={`mailto:${CANDIDATE.email}`} className="break-all font-serif text-[24px] font-medium underline decoration-[#9A3B1E]/60 underline-offset-4 transition-colors hover:text-[#9A3B1E] sm:text-[30px]">
                  {CANDIDATE.email}
                </a>
              </p>
              <p className="mt-6 text-[15px] leading-loose text-[#55504A]">
                <a href={CANDIDATE.phoneHref} className={link}>{CANDIDATE.phone}</a>
                <span className="mx-2 text-[#8A847B]">·</span>
                <a href={CANDIDATE.linkedin} target="_blank" rel="noreferrer" className={link}>LinkedIn ↗</a>
                <span className="mx-2 text-[#8A847B]">·</span>
                <a href={CANDIDATE.github} target="_blank" rel="noreferrer" className={link}>GitHub ↗</a>
                <span className="mx-2 text-[#8A847B]">·</span>
                <a href={CANDIDATE.resumeUrl} download={CANDIDATE.resumeFilename} className={link}>Résumé (PDF)</a>
              </p>
              <p className="mt-3 text-[15px] text-[#55504A]">
                Based in Bengaluru. Open to onsite or hybrid roles in Bengaluru and remote roles in India.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-wrap justify-between gap-2 border-t border-[#E0D9CB] py-7 text-[13px] text-[#8A847B]">
        <p>© {new Date().getFullYear()} Sarosh Korga Moger · Bengaluru, India</p>
        <p>Set in Fraunces and Public Sans.</p>
      </footer>
    </div>
  </div>
);

export default App;
