import React from 'react';
import { motion } from 'framer-motion';
import { SELECTED_WORKS, SelectedWorkItem } from '../data/portfolioData';
import {
  Activity,
  Bot,
  CheckCircle2,
  Cpu,
  GitBranch,
  KeyRound,
  MailCheck,
  Server,
} from 'lucide-react';

const CardMotif: React.FC<{ motif: SelectedWorkItem['motif'] }> = ({ motif }) => {
  switch (motif) {
    case 'pipeline':
      return (
        <div className="relative h-36 sm:h-40 w-full overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-cyan-950/40 via-zinc-900/80 to-zinc-950 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
            <span className="inline-flex items-center gap-1.5 text-cyan-300">
              <Server className="w-3.5 h-3.5" />
              kr_validation · Jenkins CI
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
              ~15 ENVS PASSING
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[
              { name: 'KBS Block', status: 'OK' },
              { name: 'KKS Cluster', status: 'OK' },
              { name: 'Octavia LB', status: 'OK' },
              { name: 'LLM Scale', status: '30k+' },
            ].map((node) => (
              <div
                key={node.name}
                className="rounded-lg bg-white/[0.04] border border-white/[0.07] px-2.5 py-2"
              >
                <div className="text-[10px] font-mono text-zinc-400 truncate">{node.name}</div>
                <div className="text-xs font-semibold text-cyan-300 mt-0.5 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>{node.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'mfa':
      return (
        <div className="relative h-36 sm:h-40 w-full overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-violet-950/45 via-zinc-900/80 to-zinc-950 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="inline-flex items-center gap-1.5 text-violet-300">
              <KeyRound className="w-3.5 h-3.5" />
              IAMMFAManager
            </span>
            <span className="text-zinc-400">11 async tests</span>
          </div>
          <div className="space-y-1.5 font-mono text-[11px]">
            <div className="flex items-center justify-between rounded-md bg-white/[0.04] px-2.5 py-1.5 text-zinc-300">
              <span>test_totp_enrollment_verify</span>
              <span className="text-emerald-400">PASSED</span>
            </div>
            <div className="flex items-center justify-between rounded-md bg-white/[0.04] px-2.5 py-1.5 text-zinc-300">
              <span>test_backup_code_block_unblock</span>
              <span className="text-emerald-400">PASSED</span>
            </div>
          </div>
        </div>
      );

    case 'gitops':
      return (
        <div className="relative h-36 sm:h-40 w-full overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-indigo-950/45 via-zinc-900/80 to-zinc-950 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="inline-flex items-center gap-1.5 text-indigo-300">
              <GitBranch className="w-3.5 h-3.5" />
              ArgoCD · K8s GitOps
            </span>
            <span className="text-cyan-300">Synced v2</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
            <div className="rounded-lg bg-white/[0.04] border border-white/[0.07] p-2">
              <div className="text-zinc-400 text-[10px]">Release View</div>
              <div className="text-white font-semibold mt-0.5">P0 Priority Sort</div>
            </div>
            <div className="rounded-lg bg-white/[0.04] border border-white/[0.07] p-2">
              <div className="text-zinc-400 text-[10px]">AI Assistant</div>
              <div className="text-violet-300 font-semibold mt-0.5">Qwen3.5-9B</div>
            </div>
          </div>
        </div>
      );

    case 'digest':
      return (
        <div className="relative h-36 sm:h-40 w-full overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-sky-950/35 via-zinc-900/85 to-zinc-950 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="inline-flex items-center gap-1.5 text-sky-300">
              <MailCheck className="w-3.5 h-3.5" />
              APScheduler · HTML Email Digest
            </span>
            <span className="text-zinc-400">systemd + Nginx</span>
          </div>
          <div className="flex items-end gap-2 h-16">
            {[42, 68, 56, 84, 76, 94, 88].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-md bg-gradient-to-t from-cyan-500/30 to-violet-400/70 border-t border-cyan-300/40"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      );

    case 'agents':
      return (
        <div className="relative h-36 sm:h-40 w-full overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-fuchsia-950/30 via-zinc-900/85 to-zinc-950 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="inline-flex items-center gap-1.5 text-fuchsia-300">
              <Bot className="w-3.5 h-3.5" />
              8-Agent QA Orchestrator
            </span>
            <span className="inline-flex items-center gap-1 text-emerald-300">
              <Activity className="w-3 h-3" />
              Status Page Live
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {['Exec', 'Triage', 'RCA', 'Report'].map((stage, i) => (
              <div
                key={stage}
                className="rounded-lg bg-white/[0.04] border border-white/[0.08] px-2.5 py-2 text-center"
              >
                <div className="text-[10px] font-mono text-zinc-400">AG-0{i * 2 + 1}..0{i * 2 + 2}</div>
                <div className="text-xs font-semibold text-zinc-100 mt-0.5">{stage}</div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'ai':
      return (
        <div className="relative h-36 sm:h-40 w-full overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-cyan-950/35 via-indigo-950/35 to-zinc-950 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="inline-flex items-center gap-1.5 text-cyan-300">
              <Cpu className="w-3.5 h-3.5" />
              VQA + Local RAG
            </span>
            <span className="text-violet-300">IJETS · Llama 3</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="rounded-lg bg-white/[0.04] border border-white/[0.07] p-2">
              <div className="font-mono text-[10px] text-cyan-300">MedicareAI</div>
              <div className="text-zinc-300 mt-0.5">Radiology VQA Reports</div>
            </div>
            <div className="rounded-lg bg-white/[0.04] border border-white/[0.07] p-2">
              <div className="font-mono text-[10px] text-violet-300">Local-GenAI</div>
              <div className="text-zinc-300 mt-0.5">Qdrant Vector Search</div>
            </div>
          </div>
        </div>
      );
  }
};

export const SelectedWorks: React.FC = () => {
  return (
    <section id="works" className="relative z-10 bg-[#09090b] py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="max-w-2xl mb-14"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Selected <span className="editorial-gradient">Works</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
            Production cloud validation frameworks, security automation suites, full-stack release
            dashboards, and applied AI systems shipped at OLA Krutrim and beyond.
          </p>
        </motion.div>

        {/* Dark Glassmorphic Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {SELECTED_WORKS.map((work, idx) => (
            <motion.article
              key={work.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (idx % 2) * 0.08, ease: 'easeOut' }}
              className={`glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-colors duration-300 ${
                work.span === 'wide' ? 'md:col-span-7' : 'md:col-span-5'
              }`}
            >
              <div>
                <CardMotif motif={work.motif} />

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    {work.eyebrow}
                  </span>
                  <span className="font-mono text-[11px] text-cyan-300/90 font-medium">
                    {work.metric}
                  </span>
                </div>

                <h3 className="mt-2 text-xl sm:text-2xl font-bold tracking-tight text-white">
                  {work.title}
                </h3>

                <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">{work.description}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                {work.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.07] text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
