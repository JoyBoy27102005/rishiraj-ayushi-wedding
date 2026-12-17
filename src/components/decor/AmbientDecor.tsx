import type { CSSProperties } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface PetalSpec {
  left: string;
  size: string;
  duration: string;
  delay: string;
  variant: 'mogra' | 'rose';
  drift: 'a' | 'b';
  desktopOnly?: boolean;
}

const PETALS: readonly PetalSpec[] = [
  { left: '6%', size: 'h-3 w-2.5', duration: '13s', delay: '-3s', variant: 'mogra', drift: 'a' },
  { left: '14%', size: 'h-3.5 w-3', duration: '16s', delay: '-9s', variant: 'rose', drift: 'b', desktopOnly: true },
  { left: '23%', size: 'h-2.5 w-2', duration: '12s', delay: '-1s', variant: 'mogra', drift: 'b' },
  { left: '34%', size: 'h-3.5 w-2.5', duration: '17s', delay: '-7s', variant: 'rose', drift: 'a', desktopOnly: true },
  { left: '47%', size: 'h-3 w-2', duration: '14s', delay: '-11s', variant: 'mogra', drift: 'a' },
  { left: '61%', size: 'h-3.5 w-3', duration: '15s', delay: '-4s', variant: 'rose', drift: 'b', desktopOnly: true },
  { left: '72%', size: 'h-2.5 w-2', duration: '12.5s', delay: '-6s', variant: 'mogra', drift: 'a' },
  { left: '83%', size: 'h-3.5 w-2.5', duration: '16.5s', delay: '-2s', variant: 'rose', drift: 'b' },
  { left: '92%', size: 'h-3 w-2.5', duration: '13.5s', delay: '-8s', variant: 'mogra', drift: 'a', desktopOnly: true },
];

interface MoteSpec {
  left: string;
  top: string;
  size: string;
  duration: string;
  delay: string;
  dx: string;
  desktopOnly?: boolean;
}

const GOLD_MOTES: readonly MoteSpec[] = [
  { left: '8%', top: '18%', size: 'h-1 w-1', duration: '6.5s', delay: '0s', dx: '6px' },
  { left: '16%', top: '62%', size: 'h-1.5 w-1.5', duration: '8s', delay: '-2.2s', dx: '-8px', desktopOnly: true },
  { left: '25%', top: '34%', size: 'h-1 w-1', duration: '7.2s', delay: '-1.1s', dx: '10px' },
  { left: '38%', top: '76%', size: 'h-1 w-1', duration: '6.8s', delay: '-3.5s', dx: '-6px', desktopOnly: true },
  { left: '52%', top: '22%', size: 'h-1.5 w-1.5', duration: '8.5s', delay: '-4.1s', dx: '7px' },
  { left: '66%', top: '68%', size: 'h-1 w-1', duration: '7s', delay: '-1.7s', dx: '-9px', desktopOnly: true },
  { left: '78%', top: '28%', size: 'h-1.5 w-1.5', duration: '7.8s', delay: '-2.9s', dx: '8px' },
  { left: '86%', top: '54%', size: 'h-1 w-1', duration: '6.4s', delay: '-0.8s', dx: '-7px' },
  { left: '93%', top: '78%', size: 'h-1 w-1', duration: '8.2s', delay: '-3.2s', dx: '5px', desktopOnly: true },
];

/**
 * Delicate falling mogra (ivory jasmine) and blush-rose petals.
 * Positioned behind foreground cards (-z-[5]) so text, buttons, and photos remain unobstructed.
 */
export function FallingPetals() {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[5] overflow-hidden">
      {PETALS.map((petal, idx) => (
        <span
          key={idx}
          style={
            {
              left: petal.left,
              top: '-2rem',
              animationDelay: petal.delay,
              '--petal-duration': petal.duration,
            } as CSSProperties
          }
          className={`absolute rounded-[68%_32%_72%_28%/62%_38%_62%_38%] shadow-[0_1px_4px_rgba(20,5,11,0.22)] ${
            petal.size
          } ${petal.drift === 'a' ? 'animate-petal-a' : 'animate-petal-b'} ${
            petal.variant === 'mogra'
              ? 'bg-[radial-gradient(circle_at_30%_30%,#FFFDF8_0%,#F7EBD9_72%,#EED4A4_100%)]'
              : 'bg-[radial-gradient(circle_at_30%_30%,#F9DCE0_0%,#E2A7B0_72%,#C77D89_100%)]'
          } ${petal.desktopOnly ? 'hidden sm:block' : ''}`}
        />
      ))}
    </div>
  );
}

/**
 * Subtle floating champagne-gold particles complementing the hero's GoldenParticlesCanvas.
 */
export function GoldenDustMotes() {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[5] overflow-hidden">
      {GOLD_MOTES.map((mote, idx) => (
        <span
          key={idx}
          style={
            {
              left: mote.left,
              top: mote.top,
              animationDelay: mote.delay,
              '--mote-duration': mote.duration,
              '--mote-dx': mote.dx,
            } as CSSProperties
          }
          className={`animate-gold-mote absolute rounded-full bg-[#EED4A4] shadow-[0_0_8px_rgba(214,180,119,0.8)] ${
            mote.size
          } ${mote.desktopOnly ? 'hidden sm:block' : ''}`}
        />
      ))}
    </div>
  );
}
