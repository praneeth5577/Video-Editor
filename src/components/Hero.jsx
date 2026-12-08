import { motion } from 'framer-motion';
import { ArrowDownRight, Play } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { HERO_STATS } from '../data/projects';

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function Hero({ featuredProject, onWatchReel, portfolioRevealKey = 0 }) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip border-b border-white/10 bg-[#050505] px-5 pt-24 pb-10 sm:px-8 lg:px-12 lg:pt-28 lg:pb-12"
    >
      {/* Subtle architectural grid lines */}
      <div className="pointer-events-none absolute inset-0 mx-auto max-w-7xl border-x border-white/[0.04]" />

      {/* Giant background PORTFOLIO display — clipped cleanly to prevent horizontal overflow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-16 z-0 flex w-full justify-center overflow-hidden select-none sm:top-14 lg:top-10"
      >
        <motion.span
          key={portfolioRevealKey}
          initial={{ opacity: 0, scale: 1.07 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="font-condensed text-[20vw] leading-[0.82] font-normal tracking-[-0.02em] whitespace-nowrap text-[#D20A20] uppercase sm:text-[18.5vw] lg:text-[min(17.2vw,248px)]"
        >
          PORTFOLIO
        </motion.span>
      </div>

      {/* Main composition grid: Left Intro | Center Portrait | Right Stats */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-end gap-10 pt-20 sm:pt-28 md:grid-cols-12 md:gap-8 lg:gap-10 lg:pt-20">
        {/* Left column: Identity & intro */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 md:order-2 md:col-span-6 lg:order-1 lg:col-span-4 lg:pb-6"
        >
          <p className="font-mono text-xs tracking-[0.22em] text-neutral-300">
            Hello, I&apos;m
          </p>
          <h1 className="mt-2 font-condensed text-5xl leading-[0.9] tracking-[0.02em] text-white uppercase sm:text-6xl xl:text-7xl">
            PRANEETH
            <span className="block text-[#D20A20]">KUMAR</span>
          </h1>

          <p className="mt-3 font-mono text-[11px] tracking-[0.22em] text-neutral-300 uppercase">
            {SITE_CONFIG.subtitle}
          </p>

          <p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-400">
            I transform raw footage into cinematic experiences through storytelling,
            editing and sound design.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('work');
              }}
              className="inline-flex items-center gap-2.5 bg-[#D20A20] px-5 py-3 font-mono text-[11px] font-medium tracking-[0.2em] text-white uppercase transition-colors hover:bg-[#b0081b]"
            >
              SELECTED WORK
              <ArrowDownRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => onWatchReel(featuredProject)}
              className="inline-flex items-center gap-2 border border-white/25 bg-[#050505]/90 px-5 py-3 font-mono text-[11px] tracking-[0.2em] text-white uppercase transition-colors hover:border-[#D20A20] hover:text-[#D20A20]"
            >
              <Play className="h-3 w-3 fill-current text-[#D20A20]" />
              WATCH REEL
            </button>
          </div>
        </motion.div>

        {/* Center column: Brighter, visually prominent portrait overlapping PORTFOLIO */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center md:order-1 md:col-span-12 lg:order-2 lg:col-span-4"
        >
          <div className="relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[390px]">
            <div className="relative aspect-[3/4] overflow-hidden border border-white/25 bg-[#121215] shadow-[0_32px_90px_rgba(0,0,0,0.92)]">
              <img
                src={SITE_CONFIG.profileImage}
                alt={`${SITE_CONFIG.brandFull} — ${SITE_CONFIG.role}`}
                className="h-full w-full object-cover object-top brightness-110 contrast-105 transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-transparent" />

              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-white/90 uppercase">
                <span>DIR. CUT</span>
                <span className="flex items-center gap-1.5 text-[#D20A20]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D20A20]" />
                  24 FPS
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right column: Editorial stats */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="order-3 md:order-3 md:col-span-6 lg:col-span-4 lg:pb-6"
        >
          <div className="divide-y divide-white/10 border-y border-white/10 md:ml-auto md:max-w-xs">
            {HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex items-baseline justify-between gap-4 py-4"
              >
                <span className="font-condensed text-2xl tracking-[0.04em] text-white sm:text-3xl">
                  {stat.value}
                </span>
                <span className="text-right font-mono text-[10px] tracking-[0.2em] text-neutral-400 uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom editorial bar */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-7xl items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] tracking-[0.24em] text-neutral-500 uppercase">
        <span>00 / EDITORIAL PORTFOLIO</span>
        <a
          href="#work"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('work');
          }}
          className="text-neutral-300 transition-colors hover:text-[#D20A20]"
        >
          SCROLL TO WORK ↓
        </a>
      </div>
    </section>
  );
}
