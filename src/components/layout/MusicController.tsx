import { useEffect, useRef, type ReactNode } from 'react';

const AUDIO_SRC = '/assets/Congfei_Wei_-_Bluestone_Alley_(mp3.pm).mp3';

/**
 * Global background music provider.
 * Maintains a single continuous Audio instance across all React routes
 * with no visible UI controls.
 */
export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.preload = 'auto';
    audio.currentTime = 0;
    audio.muted = false;
    audioRef.current = audio;

    let cancelled = false;
    let removeUnlockListeners: (() => void) | null = null;

    const attachUnmuteOnInteraction = () => {
      if (cancelled || removeUnlockListeners) return;

      const handleInteraction = () => {
        if (cancelled) return;
        audio.muted = false;
        if (audio.paused) {
          void audio.play().catch(() => {
            // Keep silent if playback is still disallowed
          });
        }
        cleanupListeners();
      };

      const cleanupListeners = () => {
        window.removeEventListener('pointerdown', handleInteraction);
        window.removeEventListener('keydown', handleInteraction);
        removeUnlockListeners = null;
      };

      window.addEventListener('pointerdown', handleInteraction, { passive: true });
      window.addEventListener('keydown', handleInteraction, { passive: true });
      removeUnlockListeners = cleanupListeners;
    };

    void audio.play().catch(() => {
      if (cancelled) return;
      // Audible autoplay blocked: fall back to muted autoplay and unmute on first interaction.
      audio.muted = true;
      void audio
        .play()
        .then(() => {
          if (!cancelled) {
            attachUnmuteOnInteraction();
          }
        })
        .catch(() => {
          // Ignore if even muted autoplay is blocked
        });
    });

    return () => {
      cancelled = true;
      removeUnlockListeners?.();
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      if (audioRef.current === audio) {
        audioRef.current = null;
      }
    };
  }, []);

  return <>{children}</>;
}
