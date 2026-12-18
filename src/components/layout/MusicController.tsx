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
    if (audioRef.current) {
      return;
    }

    const audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.preload = 'auto';
    audio.muted = false;
    audioRef.current = audio;

    let cancelled = false;
    let listenersAttached = false;

    const onLoadedMetadata = () => {
      if (!cancelled) {
        console.info('[WeddingMusic] Audio metadata loaded:', {
          src: audio.currentSrc || AUDIO_SRC,
          duration: audio.duration,
          readyState: audio.readyState,
        });
      }
    };

    const onCanPlay = () => {
      if (!cancelled) {
        console.info('[WeddingMusic] Audio ready to play (canplay).');
      }
    };

    const onError = () => {
      if (!cancelled) {
        const mediaError = audio.error;
        console.error('[WeddingMusic] Media error:', {
          code: mediaError?.code,
          message: mediaError?.message || 'Unknown media error',
          src: audio.currentSrc || AUDIO_SRC,
        });
      }
    };

    const removeInteractionListeners = () => {
      if (!listenersAttached) return;
      listenersAttached = false;
      window.removeEventListener('click', handleUserInteraction, true);
      window.removeEventListener('touchend', handleUserInteraction, true);
      window.removeEventListener('pointerup', handleUserInteraction, true);
      window.removeEventListener('keydown', handleUserInteraction, true);
    };

    function handleUserInteraction() {
      if (cancelled) return;

      const wasMuted = audio.muted;
      const wasPaused = audio.paused;

      audio.muted = false;

      if (wasPaused) {
        void audio
          .play()
          .then(() => {
            if (!cancelled) {
              console.info('[WeddingMusic] Audible playback started on user interaction.');
              removeInteractionListeners();
            }
          })
          .catch((err: unknown) => {
            if (!cancelled) {
              console.warn('[WeddingMusic] Playback on user interaction rejected:', err);
              // Keep listeners attached if still paused so next valid gesture can retry
            }
          });
      } else if (wasMuted) {
        console.info('[WeddingMusic] Unmuted playing audio on user interaction.');
        removeInteractionListeners();
      } else {
        removeInteractionListeners();
      }
    }

    const attachInteractionListeners = () => {
      if (cancelled || listenersAttached) return;
      listenersAttached = true;
      window.addEventListener('click', handleUserInteraction, { capture: true, passive: true });
      window.addEventListener('touchend', handleUserInteraction, { capture: true, passive: true });
      window.addEventListener('pointerup', handleUserInteraction, { capture: true, passive: true });
      window.addEventListener('keydown', handleUserInteraction, { capture: true, passive: true });
    };

    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('error', onError);

    // 1. Attempt audible autoplay on initial load
    void audio
      .play()
      .then(() => {
        if (!cancelled) {
          console.info('[WeddingMusic] Audible autoplay succeeded.');
        }
      })
      .catch((audibleErr: unknown) => {
        if (cancelled) return;
        console.warn('[WeddingMusic] Audible autoplay blocked, trying muted fallback:', audibleErr);

        // Attach interaction listeners unconditionally so the first genuine gesture always unmutes/plays
        attachInteractionListeners();

        // 2. Attempt muted autoplay as fallback
        audio.muted = true;
        void audio
          .play()
          .then(() => {
            if (!cancelled) {
              console.info(
                '[WeddingMusic] Muted autoplay started; awaiting first user interaction to unmute.'
              );
            }
          })
          .catch((mutedErr: unknown) => {
            if (!cancelled) {
              console.warn(
                '[WeddingMusic] Muted autoplay also rejected; awaiting first user interaction:',
                mutedErr
              );
            }
          });
      });

    return () => {
      cancelled = true;
      removeInteractionListeners();
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('error', onError);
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
