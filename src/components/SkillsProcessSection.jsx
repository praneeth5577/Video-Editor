import { motion } from 'framer-motion';
import { SKILLS, WORK_PROCESS } from '../data/projects';

export default function SkillsProcessSection() {
  return (
    <section
      id="process"
      className="scroll-mt-16 border-t border-white/10 bg-[#050505] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.26em] text-[#D20A20] uppercase">
              02 / CRAFT &amp; DISCIPLINE
            </p>
            <h2 className="mt-3 font-condensed text-4xl tracking-[0.02em] text-white uppercase sm:text-5xl lg:text-6xl">
              SKILLS &amp; WORK PROCESS.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-neutral-400">
            Three years of hands-on post-production experience—combining narrative
            instinct, technical precision, and sound-driven pacing.
          </p>
        </div>

        <div className="grid border border-white/10 lg:grid-cols-12">
          {/* Column 1: ABOUT & SKILLS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="flex flex-col justify-between border-b border-white/10 p-7 sm:p-9 lg:col-span-4 lg:border-r lg:border-b-0"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="font-condensed text-2xl tracking-[0.06em] text-white uppercase">
                  ABOUT &amp; SKILLS
                </h3>
                <span className="font-mono text-[11px] text-[#D20A20]">3+ YRS</span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-neutral-400">
                Freelance video editor focused on transforming raw camera footage into
                bold, cohesive visual narratives—from high-speed automotive cuts to
                intimate travel films.
              </p>

              <ul className="mt-7 divide-y divide-white/10 border-t border-white/10">
                {SKILLS.map((skill, idx) => (
                  <li
                    key={skill}
                    className="flex items-center justify-between py-3 text-sm text-white transition-colors hover:text-[#D20A20]"
                  >
                    <span>{skill}</span>
                    <span className="font-mono text-[10px] text-neutral-500">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4 font-mono text-[10px] tracking-[0.2em] text-neutral-500 uppercase">
              TOOLING: PREMIERE PRO / CAPCUT
            </div>
          </motion.div>

          {/* Column 2: MY WORK PROCESS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="flex flex-col justify-between border-b border-white/10 p-7 sm:p-9 lg:col-span-4 lg:border-r lg:border-b-0"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="font-condensed text-2xl tracking-[0.06em] text-white uppercase">
                  MY WORK PROCESS
                </h3>
                <span className="font-mono text-[11px] text-[#D20A20]">01—05</span>
              </div>

              <div className="mt-6 divide-y divide-white/10">
                {WORK_PROCESS.map((item) => (
                  <div key={item.step} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-semibold text-[#D20A20]">
                        {item.step}
                      </span>
                      <span className="font-mono text-xs text-neutral-500">—</span>
                      <h4 className="font-condensed text-xl tracking-[0.05em] text-white uppercase">
                        {item.title}
                      </h4>
                    </div>
                    <p className="mt-1.5 pl-8 text-sm text-neutral-400">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4 font-mono text-[10px] tracking-[0.2em] text-neutral-500 uppercase">
              STRUCTURED POST-PRODUCTION
            </div>
          </motion.div>

          {/* Column 3: Large Red Quote Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="flex flex-col justify-between bg-[#D20A20] p-8 text-white sm:p-10 lg:col-span-4"
          >
            <div className="flex items-center justify-between border-b border-white/25 pb-4 font-mono text-[10px] tracking-[0.24em] uppercase">
              <span>MANIFESTO</span>
              <span>FRAME // CUT</span>
            </div>

            <blockquote className="my-12 font-condensed text-4xl leading-[0.96] tracking-[0.02em] text-white uppercase sm:text-5xl">
              &ldquo;Every frame tells a story. Every cut creates an emotion.&rdquo;
            </blockquote>

            <div className="flex items-center justify-between border-t border-white/25 pt-4 font-mono text-[11px] tracking-[0.2em] uppercase">
              <span>PRANEETH KUMAR</span>
              <span>VIDEO EDITOR</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
