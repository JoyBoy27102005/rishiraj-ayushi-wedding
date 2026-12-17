import { AnimatePresence, motion } from 'framer-motion';
import { WEDDING_DATA } from '../../data/weddingData';
import { useCountdown } from '../../hooks/useCountdown';

export function CountdownTimer() {
  const { days, hours, minutes, seconds, isComplete } = useCountdown(WEDDING_DATA.dateTime.iso);

  if (isComplete) return null;

  const units = [
    { label: 'Days', value: days },
    { label: 'Hours', value: hours },
    { label: 'Minutes', value: minutes },
    { label: 'Seconds', value: seconds },
  ];

  return (
    <div
      role="timer"
      aria-live="off"
      aria-labelledby="countdown-title"
      className="mx-auto grid w-full max-w-lg grid-cols-4 gap-2 sm:gap-4"
    >
      {units.map((unit) => (
        <div
          key={unit.label}
          className="flex flex-col items-center border-y border-[#D6B477]/65 py-3 sm:py-4"
        >
          <div className="relative h-10 overflow-hidden sm:h-14">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={unit.value}
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -8, opacity: 0 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="font-serif-editorial block text-3xl font-medium tabular-nums leading-none text-[#430D20] sm:text-5xl"
              >
                {unit.value}
              </motion.span>
            </AnimatePresence>
          </div>
          <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B504A] sm:text-xs">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
