import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project, onSelect, featured = false }) {
  const videoRef = useRef(null);
  const [hovering, setHovering] = useState(false);

  const handleMouseEnter = () => {
    setHovering(true);
    const vid = videoRef.current;
    if (!vid) return;
    const promise = vid.play();
    if (promise && typeof promise.catch === 'function') {
      promise.catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setHovering(false);
    const vid = videoRef.current;
    if (!vid) return;
    vid.pause();
    vid.currentTime = 0;
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex flex-col border border-white/10 bg-[#080808] transition-colors duration-300 hover:border-[#D20A20]/60 ${
        featured ? 'lg:col-span-2' : ''
      }`}
    >
      {/* Top index bar */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 font-mono text-[11px] tracking-[0.22em] uppercase">
        <span className="font-semibold text-[#D20A20]">{project.number}</span>
        <span className="text-neutral-400">{project.category}</span>
      </div>

      {/* Video thumbnail + hover preview */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        aria-label={`Play ${project.title}`}
        className={`relative block w-full overflow-hidden bg-black text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D20A20] ${
          featured ? 'aspect-[16/9] lg:aspect-[21/9]' : 'aspect-[16/9]'
        }`}
      >
        <img
          src={project.thumbnailUrl}
          alt={`${project.title} — ${project.subtitle}`}
          loading="lazy"
          className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-[1.03] ${
            hovering ? 'opacity-0' : 'opacity-100'
          }`}
        />

        <video
          ref={videoRef}
          src={project.videoUrl}
          poster={project.thumbnailUrl}
          preload="none"
          muted
          loop
          playsInline
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            hovering ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-[#050505]/20 to-transparent" />

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/35 bg-[#050505]/75 text-white backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-[#D20A20] group-hover:bg-[#D20A20]">
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        </div>

        <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] text-[#D20A20] uppercase">
              {project.subtitle}
            </p>
            <h3 className="mt-1 font-condensed text-2xl tracking-[0.03em] text-white uppercase sm:text-3xl lg:text-4xl">
              {project.number} — {project.title}
            </h3>
          </div>
          <span className="hidden shrink-0 items-center gap-1.5 border border-white/20 bg-[#050505]/80 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-white uppercase backdrop-blur-sm transition-colors group-hover:border-[#D20A20] group-hover:text-[#D20A20] sm:inline-flex">
            OPEN CUT
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </button>

      {/* Bottom details bar */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
        <p className="max-w-xl text-sm leading-relaxed text-neutral-400">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 sm:justify-end">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="border border-white/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-neutral-300 uppercase"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
