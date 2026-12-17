import { motion } from 'framer-motion';
import { CalendarPlus, MapPin, ScrollText } from 'lucide-react';
import { WEDDING_DATA } from '../../data/weddingData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { FallingPetals } from '../decor/AmbientDecor';
import { AmbientLightGlow, MandalaMedallion, RoyalFiligreeDivider } from '../decor/RoyalMotifs';
import { CinematicSectionSeam, ParallaxBackdrop } from '../motion/CinematicMotion';
import { CountdownTimer } from './CountdownTimer';

export function FamilyInvitation() {
  const reducedMotion = useReducedMotion();

  const reveal = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.65, delay, ease: 'easeOut' as const },
        };

  return (
    <section
      id="family-invitation"
      aria-labelledby="family-title"
      className="relative isolate overflow-hidden bg-[#240611] px-5 pt-10 pb-16 sm:px-8 sm:pt-12 sm:pb-24 lg:pb-28"
    >
      {/* Parallax Backdrop */}
      <ParallaxBackdrop
        src={WEDDING_DATA.backdrops.familyInvitation}
        width={1600}
        height={900}
        className="object-[50%_56%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(21,8,13,0.72)_0%,transparent_16%),radial-gradient(circle_at_center,rgba(36,6,17,0.45),rgba(36,6,17,0.88))]"
      />
      <CinematicSectionSeam className="mb-10 sm:mb-14" />

      <AmbientLightGlow />
      <FallingPetals />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14">
        {/* Left Column — Editorial Blessing & Royal Crest */}
        <motion.div
          {...reveal(0.06)}
          className="relative mx-auto flex max-w-md flex-col items-center space-y-5 text-center lg:mx-0 lg:items-start lg:text-left"
        >
          {/* Approved HF-04 Ornate Brass Diya with gentle flame glow */}
          <div className="relative inline-flex items-center justify-center">
            <span
              aria-hidden="true"
              className="animate-diya-glow pointer-events-none absolute -top-1 h-14 w-14 rounded-full bg-[radial-gradient(circle,rgba(246,198,108,0.58)_0%,rgba(214,180,119,0.22)_48%,transparent_72%)] blur-[2px]"
            />
            <img
              src="/assets/decor/hf-04-brass-diya.png"
              alt=""
              aria-hidden="true"
              className="animate-diya-flicker relative h-16 w-16 object-contain"
            />
          </div>

          <p className="eyebrow text-[#D6B477]">{WEDDING_DATA.couple.eyebrow}</p>

          <blockquote className="font-serif-editorial text-3xl font-normal italic leading-snug text-[#FFF8ED] drop-shadow-[0_2px_12px_rgba(20,5,11,0.65)] sm:text-4xl lg:text-[2.75rem]">
            <p>{WEDDING_DATA.family.openingQuote}</p>
          </blockquote>

          <RoyalFiligreeDivider className="lg:!justify-start" />

          <div className="space-y-1.5 text-sm text-[#F7EBD9]/90 sm:text-base">
            <p className="font-semibold tracking-wide text-[#EED4A4]">
              {WEDDING_DATA.dateTime.weekendSpan}
            </p>
            <p>
              <time dateTime={WEDDING_DATA.dateTime.iso}>{WEDDING_DATA.dateTime.displayFull}</time>
            </p>
          </div>
        </motion.div>

        {/* Right Column — Ivory Foil-Framed Family Invitation Card */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="surface-ivory-paper foil-frame relative mx-auto w-full max-w-2xl px-6 py-10 text-center sm:px-10 sm:py-12 lg:mx-0"
        >
          {/* 4-Corner Approved HF-01 Floral Garlands */}
          <img
            src="/assets/decor/hf-01-floral-corner.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-18 w-18 object-contain sm:h-24 sm:w-24"
          />
          <img
            src="/assets/decor/hf-01-floral-corner.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-18 w-18 -scale-x-100 object-contain sm:h-24 sm:w-24"
          />
          <img
            src="/assets/decor/hf-01-floral-corner.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-18 w-18 -scale-y-100 object-contain sm:h-24 sm:w-24"
          />
          <img
            src="/assets/decor/hf-01-floral-corner.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 h-18 w-18 -scale-100 object-contain sm:h-24 sm:w-24"
          />

          <MandalaMedallion className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 text-[#430D20]/[0.045] sm:h-80 sm:w-80" />

          <div className="relative z-10 mx-auto max-w-xl space-y-4">
            <motion.div {...reveal(0.14)} className="space-y-3">
              <p className="eyebrow text-[#6B504A]">{WEDDING_DATA.family.welcomeLabel}</p>

              <h2
                id="family-title"
                className="font-serif-editorial space-y-0.5 text-3xl font-normal leading-tight tracking-tight text-[#430D20] sm:text-4xl lg:text-[2.65rem]"
              >
                <span className="block">{WEDDING_DATA.family.hosts[0]}</span>
                <span className="font-script-accent block text-[0.82em] text-[#B77A80]">
                  &amp;
                </span>
                <span className="block">{WEDDING_DATA.family.hosts[1]}</span>
              </h2>

              <p className="inline-block border border-[#D6B477]/60 bg-[#FFF8ED]/70 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8A5A5E]">
                {WEDDING_DATA.family.familyName}
              </p>
            </motion.div>

            <RoyalFiligreeDivider />

            <motion.div {...reveal(0.24)} className="space-y-2">
              <h3
                id="countdown-title"
                className="font-serif-editorial text-2xl font-medium text-[#35231F] sm:text-3xl"
              >
                {WEDDING_DATA.couple.title}
              </h3>
            </motion.div>

            <motion.div {...reveal(0.32)} className="space-y-4">
              <div className="py-1">
                <CountdownTimer />
              </div>

              <blockquote className="font-serif-editorial mx-auto max-w-md text-base italic text-[#6B504A] sm:text-lg">
                <p>{WEDDING_DATA.family.closingQuote}</p>
              </blockquote>

              <nav
                aria-label="Wedding details"
                className="flex flex-wrap items-center justify-center gap-3 border-t border-[#D6B477]/45 pt-5"
              >
                <a href="#celebrations" className="btn-burgundy">
                  <ScrollText className="h-4 w-4" aria-hidden="true" />
                  View Schedule
                </a>
                <a
                  href={WEDDING_DATA.links.weddingDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Wedding Directions
                </a>
                <a
                  href={WEDDING_DATA.links.calendarIcs}
                  download="rishiraj-ayushi-wedding.ics"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#430D20]/45 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#430D20] transition hover:bg-[#430D20] hover:text-[#FFF8ED]"
                >
                  <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                  Add to Calendar
                </a>
              </nav>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
