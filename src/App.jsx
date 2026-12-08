import { useCallback, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import VideoModal from './components/VideoModal';
import SkillsProcessSection from './components/SkillsProcessSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import IntroSequence from './components/IntroSequence';
import { SITE_CONFIG } from './config/siteConfig';
import { PROJECTS } from './data/projects';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showIntro, setShowIntro] = useState(() => Boolean(SITE_CONFIG.showreelVideoUrl));
  const [portfolioRevealKey, setPortfolioRevealKey] = useState(0);

  const handleRevealHomepage = useCallback(() => {
    setPortfolioRevealKey((prev) => prev + 1);
  }, []);

  const handleCompleteIntro = useCallback(() => {
    setShowIntro(false);
  }, []);

  const featuredReelProject = SITE_CONFIG.showreelVideoUrl
    ? {
        id: 'showreel',
        number: '00',
        title: 'OFFICIAL SHOWREEL',
        subtitle: 'Featured Video Editing Showreel',
        category: 'SHOWREEL / SELECTED CUTS',
        videoUrl: SITE_CONFIG.showreelVideoUrl,
        thumbnailUrl: undefined,
        description:
          'Official editing showreel showcasing pacing, storytelling, color grading, and sound design.',
      }
    : PROJECTS[0];

  return (
    <div className="min-h-screen overflow-x-clip bg-[#050505] text-white">
      {showIntro && (
        <IntroSequence
          videoUrl={SITE_CONFIG.showreelVideoUrl}
          onRevealHomepage={handleRevealHomepage}
          onComplete={handleCompleteIntro}
        />
      )}

      <Navbar />

      <main>
        <Hero
          featuredProject={featuredReelProject}
          onWatchReel={setSelectedProject}
          portfolioRevealKey={portfolioRevealKey}
        />

        <section
          id="work"
          className="scroll-mt-16 border-t border-white/10 bg-[#050505] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs tracking-[0.26em] text-[#D20A20] uppercase">
                  01 / SELECTED PROJECTS
                </p>
                <h2 className="mt-3 font-condensed text-4xl tracking-[0.02em] text-white uppercase sm:text-5xl lg:text-6xl">
                  FEATURED EDITS.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-neutral-400">
                Three self-initiated portfolio films crafted to demonstrate pacing,
                color direction, and sound design across distinct visual genres.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              {PROJECTS.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                  featured={index === 0}
                />
              ))}
            </div>
          </div>
        </section>

        <SkillsProcessSection />
        <ContactSection />
      </main>

      <Footer />

      <VideoModal
        project={selectedProject}
        projects={PROJECTS}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}
