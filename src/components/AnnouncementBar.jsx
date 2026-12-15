import { useEffect, useState } from 'react';
import { getCountdownParts } from '../utils/formatters';

// Target End Year Sale deadline: Dec 31, 2026 23:59:59 IST
const TARGET_TIMESTAMP = new Date('2026-12-31T23:59:59+05:30').getTime();

export default function AnnouncementBar() {
  const [timeLeft, setTimeLeft] = useState(() => getCountdownParts(TARGET_TIMESTAMP));

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTimeLeft(getCountdownParts(TARGET_TIMESTAMP));
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div
      role="banner"
      aria-label="End Year Sale Countdown"
      className="sticky top-0 z-50 flex h-9 w-full items-center justify-center bg-[#111111] px-3 text-white"
    >
      <div className="flex flex-nowrap items-center justify-center gap-2 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.1em] sm:gap-3 sm:text-[11px] sm:tracking-[0.14em]">
        <span className="sm:hidden">10% OFF END YEAR SALE</span>
        <span className="hidden sm:inline">END YEAR SALE · 10% OFF AT CHECKOUT</span>
        <span className="text-white/30">|</span>
        <div
          className="flex shrink-0 items-center gap-1 font-mono text-[10px] font-semibold tracking-wider text-[#FF5A1F] tabular-nums sm:text-[11px]"
          aria-live="off"
        >
          <span>{timeLeft.days}d</span>
          <span className="text-white/40">:</span>
          <span>{timeLeft.hours}h</span>
          <span className="text-white/40">:</span>
          <span>{timeLeft.minutes}m</span>
          <span className="text-white/40">:</span>
          <span>{timeLeft.seconds}s</span>
        </div>
      </div>
    </div>
  );
}
