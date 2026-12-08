import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function VideoModal({ project, projects, onClose, onSelectProject }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') navigate(1);
      if (e.key === 'ArrowLeft') navigate(-1);
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  });

  const navigate = (direction) => {
    if (!project || projects.length <= 1) return;
    const currentIdx = projects.findIndex((item) => item.id === project.id);
    const nextIdx = (currentIdx + direction + projects.length) % projects.length;
    onSelectProject(projects[nextIdx]);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="video-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/95 p-4 backdrop-blur-sm sm:p-8"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl border border-white/15 bg-[#080808]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.24em] text-[#D20A20] uppercase">
                  {project.number} — {project.category}
                </p>
                <h3 className="mt-1 font-condensed text-xl tracking-[0.04em] text-white uppercase sm:text-2xl">
                  {project.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  aria-label="Previous project"
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/15 text-neutral-400 transition-colors hover:border-[#D20A20] hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate(1)}
                  aria-label="Next project"
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/15 text-neutral-400 transition-colors hover:border-[#D20A20] hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close video modal"
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/15 text-white transition-colors hover:border-[#D20A20] hover:bg-[#D20A20]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="bg-black">
              <video
                key={project.videoUrl}
                src={project.videoUrl}
                poster={project.thumbnailUrl || undefined}
                preload="none"
                controls
                autoPlay
                playsInline
                className="max-h-[70vh] w-full bg-black object-contain"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center">
              <p className="max-w-2xl text-xs leading-relaxed text-neutral-400">
                {project.description}
              </p>
              <span className="shrink-0 font-mono text-[10px] tracking-[0.22em] text-[#D20A20] uppercase">
                {project.subtitle}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
