import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { PORTRAIT_SEQUENCE_PHOTOS } from '../../data/galleryData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { OrnamentalCorners } from '../decor/RoyalMotifs';

gsap.registerPlugin(ScrollTrigger);

export function PortraitSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const photoRefs = useRef<(HTMLImageElement | null)[]>([]);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const imgs = photoRefs.current.filter(Boolean) as HTMLImageElement[];
      if (imgs.length < 3) return;

      gsap.set(imgs[1], { opacity: 0 });
      gsap.set(imgs[2], { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          end: 'bottom 25%',
          scrub: true,
        },
      });

      tl.to(imgs[1], { opacity: 1, duration: 0.45, ease: 'none' }, 0.1)
        .to(imgs[2], { opacity: 1, duration: 0.45, ease: 'none' }, 0.55);
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <figure
      ref={containerRef}
      aria-label="Engagement portraits"
      className="mx-auto w-full max-w-5xl"
    >
      <div className="foil-frame relative bg-[#240611]/95">
        <OrnamentalCorners className="z-10 text-[#D6B477]" />
        <div className="relative grid aspect-square max-h-[66svh] w-full overflow-hidden bg-[#1A0810] sm:aspect-video">
          {PORTRAIT_SEQUENCE_PHOTOS.map((photo, index) => (
            <img
              key={photo.id}
              ref={(el) => {
                photoRefs.current[index] = el;
              }}
              src={photo.full}
              srcSet={`${photo.thumb} 640w, ${photo.full} 1920w`}
              sizes="(max-width: 640px) 92vw, 62rem"
              width={1920}
              height={1080}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: photo.focus ?? 'center' }}
              className={`col-start-1 row-start-1 h-full w-full object-cover ${
                reducedMotion && index > 0 ? 'hidden' : ''
              }`}
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D6B477]/40 px-5 py-4 sm:px-6">
          <p className="text-xs uppercase tracking-[0.18em] text-[#EED4A4]/85">
            Engagement Story · Moments Before the Vows
          </p>
          <Link to="/engagement" className="btn-gold">
            View engagement photos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </figure>
  );
}
