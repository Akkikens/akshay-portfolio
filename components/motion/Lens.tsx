"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useMotionTemplate,
  useSpring,
  useTransform,
  type AnimationPlaybackControls,
} from "framer-motion";

/** The lens centre trails the pointer and settles (SPEC §4). */
const TRAIL = { stiffness: 260, damping: 28, mass: 0.6 };
/** Opening and closing the circle. */
const OPEN = { stiffness: 320, damping: 32, mass: 0.6 };

/** Where the hint pass starts and ends, as fractions of the frame: lower left to the face. */
const HINT_FROM = { x: 0.2, y: 0.84 };
const HINT_VIA = { x: 0.2, y: 0.42 };
const HINT_TO = { x: 0.48, y: 0.27 };

/** The hint pass runs once per page load, however many lenses ask for it. */
let hintPlayed = false;

/** The summed rotation of an element and its ancestors, in radians. */
const turnOf = (el: HTMLElement | null) => {
  let turn = 0;
  for (let node = el; node && node !== document.body; node = node.parentElement) {
    const t = getComputedStyle(node).transform;
    if (t && t !== "none") {
      const m = new DOMMatrixReadOnly(t);
      turn += Math.atan2(m.b, m.a);
    }
  }
  return turn;
};

const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type LensProps = {
  src: string;
  /** The print twin, same pixel size as `src`. Without it the picture is plain. */
  under?: string;
  alt: string;
  width: number;
  height: number;
  /** Lens diameter in px. */
  size?: number;
  /** Eager, high fetch priority, twin loaded up front. Hero only. */
  priority?: boolean;
  /** Run the one-time hint pass when the picture first comes on screen. */
  hint?: boolean;
  /** The wrapper: sizing, aspect, radius, border. */
  className?: string;
  /** CSS aspect-ratio for the wrapper when no aspect class fits, e.g. "540 / 1173". */
  aspect?: string;
  /** Shared by the picture and its twin so they register: object-fit, object-position. */
  imgClassName?: string;
  /** Drawn over the twin and revealed with it, e.g. the hero's agent scene. */
  scene?: React.ReactNode;
};

/**
 * A picture with its print twin underneath. A round lens follows the pointer
 * across the picture and shows the twin through a clip-path circle; a accent
 * ring marks its edge. Everything moves on motion values, so pointer moves
 * never re-render React. Touch drags the lens under the finger.
 */
export default function Lens({
  src,
  under,
  alt,
  width,
  height,
  size = 220,
  priority = false,
  hint = false,
  className = "",
  imgClassName = "",
  aspect,
  scene,
}: LensProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const twinRef = useRef<HTMLImageElement>(null);
  const draggingRef = useRef(false);
  /** Last pointer position in viewport coordinates, and the scroll listener that follows it. */
  const pointerRef = useRef({ cx: 0, cy: 0 });
  const unscrollRef = useRef<(() => void) | null>(null);
  const hintRef = useRef<{ controls?: AnimationPlaybackControls; timers: number[] }>({ timers: [] });
  const turnRef = useRef(0);

  const half = size / 2;
  const x = useSpring(0, TRAIL);
  const y = useSpring(0, TRAIL);
  const r = useSpring(0, OPEN);

  // A negative radius would invalidate the clip-path and show the whole twin.
  const radius = useTransform(r, (v) => Math.max(0, v));
  const clip = useMotionTemplate`circle(${radius}px at ${x}px ${y}px)`;
  const ringX = useTransform(x, (v) => v - half);
  const ringY = useTransform(y, (v) => v - half);
  const ringScale = useTransform(radius, (v) => v / half);

  // The hint pass: once, on first sight of the hero, after the portrait has
  // faded in and the twin has decoded. Cancelled by any pointer.
  useEffect(() => {
    const el = wrapRef.current;
    if (!hint || !under || !el || hintPlayed || prefersReduced()) return;
    const state = hintRef.current;
    let cancelled = false;

    const run = () => {
      if (cancelled || hintPlayed) return;
      hintPlayed = true;
      const w = el.clientWidth;
      const h = el.clientHeight;
      const at = (t: number, axis: "x" | "y") => {
        const u = 1 - t;
        const span = axis === "x" ? w : h;
        return (u * u * HINT_FROM[axis] + 2 * u * t * HINT_VIA[axis] + t * t * HINT_TO[axis]) * span;
      };
      x.jump(at(0, "x"));
      y.jump(at(0, "y"));
      r.set(half);
      state.controls = animate(0, 1, {
        duration: 1.6,
        ease: [0.45, 0, 0.2, 1],
        onUpdate: (t) => {
          x.jump(at(t, "x"));
          y.jump(at(t, "y"));
        },
      });
      // Travel 1.6s, hold 0.4s, close.
      state.timers.push(window.setTimeout(() => r.set(0), 2000));
    };

    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const twin = twinRef.current;
        try {
          if (twin && !twin.complete) await twin.decode();
        } catch {
          return;
        }
        if (cancelled) return;
        state.timers.push(window.setTimeout(run, 700));
      },
      { threshold: 0.6 }
    );
    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
      state.controls?.stop();
      state.timers.forEach((t) => window.clearTimeout(t));
      state.timers = [];
    };
  }, [hint, under, half, x, y, r]);

  useEffect(() => () => unscrollRef.current?.(), []);

  const plainImg = `absolute inset-0 h-full w-full ${imgClassName}`;
  const boxStyle = aspect ? { aspectRatio: aspect } : undefined;

  if (!under) {
    return (
      <div className={`relative overflow-hidden ${className}`} style={boxStyle}>
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          className={plainImg}
        />
      </div>
    );
  }

  const cancelHint = () => {
    const state = hintRef.current;
    state.controls?.stop();
    state.timers.forEach((t) => window.clearTimeout(t));
    state.timers = [];
    hintPlayed = true;
  };

  /**
   * A viewport point inside the picture's box (inside any border). The hero's
   * front print is turned a little (SPEC §11.2), so the point is turned back
   * about the box centre; for an unturned picture this is a plain offset.
   */
  const toLocal = (el: HTMLDivElement, cx: number, cy: number) => {
    const rect = el.getBoundingClientRect();
    const turn = -turnRef.current;
    const dx = cx - (rect.left + rect.width / 2);
    const dy = cy - (rect.top + rect.height / 2);
    const lx = dx * Math.cos(turn) - dy * Math.sin(turn) + el.offsetWidth / 2;
    const ly = dx * Math.sin(turn) + dy * Math.cos(turn) + el.offsetHeight / 2;
    return { px: lx - el.clientLeft, py: ly - el.clientTop };
  };
  const local = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerRef.current = { cx: e.clientX, cy: e.clientY };
    return toLocal(e.currentTarget, e.clientX, e.clientY);
  };

  const moveTo = (px: number, py: number) => {
    if (prefersReduced()) {
      x.jump(px);
      y.jump(py);
    } else {
      x.set(px);
      y.set(py);
    }
  };

  const open = (e: React.PointerEvent<HTMLDivElement>) => {
    cancelHint();
    turnRef.current = turnOf(e.currentTarget);
    const { px, py } = local(e);
    x.jump(px);
    y.jump(py);
    if (prefersReduced()) r.jump(half);
    else r.set(half);
  };

  const close = (el: HTMLDivElement) => {
    unscrollRef.current?.();
    delete el.dataset.lens;
    if (prefersReduced()) r.jump(0);
    else r.set(0);
  };

  return (
    <div
      ref={wrapRef}
      style={boxStyle}
      className={`relative touch-pan-y select-none overflow-hidden [-webkit-touch-callout:none] data-[lens=open]:cursor-none ${className}`}
      onPointerEnter={(e) => {
        if (e.pointerType === "touch") return;
        open(e);
        const el = e.currentTarget;
        el.dataset.lens = "open";
        // The page scrolls under a still pointer (Lenis drives the window):
        // keep the lens on the pointer, and close it once the pointer is off.
        unscrollRef.current?.();
        const onScroll = () => {
          const { cx, cy } = pointerRef.current;
          const rect = el.getBoundingClientRect();
          if (cx < rect.left || cx > rect.right || cy < rect.top || cy > rect.bottom) {
            close(el);
            return;
          }
          const { px, py } = toLocal(el, cx, cy);
          moveTo(px, py);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        unscrollRef.current = () => {
          window.removeEventListener("scroll", onScroll);
          unscrollRef.current = null;
        };
      }}
      onPointerMove={(e) => {
        if (e.pointerType === "touch" && !draggingRef.current) return;
        const { px, py } = local(e);
        moveTo(px, py);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "touch") return;
        close(e.currentTarget);
      }}
      onPointerDown={(e) => {
        if (e.pointerType !== "touch") return;
        draggingRef.current = true;
        open(e);
      }}
      onPointerUp={(e) => {
        if (e.pointerType !== "touch") return;
        draggingRef.current = false;
        close(e.currentTarget);
      }}
      onPointerCancel={(e) => {
        if (e.pointerType !== "touch") return;
        draggingRef.current = false;
        close(e.currentTarget);
      }}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        draggable={false}
        className={plainImg}
      />
      {/* Everything the lens reveals: the twin, and any scene drawn over it. */}
      <motion.div
        aria-hidden="true"
        style={{ clipPath: clip }}
        className="lens-twin pointer-events-none absolute inset-0"
      >
        <img
          ref={twinRef}
          src={under}
          alt=""
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          className={plainImg}
        />
        {scene}
      </motion.div>
      <motion.span
        aria-hidden="true"
        style={{ width: size, height: size, x: ringX, y: ringY, scale: ringScale }}
        className="pointer-events-none absolute left-0 top-0 rounded-full border-2 border-accent"
      />
    </div>
  );
}
