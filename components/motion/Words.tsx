"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Sets a heading's text so each word rises from behind its own baseline, one
 * after another, the first time the heading scrolls into view.
 *
 * The server renders the words in place, so the text is there without
 * script. On mount, a heading that is still below the fold is tucked away
 * and released when it arrives; one already on screen is left alone. The
 * rise itself is a CSS transition (`.words__i` in globals.css), which
 * reduced-motion settings switch off.
 */
export default function Words({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState<boolean | null>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    setSeen(false);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Break after hyphens as well as at spaces, so a long compound can still
  // wrap on a phone once each piece is its own inline block.
  const words = text.split(" ");
  const pieces = words.flatMap((word, w) => {
    const parts = word.split(/(?<=-)/);
    return parts.map((part, p) => ({
      part,
      space: p === parts.length - 1 && w < words.length - 1,
    }));
  });

  return (
    <span ref={ref} className={`words ${className}`} data-seen={seen === null ? undefined : String(seen)}>
      {pieces.map(({ part, space }, i) => (
        <span key={`${part}-${i}`}>
          <span className="words__w">
            <span className="words__i" style={{ "--i": i } as React.CSSProperties}>
              {part}
            </span>
          </span>
          {space ? " " : null}
        </span>
      ))}
    </span>
  );
}
