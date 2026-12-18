import { motion } from 'framer-motion';
import { ExternalLink, MapPin } from 'lucide-react';
import { VENUE_PINS } from '../../data/eventsData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { AmbientLightGlow, RoyalFiligreeDivider } from '../decor/RoyalMotifs';
import { CinematicReveal, CinematicSectionSeam } from '../motion/CinematicMotion';

export function VenueMapGuide() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="venues"
      aria-labelledby="venues-title"
      className="surface-burgundy-brocade relative isolate overflow-x-clip border-y border-[#D6B477]/40 px-5 pt-16 pb-12 text-[#FFF8ED] sm:px-8 sm:pt-20 sm:pb-14"
    >
      <AmbientLightGlow />
      <div className="mx-auto max-w-6xl space-y-8 sm:space-y-10">
        <CinematicSectionSeam />
        <CinematicReveal>
          <header className="space-y-2">
          <p className="eyebrow text-[#D6B477]">Ahmedabad</p>
          <h2
            id="venues-title"
            className="font-serif-editorial text-4xl font-normal tracking-tight text-[#FFF8ED] sm:text-5xl lg:text-6xl"
          >
            Where we’ll celebrate
          </h2>
          <p className="text-base text-[#F7EBD9]/90">
            Tap a marker or venue card to open directions in Google Maps.
          </p>
          <RoyalFiligreeDivider className="pt-2 !justify-start" />
        </header>
        </CinematicReveal>

        <CinematicReveal delay={0.1}>
          <div className="foil-frame relative isolate aspect-[4/5] min-h-[24rem] w-full overflow-visible bg-[#231E34] sm:aspect-[1200/710]">
          <img
            src="/assets/maps/venue-map-art.webp"
            alt="Illustrated map of wedding venues in Ahmedabad"
            width={1200}
            height={710}
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover"
          />

          {VENUE_PINS.map((pin, idx) => {
            const isReception = pin.id === 'reception';
            return (
              <motion.a
                key={pin.id}
                href={pin.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={reducedMotion ? false : { opacity: 0, scale: 0.8 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                style={{
                  left: `${pin.xPercent}%`,
                  top: `${pin.yPercent}%`,
                }}
                aria-label={`${pin.label}, ${pin.venueName}. Open in Google Maps`}
                className="group absolute z-10 grid aspect-square w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#D6B477] bg-[#240611]/95 shadow-[0_0_0_5px_rgba(214,180,119,0.18),0_8px_20px_rgba(0,0,0,0.55)] transition hover:z-20 hover:scale-110 hover:bg-[#430D20] sm:w-16"
              >
                <span
                  aria-hidden="true"
                  className="animate-pin-halo pointer-events-none absolute inset-0 rounded-full border border-[#EED4A4]/65"
                />
                <span
                  aria-hidden="true"
                  style={{
                    backgroundImage: "url('/assets/maps/venue-map-icons.png')",
                    backgroundSize: '400% 100%',
                    backgroundPosition: `${pin.spriteOffsetPercent}% center`,
                  }}
                  className="relative block aspect-square w-4/5"
                />
                <span
                  className={`pointer-events-none absolute w-max max-w-[6.5rem] border border-[#D6B477]/65 bg-[#240611]/95 px-2 py-1 text-center leading-tight shadow-lg sm:max-w-[12rem] sm:px-2.5 sm:py-1.5 ${
                    pin.id === 'home'
                      ? 'left-0 translate-x-0 sm:left-1/2 sm:-translate-x-1/2'
                      : 'left-1/2 -translate-x-1/2'
                  } ${
                    isReception ? 'bottom-[calc(100%+0.5rem)]' : 'top-[calc(100%+0.5rem)]'
                  }`}
                >
                  <strong className="flex items-center justify-center gap-1 text-xs font-semibold text-[#EED4A4] sm:text-sm">
                    {pin.label}
                    <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
                  </strong>
                  <span className="block text-[11px] text-[#FFF8ED] sm:text-xs">
                    {pin.venueName}
                  </span>
                </span>
              </motion.a>
            );
          })}
          </div>
        </CinematicReveal>

        {/* Quick-Reference Venue Directory */}
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VENUE_PINS.map((pin, idx) => (
            <motion.li
              key={pin.id}
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <a
                href={pin.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between gap-3 border border-[#D6B477]/35 bg-[#16070D]/70 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#D6B477]/75 hover:bg-[#240611]"
              >
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D6B477]">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {pin.label}
                  </span>
                  <strong className="font-serif-editorial block text-2xl font-normal text-[#FFF8ED] group-hover:text-[#EED4A4]">
                    {pin.venueName}
                  </strong>
                  {pin.address && (
                    <p className="text-xs leading-relaxed text-[#F7EBD9]/80">{pin.address}</p>
                  )}
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EED4A4]">
                  Open Directions
                  <ExternalLink className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
