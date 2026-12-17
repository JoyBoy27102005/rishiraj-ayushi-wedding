import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarPlus,
  Car,
  ChevronDown,
  Download,
  ExternalLink,
  Hotel,
  MapPin,
  Plane,
  Shirt,
  Sparkles,
} from 'lucide-react';
import { VENUE_PINS, WEDDING_EVENTS } from '../data/eventsData';
import { WEDDING_DATA } from '../data/weddingData';
import { SiteHeader } from '../components/layout/SiteHeader';
import { SiteFooter } from '../components/layout/SiteFooter';
import { FallingPetals, GoldenDustMotes } from '../components/decor/AmbientDecor';
import {
  AmbientLightGlow,
  MandalaMedallion,
  OrnamentalCorners,
  RoyalFiligreeDivider,
  ToranGarland,
} from '../components/decor/RoyalMotifs';
import {
  CinematicReveal,
  CinematicSectionSeam,
  ParallaxBackdrop,
} from '../components/motion/CinematicMotion';

const VENUE_QR_BY_ID: Record<string, { qrSvg: string; qrAlt: string; events: string[] }> = {
  home: {
    qrSvg: '/assets/maps/map-home.svg',
    qrAlt: 'Google Maps QR code for 7th Devalaya Bunglows',
    events: ['Ganesh Pooja', 'Mameru', 'Haldi'],
  },
  wedding: {
    qrSvg: '/assets/maps/map-wedding.svg',
    qrAlt: 'Google Maps QR code for Raghav Farm',
    events: ['The Wedding'],
  },
  reception: {
    qrSvg: '/assets/maps/map-reception.svg',
    qrAlt: 'Google Maps QR code for SCS Party Plot',
    events: ['The Reception'],
  },
  garba: {
    qrSvg: '/assets/maps/map-garba.svg',
    qrAlt: 'Google Maps QR code for Mangalmurti',
    events: ['Garba'],
  },
};

const GUEST_INFO_CARDS = [
  {
    id: 'travel',
    title: 'Travel & Transportation',
    icon: Plane,
    summary:
      'All six celebrations take place across Ahmedabad from 12–14 February 2027. Airport arrival and local transfer guidance will be shared closer to the weekend.',
    status: 'Details to be announced',
  },
  {
    id: 'parking',
    title: 'Parking Information',
    icon: Car,
    summary:
      'Dedicated guest parking and valet guidance for each celebration venue will be updated here ahead of the festivities.',
    status: 'Details to be announced',
  },
  {
    id: 'accommodation',
    title: 'Nearby Accommodation',
    icon: Hotel,
    summary:
      'Recommended hotel stays and room block information near Chandkheda, Motera, and surrounding Ahmedabad neighbourhoods.',
    status: 'Details to be announced',
  },
  {
    id: 'dress-code',
    title: 'Dress Code',
    icon: Shirt,
    summary:
      'Suggested ceremonial attire and colour palettes for Ganesh Pooja, Mameru, Garba, Haldi, The Wedding, and The Reception.',
    status: 'Details to be announced',
  },
] as const;

const FAQ_ITEMS = [
  {
    q: 'When and where are the wedding celebrations taking place?',
    a: `The wedding weekend spans ${WEDDING_DATA.dateTime.weekendSpan}, culminating with ${WEDDING_DATA.couple.title} on ${WEDDING_DATA.dateTime.displayFull} at Raghav Farm, Chandkheda, Ahmedabad.`,
  },
  {
    q: 'How do I RSVP for the celebrations?',
    a: 'You can submit your attendance using the official RSVP Google Form linked on the invitation homepage and below.',
  },
  {
    q: 'How can I get directions to each venue?',
    a: 'Every event and venue card on this page includes a verified Google Maps direction button and scannable QR code.',
  },
  {
    q: 'Can I save the wedding date or download the weekend schedule?',
    a: 'Yes — you can add the wedding ceremony to your calendar (.ics) or download the complete Wedding Weekend Itinerary poster directly from this guide.',
  },
  {
    q: 'When will accommodation, parking, transport, and dress code details be shared?',
    a: 'Details to be announced. Please check back closer to February 2027 for confirmed travel, parking, stay, and attire notes.',
  },
] as const;

export function GuestGuidePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#15080D] text-[#FFF8ED]">
      <a className="skip-link" href="#guest-guide-content">
        Skip to guest guide
      </a>

      <SiteHeader />

      <main id="guest-guide-content" className="relative isolate overflow-x-clip">
        {/* Cover / Welcome Banner */}
        <section className="relative isolate overflow-hidden bg-[#240611] px-5 pt-16 pb-20 text-center sm:px-8 sm:pt-24 sm:pb-24">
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
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(21,8,13,0.78)_0%,rgba(36,6,17,0.82)_60%,rgba(21,8,13,0.96)_100%)]"
          />
          <AmbientLightGlow />
          <GoldenDustMotes />
          <FallingPetals />

          <CinematicReveal className="mx-auto max-w-3xl space-y-5">
            <div className="flex justify-center">
              <div className="relative inline-flex items-center justify-center">
                <span
                  aria-hidden="true"
                  className="animate-diya-glow pointer-events-none absolute -top-1 h-14 w-14 rounded-full bg-[radial-gradient(circle,rgba(246,198,108,0.55)_0%,rgba(214,180,119,0.2)_48%,transparent_72%)] blur-[2px]"
                />
                <img
                  src="/assets/decor/hf-04-brass-diya.png"
                  alt=""
                  aria-hidden="true"
                  className="animate-diya-flicker relative h-14 w-14 object-contain sm:h-16 sm:w-16"
                />
              </div>
            </div>

            <p className="eyebrow text-[#D6B477]">{WEDDING_DATA.dateTime.weekendSpan}</p>

            <h1 className="font-serif-editorial text-5xl font-normal tracking-tight text-[#FFF8ED] sm:text-7xl">
              Wedding Guest Guide
            </h1>

            <RoyalFiligreeDivider />

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#F7EBD9]/95 sm:text-lg">
              Welcome to Ahmedabad for {WEDDING_DATA.couple.title}. Here you’ll find the complete
              celebration schedule, venue directions, and essential guest information for our
              three-day wedding weekend.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a href="#guide-events" className="btn-gold">
                Weekend Schedule
              </a>
              <a href="#guide-venues" className="btn-ghost-gold">
                Venues &amp; Maps
              </a>
              <a href="#guide-info" className="btn-ghost-gold">
                Guest Info &amp; FAQ
              </a>
            </div>
          </CinematicReveal>
        </section>

        {/* Weekend Overview & Six Events */}
        <section
          id="guide-events"
          aria-labelledby="guide-events-title"
          className="relative isolate scroll-mt-20 bg-[#15080D] px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-6xl space-y-10">
            <CinematicSectionSeam />

            <CinematicReveal className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="eyebrow text-[#D6B477]">12–14 February 2027 · Six Celebrations</p>
                <h2
                  id="guide-events-title"
                  className="font-serif-editorial text-4xl font-normal tracking-tight text-[#FFF8ED] sm:text-5xl"
                >
                  Celebration Schedule
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={WEDDING_DATA.links.calendarIcs}
                  download="rishiraj-ayushi-wedding.ics"
                  className="btn-ghost-gold"
                >
                  <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                  Add to Calendar
                </a>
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

            <div className="foil-frame relative bg-[#240611]/88 p-6 backdrop-blur-md sm:p-10">
              <ToranGarland className="-mt-4 mb-6 opacity-80" />
              <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {WEDDING_EVENTS.map((ev, idx) => (
                  <li
                    key={ev.id}
                    className={`${ev.themeClass} flex flex-col justify-between gap-4 border border-[#D6B477]/30 bg-[#16070D]/75 p-5 transition hover:border-[#D6B477]/70`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--event-accent)]">
                          Event {String(idx + 1).padStart(2, '0')}
                        </span>
                        <time
                          dateTime={ev.isoDateTime}
                          className="text-xs font-medium text-[#EED4A4]"
                        >
                          {ev.shortDateTime}
                        </time>
                      </div>
                      <h3 className="font-serif-editorial text-3xl font-normal text-[#FFF8ED]">
                        {ev.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#F7EBD9]/90">{ev.summary}</p>
                    </div>

                    <div className="space-y-3 border-t border-[#D6B477]/25 pt-3">
                      <div className="text-xs text-[#F7EBD9]/85">
                        <p className="font-semibold text-[#FFF8ED]">{ev.venue.name}</p>
                        {ev.venue.address && <p className="mt-0.5">{ev.venue.address}</p>}
                      </div>
                      <a
                        href={ev.venue.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#D6B477] transition hover:text-[#EED4A4]"
                      >
                        Google Maps Directions
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Venues & QR Cards */}
        <section
          id="guide-venues"
          aria-labelledby="guide-venues-title"
          className="surface-burgundy-brocade relative isolate scroll-mt-20 border-y border-[#D6B477]/40 px-5 py-16 sm:px-8 sm:py-24"
        >
          <AmbientLightGlow />
          <div className="mx-auto max-w-6xl space-y-10">
            <CinematicReveal className="space-y-2">
              <p className="eyebrow text-[#D6B477]">Ahmedabad · Four Venues</p>
              <h2
                id="guide-venues-title"
                className="font-serif-editorial text-4xl font-normal tracking-tight text-[#FFF8ED] sm:text-5xl"
              >
                Venues &amp; Directions
              </h2>
              <p className="max-w-2xl text-base text-[#F7EBD9]/90">
                Open Google Maps directly or scan the QR code on your phone for turn-by-turn
                directions.
              </p>
              <RoyalFiligreeDivider className="pt-2 !justify-start" />
            </CinematicReveal>

            <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {VENUE_PINS.map((pin) => {
                const extra = VENUE_QR_BY_ID[pin.id];
                return (
                  <li
                    key={pin.id}
                    className="foil-frame relative flex flex-col justify-between gap-6 bg-[#16070D]/80 p-6 sm:flex-row sm:items-center sm:p-8"
                  >
                    <OrnamentalCorners />
                    <div className="relative z-10 space-y-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6B477]">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {pin.label}
                      </span>
                      <h3 className="font-serif-editorial text-3xl font-normal text-[#FFF8ED]">
                        {pin.venueName}
                      </h3>
                      {pin.address && (
                        <address className="not-italic text-sm leading-relaxed text-[#F7EBD9]/85">
                          {pin.address}
                        </address>
                      )}
                      {extra && (
                        <p className="text-xs uppercase tracking-[0.14em] text-[#EED4A4]">
                          Hosting: {extra.events.join(' · ')}
                        </p>
                      )}
                      <div className="pt-1">
                        <a
                          href={pin.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-gold"
                        >
                          Open in Google Maps
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    {extra && (
                      <figure className="relative z-10 flex shrink-0 flex-col items-center gap-2">
                        <a
                          href={pin.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open Google Maps for ${pin.venueName}`}
                          className="block border border-[#D6B477]/65 bg-white p-2 transition hover:border-[#EED4A4]"
                        >
                          <img
                            src={extra.qrSvg}
                            width={128}
                            height={128}
                            loading="lazy"
                            alt={extra.qrAlt}
                            className="block h-28 w-28 sm:h-32 sm:w-32"
                          />
                        </a>
                        <figcaption className="text-[11px] tracking-wide text-[#F7EBD9]/80">
                          Scan for directions
                        </figcaption>
                      </figure>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Guest Information (Travel, Parking, Accommodation, Dress Code) */}
        <section
          id="guide-info"
          aria-labelledby="guide-info-title"
          className="relative isolate scroll-mt-20 bg-[#1B0D14] px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-6xl space-y-10">
            <CinematicReveal className="mx-auto max-w-2xl space-y-3 text-center">
              <p className="eyebrow text-[#D6B477]">Guest Essentials</p>
              <h2
                id="guide-info-title"
                className="font-serif-editorial text-4xl font-normal tracking-tight text-[#FFF8ED] sm:text-5xl"
              >
                Travel, Stays &amp; Attire
              </h2>
              <RoyalFiligreeDivider />
            </CinematicReveal>

            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {GUEST_INFO_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <li
                    key={card.id}
                    className="surface-ivory-paper foil-frame relative overflow-hidden p-6 text-[#35231F] sm:p-8"
                  >
                    <img
                      src="/assets/decor/hf-01-floral-corner.png"
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 right-0 h-16 w-16 -scale-x-100 object-contain opacity-90 sm:h-20 sm:w-20"
                    />
                    <MandalaMedallion className="absolute -right-10 -bottom-10 h-44 w-44 text-[#430D20]/[0.05]" />

                    <div className="relative z-10 space-y-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D6B477]/70 bg-[#FFF8ED] text-[#430D20]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="font-serif-editorial text-2xl font-normal text-[#430D20] sm:text-3xl">
                        {card.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#6B504A] sm:text-base">
                        {card.summary}
                      </p>
                      <p className="inline-flex items-center gap-1.5 border border-[#D6B477]/70 bg-[#FFF8ED]/85 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#8A5A5E]">
                        <Sparkles className="h-3 w-3 text-[#D6B477]" aria-hidden="true" />
                        {card.status}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section
          id="guide-faq"
          aria-labelledby="guide-faq-title"
          className="relative isolate scroll-mt-20 border-t border-[#D6B477]/35 bg-[#15080D] px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-4xl space-y-10">
            <CinematicReveal className="space-y-3 text-center">
              <p className="eyebrow text-[#D6B477]">Helpful Answers</p>
              <h2
                id="guide-faq-title"
                className="font-serif-editorial text-4xl font-normal tracking-tight text-[#FFF8ED] sm:text-5xl"
              >
                Frequently Asked Questions
              </h2>
              <RoyalFiligreeDivider />
            </CinematicReveal>

            <div className="space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="border border-[#D6B477]/40 bg-[#240611]/85 transition-colors hover:border-[#D6B477]/75"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <span className="font-serif-editorial text-xl font-normal text-[#FFF8ED] sm:text-2xl">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#D6B477] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#D6B477]/20 px-5 pt-3 pb-5 text-sm leading-relaxed text-[#F7EBD9]/90 sm:px-6 sm:text-base">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <a
                href={WEDDING_DATA.links.rsvpGoogleForm}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                {WEDDING_DATA.rsvp.ctaLabel}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link to="/" className="btn-ghost-gold">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to the wedding invitation
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
