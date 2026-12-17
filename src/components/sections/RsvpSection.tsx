import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ExternalLink } from 'lucide-react';
import { WEDDING_DATA } from '../../data/weddingData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { FallingPetals, GoldenDustMotes } from '../decor/AmbientDecor';
import { AmbientLightGlow, MandalaMedallion, RoyalFiligreeDivider } from '../decor/RoyalMotifs';
import { CinematicReveal, CinematicSectionSeam, ParallaxBackdrop } from '../motion/CinematicMotion';

const LANTERNS = [
  { pos: 'left-[7%] top-[74%] w-12 sm:w-16', delay: '0s' },
  { pos: 'left-[17%] top-[84%] w-14 sm:w-20', delay: '1.4s' },
  { pos: 'left-[83%] top-[84%] w-14 sm:w-20', delay: '0.8s' },
  { pos: 'left-[93%] top-[68%] w-12 sm:w-16', delay: '2.1s' },
];

export function RsvpSection() {
  const [formOpened, setFormOpened] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="rsvp"
      aria-labelledby="rsvp-title"
      className="relative isolate overflow-hidden bg-[#240611] px-5 pt-10 pb-20 sm:px-8 sm:pt-12 sm:pb-28"
    >
      <ParallaxBackdrop
        src={WEDDING_DATA.backdrops.rsvpLanterns}
        width={1600}
        height={900}
        className="object-[24%_center] sm:object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(20,5,11,0.72)_0%,rgba(20,5,11,0.45)_50%,rgba(20,5,11,0.72)_100%),radial-gradient(circle_at_center,rgba(36,6,17,0.28),rgba(36,6,17,0.75))]"
      />
      <CinematicSectionSeam className="mb-10 sm:mb-14" />

      <AmbientLightGlow />
      <GoldenDustMotes />
      <FallingPetals />

      {/* Approved HF-05 Floating Sky Lanterns */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[5] overflow-hidden">
        {LANTERNS.map((lantern, i) => (
          <img
            key={i}
            src="/assets/decor/hf-05-sky-lantern.png"
            alt=""
            style={{ animationDelay: lantern.delay }}
            className={`animate-lantern-float absolute opacity-90 drop-shadow-[0_0_18px_rgba(214,180,119,0.55)] ${lantern.pos}`}
          />
        ))}
      </div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        {/* Left Column — Atmospheric Monogram & Weekend Details */}
        <CinematicReveal className="mx-auto flex max-w-md flex-col items-center space-y-4 text-center lg:mx-0 lg:items-start lg:text-left">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#D6B477]/65 bg-[#240611]/75 shadow-[0_0_24px_rgba(214,180,119,0.22)] backdrop-blur-sm">
            <span className="font-serif-editorial text-xl tracking-tight text-[#FFF8ED]">
              {WEDDING_DATA.couple.monogramLeft}
              <span className="mx-0.5 italic text-[#D6B477]">&amp;</span>
              {WEDDING_DATA.couple.monogramRight}
            </span>
          </div>

          <p className="eyebrow text-[#D6B477]">{WEDDING_DATA.dateTime.weekendSpan}</p>

          <p className="font-serif-editorial text-3xl font-normal leading-snug text-[#FFF8ED] drop-shadow-[0_2px_12px_rgba(20,5,11,0.7)] sm:text-4xl">
            {WEDDING_DATA.couple.title}
          </p>

          <RoyalFiligreeDivider className="lg:!justify-start" />

          <p className="text-sm leading-relaxed text-[#F7EBD9]/90 sm:text-base">
            <time dateTime={WEDDING_DATA.dateTime.iso} className="block font-medium text-[#EED4A4]">
              {WEDDING_DATA.dateTime.displayFull}
            </time>
            <span className="mt-1 block">{WEDDING_DATA.rsvp.signoffLine1}</span>
          </p>
        </CinematicReveal>

        {/* Right Column — Ivory Foil-Framed RSVP Card */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="surface-ivory-paper foil-frame relative mx-auto w-full max-w-xl px-6 py-12 text-center sm:px-12 sm:py-16 lg:mx-0"
        >
          {/* 4-Corner Approved HF-01 Floral Garlands */}
          <img
            src="/assets/decor/hf-01-floral-corner.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-16 w-16 object-contain sm:h-24 sm:w-24"
          />
          <img
            src="/assets/decor/hf-01-floral-corner.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-16 w-16 -scale-x-100 object-contain sm:h-24 sm:w-24"
          />
          <img
            src="/assets/decor/hf-01-floral-corner.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-16 w-16 -scale-y-100 object-contain sm:h-24 sm:w-24"
          />
          <img
            src="/assets/decor/hf-01-floral-corner.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 h-16 w-16 -scale-100 object-contain sm:h-24 sm:w-24"
          />

          <MandalaMedallion className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 text-[#430D20]/[0.045] sm:h-80 sm:w-80" />

          <div className="relative z-10 mx-auto max-w-md space-y-6">
            <p className="eyebrow text-[#B77A80]">{WEDDING_DATA.rsvp.eyebrow}</p>

            <h2
              id="rsvp-title"
              className="font-serif-editorial text-4xl font-normal leading-tight tracking-tight text-[#430D20] sm:text-5xl"
            >
              {WEDDING_DATA.rsvp.heading}
            </h2>

            <RoyalFiligreeDivider />

            <div className="space-y-3 pt-1">
              <a
                href={WEDDING_DATA.links.rsvpGoogleForm}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setFormOpened(true)}
                className="btn-burgundy"
              >
                {WEDDING_DATA.rsvp.ctaLabel}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              {formOpened && (
                <p
                  role="status"
                  className="mx-auto flex items-center justify-center gap-2 text-xs font-medium text-[#430D20]"
                >
                  <Check className="h-3.5 w-3.5 text-[#8A5A5E]" aria-hidden="true" />
                  RSVP form opened in a new tab. Thank you for celebrating with us!
                </p>
              )}
            </div>

            <div className="space-y-1.5 pt-2 text-[#6B504A]">
              <p className="text-sm sm:text-base">{WEDDING_DATA.rsvp.signoffLine1}</p>
              <p className="font-script-accent text-2xl text-[#430D20] sm:text-3xl">
                {WEDDING_DATA.rsvp.signoffLine2}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
