"use client";

import { useLayoutEffect, useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import Lens from "@/components/motion/Lens";
import Frame from "@/components/ui/Frame";
import { useMedia } from "@/components/ui/useTabs";
import { FRAME_START, featuredProjects, screenedApps } from "@/lib/frames";

type Still = {
  key: string;
  name: string;
  href: string;
  src: string;
  print?: string;
  alt: string;
  width: number;
  height: number;
  tall: boolean;
  imgClassName: string;
};

/** Every picture with a print twin except the portrait: the captures, then the app screens. */
const stills: Still[] = [
  ...featuredProjects.map((p) => ({
    key: p.name,
    name: p.name,
    href: "#projects",
    src: p.image!.src,
    print: p.image!.print,
    alt: `${p.name} screenshot`,
    width: p.image!.width,
    height: p.image!.height,
    tall: false,
    imgClassName: "object-cover",
  })),
  ...screenedApps.map((a) => ({
    key: a.name,
    name: a.name,
    href: "#apps",
    src: a.screen!.src,
    print: a.screen!.print,
    alt: a.screen!.alt,
    width: a.screen!.width,
    height: a.screen!.height,
    tall: true,
    imgClassName: `object-cover ${a.screen!.focus === "bottom" ? "object-bottom" : "object-top"}`,
  })),
].filter((s) => s.print);

const TRAVEL = { stiffness: 120, damping: 30, mass: 0.5 };

/** The row's left edge lines up with the page container at every width. */
const ROW_PAD = "px-5 md:px-10 lg:px-[max(2.5rem,calc((100%-76rem)/2+2.5rem))]";

/**
 * One row of every picture on the sheet, each in a numbered frame under the
 * lens (SPEC §11.3). On lg+ with a fine pointer the row is wider than the
 * page and slides left as the section passes through the viewport, with no
 * pinning. Otherwise, and under reduced motion, it is a native snap scroller.
 * The section clips its own overflow, so the page never scrolls sideways.
 */
export default function Filmstrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const wideFine = useMedia("(min-width: 64rem) and (pointer: fine)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const travelling = wideFine && !reduced;

  const distance = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const raw = useTransform(() => -scrollYProgress.get() * distance.get());
  const x = useSpring(raw, TRAVEL);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const row = rowRef.current;
    if (!travelling || !viewport || !row) {
      distance.set(0);
      x.jump(0);
      return;
    }
    const measure = () => distance.set(Math.max(0, row.scrollWidth - viewport.clientWidth));
    measure();
    x.jump(raw.get());
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(row);
    return () => observer.disconnect();
  }, [travelling, distance, raw, x]);

  return (
    <section ref={sectionRef} aria-labelledby="filmstrip-title" className="overflow-x-clip py-12 md:py-16">
      <h2 id="filmstrip-title" className="sr-only">
        Selected work, in pictures
      </h2>
      <div
        ref={viewportRef}
        className={
          travelling
            ? "overflow-x-clip"
            : `no-scrollbar snap-x snap-mandatory overflow-x-auto overscroll-x-contain ${ROW_PAD} scroll-px-5 md:scroll-px-10`
        }
      >
        <motion.div
          ref={rowRef}
          style={travelling ? { x } : undefined}
          className={`flex w-max items-start gap-7 py-3 ${travelling ? ROW_PAD : ""}`}
        >
          {stills.map((still, i) => (
            <Frame
              key={still.key}
              n={FRAME_START.filmstrip + i}
              label={
                <a href={still.href} className="link-sweep text-ink">
                  {still.name}
                </a>
              }
              className="shrink-0 snap-start"
            >
              <Lens
                src={still.src}
                under={still.print}
                alt={still.alt}
                width={still.width}
                height={still.height}
                size={still.tall ? 130 : 180}
                className={`h-[clamp(15rem,34vh,22rem)] touch-pan-x border border-line-bright bg-raised ${
                  still.tall ? "aspect-[9/16] rounded-[22px]" : "aspect-video rounded-[10px]"
                }`}
                imgClassName={still.imgClassName}
              />
            </Frame>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
