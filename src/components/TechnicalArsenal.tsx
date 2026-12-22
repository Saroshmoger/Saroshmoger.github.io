import React from 'react';
import { motion } from 'framer-motion';
import { TECHNICAL_ARSENAL } from '../data/portfolioData';

export const TechnicalArsenal: React.FC = () => {
  return (
    <section id="skills" className="relative z-10 bg-[#09090b] py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="max-w-2xl mb-14"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Technical <span className="editorial-gradient">Arsenal</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
            A focused toolkit spanning async cloud validation, security &amp; scale testing,
            full-stack Python/React engineering, and Kubernetes GitOps.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TECHNICAL_ARSENAL.map((col, idx) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: 'easeOut' }}
              className="glass-card rounded-2xl p-6 sm:p-7 flex flex-col"
            >
              <div className="mb-6">
                <h3
                  className={`font-mono text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase bg-gradient-to-r ${col.accent} bg-clip-text text-transparent`}
                >
                  {col.category}
                </h3>
                <div className="mt-3 h-px w-full bg-gradient-to-r from-white/15 to-transparent" />
              </div>

              <ul className="space-y-2.5">
                {col.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-zinc-300 leading-snug"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
