import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ENGAGEMENT_PHOTOS, ENGAGEMENT_PREVIEW_IDS } from '../../data/galleryData';
import { WEDDING_DATA } from '../../data/weddingData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { GoldenDustMotes } from '../decor/AmbientDecor';
import { AmbientLightGlow, OrnamentalCorners } from '../decor/RoyalMotifs';
import { CinematicReveal, CinematicSectionSeam, ParallaxBackdrop } from '../motion/CinematicMotion';
import { PortraitSequence } from '../gallery/PortraitSequence';

export function GalleryShowcase() {
  const previewPhotos = ENGAGEMENT_PHOTOS.filter((p) => ENGAGEMENT_PREVIEW_IDS.includes(p.id));
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="photo-gallery"
      aria-labelledby="photo-gallery-title"
      className="relative isolate overflow-x-clip bg-[#1B0D14] px-5 pt-8 pb-12 text-[#FFF8ED] sm:px-8 sm:pt-10 sm:pb-16"
    >
      {/* Clipped backdrop & ambient layers (isolated from content spacing) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <ParallaxBackdrop
          src={WEDDING_DATA.backdrops.galleryHome}
          width={1600}
          height={900}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(27,13,20,0.88)_0%,rgba(27,13,20,0.54)_45%,rgba(27,13,20,0.92)_100%)]" />
        <AmbientLightGlow />
        <GoldenDustMotes />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl space-y-6 sm:space-y-8">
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

        <CinematicReveal>
          <header className="mx-auto max-w-2xl space-y-2 text-center">
            <p className="eyebrow text-[#D6B477]">Photo Gallery</p>
            <h2
              id="photo-gallery-title"
              className="font-serif-editorial text-4xl font-normal tracking-tight text-[#FFF8ED] sm:text-6xl"
            >
              Engagement &amp; Pre-Wedding
            </h2>
          </header>
        </CinematicReveal>

        {/* Pre-Wedding Bar (First in Gallery Order, compact footprint) */}
        <section
          aria-labelledby="album-pre-wedding"
          className="flex flex-wrap items-center justify-between gap-2 border border-[#D6B477]/40 bg-[#240611]/88 px-5 py-3.5 backdrop-blur-md sm:px-6"
        >
          <h3
            id="album-pre-wedding"
            className="font-serif-editorial text-xl font-normal text-[#FFF8ED] sm:text-2xl"
          >
            Pre-Wedding
          </h3>
          <p className="text-xs uppercase tracking-[0.16em] text-[#EED4A4]/85">
            Photos coming soon
          </p>
        </section>

        {/* Engagement Photo Sequence */}
        <PortraitSequence />

        {/* Our Engagement Album */}
        <section
          aria-labelledby="engagement-preview-title"
          className="foil-frame relative space-y-6 bg-[#240611]/88 p-6 backdrop-blur-md sm:p-8"
        >
          <OrnamentalCorners />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3
              id="engagement-preview-title"
              className="font-serif-editorial text-2xl font-normal text-[#FFF8ED] sm:text-4xl"
            >
              Our Engagement
            </h3>
            <Link
              to="/engagement"
              className="text-xs font-semibold uppercase tracking-[0.15em] text-[#D6B477] underline underline-offset-4 hover:text-[#EED4A4]"
            >
              View all photos
            </Link>
          </div>

          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
            {previewPhotos.map((photo, i) => (
              <motion.li
                key={photo.id}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className={i === 0 ? 'col-span-2 sm:col-span-1' : ''}
              >
                <Link
                  to={`/engagement#${photo.id}`}
                  className="group block overflow-hidden border border-[#D6B477]/50 bg-[#1B0D14] transition hover:border-[#EED4A4]"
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
                </Link>
              </motion.li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
