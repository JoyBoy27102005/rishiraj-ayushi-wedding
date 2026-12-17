import { useEffect, useRef, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface CinematicRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Restrained luxury editorial entrance for headings, cards, and media.
 */
export function CinematicReveal({
  children,
  delay = 0,
  y = 18,
  className = '',
}: CinematicRevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.7, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface CinematicSectionSeamProps {
  className?: string;
  accentColor?: string;
}

/**
 * Subtle gilded hairline + warm light veil that draws out on scroll
 * to create a seamless film-dissolve feel between major sections.
 */
export function CinematicSectionSeam({
  className = '',
  accentColor = 'rgba(214, 180, 119, 0.65)',
}: CinematicSectionSeamProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative mx-auto flex w-full max-w-4xl items-center justify-center px-6 ${className}`}
    >
      <motion.div
        initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
        whileInView={reducedMotion ? undefined : { scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: LUXURY_EASE }}
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${accentColor} 50%, transparent 100%)`,
        }}
        className="h-px w-full origin-center"
      />
      <span
        style={{ backgroundColor: accentColor }}
        className="absolute h-1.5 w-1.5 rotate-45 opacity-80"
      />
    </div>
  );
}

interface ParallaxBackdropProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  width: number;
  height: number;
  className?: string;
}

/**
 * Subtle GSAP ScrollTrigger parallax depth for full-bleed section backdrops.
 * Respects prefers-reduced-motion and stays strictly within overflow-hidden parents.
 */
export function ParallaxBackdrop({
  src,
  srcSet,
  sizes,
  width,
  height,
  className = '',
}: ParallaxBackdropProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = imgRef.current;
    if (reducedMotion || !el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: -3.5, scale: 1.08 },
        {
          yPercent: 3.5,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <img
      ref={imgRef}
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={width}
      height={height}
      alt=""
      loading="lazy"
      decoding="async"
      className={`pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover will-change-transform ${className}`}
    />
  );
}
