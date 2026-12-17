import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowDown, ArrowLeft } from 'lucide-react';
import { ENGAGEMENT_PHOTOS } from '../data/galleryData';
import { WEDDING_DATA } from '../data/weddingData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SiteHeader } from '../components/layout/SiteHeader';
import { SiteFooter } from '../components/layout/SiteFooter';
import { GoldenDustMotes } from '../components/decor/AmbientDecor';
import {
  AmbientLightGlow,
  OrnamentalCorners,
  RoyalFiligreeDivider,
} from '../components/decor/RoyalMotifs';
import { PhotoLightbox } from '../components/gallery/PhotoLightbox';

export function EngagementPage() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const { hash } = useLocation();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [hash]);

  return (
    <div className="min-h-screen bg-[#15080D] text-[#FFF8ED]">
      <a className="skip-link" href="#engagement-photos">
        Skip to the photos
      </a>

      <SiteHeader />

      <main className="relative isolate grid grid-cols-1 overflow-x-clip">
        {/* Sticky Engagement Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none sticky top-0 col-start-1 row-start-1 -z-10 h-[100svh] self-start overflow-hidden"
        >
          <img
            src={WEDDING_DATA.backdrops.galleryEngagement}
            width={1600}
            height={900}
            alt=""
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,8,14,0.45)_0%,rgba(18,8,14,0.58)_55%,rgba(18,8,14,0.88)_100%)]" />
        </div>

        <AmbientLightGlow />
        <GoldenDustMotes />

        <div className="col-start-1 row-start-1 min-w-0">
          {/* Cover Header */}
          <header className="flex min-h-[62svh] flex-col items-center justify-center gap-5 px-5 py-16 text-center sm:min-h-[70svh]">
            <p className="eyebrow text-[#EED4A4]">
              {WEDDING_DATA.couple.groom} &amp; {WEDDING_DATA.couple.bride}
            </p>
            <h1 className="font-serif-editorial text-5xl font-normal tracking-tight text-[#FFF8ED] drop-shadow-lg sm:text-7xl lg:text-8xl">
              Our Engagement
            </h1>
            <RoyalFiligreeDivider />
            <a href="#engagement-photos" className="btn-gold">
              Browse photos
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </header>

          {/* 18-Photo Album Grid */}
          <section
            id="engagement-photos"
            aria-labelledby="album-engagement"
            className="bg-[#180C12]/80 px-5 py-14 backdrop-blur-sm sm:px-8 sm:py-20"
          >
            <div className="mx-auto max-w-6xl space-y-10">
              <div className="foil-frame relative space-y-6 bg-[#240611]/90 p-5 sm:p-8">
                <OrnamentalCorners />
                <h2
                  id="album-engagement"
                  className="font-serif-editorial text-3xl font-normal text-[#FFF8ED] sm:text-4xl"
                >
                  Engagement
                </h2>

                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
                  {ENGAGEMENT_PHOTOS.map((photo, index) => (
                    <motion.li
                      key={photo.id}
                      id={photo.id}
                      initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
                      whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.45, delay: Math.min(index * 0.03, 0.24) }}
                      className={`scroll-mt-24 ${
                        hash === `#${photo.id}` ? 'ring-2 ring-[#D6B477] ring-offset-2 ring-offset-[#240611]' : ''
                      }`}
                    >
                      <a
                        href={photo.full}
                        onClick={(e) => {
                          e.preventDefault();
                          setSelectedIdx(index);
                        }}
                        className="group block overflow-hidden border border-[#D6B477]/50 bg-[#15080D] transition hover:border-[#EED4A4]"
                      >
                        <img
                          src={photo.thumb}
                          alt={photo.alt}
                          width={640}
                          height={360}
                          loading="lazy"
                          decoding="async"
                          className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-center">
                <Link to="/#photo-gallery" className="btn-gold">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back to the wedding invitation
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <PhotoLightbox
        photos={ENGAGEMENT_PHOTOS}
        currentIndex={selectedIdx}
        onClose={() => setSelectedIdx(null)}
        onSelect={setSelectedIdx}
      />

      <SiteFooter />
    </div>
  );
}
