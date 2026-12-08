import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Volume2, VolumeX } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function IntroSequence({ videoUrl, onRevealHomepage, onComplete }) {
  const [needsInteraction, setNeedsInteraction] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [videoError, setVideoError] = useState(false);
  const [exiting, setExiting] = useState(false);

  const videoRef = useRef(null);
  const revealTriggeredRef = useRef(false);
  const exitingRef = useRef(false);
  const exitTimerRef = useRef(null);

  const finishIntro = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;

    const video = videoRef.current;
    if (video && !video.paused) {
      video.pause();
    }

    if (!revealTriggeredRef.current) {
      revealTriggeredRef.current = true;
      onRevealHomepage();
    }

    setExiting(true);
    exitTimerRef.current = setTimeout(() => {
      onComplete();
    }, 520);
  }, [onComplete, onRevealHomepage]);

  const handleStartWithSound = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = false;
    video.volume = 1;
    video.currentTime = 0;
    setIsMuted(false);
    setNeedsInteraction(false);

    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setNeedsInteraction(true);
          setIsPlaying(false);
        });
    } else {
      setIsPlaying(true);
    }
  }, []);

  const handleToggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    if (!nextMuted) {
      video.volume = 1;
    }
    setIsMuted(nextMuted);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    const video = videoRef.current;
    if (!video || !videoUrl) return undefined;

    video.muted = false;
    video.volume = 1;

    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          if (!mounted) return;
          setNeedsInteraction(false);
          setIsMuted(false);
          setIsPlaying(true);
        })
        .catch((err) => {
          if (!mounted || err?.name === 'AbortError') return;
          video.pause();
          video.currentTime = 0;
          setIsPlaying(false);
          setNeedsInteraction(true);
        });
    } else {
      setIsPlaying(true);
    }

    return () => {
      mounted = false;
    };
  }, [videoUrl]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        finishIntro();
        return;
      }

      if (needsInteraction && !videoError && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        handleStartWithSound();
        return;
      }

      if (!needsInteraction && !videoError && (e.key === 'm' || e.key === 'M')) {
        handleToggleMute();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [finishIntro, handleStartWithSound, handleToggleMute, needsInteraction, videoError]);

  const progressRatio = duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-modal="true"
      aria-label="Official showreel opening"
      className={`fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#050505] text-white select-none ${
        exiting ? 'pointer-events-none' : ''
      }`}
    >
      {/* Top cinema header bar */}
      <div className="relative z-20 flex h-14 shrink-0 items-center justify-between border-b border-white/10 bg-[#050505]/90 px-5 backdrop-blur-sm sm:px-8">
        <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.24em] text-neutral-300 uppercase">
          <span
            className={`h-2 w-2 rounded-full bg-[#D20A20] ${
              isPlaying ? 'animate-pulse' : ''
            }`}
          />
          <span>
            {SITE_CONFIG.brandFull} // OFFICIAL SHOWREEL
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          {!needsInteraction && !videoError && (
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={isMuted ? 'Unmute showreel' : 'Mute showreel'}
              className="inline-flex items-center gap-2 border border-white/20 bg-[#050505] px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-neutral-200 uppercase transition-colors hover:border-[#D20A20] hover:text-white"
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-[#D20A20]" />
                  <span className="hidden sm:inline">MUTED</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#D20A20]" />
                  <span className="hidden sm:inline">SOUND ON</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={finishIntro}
            className="inline-flex items-center gap-1.5 border border-white/25 bg-[#050505] px-3.5 py-1.5 font-mono text-[10px] tracking-[0.22em] text-white uppercase transition-colors hover:border-[#D20A20] hover:bg-[#D20A20]"
          >
            <span>SKIP INTRO</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Main video stage */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-black">
        {!videoError && (
          <video
            ref={videoRef}
            src={videoUrl}
            preload="auto"
            playsInline
            onLoadedMetadata={(e) => {
              const vid = e.currentTarget;
              if (Number.isFinite(vid.duration)) {
                setDuration(vid.duration);
              }
            }}
            onTimeUpdate={(e) => {
              const vid = e.currentTarget;
              setCurrentTime(vid.currentTime);
              if (Number.isFinite(vid.duration) && vid.duration > 0) {
                setDuration(vid.duration);
              }
            }}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={finishIntro}
            onError={() => {
              setVideoError(true);
              setIsPlaying(false);
              setNeedsInteraction(false);
            }}
            className="h-full w-full object-contain"
          />
        )}

        {/* Fallback start overlay when browser blocks unmuted autoplay */}
        {needsInteraction && !videoError && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#050505]/75 px-6 text-center backdrop-blur-[3px]"
          >
            <p className="font-mono text-[11px] tracking-[0.28em] text-[#D20A20] uppercase">
              00 / OPENING SHOWREEL
            </p>

            <h1 className="mt-3 font-condensed text-5xl leading-[0.9] tracking-[0.03em] text-white uppercase sm:text-7xl lg:text-8xl">
              {SITE_CONFIG.brandFull}
            </h1>

            <p className="mt-3 font-mono text-xs tracking-[0.24em] text-neutral-300 uppercase">
              {SITE_CONFIG.subtitle}
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleStartWithSound}
                className="group inline-flex items-center gap-3 bg-[#D20A20] px-7 py-4 font-mono text-xs font-medium tracking-[0.22em] text-white uppercase shadow-[0_0_40px_rgba(210,10,32,0.4)] transition-all hover:bg-[#b0081b]"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>PLAY SHOWREEL WITH SOUND</span>
                <Volume2 className="h-4 w-4 transition-transform group-hover:scale-110" />
              </button>

              <button
                type="button"
                onClick={finishIntro}
                className="inline-flex items-center gap-2 border border-white/25 bg-[#050505]/85 px-6 py-4 font-mono text-xs tracking-[0.22em] text-neutral-200 uppercase transition-colors hover:border-[#D20A20] hover:text-white"
              >
                <span>ENTER SITE</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Missing / broken showreel file fallback */}
        {videoError && (
          <div className="z-10 flex max-w-lg flex-col items-center px-6 text-center">
            <p className="font-mono text-[11px] tracking-[0.26em] text-[#D20A20] uppercase">
              SHOWREEL MEDIA READY
            </p>
            <h2 className="mt-3 font-condensed text-4xl tracking-[0.03em] text-white uppercase sm:text-5xl">
              ADD YOUR SHOWREEL VIDEO
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-400">
              Place your showreel MP4 at{' '}
              <code className="border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-xs text-white">
                public{videoUrl}
              </code>{' '}
              to play it automatically with sound when visitors open your site.
            </p>
            <button
              type="button"
              onClick={finishIntro}
              className="mt-7 inline-flex items-center gap-2.5 bg-[#D20A20] px-6 py-3.5 font-mono text-xs font-medium tracking-[0.2em] text-white uppercase transition-colors hover:bg-[#b0081b]"
            >
              <span>ENTER PORTFOLIO</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Bottom cinema status bar + playback progress */}
      <div className="relative z-20 shrink-0 border-t border-white/10 bg-[#050505]/95">
        <div className="flex items-center justify-between px-5 py-2.5 font-mono text-[10px] tracking-[0.22em] text-neutral-400 uppercase sm:px-8">
          <span>
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
          <span className="hidden sm:inline">PRESS ESC TO SKIP</span>
          <span className="text-[#D20A20]">
            {needsInteraction ? 'READY // AUDIO ON' : isMuted ? 'AUDIO MUTED' : 'AUDIO ON'}
          </span>
        </div>

        <div className="h-1 w-full bg-white/10">
          <div
            className="h-full bg-[#D20A20] transition-[width] duration-150 ease-linear"
            style={{ width: `${progressRatio * 100}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
