"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

/** Base drift in percent of one copy per second, before the scroll adds to it. */
const DRIFT = 2.2;

/**
 * One line of poster caps that drifts sideways on its own and picks up speed
 * and direction from the scroll: scroll down and it runs left, scroll up and
 * it turns around. Alternate items are set hollow. Decorative: the same
 * facts are in the status strip, so the whole band is hidden from assistive
 * technology. Under reduced motion it is a still line.
 */
export default function Ticker({ items }: { items: string[] }) {
  const reduced = useReducedMotion();
  const offset = useMotionValue(0);
  const direction = useRef(-1);

  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const boost = useTransform(smooth, [-2400, 0, 2400], [-7, 0, 7], { clamp: true });

  useAnimationFrame((_, delta) => {
    if (reduced) return;
    const b = boost.get();
    if (b < -0.2) direction.current = 1;
    else if (b > 0.2) direction.current = -1;
    const step = direction.current * (DRIFT + Math.abs(b) * 4) * (delta / 1000);
    // Two identical copies sit side by side; wrapping at -50% is seamless.
    let next = offset.get() + step;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    offset.set(next);
  });

  const x = useTransform(offset, (v) => `${v}%`);

  const copy = (key: string) => (
    <span key={key} className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <span key={`${key}-${item}`} className="flex items-center">
          <span className={i % 2 === 1 ? "ticker__item--hollow" : ""}>{item}</span>
          <span className="mx-[0.45em] inline-block h-[0.16em] w-[0.6em] bg-coral" />
        </span>
      ))}
    </span>
  );

  return (
    <div aria-hidden="true" className="overflow-hidden border-b border-line-bright bg-void py-5 text-ink md:py-7">
      <motion.div
        style={reduced ? undefined : { x }}
        className="display flex w-max whitespace-nowrap text-[clamp(3.5rem,9vw,8rem)] will-change-transform"
      >
        {copy("a")}
        {copy("b")}
      </motion.div>
    </div>
  );
}
