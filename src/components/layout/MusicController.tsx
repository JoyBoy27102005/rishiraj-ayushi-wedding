import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

/**
 * MusicController UI.
 * Per Phase 4/5 specifications, no background music audio file is bundled
 * until an approved track is provided. Clicking toggles the visual preference
 * state and surfaces an honest status label.
 */
export function MusicController() {
  const [muted, setMuted] = useState(true);

  return (
    <button
      type="button"
      onClick={() => setMuted((prev) => !prev)}
      aria-pressed={!muted}
      aria-label={muted ? 'Sound muted (audio track pending)' : 'Sound enabled (audio track pending)'}
      title="Audio track not yet configured"
      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D6B477]/45 bg-[#240611]/80 px-3.5 py-1.5 text-xs font-medium tracking-wider text-[#FFF8ED] transition hover:border-[#EED4A4] hover:bg-[#430D20]"
    >
      {muted ? (
        <VolumeX className="h-3.5 w-3.5 text-[#D6B477]" aria-hidden="true" />
      ) : (
        <Volume2 className="h-3.5 w-3.5 text-[#EED4A4]" aria-hidden="true" />
      )}
      <span className="hidden sm:inline text-[11px] uppercase tracking-[0.14em] text-[#F7EBD9]">
        {muted ? 'Music Off' : 'Music Ready'}
      </span>
    </button>
  );
}
