import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, Play } from 'lucide-react';
import { WEDDING_DATA } from '../../data/weddingData';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const GoldenParticlesCanvas = lazy(() =>
  import('../three/GoldenParticlesCanvas').then((m) => ({
    default: m.GoldenParticlesCanvas,
  }))
);

type FilmState = 'idle' | 'loading' | 'playing' | 'blocked' | 'done';

const CANDIDATE_MEDIA = {
  desktopVideo: '/assets/film/palace-opening-desktop.mp4',
  mobileVideo: '/assets/film/palace-opening-mobile.mp4',
  desktopHero: '/assets/backdrops/palace-hero-desktop.png',
  mobileHero: '/assets/backdrops/palace-hero-mobile.png',
  cues: {
    titleStart: 7.2,
    titleEnd: 9.2,
    holdStart: 9.2,
    holdEnd: 9.8,
  },
} as const;

const MOBILE_MEDIA_QUERY =
  '(orientation: portrait) and (max-width: 1024px), (orientation: portrait) and (pointer: coarse), (orientation: landscape) and (pointer: coarse) and (max-height: 560px)';

interface PalaceHeroCandidatePreviewProps {
  onOpeningStateChange?: (inProgress: boolean) => void;
}

/**
 * Isolated responsive cinematic hero preview at /preview-hero.
 * Automatically starts the muted responsive opening video on page load,
 * crossfades into the matching static hero image, and falls back gracefully
 * if autoplay is blocked or prefers-reduced-motion is enabled.
 */
export function PalaceHeroCandidatePreview({
  onOpeningStateChange,
}: PalaceHeroCandidatePreviewProps) {
  const reducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [filmState, setFilmState] = useState<FilmState>('idle');
  const [arrival, setArrival] = useState(1);
  const [filmOpacity, setFilmOpacity] = useState(1);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(MOBILE_MEDIA_QUERY).matches : false
  );
  const filmUrlRef = useRef<string | null>(null);
  const hasInitializedRef = useRef(false);
  const playingStartedRef = useRef(false);
  const fallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_MEDIA_QUERY);
    const updateViewport = () => setIsMobileViewport(mq.matches);
    updateViewport();
    mq.addEventListener('change', updateViewport);
    return () => mq.removeEventListener('change', updateViewport);
  }, []);

  const finishOpening = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    playingStartedRef.current = false;
    setFilmState('done');
    setArrival(1);
    setFilmOpacity(0);
    document.documentElement.classList.remove('opening-in-progress');
    onOpeningStateChange?.(false);
    if (videoRef.current && filmUrlRef.current) {
      videoRef.current.pause();
      videoRef.current.removeAttribute('src');
      videoRef.current.load();
      URL.revokeObjectURL(filmUrlRef.current);
      filmUrlRef.current = null;
    }
  }, [onOpeningStateChange]);

  const startPlayback = useCallback(async () => {
    const video = videoRef.current;
    if (!video || playingStartedRef.current) return;

    playingStartedRef.current = true;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const { titleStart, titleEnd, holdStart, holdEnd } = CANDIDATE_MEDIA.cues;
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const easeBetween = (t: number, start: number, end: number) => {
      const p = clamp((t - start) / (end - start));
      return p * p * (3 - 2 * p);
    };

    let stopped = false;

    const cleanupAndFinish = () => {
      if (stopped) return;
      stopped = true;
      finishOpening();
    };

    fallbackTimerRef.current = window.setTimeout(cleanupAndFinish, 14000);

    const onFrame = (t: number) => {
      if (stopped) return;
      if (t >= holdEnd) {
        cleanupAndFinish();
        return;
      }
      setArrival(easeBetween(t, titleStart, titleEnd));
      setFilmOpacity(1 - easeBetween(t, holdStart, holdEnd));
      if ('requestVideoFrameCallback' in video) {
        video.requestVideoFrameCallback((_, meta) => onFrame(meta.mediaTime));
      }
    };

    const onTimeUpdate = () => onFrame(video.currentTime);

    video.addEventListener('ended', cleanupAndFinish, { once: true });
    video.addEventListener('error', cleanupAndFinish, { once: true });

    try {
      await video.play();
      if (stopped) return;
      document.documentElement.classList.add('opening-in-progress');
      onOpeningStateChange?.(true);
      setFilmOpacity(1);
      setFilmState('playing');
      const vidEl: HTMLVideoElement = video;
      if (typeof vidEl.requestVideoFrameCallback === 'function') {
        vidEl.requestVideoFrameCallback((_, meta) => onFrame(meta.mediaTime));
      } else {
        vidEl.addEventListener('timeupdate', onTimeUpdate);
      }
    } catch {
      // Autoplay blocked by browser: show subtle tap-to-start fallback without black screen
      stopped = true;
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
      playingStartedRef.current = false;
      document.documentElement.classList.remove('opening-in-progress');
      onOpeningStateChange?.(false);
      setFilmOpacity(0);
      setFilmState('blocked');
    }
  }, [finishOpening, onOpeningStateChange]);

  useEffect(() => {
    const hasSectionHash = !['', '#top', '#content'].includes(window.location.hash);
    if (reducedMotion || hasSectionHash) {
      finishOpening();
      return;
    }

    if (hasInitializedRef.current) return;
    hasInitializedRef.current = true;

    const abortCtrl = new AbortController();
    setFilmState('loading');
    setArrival(0);
    setFilmOpacity(0);
    document.documentElement.classList.add('opening-in-progress');
    onOpeningStateChange?.(true);

    const src = window.matchMedia(MOBILE_MEDIA_QUERY).matches
      ? CANDIDATE_MEDIA.mobileVideo
      : CANDIDATE_MEDIA.desktopVideo;

    const prepareAndPlay = async () => {
      try {
        const res = await fetch(src, { signal: abortCtrl.signal });
        if (!res.ok) throw new Error('Video fetch failed');
        const blob = await res.blob();
        if (abortCtrl.signal.aborted) return;
        const url = URL.createObjectURL(blob);
        filmUrlRef.current = url;
        if (!videoRef.current) {
          finishOpening();
          return;
        }
        videoRef.current.src = url;
        await startPlayback();
      } catch {
        if (!abortCtrl.signal.aborted) {
          finishOpening();
        }
      }
    };

    void prepareAndPlay();

    return () => {
      abortCtrl.abort();
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
      if (filmUrlRef.current) {
        URL.revokeObjectURL(filmUrlRef.current);
        filmUrlRef.current = null;
      }
      hasInitializedRef.current = false;
      playingStartedRef.current = false;
      document.documentElement.classList.remove('opening-in-progress');
      onOpeningStateChange?.(false);
    };
  }, [reducedMotion, finishOpening, startPlayback, onOpeningStateChange]);

  // If autoplay was blocked and the visitor scrolls past the hero, reveal the invitation immediately
  useEffect(() => {
    if (filmState !== 'blocked' || reducedMotion) return;

    const onScroll = () => {
      const el = heroRef.current;
      if (!el || el.getBoundingClientRect().bottom <= window.innerHeight * 0.65) {
        finishOpening();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [filmState, reducedMotion, finishOpening]);

  const showVideo = filmState === 'playing';
  const isTitleInteractive = filmState === 'done' || filmState === 'idle';
  const activePoster = isMobileViewport ? CANDIDATE_MEDIA.mobileHero : CANDIDATE_MEDIA.desktopHero;

  return (
    <section
      ref={heroRef}
      aria-labelledby="invitation-title"
      className="relative isolate grid min-h-[calc(100svh-var(--header-height))] items-end overflow-hidden bg-[#15080D] px-5 py-10 text-[#FFF8ED] sm:px-8 sm:py-14 lg:px-16 lg:py-20"
    >
      {/* Responsive Static Hero Fallback & Final Composition */}
      <picture aria-hidden="true" className="pointer-events-none absolute inset-0 -z-30">
        <source
          media="(orientation: portrait) and (max-width: 1024px), (orientation: portrait) and (pointer: coarse)"
          srcSet={CANDIDATE_MEDIA.mobileHero}
        />
        <img
          src={CANDIDATE_MEDIA.desktopHero}
          width={2720}
          height={1530}
          alt=""
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </picture>

      {/* Responsive Palace Opening Video (muted autoplay + playsInline) */}
      <video
        ref={videoRef}
        poster={activePoster}
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        style={{ opacity: showVideo ? filmOpacity : 0 }}
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-center transition-opacity duration-200"
      />

      {/* Subtle Directional Scrim — preserves palace architecture & diya reflections while ensuring typography contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(20,5,11,0.46)_0%,rgba(20,5,11,0.22)_24%,transparent_48%),linear-gradient(0deg,rgba(20,5,11,0.48)_0%,rgba(20,5,11,0.16)_24%,transparent_42%)]"
      />

      {/* Subtle Three.js Champagne Gold Particles (lazy-loaded) */}
      {!reducedMotion && (
        <Suspense fallback={null}>
          <GoldenParticlesCanvas />
        </Suspense>
      )}

      {/* Hero Editorial Typography */}
      <div
        inert={!isTitleInteractive || undefined}
        style={{
          opacity: arrival,
          transform: `translateY(${(1 - arrival) * 18}px) scale(${0.95 + arrival * 0.05})`,
        }}
        className="relative z-10 max-w-2xl space-y-4 drop-shadow-[0_2px_16px_rgba(20,5,11,0.65)] sm:space-y-5 lg:ml-6 lg:mb-4"
      >
        <p className="eyebrow text-[#D6B477]">{WEDDING_DATA.couple.eyebrow}</p>
        <h1
          id="invitation-title"
          className="font-serif-editorial text-6xl font-normal leading-[0.88] tracking-tight text-[#FFF8ED] sm:text-7xl lg:text-8xl xl:text-[7.5rem]"
        >
          {WEDDING_DATA.couple.groom}
          <span className="mt-1 block">
            <em className="font-serif-editorial mr-3 text-[0.72em] italic text-[#D6B477]">&amp;</em>
            {WEDDING_DATA.couple.bride}
          </span>
        </h1>
        <p className="space-y-1 text-base text-[#F7EBD9] sm:text-lg">
          <time dateTime={WEDDING_DATA.dateTime.iso} className="block font-semibold text-[#FFF8ED]">
            {WEDDING_DATA.dateTime.displayDate}
          </time>
          <span className="block text-[#EED4A4]">{WEDDING_DATA.dateTime.displayTime}</span>
        </p>
        <div className="pt-2">
          <a href="#family-invitation" className="btn-gold">
            Read the invitation
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Subtle Tap-to-Start Fallback (only shown if browser blocks muted autoplay) */}
      {filmState === 'blocked' && (
        <button
          type="button"
          onClick={() => void startPlayback()}
          className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 cursor-pointer border border-[#D6B477]/70 bg-[#240611]/85 px-5 py-2.5 text-center backdrop-blur-sm transition hover:border-[#EED4A4] hover:bg-[#430D20] focus-visible:outline-none"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFF8ED]">
            <Play className="h-3.5 w-3.5 fill-[#D6B477] text-[#D6B477]" aria-hidden="true" />
            Tap to play the opening
          </span>
        </button>
      )}

      {filmState === 'loading' && (
        <p
          role="status"
          className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap border border-[#D6B477]/55 bg-[#240611]/90 px-5 py-2.5 text-xs uppercase tracking-[0.15em] text-[#FFF8ED]"
        >
          Loading the palace film…
        </p>
      )}
    </section>
  );
}
