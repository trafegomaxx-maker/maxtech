"use client";
import * as React from "react";

// Countdown starting at 09:41 (581 seconds)
const TOTAL_SECONDS = 9 * 60 + 41;
const LS_KEY = "mx_countdown_session_start";

function formatTime(s: number) {
  const m = Math.floor(s / 60)
    .toString()
    .padStart(2, "0");
  const sec = Math.floor(s % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${sec}`;
}

export function Countdown({ className }: { className?: string }) {
  const [remaining, setRemaining] = React.useState(TOTAL_SECONDS);

  React.useEffect(() => {
    // Initialize or resume session start
    const now = Date.now();
    const stored = localStorage.getItem(LS_KEY);
    let start = stored ? Number(stored) : NaN;
    if (!stored || Number.isNaN(start)) {
      localStorage.setItem(LS_KEY, String(now));
      start = now;
    }

    const tick = () => {
      const elapsed = Math.floor((Date.now() - start) / 1000);
      let rem = TOTAL_SECONDS - elapsed;
      if (rem <= 0) {
        // restart automatically
        start = Date.now();
        localStorage.setItem(LS_KEY, String(start));
        rem = TOTAL_SECONDS;
      }
      setRemaining(rem);
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className={
        className ||
        "inline-flex items-center justify-center rounded-md bg-muted px-3 py-1 text-base font-semibold tracking-wider"
      }
      aria-label="Oferta temporária"
    >
      {formatTime(remaining)}
    </div>
  );
}

export default Countdown;

