import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CANDIDATE } from '../data/portfolioData';
import {
  Briefcase,
  Code2,
  Compass,
  FileText,
  Github,
  Home,
  Linkedin,
  Mail,
} from 'lucide-react';

interface DockItem {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
  external?: boolean;
  download?: string;
}

const NAV_ITEMS: DockItem[] = [
  { id: 'home', label: 'Home', href: '#home', icon: <Home className="w-4 h-4" /> },
  { id: 'works', label: 'Works', href: '#works', icon: <Briefcase className="w-4 h-4" /> },
  { id: 'skills', label: 'Skills', href: '#skills', icon: <Code2 className="w-4 h-4" /> },
  { id: 'journey', label: 'Journey', href: '#journey', icon: <Compass className="w-4 h-4" /> },
  { id: 'contact', label: 'Contact', href: '#contact', icon: <Mail className="w-4 h-4" /> },
];

const ACTION_ITEMS: DockItem[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: CANDIDATE.github,
    icon: <Github className="w-4 h-4" />,
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: CANDIDATE.linkedin,
    icon: <Linkedin className="w-4 h-4" />,
    external: true,
  },
  {
    id: 'resume',
    label: 'Resume PDF',
    href: CANDIDATE.resumeUrl,
    icon: <FileText className="w-4 h-4" />,
    download: CANDIDATE.resumeFilename,
  },
];

export const FloatingDock: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const ids = ['home', 'works', 'skills', 'journey', 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY + window.innerHeight * 0.4;
      let current = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const renderItem = (item: DockItem, isNav: boolean) => {
    const isActive = isNav && activeSection === item.id;
    const isHovered = hoveredId === item.id;

    return (
      <div
        key={item.id}
        className="relative flex flex-col items-center"
        onMouseEnter={() => setHoveredId(item.id)}
        onMouseLeave={() => setHoveredId(null)}
      >
        {/* Floating Tooltip */}
        <span
          className={`pointer-events-none absolute -top-9 px-2.5 py-1 rounded-lg bg-zinc-900/95 border border-white/10 text-[11px] font-medium text-zinc-100 whitespace-nowrap transition-all duration-150 ${
            isHovered ? 'opacity-100 -translate-y-0.5' : 'opacity-0 translate-y-1'
          }`}
        >
          {item.label}
        </span>

        <motion.a
          href={item.href}
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noreferrer' : undefined}
          download={item.download}
          aria-label={item.label}
          whileHover={{ scale: 1.24, y: -4 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors ${
            isActive
              ? 'bg-white text-zinc-950 shadow-[0_0_18px_rgba(255,255,255,0.3)]'
              : 'bg-white/[0.06] text-zinc-300 hover:bg-white/[0.15] hover:text-white'
          }`}
        >
          {item.icon}
        </motion.a>

        {isActive && (
          <span className="absolute -bottom-1.5 w-1 h-1 rounded-full bg-cyan-300" />
        )}
      </div>
    );
  };

  return (
    <nav
      aria-label="Primary Navigation Dock"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-20px)]"
    >
      <div className="dock-glass rounded-full px-3 sm:px-4 py-2 flex items-center gap-1.5 sm:gap-2">
        {NAV_ITEMS.map((item) => renderItem(item, true))}

        <div className="h-5 w-px bg-white/15 mx-0.5 sm:mx-1" aria-hidden="true" />

        {ACTION_ITEMS.map((item) => renderItem(item, false))}
      </div>
    </nav>
  );
};
