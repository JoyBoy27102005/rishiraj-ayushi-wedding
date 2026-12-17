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
      className="relative isolate space-y-10 overflow-hidden bg-[#1B0D14] px-5 py-16 text-[#FFF8ED] sm:space-y-12 sm:px-8 sm:py-24"
    >
      <ParallaxBackdrop
        src={WEDDING_DATA.backdrops.galleryHome}
        width={1600}
        height={900}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(27,13,20,0.86)_0%,rgba(27,13,20,0.52)_45%,rgba(27,13,20,0.92)_100%)]"
      />
      <AmbientLightGlow />
      <GoldenDustMotes />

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
        <header className="mx-auto max-w-2xl space-y-3 text-center">
          <p className="eyebrow text-[#D6B477]">Photo Gallery</p>
          <h2
            id="photo-gallery-title"
            className="font-serif-editorial text-4xl font-normal tracking-tight text-[#FFF8ED] sm:text-6xl"
          >
            Engagement &amp; Pre-Wedding
          </h2>
        </header>
      </CinematicReveal>

      <PortraitSequence />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8">
        {/* Our Engagement Teaser */}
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
              Browse all 18 photos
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

        {/* Pre-Wedding Placeholder (Honest Reference State) */}
        <section
          aria-labelledby="album-pre-wedding"
          className="mx-auto w-full max-w-md border border-[#D6B477]/45 bg-[#240611]/88 px-6 py-8 text-center backdrop-blur-md"
        >
          <h3
            id="album-pre-wedding"
            className="font-serif-editorial text-2xl font-normal text-[#FFF8ED] sm:text-3xl"
          >
            Pre-Wedding
          </h3>
          <p className="mt-2 text-sm tracking-wide text-[#F7EBD9]/85">Photos coming soon.</p>
        </section>
      </div>
    </section>
  );
}
