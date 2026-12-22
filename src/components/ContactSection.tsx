import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CANDIDATE } from '../data/portfolioData';
import { Check, Copy, Download, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${CANDIDATE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CANDIDATE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CANDIDATE.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 bg-[#09090b] pt-24 sm:pt-32 pb-36 px-5 sm:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Headline, Availability, Contact Info, Socials, White Pill Resume CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
                Let&apos;s work
                <br />
                together.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                Based in {CANDIDATE.location}. Open to SDE-1, Cloud Automation, QA Automation
                (SDET), and AI Quality Engineering roles.
              </p>
            </div>

            <div className="space-y-3 text-sm text-zinc-300">
              <div className="flex items-center gap-3">
                <a
                  href={`mailto:${CANDIDATE.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-white transition"
                >
                  <span className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-zinc-300">
                    <Mail className="w-4 h-4" />
                  </span>
                  <span>{CANDIDATE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-zinc-400 hover:text-white transition"
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <a
                href={CANDIDATE.phoneHref}
                className="flex items-center gap-2.5 hover:text-white transition w-fit"
              >
                <span className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-zinc-300">
                  <Phone className="w-4 h-4" />
                </span>
                <span>{CANDIDATE.phone}</span>
              </a>

              <div className="flex items-center gap-2.5 text-zinc-400">
                <span className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-zinc-400">
                  <MapPin className="w-4 h-4" />
                </span>
                <span>{CANDIDATE.location}</span>
              </div>
            </div>

            {/* Social Icon Buttons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={CANDIDATE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 flex items-center justify-center text-zinc-200 hover:text-white transition"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={CANDIDATE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 flex items-center justify-center text-zinc-200 hover:text-white transition"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>

            {/* Bright White Pill CTA */}
            <div className="pt-2">
              <a
                href={CANDIDATE.resumeUrl}
                download={CANDIDATE.resumeFilename}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-zinc-950 font-semibold text-sm hover:bg-zinc-200 transition shadow-[0_10px_30px_rgba(255,255,255,0.12)]"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Sleek Dark Glass Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-zinc-400 mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400/60 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-zinc-400 mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400/60 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-zinc-400 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role or project..."
                  className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400/60 transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl font-semibold text-sm text-zinc-950 bg-gradient-to-r from-[#67e8f9] via-[#a5b4fc] to-[#c084fc] hover:brightness-110 transition inline-flex items-center justify-center gap-2 shadow-[0_12px_32px_rgba(129,140,248,0.28)]"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>

              {submitted && (
                <p className="text-xs text-center text-cyan-300 font-mono">
                  Mail draft opened for {CANDIDATE.email}. You can also copy the email on the left.
                </p>
              )}
            </form>
          </motion.div>
        </div>

        <footer className="mt-20 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <span>© {new Date().getFullYear()} {CANDIDATE.fullName}</span>
          <span>{CANDIDATE.roleLine} · {CANDIDATE.location}</span>
        </footer>
      </div>
    </section>
  );
};
