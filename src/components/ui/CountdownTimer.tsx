"use client";
import * as React from "react";

// 10:00 in seconds
const TOTAL_SECONDS = 10 * 60;
const LS_KEY = "mx_timer_session_start_v1";

function formatTime(s: number) {
  const m = Math.floor(s / 60)
    .toString()
    .padStart(2, "0");
  const sec = Math.floor(s % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${sec}`;
}

export default function CountdownTimer({ className }: { className?: string }) {
  const [remaining, setRemaining] = React.useState(TOTAL_SECONDS);

  React.useEffect(() => {
    let start = Number(localStorage.getItem(LS_KEY));
    if (!start || Number.isNaN(start)) {
      start = Date.now();
      localStorage.setItem(LS_KEY, String(start));
    }

    const tick = () => {
      const elapsed = Math.floor((Date.now() - start) / 1000);
      let rem = TOTAL_SECONDS - elapsed;
      if (rem <= 0) {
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
      aria-label="Cronômetro"
    >
      {formatTime(remaining)}
    </div>
  );
}

