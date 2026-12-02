"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import { hero, sections, status } from "@/lib/content";
import Button from "@/components/ui/Button";

const location = status.find((item) => item.key === "LOCATION")?.value;

/** The hero pins only where it fits the screen whole; `.hero-pin` in globals.css uses the same query. */
const PIN_QUERY = "(min-width: 1024px) and (min-height: 860px)";

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

/**
 * The bill's face. A coral field carries the name at poster scale, the role
 * and the two actions; the portrait stands full height beside it; and the
 * eight sections run along the foot as a numbered running order, which is
 * also the page's navigation.
 *
 * On load it builds itself in order (CSS, see globals.css). On screens tall
 * enough to hold it whole it then pins, and the rest of the page slides up
 * over it while it eases back, darkens and the portrait drifts: one move,
 * tied to the scroll. Everything is in the server HTML.
 */
export default function Hero() {
  const reduced = useReducedMotion();
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(PIN_QUERY);
    const sync = () => setPinned(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 900], [1, 0.93]);
  const shade = useTransform(scrollY, [0, 900], [0, 0.55]);
  const portraitY = useTransform(scrollY, [0, 900], ["0%", "7%"]);
  const nameX = useTransform(scrollY, [0, 900], ["0%", "-3.5%"]);
  const live = pinned && !reduced;

  return (
    <section id="hero" aria-label="Introduction" className="hero-pin bg-band">
      <motion.div
        style={live ? { scale } : undefined}
        className="origin-top lg:grid lg:min-h-[100svh] lg:grid-rows-[minmax(0,1fr)_auto]"
      >
        <div className="grid lg:grid-cols-[3fr_2fr]">
          <div className="hero-field on-coral flex flex-col overflow-hidden bg-coral px-5 pb-8 pt-5 text-on-coral md:px-11 md:pb-10 md:pt-8">
            <div className="flex items-baseline justify-between gap-6 pr-12 text-[0.9375rem] font-semibold md:pr-0">
              <p>{hero.statusLine}</p>
              {location ? <p className="hidden whitespace-nowrap sm:block">{location}</p> : null}
            </div>

            {/* The only h1 on the page. */}
            <motion.h1
              style={live ? { x: nameX } : undefined}
              className="display mt-9 text-[min(21.5vw,11rem)] lg:mt-[3svh] lg:text-[min(13.4vw,19.5svh)]"
            >
              <span className="wipe-up block">{hero.firstName}</span>{" "}
              <span className="wipe-up wipe-up--late block">{hero.lastName}</span>
            </motion.h1>

            <div className="mt-auto pt-9">
              <p
                style={delay(0)}
                className="hero-rise max-w-[34ch] text-[clamp(1.375rem,2.3vw,2rem)] font-semibold leading-[1.14] tracking-[-0.015em]"
              >
                {hero.role}
              </p>
              <p style={delay(1)} className="hero-rise mt-4 max-w-[58ch] text-[1.0625rem] leading-[1.5]">
                {hero.tagline}
              </p>
              <div style={delay(2)} className="hero-rise mt-7 flex flex-wrap items-center gap-3">
                <Button href={hero.ctaPrimary.href} variant="solid">
                  {hero.ctaPrimary.label}
                </Button>
                <Button
                  href={hero.ctaSecondary.href}
                  variant="outline"
                  download
                  ariaLabel={`Download résumé (${hero.ctaSecondary.label})`}
                >
                  {hero.ctaSecondary.label}
                </Button>
              </div>
            </div>
          </div>

          <div className="hero-portrait relative aspect-[5/4] overflow-hidden bg-raised sm:aspect-[16/10] lg:aspect-auto">
            <motion.div style={live ? { y: portraitY } : undefined} className="absolute inset-x-0 -top-[8%] bottom-0">
              <img
                src={hero.portrait.src}
                width={hero.portrait.width}
                height={hero.portrait.height}
                alt={hero.portrait.alt}
                fetchPriority="high"
                decoding="async"
                className="hero-portrait__img h-full w-full object-cover object-[50%_22%]"
              />
            </motion.div>
            <ul
              aria-label="Agent work at a glance"
              className="absolute bottom-0 right-0 flex flex-col items-end gap-px"
            >
              {hero.proof.map((item, i) => (
                <li
                  key={item}
                  style={delay(i + 3)}
                  className="hero-rise bg-on-coral px-3.5 py-2 text-[0.9375rem] font-semibold text-band-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <nav aria-label="Running order" className="hero-bill on-band bg-band px-5 pb-7 pt-5 text-band-ink md:px-11">
          <ol className="grid gap-x-9 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-4 lg:grid-cols-4 lg:grid-rows-2">
            {sections.map((section, i) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="bill-row" style={delay(i)}>
                  <span className="bill-row__n">{String(section.index).padStart(2, "0")}</span>
                  <span>{section.label}</span>
                  {section.annotation ? (
                    <span className="bill-row__d tracking-[0.02em]">{section.annotation}</span>
                  ) : null}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </motion.div>

      {/* Darkens the pinned bill as the page covers it. */}
      {live ? (
        <motion.div aria-hidden style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-band" />
      ) : null}
    </section>
  );
}
