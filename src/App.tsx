import React from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Bot,
  BriefcaseBusiness,
  CloudCog,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  TestTube2,
} from 'lucide-react';
import { CANDIDATE, JOURNEY_MILESTONES, SELECTED_WORKS, TECHNICAL_ARSENAL } from './data/portfolioData';

const NAV = [
  ['Work', '#work'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
] as const;

const STATS = [
  ['~15', 'environments validated in Jenkins CI'],
  ['30,000+', 'requests in scale testing'],
  ['11', 'async IAM MFA test cases'],
  ['8', 'AI agents led for QA reporting'],
] as const;

const FOCUS = [
  {
    icon: TestTube2,
    title: 'QA automation & SDET',
    text: 'Python/PyTest frameworks for REST APIs, cloud services, security flows, regression and scale — built to run reliably in CI.',
  },
  {
    icon: CloudCog,
    title: 'Cloud validation',
    text: 'Validation across IAM, VPC, VMs, Kubernetes, load balancers and block storage, from staging through production.',
  },
  {
    icon: Bot,
    title: 'AI quality engineering',
    text: 'LLM endpoint validation, multi-agent QA orchestration, and applied GenAI projects using RAG, Llama 3 and Qdrant.',
  },
] as const;

function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-400">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {intro ? <p className="mt-4 leading-7 text-slate-300">{intro}</p> : null}
    </div>
  );
}

export const App: React.FC = () => (
  <div className="min-h-screen bg-[#0b1220] text-slate-100">
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-slate-900">
      Skip to content
    </a>

    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b1220]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="Sarosh Moger — home">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-amber-400 text-sm font-extrabold text-slate-950">SM</span>
          <span className="leading-tight">
            <span className="block font-bold text-white">Sarosh Moger</span>
            <span className="hidden text-xs text-slate-400 sm:block">Cloud Automation · SDET · AI Quality</span>
          </span>
        </a>
        <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex" aria-label="Primary">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className="transition hover:text-white">{label}</a>
          ))}
        </nav>
        <a href={CANDIDATE.resumeUrl} download={CANDIDATE.resumeFilename} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-300">
          <Download size={16} /> Résumé
        </a>
      </div>
    </header>

    <main id="main">
      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.16),transparent_55%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24 lg:pt-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" /> Available immediately · Bengaluru / Remote (India)
            </p>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl">
              I build automation that proves cloud systems work — <span className="text-amber-400">at scale.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              I’m <strong className="text-white">Sarosh Korga Moger</strong>, an SDE-1 in cloud automation and validation,
              previously at <strong className="text-white">OLA Krutrim Cloud</strong>. I own Python/PyTest validation across
              ~15 environments, ship full-stack release dashboards, and lead AI-assisted QA workflows.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-300">
                View selected work <ArrowDown size={17} />
              </a>
              <a href={`mailto:${CANDIDATE.email}`} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 font-semibold text-white transition hover:border-white/50">
                <Mail size={17} /> Get in touch
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-400">
              <span className="inline-flex items-center gap-1.5"><MapPin size={15} /> {CANDIDATE.location}</span>
              <a className="inline-flex items-center gap-1.5 hover:text-white" href={CANDIDATE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a>
              <a className="inline-flex items-center gap-1.5 hover:text-white" href={CANDIDATE.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-md lg:max-w-none">
            <img
              src="/sarosh-hero-studio.jpg"
              alt="Portrait of Sarosh Moger"
              className="aspect-[4/5] w-full rounded-3xl border border-white/10 object-cover object-[50%_18%] shadow-2xl shadow-black/50 sm:aspect-[5/5]"
              loading="eager"
            />
            <figcaption className="mt-4 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-slate-300">
              <ShieldCheck className="mt-0.5 shrink-0 text-amber-400" size={19} />
              <span><strong className="text-white">Focus roles:</strong> SDET / QA Automation (Python), Backend Engineer (Python), AI Quality Engineer.</span>
            </figcaption>
          </figure>
        </div>

        <div className="relative border-y border-white/10 bg-white/[0.03]">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
            {STATS.map(([value, label]) => (
              <div key={label} className="border-white/10 px-2 py-6 odd:border-r lg:border-r lg:last:border-r-0">
                <dt className="sr-only">{label}</dt>
                <dd className="text-3xl font-extrabold text-white">{value}</dd>
                <dd className="mt-1 text-sm leading-5 text-slate-400">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Focus */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20" aria-labelledby="focus-title">
        <SectionHeading eyebrow="What I do" title="Engineering quality, end to end" intro="Not just test cases — frameworks, CI, dashboards and reporting that help teams ship cloud releases with confidence." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {FOCUS.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <Icon className="text-amber-400" size={26} />
              <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 leading-7 text-slate-300">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className="scroll-mt-20 border-y border-white/10 bg-[#0e1729]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <SectionHeading eyebrow="Selected work" title="Impact at OLA Krutrim Cloud" intro="Production validation, security automation, release tooling and AI-assisted QA — with the numbers behind each piece of work." />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {SELECTED_WORKS.map((work) => (
              <article key={work.id} className="flex flex-col rounded-2xl border border-white/10 bg-[#0b1220] p-6 transition hover:border-amber-400/40">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{work.eyebrow}</p>
                <h3 className="mt-2 text-xl font-bold leading-snug text-white">{work.title}</h3>
                <p className="mt-3 inline-flex w-fit rounded-full bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">{work.metric}</p>
                <p className="mt-4 flex-1 leading-7 text-slate-300">{work.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                  {work.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-slate-300">{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 lg:py-20">
        <SectionHeading eyebrow="Experience" title="Career journey" />
        <ol className="mt-10 space-y-0">
          {JOURNEY_MILESTONES.map((item, index) => (
            <li key={item.id} className="relative grid gap-3 border-l border-white/15 pb-10 pl-8 last:pb-0 sm:grid-cols-[180px_1fr] sm:gap-8">
              <span className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[#0b1220] ${index === 0 ? 'bg-amber-400' : 'bg-slate-500'}`} />
              <p className="pt-0.5 text-sm font-semibold text-slate-400">{item.period}</p>
              <div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-0.5 font-medium text-amber-300">{item.organization}</p>
                <p className="mt-2 max-w-3xl leading-7 text-slate-300">{item.summary}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {item.highlights.map((h) => (
                    <li key={h} className="rounded-full bg-white/[0.06] px-2.5 py-1 text-xs font-medium text-slate-200">{h}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Skills */}
      <section id="skills" className="scroll-mt-20 border-y border-white/10 bg-[#0e1729]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <SectionHeading eyebrow="Technical skills" title="Tools I work with" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {TECHNICAL_ARSENAL.map((column) => (
              <article key={column.id} className="rounded-2xl border border-white/10 bg-[#0b1220] p-6">
                <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-white">{column.category}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {column.items.map((item) => (
                    <li key={item} className="rounded-lg bg-white/[0.06] px-2.5 py-1.5 text-sm text-slate-200">{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Projects, publication, education */}
      <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 lg:py-20">
        <SectionHeading eyebrow="Projects & recognition" title="Applied AI, published" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <Bot className="text-amber-400" size={24} />
            <h3 className="mt-4 font-bold text-white">MedicareAI</h3>
            <p className="mt-2 leading-7 text-slate-300">Machine learning + visual question answering so clinicians can query medical images and generate AI medical reports.</p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <Bot className="text-amber-400" size={24} />
            <h3 className="mt-4 font-bold text-white">Local-GenAI-Search</h3>
            <p className="mt-2 leading-7 text-slate-300">A retrieval-augmented generative search engine over local files, built with Llama 3 and Qdrant.</p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <Award className="text-amber-400" size={24} />
            <h3 className="mt-4 font-bold text-white">Publication — IJETS, Mar 2024</h3>
            <p className="mt-2 leading-7 text-slate-300">“Beyond Imagery: AI-Enhanced Diagnostic Assistant for Cancer and Tumor Diagnosis using Radiology Imaging.”</p>
          </article>
        </div>
        <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-3 text-slate-200">
            <GraduationCap className="shrink-0 text-amber-400" size={24} />
            <span><strong className="text-white">B.E. Computer Science Engineering</strong> · Visvesvaraya Technological University (VTU), 2024 · CGPA 7.82</span>
          </p>
          <p className="flex items-center gap-2 text-sm text-slate-400"><BriefcaseBusiness size={16} /> Open to Bengaluru onsite/hybrid and remote roles in India</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-20 px-5 pb-16 sm:px-8 lg:pb-20">
        <div className="mx-auto max-w-6xl rounded-3xl bg-amber-400 px-6 py-12 text-slate-950 sm:px-10">
          <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">Looking for an SDET or cloud automation engineer?</h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-800">I’m available immediately and happy to walk through the validation frameworks, dashboards and AI QA work above in detail.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={`mailto:${CANDIDATE.email}`} className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-semibold text-white transition hover:bg-slate-800"><Mail size={17} /> {CANDIDATE.email}</a>
            <a href={CANDIDATE.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-slate-950/30 px-5 py-3 font-semibold transition hover:bg-white/40"><Phone size={17} /> {CANDIDATE.phone}</a>
            <a href={CANDIDATE.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-950/30 px-5 py-3 font-semibold transition hover:bg-white/40"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={15} /></a>
            <a href={CANDIDATE.resumeUrl} download={CANDIDATE.resumeFilename} className="inline-flex items-center gap-2 rounded-full border border-slate-950/30 px-5 py-3 font-semibold transition hover:bg-white/40"><Download size={17} /> Download résumé</a>
          </div>
        </div>
      </section>
    </main>

    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} Sarosh Korga Moger · Bengaluru, India</p>
        <p>Built with React, TypeScript and Tailwind CSS · Hosted on GitHub Pages</p>
      </div>
    </footer>
  </div>
);

export default App;
