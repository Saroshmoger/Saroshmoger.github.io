import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CANDIDATE } from '../data/portfolioData';
import { ChevronDown } from 'lucide-react';

const TOTAL_FRAMES = 97;

function getFrameSrc(index: number): string {
  const num = String(Math.min(TOTAL_FRAMES, Math.max(1, index + 1))).padStart(3, '0');
  return `/hero-frames/frame_${num}.webp`;
}

export const HeroScrub: React.FC = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const posterRef = useRef<HTMLImageElement | null>(null);
  const targetProgressRef = useRef(0);
  const currentFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);
  const [canvasReady, setCanvasReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Opening centered title (0% -> 34%)
  const openingOpacity = useTransform(scrollYProgress, [0, 0.22, 0.35], [1, 1, 0]);
  const openingY = useTransform(scrollYProgress, [0, 0.35], [0, -34]);

  // Mid-to-end right-aligned expertise headline (40% -> 94%)
  const expertiseOpacity = useTransform(scrollYProgress, [0.38, 0.52, 0.86, 0.98], [0, 1, 1, 0.25]);
  const expertiseY = useTransform(scrollYProgress, [0.38, 0.54], [32, 0]);

  // Subtle scroll hint at 0%
  const hintOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  // Keep ref in sync with scroll progress
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      targetProgressRef.current = Math.min(1, Math.max(0, v));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // Preload poster + 97 WebP frames and drive smooth 60fps canvas scrub loop
  useEffect(() => {
    let cancelled = false;
    let rafId = 0;

    const drawImageCover = (img: HTMLImageElement) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vw = canvas.clientWidth || window.innerWidth;
      const vh = canvas.clientHeight || window.innerHeight;
      const targetW = Math.round(vw * dpr);
      const targetH = Math.round(vh * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const viewRatio = targetW / targetH;

      let drawW = targetW;
      let drawH = targetH;
      let offsetX = 0;
      let offsetY = 0;

      if (viewRatio > imgRatio) {
        drawW = targetW;
        drawH = targetW / imgRatio;
        offsetX = 0;
        offsetY = (targetH - drawH) * 0.28;
      } else {
        drawH = targetH;
        drawW = targetH * imgRatio;
        offsetX = (targetW - drawW) * 0.5;
        offsetY = 0;
      }

      ctx.clearRect(0, 0, targetW, targetH);
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    };

    const getBestLoadedFrame = (idx: number): HTMLImageElement | null => {
      const exact = framesRef.current[idx];
      if (exact && exact.complete && exact.naturalWidth > 0) return exact;
      for (let delta = 1; delta < TOTAL_FRAMES; delta++) {
        const down = idx - delta;
        if (down >= 0) {
          const img = framesRef.current[down];
          if (img && img.complete && img.naturalWidth > 0) return img;
        }
        const up = idx + delta;
        if (up < TOTAL_FRAMES) {
          const img = framesRef.current[up];
          if (img && img.complete && img.naturalWidth > 0) return img;
        }
      }
      return posterRef.current;
    };

    // Load immediate poster
    const poster = new Image();
    poster.src = '/sarosh-hero-studio.jpg';
    poster.onload = () => {
      if (cancelled) return;
      posterRef.current = poster;
      drawImageCover(poster);
      setCanvasReady(true);
    };

    // Prioritize keyframes (every 4th frame), then remaining frames
    const loadOrder: number[] = [];
    for (let i = 0; i < TOTAL_FRAMES; i += 4) loadOrder.push(i);
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      if (i % 4 !== 0) loadOrder.push(i);
    }

    loadOrder.forEach((idx) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = getFrameSrc(idx);
      img.onload = () => {
        if (cancelled) return;
        framesRef.current[idx] = img;
        if (idx === 0) {
          setCanvasReady(true);
        }
      };
    });

    const handleResize = () => {
      lastDrawnFrameRef.current = -1;
    };
    window.addEventListener('resize', handleResize);

    const tick = () => {
      if (cancelled) return;
      const targetFrame = targetProgressRef.current * (TOTAL_FRAMES - 1);
      // Smooth exponential interpolation for silky 60fps scrubbing in both directions
      currentFrameRef.current += (targetFrame - currentFrameRef.current) * 0.18;
      if (Math.abs(targetFrame - currentFrameRef.current) < 0.05) {
        currentFrameRef.current = targetFrame;
      }

      const frameIdx = Math.round(currentFrameRef.current);
      if (frameIdx !== lastDrawnFrameRef.current) {
        const img = getBestLoadedFrame(frameIdx);
        if (img) {
          drawImageCover(img);
          lastDrawnFrameRef.current = frameIdx;
        }
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section
      id="home"
      ref={trackRef}
      className="relative h-[300vh] w-full bg-[#09090b]"
      aria-label="Sarosh Moger Cinematic Portrait Hero"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#09090b]">
        {/* Immediate first-paint poster fallback underneath canvas */}
        <img
          src="/sarosh-hero-studio.jpg"
          alt="Sarosh Moger studio portrait"
          className={`absolute inset-0 w-full h-full object-cover object-[center_28%] transition-opacity duration-300 ${
            canvasReady ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* 60fps Scroll-Scrubbed Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block"
          aria-hidden="true"
        />

        {/* Subtle editorial vignette & bottom obsidian blend into Selected Works */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, transparent 32%, rgba(9, 9, 11, 0.52) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44"
          style={{
            background: 'linear-gradient(to top, #09090b 0%, rgba(9, 9, 11, 0.55) 48%, transparent 100%)',
          }}
        />

        {/* Stage 1 (0% - 35% scroll): Centered bold name + subtitle */}
        <motion.div
          style={{ opacity: openingOpacity, y: openingY }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-extrabold tracking-tight text-white leading-none drop-shadow-[0_6px_30px_rgba(0,0,0,0.55)]">
            {CANDIDATE.shortName}.
          </h1>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg font-medium text-zinc-200/90 tracking-wide drop-shadow-[0_2px_14px_rgba(0,0,0,0.75)]">
            {CANDIDATE.roleLine}
          </p>
        </motion.div>

        {/* Stage 2 (40% - 92% scroll): Right-aligned editorial expertise headline */}
        <motion.div
          style={{ opacity: expertiseOpacity, y: expertiseY }}
          className="pointer-events-none absolute inset-0 flex items-end md:items-center justify-end px-6 sm:px-10 md:px-16 lg:px-24 pb-28 md:pb-0"
        >
          <div className="max-w-md text-right">
            <p className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight leading-[1.08] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)]">
              Expertise in
              <br />
              Cloud Automation,
              <br />
              <span className="editorial-gradient">Python &amp; AI Quality.</span>
            </p>
          </div>
        </motion.div>

        {/* Subtle Scroll Cue at 0% */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="pointer-events-none absolute bottom-24 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-zinc-300/75"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.26em]">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
};
