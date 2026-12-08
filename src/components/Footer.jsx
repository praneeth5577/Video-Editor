import { SITE_CONFIG } from '../config/siteConfig';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505] px-5 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="font-condensed text-2xl tracking-[0.06em] text-white uppercase">
            {SITE_CONFIG.brandFull}
          </p>
          <p className="mt-1 font-mono text-[10px] tracking-[0.24em] text-[#D20A20] uppercase">
            {SITE_CONFIG.subtitle}
          </p>
        </div>

        <p className="font-mono text-[10px] tracking-[0.24em] text-neutral-500 uppercase">
          EVERY FRAME TELLS A STORY. EVERY CUT CREATES AN EMOTION.
        </p>
      </div>
    </footer>
  );
}
