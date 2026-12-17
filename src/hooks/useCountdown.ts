import { useEffect, useState } from 'react';

export interface CountdownValues {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  isComplete: boolean;
}

const UNITS = [86400, 3600, 60, 1] as const;

function computeCountdown(targetMs: number): CountdownValues {
  const remainingMs = targetMs - Date.now();
  if (!Number.isFinite(remainingMs) || remainingMs <= 0) {
    return { days: '00', hours: '00', minutes: '00', seconds: '00', isComplete: true };
  }
  let secs = Math.ceil(remainingMs / 1000);
  const values = UNITS.map((unit) => {
    const val = Math.floor(secs / unit);
    secs %= unit;
    return String(val).padStart(2, '0');
  });
  return {
    days: values[0],
    hours: values[1],
    minutes: values[2],
    seconds: values[3],
    isComplete: false,
  };
}

export function useCountdown(isoDate: string): CountdownValues {
  const targetMs = Date.parse(isoDate);
  const [state, setState] = useState<CountdownValues>(() => computeCountdown(targetMs));

  useEffect(() => {
    let timerId: number | undefined;

    const tick = () => {
      const next = computeCountdown(targetMs);
      setState(next);
      if (!next.isComplete) {
        const delay = (targetMs - Date.now()) % 1000 || 1000;
        timerId = window.setTimeout(tick, Math.max(150, delay));
      }
    };

    tick();

    const onVis = () => {
      if (!document.hidden) tick();
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      if (timerId !== undefined) window.clearTimeout(timerId);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [targetMs]);

  return state;
}
