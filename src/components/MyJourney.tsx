import React from 'react';
import { motion } from 'framer-motion';
import { JOURNEY_MILESTONES } from '../data/portfolioData';

export const MyJourney: React.FC = () => {
  return (
    <section id="journey" className="relative z-10 bg-[#09090b] py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="text-center max-w-2xl mx-auto mb-16 sm:mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            My Journey
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
            From computer science research and full-stack backend engineering to scaling cloud
            automation and multi-agent AI quality systems.
          </p>
        </motion.div>

        <div className="relative">
          {/* Center vertical glowing timeline line (desktop) / left line (mobile) */}
          <div
            className="absolute top-0 bottom-0 left-4 md:left-1/2 md:-translate-x-px w-px"
            style={{
              background:
                'linear-gradient(180deg, transparent 0%, rgba(103, 232, 249, 0.4) 15%, rgba(167, 139, 250, 0.4) 85%, transparent 100%)',
            }}
          />

          <div className="space-y-10 md:space-y-12">
            {JOURNEY_MILESTONES.map((item, idx) => {
              const isRight = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-start"
                >
                  {/* Glowing center node */}
                  <span
                    className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan-300 ring-4 ring-[#09090b]"
                    style={{ boxShadow: '0 0 14px rgba(103, 232, 249, 0.7)' }}
                  />

                  {/* Spacer for alternating desktop alignment */}
                  <div className={isRight ? 'hidden md:block' : 'hidden'} />

                  <div
                    className={`pl-11 md:pl-0 ${
                      isRight ? 'md:col-start-2' : 'md:col-start-1 md:text-right'
                    }`}
                  >
                    <article className="glass-card rounded-2xl p-6 transition-colors duration-300">
                      <span className="inline-block font-mono text-[11px] px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-cyan-300">
                        {item.period}
                      </span>

                      <h3 className="mt-3 text-xl font-bold tracking-tight text-white">
                        {item.title}
                      </h3>

                      <p className="mt-1 font-mono text-xs uppercase tracking-wider text-violet-300/90">
                        {item.organization}
                      </p>

                      <p className="mt-3 text-sm text-zinc-400 leading-relaxed">{item.summary}</p>

                      <div
                        className={`mt-4 flex flex-wrap gap-1.5 ${
                          isRight ? 'justify-start' : 'md:justify-end'
                        }`}
                      >
                        {item.highlights.map((h) => (
                          <span
                            key={h}
                            className="font-mono text-[11px] px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07] text-zinc-300"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </article>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
