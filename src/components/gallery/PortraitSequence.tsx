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

      gsap.set(imgs[0], { autoAlpha: 1, scale: 1 });
      gsap.set(imgs[1], { autoAlpha: 0, scale: 1.02 });
      gsap.set(imgs[2], { autoAlpha: 0, scale: 1.02 });

      const scrollDistance = window.innerWidth < 640 ? 420 : 560;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top+=84',
          end: `+=${scrollDistance}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.3,
          anticipatePin: 1,
        },
      });

      // Strict non-overlapping sequence: only one photograph is visible at any scroll position.
      tl.to(imgs[0], { autoAlpha: 0, duration: 0.08, ease: 'power1.in' }, 0.22)
        .to(imgs[1], { autoAlpha: 1, scale: 1, duration: 0.1, ease: 'power1.out' }, 0.3)
        .to(imgs[1], { autoAlpha: 0, duration: 0.08, ease: 'power1.in' }, 0.62)
        .to(imgs[2], { autoAlpha: 1, scale: 1, duration: 0.1, ease: 'power1.out' }, 0.7)
        .to({}, { duration: 0.2 }, 0.8);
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
        <div className="relative grid aspect-[4/3] max-h-[62svh] w-full overflow-hidden bg-[#1A0810] sm:aspect-video">
          {PORTRAIT_SEQUENCE_PHOTOS.map((photo, index) => (
            <img
              key={photo.id}
              ref={(el) => {
                photoRefs.current[index] = el;
              }}
              src={photo.full}
              srcSet={`${photo.thumb} 640w, ${photo.full} 1920w`}
              sizes="(max-width: 640px) 92vw, 64rem"
              width={1920}
              height={1080}
              alt={photo.alt}
              decoding="async"
              style={{ objectPosition: photo.focus ?? 'center' }}
              className={`col-start-1 row-start-1 h-full w-full object-cover will-change-[opacity,transform] ${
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
