"use client";

import React, { useEffect, useRef, useState } from "react";
import { groupThousands } from "@/lib/format";

type AnimatedNumberProps = {
  value: number;
  /** Duration of the count-up in milliseconds. */
  duration?: number;
  decimals?: number;
  /** Text placed before the number, e.g. a currency symbol. */
  prefix?: string;
  /** Text placed after the number, e.g. " %" or " Kč". */
  suffix?: string;
  className?: string;
  style?: React.CSSProperties;
};

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Counts up to `value` the first time it scrolls into view.
 * Honours prefers-reduced-motion by rendering the final value immediately.
 */
export default function AnimatedNumber({
  value,
  duration = 1400,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
  style,
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    let raf = 0;
    let started = false;

    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        setDisplay(value * easeOutCubic(progress));
        if (progress < 1) {
          raf = requestAnimationFrame(tick);
        }
      };
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            started = true;
            run();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  const fixed = display.toFixed(decimals);
  const [intPart, decPart] = fixed.split(".");
  const grouped = groupThousands(Number(intPart));
  const text = prefix + grouped + (decPart ? "," + decPart : "") + suffix;

  return (
    <span ref={ref} className={className} style={style}>
      {text}
    </span>
  );
}
