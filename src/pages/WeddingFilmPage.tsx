import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, RotateCcw, SkipForward } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { MusicController } from '../components/layout/MusicController';
import { FallingPetals } from '../components/decor/AmbientDecor';
import { MandalaMedallion, RoyalFiligreeDivider } from '../components/decor/RoyalMotifs';

const GoldenParticlesCanvas = lazy(() =>
  import('../components/three/GoldenParticlesCanvas').then((m) => ({
    default: m.GoldenParticlesCanvas,
  }))
);

export function WeddingFilmPage() {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const bgDesktopRef = useRef<HTMLPictureElement>(null);
  const bgBlueHourRef = useRef<HTMLImageElement>(null);
  const darkVeilRef = useRef<HTMLDivElement>(null);
  const act1Ref = useRef<HTMLDivElement>(null);
  const act2Ref = useRef<HTMLDivElement>(null);
  const act3Ref = useRef<HTMLDivElement>(null);
  const act4Ref = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [isFinal, setIsFinal] = useState(reducedMotion);
  const [actNumber, setActNumber] = useState(reducedMotion ? 4 : 1);

  const jumpToFinal = useCallback(() => {
    const tl = tlRef.current;
    if (tl) {
      tl.progress(1);
      tl.pause();
    }
    setActNumber(4);
    setIsFinal(true);
  }, []);

  const replayFilm = useCallback(() => {
    const tl = tlRef.current;
    if (tl) {
      setIsFinal(false);
      setActNumber(1);
      tl.restart();
    }
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setIsFinal(true);
      setActNumber(4);
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set([act1Ref.current, act2Ref.current, act3Ref.current, act4Ref.current], {
        autoAlpha: 0,
        y: 16,
      });
      gsap.set(bgBlueHourRef.current, { opacity: 0, scale: 1.08 });
      gsap.set(bgDesktopRef.current, { scale: 1.12 });
      gsap.set(darkVeilRef.current, { opacity: 1 });
      gsap.set(progressRef.current, { scaleX: 0 });

      const tl = gsap.timeline({
        onComplete: () => {
          setActNumber(4);
          setIsFinal(true);
        },
      });

      // Continuous 30s progress bar & slow camera push
      tl.to(progressRef.current, { scaleX: 1, duration: 30, ease: 'none' }, 0);
      tl.to(bgDesktopRef.current, { scale: 1.0, duration: 30, ease: 'power1.out' }, 0);

      // ACT 1: OPENING (0s - 5s)
      tl.call(() => setActNumber(1), [], 0);
      tl.to(darkVeilRef.current, { opacity: 0.56, duration: 3.6, ease: 'power2.out' }, 0.3);
      tl.to(act1Ref.current, { autoAlpha: 1, y: 0, duration: 1.5, ease: 'power2.out' }, 1.1);
      tl.to(act1Ref.current, { autoAlpha: 0, y: -12, duration: 0.9, ease: 'power2.in' }, 4.6);

      // ACT 2: THE COUPLE (5s - 12s)
      tl.call(() => setActNumber(2), [], 5.2);
      tl.to(act2Ref.current, { autoAlpha: 1, y: 0, duration: 1.6, ease: 'power2.out' }, 5.5);
      tl.to(act2Ref.current, { autoAlpha: 0, y: -12, duration: 0.9, ease: 'power2.in' }, 11.4);

      // ACT 3: THE CELEBRATION (12s - 22s)
      tl.call(() => setActNumber(3), [], 12.1);
      tl.to(bgBlueHourRef.current, { opacity: 0.45, scale: 1.02, duration: 3.2, ease: 'power1.out' }, 12.2);
      tl.to(act3Ref.current, { autoAlpha: 1, y: 0, duration: 1.6, ease: 'power2.out' }, 12.5);
      tl.to(act3Ref.current, { autoAlpha: 0, y: -12, duration: 0.9, ease: 'power2.in' }, 21.2);
      tl.to(bgBlueHourRef.current, { opacity: 0, duration: 2.0, ease: 'power1.inOut' }, 21.2);

      // ACT 4: FINAL REVEAL (22s - 30s)
      tl.call(() => {
        setActNumber(4);
        setIsFinal(true);
      }, [], 22.1);
      tl.to(act4Ref.current, { autoAlpha: 1, y: 0, duration: 1.8, ease: 'power2.out' }, 22.4);
      tl.to({}, { duration: 5.8 }, 24.2);

      tlRef.current = tl;
    }, rootRef);

    return () => {
      ctx.revert();
      tlRef.current = null;
    };
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      className="relative isolate flex h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0D0408] text-[#FFF8ED]"
    >
      {/* Responsive Palace Backdrop */}
      <picture
        ref={bgDesktopRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-30 block h-full w-full will-change-transform"
      >
        <source
          media="(orientation: portrait) and (max-width: 1024px), (orientation: portrait) and (pointer: coarse)"
          srcSet="/assets/backdrops/palace-hero-mobile.png"
        />
        <img
          src="/assets/backdrops/palace-hero-desktop.png"
          width={2720}
          height={1530}
          alt=""
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
      </picture>

      {/* Secondary Blue-Hour Palace Cross-Dissolve for Act 3 */}
      <img
        ref={bgBlueHourRef}
        src={WEDDING_DATA.backdrops.blueHour}
        width={1600}
        height={900}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover opacity-0 will-change-transform"
      />

      {/* Dark Veil & Luxury Radial Vignette */}
      <div
        ref={darkVeilRef}
        aria-hidden="true"
        style={reducedMotion ? { opacity: 0.56 } : undefined}
        className="pointer-events-none absolute inset-0 -z-10 bg-[#0D0408]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(36,6,17,0.35)_0%,rgba(13,4,8,0.82)_100%)]"
      />

      {/* Champagne Gold Particles & Petals */}
      {!reducedMotion && (
        <Suspense fallback={null}>
          <GoldenParticlesCanvas />
        </Suspense>
      )}
      <FallingPetals />

      {/* Top Cinema Controls */}
      <header className="relative z-30 flex items-center justify-between gap-4 px-5 py-4 sm:px-8 sm:py-5">
        <Link
          to="/"
          aria-label="Back to Rishiraj and Ayushi wedding invitation"
          className="font-serif-editorial inline-flex min-h-[44px] items-center gap-1 text-xl tracking-tight text-[#FFF8ED] transition hover:text-[#EED4A4]"
        >
          <span>{WEDDING_DATA.couple.monogramLeft}</span>
          <span className="italic text-[0.75em] text-[#D6B477]">&amp;</span>
          <span>{WEDDING_DATA.couple.monogramRight}</span>
        </Link>

        <div className="flex items-center gap-2.5">
          <MusicController />

          {!isFinal && !reducedMotion && (
            <button
              type="button"
              onClick={jumpToFinal}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#D6B477]/55 bg-[#240611]/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFF8ED] backdrop-blur-sm transition hover:border-[#EED4A4] hover:bg-[#430D20]"
            >
              Skip Intro
              <SkipForward className="h-3.5 w-3.5 text-[#D6B477]" aria-hidden="true" />
            </button>
          )}
        </div>
      </header>

      {/* Center Stage — 4 Cinematic Acts */}
      <main className="relative z-20 flex flex-1 items-center justify-center px-6 text-center">
        {/* ACT 1: OPENING (0–5s) */}
        <div
          ref={act1Ref}
          aria-hidden={actNumber !== 1}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6"
        >
          <div className="relative flex flex-col items-center space-y-5">
            <MandalaMedallion className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 text-[#D6B477]/20 sm:h-80 sm:w-80" />
            <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#D6B477]/80 bg-[#240611]/80 shadow-[0_0_40px_rgba(214,180,119,0.35)] sm:h-32 sm:w-32">
              <span className="font-serif-editorial text-4xl tracking-tight text-[#FFF8ED] sm:text-5xl">
                {WEDDING_DATA.couple.monogramLeft}
                <span className="mx-1 italic text-[#D6B477]">&amp;</span>
                {WEDDING_DATA.couple.monogramRight}
              </span>
            </div>
            <p className="eyebrow text-[#EED4A4]">A Royal Wedding Invitation</p>
          </div>
        </div>

        {/* ACT 2: THE COUPLE (5–12s) */}
        <div
          ref={act2Ref}
          aria-hidden={actNumber !== 2}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6"
        >
          <div className="relative max-w-3xl space-y-5">
            <p className="font-serif-editorial text-2xl italic text-[#EED4A4] sm:text-3xl">
              Two Hearts, One Forever.
            </p>
            <h1 className="font-serif-editorial text-6xl font-normal leading-[0.9] tracking-tight text-[#FFF8ED] drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)] sm:text-8xl lg:text-[7rem]">
              {WEDDING_DATA.couple.groom}
              <span className="mx-3 inline-block text-[0.72em] italic text-[#D6B477]">&amp;</span>
              {WEDDING_DATA.couple.bride}
            </h1>
            <RoyalFiligreeDivider />
          </div>
        </div>

        {/* ACT 3: THE CELEBRATION (12–22s) */}
        <div
          ref={act3Ref}
          aria-hidden={actNumber !== 3}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6"
        >
          <div className="max-w-2xl space-y-5">
            <div className="flex justify-center">
              <img
                src="/assets/decor/hf-04-brass-diya.png"
                alt=""
                aria-hidden="true"
                className="animate-diya-flicker h-14 w-14 object-contain sm:h-16 sm:w-16"
              />
            </div>
            <p className="eyebrow text-[#D6B477]">The Wedding Celebration</p>
            <p className="font-serif-editorial text-4xl font-normal tracking-wide text-[#FFF8ED] sm:text-6xl">
              12–14 February 2027
            </p>
            <RoyalFiligreeDivider />
            <p className="text-sm uppercase tracking-[0.24em] text-[#EED4A4] sm:text-base">
              Ahmedabad, Gujarat
            </p>
          </div>
        </div>

        {/* ACT 4: FINAL REVEAL (22–30s) */}
        <div
          ref={act4Ref}
          aria-hidden={!isFinal}
          className={`relative flex max-w-2xl flex-col items-center space-y-6 ${
            isFinal ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-full border border-[#D6B477]/80 bg-[#240611]/85 shadow-[0_0_32px_rgba(214,180,119,0.3)] sm:h-24 sm:w-24">
            <span className="font-serif-editorial text-3xl tracking-tight text-[#FFF8ED] sm:text-4xl">
              {WEDDING_DATA.couple.monogramLeft}
              <span className="mx-0.5 italic text-[#D6B477]">&amp;</span>
              {WEDDING_DATA.couple.monogramRight}
            </span>
          </div>

          <p className="font-serif-editorial text-3xl font-normal leading-snug text-[#FFF8ED] drop-shadow-[0_2px_16px_rgba(0,0,0,0.75)] sm:text-4xl lg:text-5xl">
            “Together with their families, Rishiraj &amp; Ayushi invite you to celebrate their
            union.”
          </p>

          <RoyalFiligreeDivider />

          <p className="text-xs uppercase tracking-[0.2em] text-[#EED4A4]">
            12–14 February 2027 · Ahmedabad, Gujarat
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link to="/" className="btn-gold">
              Explore the Invitation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            {!reducedMotion && (
              <button
                type="button"
                onClick={replayFilm}
                className="btn-ghost-gold cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Replay
              </button>
            )}
          </div>
        </div>
      </main>

      {/* Bottom Progress & Act Indicator */}
      <footer className="relative z-30 px-5 pb-5 sm:px-8 sm:pb-6">
        <div className="mx-auto max-w-4xl space-y-2.5">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#EED4A4]/80">
            <span>Act {String(actNumber).padStart(2, '0')} / 04</span>
            <span>Rishiraj &amp; Ayushi · February 2027</span>
          </div>
          <div className="h-px w-full overflow-hidden bg-[#D6B477]/25">
            <div
              ref={progressRef}
              style={reducedMotion ? { transform: 'scaleX(1)' } : undefined}
              className="h-full w-full origin-left bg-[#D6B477]"
            />
          </div>
        </div>
      </footer>
    </div>
  );
}
