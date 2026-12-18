import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  CalendarPlus,
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  MapPin,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { VENUE_PINS, WEDDING_EVENTS } from '../data/eventsData';
import { WEDDING_DATA } from '../data/weddingData';
import { useReducedMotion } from '../hooks/useReducedMotion';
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
} from '../components/motion/CinematicMotion';

const GoldenParticlesCanvas = lazy(() =>
  import('../components/three/GoldenParticlesCanvas').then((m) => ({
    default: m.GoldenParticlesCanvas,
  }))
);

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

const GUEST_ESSENTIALS = [
  { title: 'Travel & Transportation', status: 'Details to be announced' },
  { title: 'Parking Information', status: 'Details to be announced' },
  { title: 'Nearby Accommodation', status: 'Details to be announced' },
  { title: 'Dress Code', status: 'Details to be announced' },
] as const;

const FAQ_ITEMS = [
  {
    q: 'When and where are the celebrations taking place?',
    a: `The celebrations span ${WEDDING_DATA.dateTime.weekendSpan}, with ${WEDDING_DATA.couple.title} on ${WEDDING_DATA.dateTime.displayFull} at Raghav Farm, Chandkheda, Ahmedabad.`,
  },
  {
    q: 'How do I RSVP?',
    a: 'Use the official RSVP Google Form button in the RSVP section below to confirm your attendance.',
  },
  {
    q: 'How do I get directions to each venue?',
    a: 'Every event and venue card in this invitation includes a verified Google Maps link and scannable QR code.',
  },
  {
    q: 'Will travel, parking, accommodation, and dress code details be shared?',
    a: 'Details to be announced. Check back closer to February 2027 for confirmed travel, parking, stay, and attire guidance.',
  },
] as const;

export function UnifiedInvitationPage() {
  const reducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);
  const [rsvpOpened, setRsvpOpened] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const invitationUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/invitation`
      : WEDDING_DATA.links.publicInvitationUrl;

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    `You're invited to The Wedding Celebration of ${WEDDING_DATA.couple.groom} & ${WEDDING_DATA.couple.bride} — Two Hearts, One Forever. 12–14 February 2027 in Ahmedabad, Gujarat. View our digital invitation & wedding film: ${invitationUrl}`
  )}`;

  const contactWhatsappUrl = `https://wa.me/918780601625?text=${encodeURIComponent(
    'Hello Rishiraj! I have a question regarding your wedding celebrations. Could you please help me?'
  )}`;

  const togglePlay = async () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      try {
        await vid.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const openFullscreen = async () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.requestFullscreen) {
      await vid.requestFullscreen().catch(() => {});
    }
  };

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(invitationUrl);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 3000);
        return;
      }
    } catch {
      // Fallback below
    }
    try {
      const input = document.createElement('input');
      input.value = invitationUrl;
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      if (document.execCommand('copy')) {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 3000);
      }
      input.remove();
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#15080D] text-[#FFF8ED]">
      <a className="skip-link" href="#invitation-opening">
        Skip to wedding invitation
      </a>

      <SiteHeader />

      <main className="relative isolate overflow-x-clip bg-[linear-gradient(180deg,#15080D_0%,#240611_24%,#2B0816_52%,#240611_78%,#15080D_100%)]">
        {/* Continuous Soft Wine-Burgundy Ambient Wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_75%_55%_at_50%_20%,rgba(128,32,64,0.2)_0%,rgba(67,13,32,0.1)_48%,transparent_80%)]"
        />

        {/* 1. OPENING */}
        <section
          id="invitation-opening"
          aria-labelledby="unified-invitation-title"
          className="relative isolate flex min-h-[calc(100svh-var(--header-height))] flex-col items-center justify-center overflow-hidden px-5 py-16 text-center sm:px-8 sm:py-24"
        >
          <picture aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20">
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
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(21,8,13,0.48)_0%,rgba(21,8,13,0.58)_68%,#18070E_100%),radial-gradient(circle_at_center,rgba(20,5,11,0.38)_0%,rgba(20,5,11,0.78)_100%)]"
          />

          {!reducedMotion && (
            <Suspense fallback={null}>
              <GoldenParticlesCanvas />
            </Suspense>
          )}
          <FallingPetals />

          <CinematicReveal className="relative z-10 mx-auto max-w-3xl space-y-5">
            <div className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full border border-[#D6B477]/80 bg-[#240611]/85 shadow-[0_0_32px_rgba(214,180,119,0.3)] sm:h-24 sm:w-24">
              <span className="font-serif-editorial text-3xl tracking-tight text-[#FFF8ED] sm:text-4xl">
                {WEDDING_DATA.couple.monogramLeft}
                <span className="mx-0.5 italic text-[#D6B477]">&amp;</span>
                {WEDDING_DATA.couple.monogramRight}
              </span>
            </div>

            <p className="eyebrow text-[#D6B477]">The Wedding Celebration</p>

            <h1
              id="unified-invitation-title"
              className="font-serif-editorial text-6xl font-normal leading-[0.9] tracking-tight text-[#FFF8ED] drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)] sm:text-8xl"
            >
              {WEDDING_DATA.couple.groom}
              <span className="mx-3 inline-block text-[0.72em] italic text-[#D6B477]">&amp;</span>
              {WEDDING_DATA.couple.bride}
            </h1>

            <p className="font-serif-editorial text-2xl italic text-[#EED4A4] sm:text-3xl">
              Two Hearts, One Forever.
            </p>

            <RoyalFiligreeDivider />

            <div className="space-y-1 text-sm sm:text-base">
              <p className="font-semibold tracking-wide text-[#FFF8ED]">12–14 February 2027</p>
              <p className="text-[#EED4A4]">Ahmedabad, Gujarat</p>
            </div>

            <p className="mx-auto max-w-xl pt-2 text-sm leading-relaxed text-[#F7EBD9]/90 sm:text-base">
              Warmly invited by {WEDDING_DATA.family.hosts[0]} &amp; {WEDDING_DATA.family.hosts[1]}{' '}
              ({WEDDING_DATA.family.familyName}) — {WEDDING_DATA.family.openingQuote}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a href="#invitation-film" className="btn-gold">
                Watch Wedding Film
              </a>
              <a href="#invitation-itinerary" className="btn-ghost-gold">
                Celebration Schedule
              </a>
              <a href="#invitation-rsvp" className="btn-ghost-gold">
                RSVP &amp; PDF
              </a>
            </div>
          </CinematicReveal>
        </section>

        {/* 2. EMBEDDED WEDDING FILM */}
        <section
          id="invitation-film"
          aria-labelledby="invitation-film-title"
          className="relative isolate scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24"
        >
          <AmbientLightGlow className="opacity-60" />
          <GoldenDustMotes />

          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(18rem,25rem)_1fr] lg:gap-16">
            <CinematicReveal className="mx-auto w-full max-w-[23rem]">
              <div className="foil-frame relative overflow-hidden bg-[#0D0408] p-2 shadow-2xl">
                <video
                  ref={videoRef}
                  src="/assets/film/rishiraj-ayushi-wedding-film-vertical.mp4"
                  poster="/assets/backdrops/palace-hero-mobile.png"
                  muted={isMuted}
                  playsInline
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  className="aspect-[9/16] w-full bg-[#0D0408] object-cover"
                />
                <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#D6B477]/30 px-2 pt-2">
                  <button
                    type="button"
                    onClick={() => void togglePlay()}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 px-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFF8ED] transition hover:text-[#EED4A4]"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5 text-[#D6B477]" aria-hidden="true" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-[#D6B477] text-[#D6B477]" aria-hidden="true" />
                        Play Film
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                      className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center text-[#EED4A4] transition hover:text-[#FFF8ED]"
                    >
                      {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => void openFullscreen()}
                      aria-label="View film in full screen"
                      className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center text-[#EED4A4] transition hover:text-[#FFF8ED]"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </CinematicReveal>

            <CinematicReveal delay={0.1} className="mx-auto max-w-xl space-y-5 text-center lg:mx-0 lg:text-left">
              <p className="eyebrow text-[#D6B477]">Official Wedding Film</p>
              <h2
                id="invitation-film-title"
                className="font-serif-editorial text-4xl font-normal leading-tight tracking-tight text-[#FFF8ED] sm:text-5xl"
              >
                Our Royal Wedding Announcement
              </h2>
              <RoyalFiligreeDivider className="lg:!justify-start" />
              <p className="text-base leading-relaxed text-[#F7EBD9]/90 sm:text-lg">
                Watch our vertical wedding film invitation or download the 1080×1920 MP4 to save and
                share with family and friends.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2 lg:justify-start">
                <button
                  type="button"
                  onClick={() => void togglePlay()}
                  className="btn-gold cursor-pointer"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  {isPlaying ? 'Pause Film' : 'Play Wedding Film'}
                </button>
                <a
                  href="/assets/film/rishiraj-ayushi-wedding-film-vertical.mp4"
                  download="rishiraj-ayushi-wedding-film-1080x1920.mp4"
                  className="btn-ghost-gold"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download MP4
                </a>
              </div>
            </CinematicReveal>
          </div>
        </section>

        {/* 3. COMPLETE WEDDING ITINERARY (6 EVENTS) */}
        <section
          id="invitation-itinerary"
          aria-labelledby="invitation-itinerary-title"
          className="relative isolate scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-6xl space-y-10">
            <CinematicSectionSeam />

            <CinematicReveal className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="eyebrow text-[#D6B477]">12–14 February 2027 · Six Celebrations</p>
                <h2
                  id="invitation-itinerary-title"
                  className="font-serif-editorial text-4xl font-normal tracking-tight text-[#FFF8ED] sm:text-5xl"
                >
                  Complete Wedding Itinerary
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
                  Itinerary Poster
                </a>
              </div>
            </CinematicReveal>

            <div className="foil-frame relative bg-[#240611]/90 p-6 backdrop-blur-md sm:p-10">
              <ToranGarland className="-mt-4 mb-6 opacity-80" />
              <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {WEDDING_EVENTS.map((ev, idx) => (
                  <li
                    key={ev.id}
                    className={`${ev.themeClass} flex flex-col justify-between gap-4 border border-[#D6B477]/35 bg-[#16070D]/80 p-5`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--event-accent)]">
                          Event {String(idx + 1).padStart(2, '0')}
                        </span>
                        <time dateTime={ev.isoDateTime} className="text-xs font-medium text-[#EED4A4]">
                          {ev.shortDateTime}
                        </time>
                      </div>
                      <h3 className="font-serif-editorial text-3xl font-normal text-[#FFF8ED]">
                        {ev.title}
                      </h3>
                      <p className="text-xs text-[#EED4A4]/90">
                        {ev.fullDateTime}
                        {ev.timeSuffix ? ` ${ev.timeSuffix}` : ''}
                      </p>
                      <p className="text-sm leading-relaxed text-[#F7EBD9]/90">{ev.summary}</p>
                    </div>

                    <div className="space-y-2 border-t border-[#D6B477]/25 pt-3 text-xs">
                      <p className="font-semibold text-[#FFF8ED]">{ev.venue.name}</p>
                      {ev.venue.address && <p className="text-[#F7EBD9]/80">{ev.venue.address}</p>}
                      <a
                        href={ev.venue.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 font-semibold uppercase tracking-[0.14em] text-[#D6B477] transition hover:text-[#EED4A4]"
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

        {/* 4. VENUES, GUEST INFORMATION & FAQ */}
        <section
          id="invitation-venues"
          aria-labelledby="invitation-venues-title"
          className="relative isolate scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-6xl space-y-14">
            <CinematicSectionSeam />
            <div className="space-y-8">
              <CinematicReveal className="space-y-2">
                <p className="eyebrow text-[#D6B477]">Ahmedabad · Four Venues</p>
                <h2
                  id="invitation-venues-title"
                  className="font-serif-editorial text-4xl font-normal tracking-tight text-[#FFF8ED] sm:text-5xl"
                >
                  Venues &amp; Guest Essentials
                </h2>
                <RoyalFiligreeDivider className="pt-2 !justify-start" />
              </CinematicReveal>

              <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {VENUE_PINS.map((pin) => {
                  const extra = VENUE_QR_BY_ID[pin.id];
                  return (
                    <li
                      key={pin.id}
                      className="foil-frame relative flex flex-col justify-between gap-6 bg-[#16070D]/80 p-6 sm:flex-row sm:items-center sm:p-7"
                    >
                      <OrnamentalCorners />
                      <div className="relative z-10 space-y-2.5">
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
                            className="block border border-[#D6B477]/65 bg-white p-2"
                          >
                            <img
                              src={extra.qrSvg}
                              width={120}
                              height={120}
                              loading="lazy"
                              alt={extra.qrAlt}
                              className="block h-28 w-28"
                            />
                          </a>
                          <figcaption className="text-[11px] text-[#F7EBD9]/80">
                            Scan for directions
                          </figcaption>
                        </figure>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Guest Essentials */}
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {GUEST_ESSENTIALS.map((item) => (
                <li
                  key={item.title}
                  className="border border-[#D6B477]/40 bg-[#16070D]/75 p-5"
                >
                  <h3 className="font-serif-editorial text-2xl font-normal text-[#FFF8ED]">
                    {item.title}
                  </h3>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#EED4A4]">
                    <Sparkles className="h-3.5 w-3.5 text-[#D6B477]" aria-hidden="true" />
                    {item.status}
                  </p>
                </li>
              ))}
            </ul>

            {/* FAQs */}
            <div className="mx-auto max-w-4xl space-y-3">
              <h3 className="font-serif-editorial text-center text-3xl font-normal text-[#FFF8ED]">
                Frequently Asked Questions
              </h3>
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="border border-[#D6B477]/35 bg-[#16070D]/80">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="font-serif-editorial text-xl text-[#FFF8ED]">{item.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#D6B477] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="border-t border-[#D6B477]/20 px-5 pt-3 pb-4 text-sm text-[#F7EBD9]/90">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. RSVP, SHARING & DOWNLOADABLE PDF */}
        <section
          id="invitation-rsvp"
          aria-labelledby="invitation-rsvp-title"
          className="relative isolate scroll-mt-20 overflow-hidden px-5 py-16 sm:px-8 sm:py-24"
        >
          <CinematicSectionSeam className="mb-12" />
          <GoldenDustMotes />

          <div className="surface-ivory-paper foil-frame relative mx-auto max-w-3xl px-6 py-12 text-center text-[#35231F] sm:px-12 sm:py-16">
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
            <MandalaMedallion className="absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 text-[#430D20]/[0.045]" />

            <div className="relative z-10 mx-auto max-w-xl space-y-6">
              <p className="eyebrow text-[#B77A80]">RSVP, Share &amp; Keepsake PDF</p>
              <h2
                id="invitation-rsvp-title"
                className="font-serif-editorial text-4xl font-normal text-[#430D20] sm:text-5xl"
              >
                {WEDDING_DATA.rsvp.heading}
              </h2>
              <RoyalFiligreeDivider />

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <a
                  href={WEDDING_DATA.links.rsvpGoogleForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setRsvpOpened(true)}
                  className="btn-burgundy"
                >
                  {WEDDING_DATA.rsvp.ctaLabel}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={WEDDING_DATA.links.invitationPdf}
                  download="rishiraj-ayushi-wedding-invitation.pdf"
                  className="btn-gold"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Download Invitation PDF
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#430D20]/45 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#430D20] transition hover:bg-[#430D20] hover:text-[#FFF8ED]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Share on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() => void handleCopyLink()}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 border border-[#430D20]/45 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#430D20] transition hover:bg-[#430D20] hover:text-[#FFF8ED]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Link Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy Invitation Link
                    </>
                  )}
                </button>
              </div>

              {rsvpOpened && (
                <p role="status" className="text-xs font-medium text-[#430D20]">
                  RSVP form opened in a new tab. Thank you for celebrating with us!
                </p>
              )}

              <p className="font-script-accent text-2xl text-[#430D20] sm:text-3xl">
                {WEDDING_DATA.rsvp.signoffLine2}
              </p>
            </div>
          </div>
        </section>

        {/* 6. CONTACT RISHIRAJ */}
        <section
          id="invitation-contact"
          aria-labelledby="invitation-contact-title"
          className="relative isolate scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24"
        >
          <CinematicSectionSeam className="mb-12" />

          <CinematicReveal className="foil-frame relative mx-auto max-w-3xl bg-[#16070D]/85 px-6 py-12 text-center backdrop-blur-md sm:px-12 sm:py-16">
            <OrnamentalCorners />

            <div className="relative z-10 mx-auto max-w-xl space-y-5">
              <p className="eyebrow text-[#D6B477]">Guest Concierge · Direct Assistance</p>
              <h2
                id="invitation-contact-title"
                className="font-serif-editorial text-4xl font-normal tracking-tight text-[#FFF8ED] sm:text-5xl"
              >
                Contact Rishiraj
              </h2>
              <RoyalFiligreeDivider />
              <p className="text-base leading-relaxed text-[#F7EBD9]/90 sm:text-lg">
                Have questions or need assistance with the wedding celebrations? Feel free to
                contact Rishiraj. We&apos;re happy to help!
              </p>
              <p className="text-sm font-medium tracking-[0.14em] text-[#EED4A4]">
                +91 8780601625
              </p>

              <div className="flex flex-col items-stretch justify-center gap-3 pt-2 sm:flex-row sm:items-center">
                <a
                  href="tel:+918780601625"
                  aria-label="Call Rishiraj at +91 8780601625"
                  className="btn-gold w-full sm:w-auto"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  CALL RISHIRAJ
                </a>
                <a
                  href={contactWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Rishiraj at +91 8780601625"
                  className="btn-ghost-gold w-full sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WHATSAPP RISHIRAJ
                </a>
              </div>
            </div>
          </CinematicReveal>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
