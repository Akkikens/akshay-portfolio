"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const DURATION = 1400;

/** Splits "1,180+" into prefix "", number 1180, suffix "+", and remembers its formatting. */
function parse(value: string) {
  const match = value.match(/^([^\d]*)([\d,]*\.?\d+)(.*)$/);
  if (!match) return null;
  const [, prefix, digits, suffix] = match;
  const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;
  return {
    prefix,
    suffix,
    target: Number(digits.replace(/,/g, "")),
    decimals,
    grouped: digits.includes(","),
  };
}

/**
 * A figure that counts up to its value the first time it scrolls into view.
 *
 * The server renders the real value, so it is correct without script and for
 * crawlers. On mount, a figure still below the fold is reset to zero and
 * counts up on arrival; prefix, suffix, decimals and thousands separators are
 * kept, and tabular figures stop the width from jittering. Reduced-motion
 * settings leave the value as it is.
 */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    const parsed = parse(value);
    if (!el || !parsed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    const format = (n: number) => {
      const fixed = n.toFixed(parsed.decimals);
      const body = parsed.grouped ? Number(fixed).toLocaleString("en-US") : fixed;
      return `${parsed.prefix}${body}${parsed.suffix}`;
    };

    setShown(format(0));
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION);
          const eased = 1 - Math.pow(1 - t, 4);
          setShown(t < 1 ? format(parsed.target * eased) : value);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
