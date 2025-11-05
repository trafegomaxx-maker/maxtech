"use client";
import * as React from "react";

const SS_KEY = "mx_order_counter_value";
const START_VALUE = 153;
const STEP_MS = 10_000; // 10 seconds

export function OrderCounter({ className }: { className?: string }) {
  const [count, setCount] = React.useState<number>(START_VALUE);

  React.useEffect(() => {
    // Initialize from sessionStorage (resets when tab closes)
    const stored = sessionStorage.getItem(SS_KEY);
    const initial = stored ? Number(stored) : START_VALUE;
    setCount(Number.isFinite(initial) ? initial : START_VALUE);

    const id = setInterval(() => {
      setCount((c) => {
        const next = c + 1;
        sessionStorage.setItem(SS_KEY, String(next));
        return next;
      });
    }, STEP_MS);

    return () => clearInterval(id);
  }, []);

  return (
    <div className={className || "text-sm font-semibold text-foreground/90"}>
      +{count} pedidos enviados recentemente
    </div>
  );
}

export default OrderCounter;
