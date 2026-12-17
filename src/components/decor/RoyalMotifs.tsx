interface MotifProps {
  className?: string;
}

/**
 * Symmetrical champagne-gold filigree divider with a central lotus-diamond crest.
 */
export function RoyalFiligreeDivider({ className = '' }: MotifProps) {
  return (
    <div aria-hidden="true" className={`pointer-events-none flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 320 24"
        fill="none"
        className="h-5 w-52 text-[#D6B477] sm:w-64"
      >
        <path
          d="M8 12H122M198 12H312"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M126 12C134 12 138 6 146 6C151 6 154 9 160 12C154 15 151 18 146 18C138 18 134 12 126 12Z"
          stroke="currentColor"
          strokeOpacity="0.75"
          strokeWidth="1"
        />
        <path
          d="M194 12C186 12 182 6 174 6C169 6 166 9 160 12C166 15 169 18 174 18C182 18 186 12 194 12Z"
          stroke="currentColor"
          strokeOpacity="0.75"
          strokeWidth="1"
        />
        <path
          d="M160 3L165 12L160 21L155 12L160 3Z"
          fill="currentColor"
          fillOpacity="0.28"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="116" cy="12" r="1.5" fill="currentColor" fillOpacity="0.7" />
        <circle cx="204" cy="12" r="1.5" fill="currentColor" fillOpacity="0.7" />
      </svg>
    </div>
  );
}

/**
 * Delicate concentric Indian mandala & rangoli-inspired watermark.
 * Kept at ultra-low opacity so foreground typography stays crisp.
 */
export function MandalaMedallion({ className = '' }: MotifProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 240"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 5" />
      <circle cx="120" cy="120" r="88" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="120" cy="120" r="62" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 4" />
      <circle cx="120" cy="120" r="34" stroke="currentColor" strokeWidth="0.8" />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30} 120 120)`}>
          <path
            d="M120 32C127 46 127 60 120 74C113 60 113 46 120 32Z"
            stroke="currentColor"
            strokeWidth="0.8"
          />
          <path
            d="M120 12C124 20 124 26 120 32C116 26 116 20 120 12Z"
            fill="currentColor"
            fillOpacity="0.25"
          />
          <circle cx="120" cy="96" r="1.6" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Four-corner palace-inspired gold filigree accents for cards and gallery frames.
 */
export function OrnamentalCorners({ className = 'text-[#D6B477]' }: MotifProps) {
  const cornerSvg = (
    <svg viewBox="0 0 48 48" fill="none" className="h-7 w-7 sm:h-9 sm:w-9">
      <path
        d="M2 38V10C2 5.58 5.58 2 10 2H38"
        stroke="currentColor"
        strokeOpacity="0.7"
        strokeWidth="1.2"
      />
      <path
        d="M8 28V12C8 9.79 9.79 8 12 8H28"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <circle cx="13" cy="13" r="2" fill="currentColor" fillOpacity="0.65" />
    </svg>
  );

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      <span className="absolute top-2.5 left-2.5">{cornerSvg}</span>
      <span className="absolute top-2.5 right-2.5 -scale-x-100">{cornerSvg}</span>
      <span className="absolute bottom-2.5 left-2.5 -scale-y-100">{cornerSvg}</span>
      <span className="absolute right-2.5 bottom-2.5 -scale-100">{cornerSvg}</span>
    </div>
  );
}

/**
 * Tasteful scalloped gold & mogra-pearl toran border accent.
 */
export function ToranGarland({ className = '' }: MotifProps) {
  return (
    <div aria-hidden="true" className={`pointer-events-none overflow-hidden ${className}`}>
      <svg viewBox="0 0 720 26" preserveAspectRatio="none" className="h-5 w-full text-[#D6B477]">
        {Array.from({ length: 12 }).map((_, i) => {
          const x = i * 60;
          return (
            <g key={i}>
              <path
                d={`M${x} 2Q${x + 30} 22 ${x + 60} 2`}
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.55"
                strokeWidth="1.1"
              />
              <circle cx={x + 30} cy="13" r="2.2" fill="#FFF8ED" fillOpacity="0.7" />
              <circle cx={x + 15} cy="8" r="1.3" fill="currentColor" fillOpacity="0.65" />
              <circle cx={x + 45} cy="8" r="1.3" fill="currentColor" fillOpacity="0.65" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Soft radial ambient candlelight / light-ray wash behind dark sections.
 */
export function AmbientLightGlow({ className = '' }: MotifProps) {
  return (
    <div
      aria-hidden="true"
      className={`animate-ambient-glow pointer-events-none absolute inset-0 -z-[6] bg-[radial-gradient(ellipse_60%_45%_at_50%_18%,rgba(238,212,164,0.14)_0%,rgba(214,180,119,0.05)_48%,transparent_75%)] ${className}`}
    />
  );
}

/**
 * Gilded section-to-section transition bridge.
 */
export function SectionTransitionBridge({ className = '' }: MotifProps) {
  return (
    <div aria-hidden="true" className={`pointer-events-none mx-auto max-w-4xl px-6 ${className}`}>
      <div className="royal-hairline" />
    </div>
  );
}
