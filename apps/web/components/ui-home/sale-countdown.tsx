"use client";

import { useEffect, useState } from "react";

import { SALE } from "@/lib/template-sale";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** What is left of the sale, largest unit first. */
function timeLeft(now: number): [string, number][] {
  const left = Math.max(0, SALE.endsAt - now);
  return [
    ["days", Math.floor(left / DAY)],
    ["hours", Math.floor((left % DAY) / HOUR)],
    ["minutes", Math.floor((left % HOUR) / MINUTE)],
    ["seconds", Math.floor((left % MINUTE) / SECOND)],
  ];
}

/**
 * The time until the sale ends. The page is built ahead of time, so the
 * numbers stay invisible, holding their space, until the browser fills them in.
 */
export function SaleCountdown() {
  const [now, setNow] = useState<number>();

  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), SECOND);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <p className="text-body text-sm">
        Ends at midnight Pacific time on{" "}
        <time dateTime={SALE.lastDate}>{SALE.lastDay}</time>
      </p>
      <div
        aria-hidden="true"
        className="mt-3 flex divide-x divide-border"
        data-ready={now !== undefined}
      >
        {timeLeft(now ?? SALE.endsAt).map(([unit, value]) => (
          <div
            className="flex flex-col-reverse px-4 first:pl-0 last:pr-0 sm:px-6"
            key={unit}
          >
            <span className="mt-1 text-muted-foreground text-sm">{unit}</span>
            <span className="font-light font-sentient text-[34px] tabular-nums leading-none tracking-[-0.04em] transition-opacity duration-300 sm:text-[44px] [[data-ready=false]_&]:opacity-0">
              {String(value).padStart(2, "0")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
