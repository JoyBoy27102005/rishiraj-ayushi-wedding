import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ExternalLink } from 'lucide-react';
import type { WeddingEvent } from '../../data/eventsData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { OrnamentalCorners, RoyalFiligreeDivider } from '../decor/RoyalMotifs';
import { CinematicReveal, CinematicSectionSeam } from '../motion/CinematicMotion';

gsap.registerPlugin(ScrollTrigger);

interface EventChapterProps {
  event: WeddingEvent;
  chapterNumber?: number;
}

export function EventChapter({ event, chapterNumber }: EventChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);
  const reducedMotion = useReducedMotion();
  const isAlternate = chapterNumber !== undefined && chapterNumber % 2 === 0;

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !bgImgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgImgRef.current,
        { scale: 1.07 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'center center',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <article
      ref={sectionRef}
      id={event.id}
      aria-labelledby={`${event.id}-title`}
      style={{ backgroundColor: 'var(--event-bg)' }}
      className={`${event.themeClass} relative isolate grid grid-cols-1 border-t border-[#D6B477]/35 text-[#FFF8ED]`}
    >
      {/* Sticky Full-Bleed Artwork with Event-Specific Atmospheric Tint */}
      <div
        aria-hidden="true"
        className="sticky top-0 col-start-1 row-start-1 -z-10 h-[100svh] self-start overflow-hidden"
      >
        <img
          ref={bgImgRef}
          src={event.heroImage}
          srcSet={`${event.heroImage960} 960w, ${event.heroImage} 1600w`}
          sizes="100vw"
          width={1600}
          height={900}
          alt=""
          loading="lazy"
          decoding="async"
          style={{ objectPosition: 'var(--event-focus)' }}
          className="h-full w-full object-cover"
        />
        <div
          style={{
            background:
              'radial-gradient(ellipse 55% 45% at 75% 25%, color-mix(in srgb, var(--event-mid) 28%, transparent), transparent 72%)',
          }}
          className="absolute inset-0"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(21,11,19,0.92)_0%,rgba(21,11,19,0.72)_34%,rgba(21,11,19,0.22)_62%,transparent_85%),linear-gradient(0deg,rgba(21,11,19,0.55)_0%,transparent_60%)]" />
      </div>

      {/* Content Layer */}
      <div className="col-start-1 row-start-1 min-w-0 pb-16 sm:pb-24">
        <CinematicSectionSeam className="pt-6" />
        <header className="flex min-h-[clamp(28rem,72svh,46rem)] items-end px-5 py-10 sm:px-8 sm:py-14 lg:px-16">
          <CinematicReveal className="max-w-2xl space-y-4">
            {chapterNumber !== undefined && (
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--event-accent)]">
                <span className="h-px w-6 bg-[var(--event-accent)]/70" aria-hidden="true" />
                Chapter {String(chapterNumber).padStart(2, '0')}
              </p>
            )}
            <p className="text-base font-semibold tracking-wide text-[var(--event-accent)] sm:text-xl">
              <time dateTime={event.isoDateTime}>{event.fullDateTime}</time>
              {event.timeSuffix ? ` ${event.timeSuffix}` : ''}
            </p>
            <h2
              id={`${event.id}-title`}
              className="font-serif-editorial text-5xl font-normal leading-[0.95] tracking-tight text-[#FFF8ED] sm:text-7xl lg:text-8xl"
            >
              {event.title}
            </h2>
            <p className="max-w-xl text-base text-[#F7EBD9] sm:text-lg">{event.summary}</p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a href={`#${event.id}-venue`} className="btn-ghost-gold">
                Venue and directions
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`#${event.id}-tradition`}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFF8ED]/90 underline underline-offset-4 transition hover:text-[#EED4A4]"
              >
                About this event
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </CinematicReveal>
        </header>

        {/* Details & Venue Card */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="relative mx-auto w-[calc(100%-2.5rem)] max-w-6xl border border-[#D6B477]/45 bg-[#160B12]/90 p-6 backdrop-blur-md sm:w-[calc(100%-4rem)] sm:p-10 lg:p-12"
        >
          <OrnamentalCorners className="text-[var(--event-accent)]" />
          <RoyalFiligreeDivider className="mb-6 opacity-80" />
          <div
            className={`grid grid-cols-1 items-start gap-10 lg:gap-14 ${
              isAlternate ? 'lg:grid-cols-[1fr_1.35fr]' : 'lg:grid-cols-[1.35fr_1fr]'
            }`}
          >
            {/* Editorial Tradition Guide */}
            <section
              id={`${event.id}-tradition`}
              aria-labelledby={`${event.id}-tradition-title`}
              className={`scroll-mt-24 space-y-6 ${isAlternate ? 'lg:order-2' : ''}`}
            >
              <h3
                id={`${event.id}-tradition-title`}
                className="font-serif-editorial text-3xl font-normal tracking-tight text-[#FFF8ED] sm:text-5xl"
              >
                {event.traditionTitle}
              </h3>

              <div className="space-y-2">
                <h4 className="eyebrow text-[var(--event-accent)]">What happens</h4>
                <p className="max-w-prose text-base text-[#F7EBD9]/95">{event.whatHappens}</p>
              </div>

              <div className="space-y-2">
                <h4 className="eyebrow text-[var(--event-accent)]">Why it matters</h4>
                <p className="max-w-prose text-base text-[#F7EBD9]/95">{event.whyItMatters}</p>
              </div>

              <div className="space-y-3 border-l-2 border-[var(--event-accent)] py-1 pl-5">
                <blockquote className="font-serif-editorial text-xl italic leading-snug text-[#FFF8ED] sm:text-2xl">
                  <p>{event.quotes[0]}</p>
                </blockquote>
                <blockquote className="font-serif-editorial text-base italic leading-snug text-[#F7EBD9]/90 sm:text-lg">
                  <p>{event.quotes[1]}</p>
                </blockquote>
              </div>
            </section>

            {/* Venue & Scannable QR Card */}
            <section
              id={`${event.id}-venue`}
              aria-labelledby={`${event.id}-venue-title`}
              className={`scroll-mt-24 space-y-6 border border-[#D6B477]/40 bg-[#240611]/80 p-6 sm:p-8 ${
                isAlternate ? 'lg:order-1' : ''
              }`}
            >
              <div className="space-y-3">
                <p className="eyebrow text-[var(--event-accent)]">Venue</p>
                <h3
                  id={`${event.id}-venue-title`}
                  className="font-serif-editorial text-3xl font-normal tracking-tight text-[#FFF8ED] sm:text-4xl"
                >
                  {event.venue.name}
                </h3>
                {event.venue.address && (
                  <address className="not-italic text-sm leading-relaxed text-[#F7EBD9]/90 sm:text-base">
                    {event.venue.address}
                  </address>
                )}
                <div className="pt-1">
                  <a
                    href={event.venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <figure className="inline-flex flex-col items-center gap-2.5 pt-2">
                <a
                  href={event.venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open Google Maps for ${event.venue.name}`}
                  className="block border border-[#D6B477]/65 bg-white p-2 transition hover:border-[#EED4A4]"
                >
                  <img
                    src={event.venue.qrSvg}
                    width={140}
                    height={140}
                    loading="lazy"
                    alt={event.venue.qrAlt}
                    className="block h-32 w-32 sm:h-36 sm:w-36"
                  />
                </a>
                <figcaption className="text-xs tracking-wide text-[#F7EBD9]/85">
                  Scan for directions
                </figcaption>
              </figure>
            </section>
          </div>
        </motion.div>
      </div>
    </article>
  );
}
