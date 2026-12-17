import { motion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';
import { WEDDING_EVENTS } from '../../data/eventsData';
import { WEDDING_DATA } from '../../data/weddingData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { GoldenDustMotes } from '../decor/AmbientDecor';
import {
  AmbientLightGlow,
  OrnamentalCorners,
  RoyalFiligreeDivider,
  ToranGarland,
} from '../decor/RoyalMotifs';
import { CinematicReveal, CinematicSectionSeam, ParallaxBackdrop } from '../motion/CinematicMotion';

const EVENT_ACCENTS: Record<string, { day: string; dot: string }> = {
  'ganesh-pooja': { day: 'Day I · Morning', dot: '#F4CA7E' },
  mameru: { day: 'Day I · Afternoon', dot: '#F3C4A0' },
  garba: { day: 'Day I · Night', dot: '#E8C99B' },
  haldi: { day: 'Day II · Morning', dot: '#FCE895' },
  'the-wedding': { day: 'Day II · Evening', dot: '#EED4A4' },
  'the-reception': { day: 'Day III · Evening', dot: '#E7C28D' },
};

export function CelebrationsOverview() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="celebrations"
      aria-labelledby="schedule-title"
      className="relative isolate overflow-hidden bg-[#15080D] py-16 text-[#FFF8ED] sm:py-24"
    >
      {/* Palace Blue Hour Parallax Backdrop */}
      <ParallaxBackdrop
        src={WEDDING_DATA.backdrops.blueHour}
        srcSet={`${WEDDING_DATA.backdrops.blueHour960} 960w, ${WEDDING_DATA.backdrops.blueHour} 1600w`}
        sizes="100vw"
        width={1600}
        height={900}
        className="object-[55%_54%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(21,8,13,0.9)_0%,rgba(21,8,13,0.72)_50%,rgba(21,8,13,0.92)_100%)]"
      />

      <AmbientLightGlow />
      <GoldenDustMotes />

      <div className="mx-auto max-w-6xl space-y-12 px-5 sm:px-8">
        <CinematicSectionSeam />

        {/* Approved HF-02 Floral Horizontal Divider */}
        <CinematicReveal className="flex justify-center">
          <img
            src="/assets/decor/hf-02-floral-divider.png"
            alt=""
            aria-hidden="true"
            className="h-auto w-full max-w-2xl object-contain"
          />
        </CinematicReveal>

        {/* 6-Event Schedule Card */}
        <nav
          aria-labelledby="schedule-title"
          className="foil-frame relative bg-[#240611]/88 px-6 py-10 backdrop-blur-md sm:px-10 sm:py-12"
        >
          <ToranGarland className="-mt-4 mb-6 opacity-80" />
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="eyebrow text-[#D6B477]">{WEDDING_DATA.dateTime.weekendSpan}</p>
              <h2
                id="schedule-title"
                className="font-serif-editorial text-4xl font-normal tracking-tight text-[#FFF8ED] sm:text-5xl"
              >
                The celebrations
              </h2>
            </div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#EED4A4]/85">
              Six Ceremonies · Three Days
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {WEDDING_EVENTS.map((ev, idx) => {
              const meta = EVENT_ACCENTS[ev.id] ?? { day: '', dot: '#D6B477' };
              return (
                <motion.li
                  key={ev.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                >
                  <a
                    href={`#${ev.id}`}
                    className="group flex h-full min-h-[5.5rem] items-center justify-between gap-3 border border-[#D6B477]/25 bg-[#16070D]/60 px-4 py-3.5 transition duration-300 hover:-translate-y-0.5 hover:border-[#D6B477]/70 hover:bg-[#430D20]/65"
                  >
                    <div className="space-y-1">
                      <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D6B477]">
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: meta.dot }}
                          className="h-1.5 w-1.5 rounded-full"
                        />
                        {meta.day}
                      </span>
                      <strong className="font-serif-editorial block text-2xl font-normal text-[#FFF8ED] transition-colors group-hover:text-[#EED4A4]">
                        {ev.title}
                      </strong>
                      <time
                        dateTime={ev.isoDateTime}
                        className="block text-xs tracking-wide text-[#F7EBD9]/85"
                      >
                        {ev.shortDateTime}
                      </time>
                    </div>
                    <ArrowDown
                      className="h-4 w-4 shrink-0 text-[#D6B477] transition-transform duration-300 group-hover:translate-y-1"
                      aria-hidden="true"
                    />
                  </a>
                </motion.li>
              );
            })}
          </ul>
        </nav>

        {/* Downloadable Editorial Itinerary Card */}
        <section
          id="itinerary"
          aria-labelledby="itinerary-title"
          className="foil-frame surface-burgundy-brocade relative grid grid-cols-1 items-center gap-8 px-6 py-10 sm:px-10 sm:py-12 md:grid-cols-[1fr_minmax(21rem,24rem)] lg:grid-cols-[1fr_26rem] lg:gap-12 lg:px-14 lg:py-14"
        >
          <OrnamentalCorners />
          <CinematicReveal className="mx-auto max-w-lg space-y-5 text-center md:mx-0 md:text-left">
            <p className="eyebrow text-[#D6B477]">Save the Weekend</p>
            <h3
              id="itinerary-title"
              className="font-serif-editorial text-3xl font-normal leading-tight tracking-tight text-[#FFF8ED] sm:text-5xl"
            >
              {WEDDING_DATA.itinerary.title}
            </h3>
            <RoyalFiligreeDivider className="md:!justify-start" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EED4A4]">
              3 Days · 6 Ceremonies · 4 Venues · Ahmedabad
            </p>
            <p className="text-base leading-relaxed text-[#F7EBD9] sm:text-lg">
              {WEDDING_DATA.itinerary.description}
            </p>
            <div className="pt-2">
              <a
                href={WEDDING_DATA.links.itineraryImage}
                download="rishiraj-ayushi-weekend-itinerary.jpg"
                className="btn-gold"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Itinerary
              </a>
            </div>
          </CinematicReveal>

          <CinematicReveal delay={0.12} className="relative mx-auto w-full max-w-[23rem] sm:max-w-[25rem] md:max-w-none">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-sm bg-[radial-gradient(circle,rgba(238,212,164,0.22)_0%,transparent_72%)] blur-md"
            />
            <div className="border border-[#D6B477]/55 bg-[#15080D] p-2.5 shadow-2xl">
              <img
                src={WEDDING_DATA.links.itineraryImage}
                width={1080}
                height={1920}
                alt={WEDDING_DATA.itinerary.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[9/16] h-auto w-full object-cover"
              />
            </div>
          </CinematicReveal>
        </section>
      </div>
    </section>
  );
}
