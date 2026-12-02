"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import Lens from "@/components/motion/Lens";
import Frame from "@/components/ui/Frame";
import { useMedia, useTabs } from "@/components/ui/useTabs";
import { sectionById, apps, type App, type AppChip } from "@/lib/content";
import { FRAME_START } from "@/lib/frames";

const section = sectionById("apps");

/* Status reads in words first; colour only reinforces it. */
const CHIP: Record<AppChip, { label: string; className: string }> = {
  published: { label: "On the App Store", className: "text-live" },
  beta: { label: "Beta", className: "text-signal" },
  "in-review": { label: "In review", className: "text-ochre" },
  "in-development": { label: "In development", className: "text-blue" },
  concept: { label: "Concept", className: "text-ink-dim" },
};

/** The status words in their colour, plain text, then the literal detail. */
function Status({ app }: { app: App }) {
  return (
    <div className="t-note flex flex-col gap-0.5">
      <ul className="flex flex-wrap gap-x-3" aria-label="Status">
        {app.chips.map((chip) => (
          <li key={chip} className={`font-[650] ${CHIP[chip].className}`}>
            {CHIP[chip].label}
          </li>
        ))}
      </ul>
      <p className="text-ink-faint">{app.statusLabel}</p>
    </div>
  );
}

/** One product's panel: the write-up for the selected screen, two columns on lg+. */
function AppPanel({ app }: { app: App }) {
  return (
    <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-4">
          {app.icon ? (
            <img
              src={app.icon.src}
              width={48}
              height={48}
              loading="lazy"
              decoding="async"
              alt={app.icon.alt}
              className="h-12 w-12 flex-none rounded-[22%]"
            />
          ) : null}
          <h3 className="t-h2">{app.name}</h3>
        </div>
        <p className="t-note text-ink-faint">{app.kind}</p>
        <Status app={app} />
      </div>

      <div className="flex min-w-0 flex-col gap-4">
        <p className="max-w-[65ch]">{app.description}</p>
        <ul className="max-w-[65ch] list-disc space-y-1 pl-5 marker:text-accent">
          {app.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="t-note text-ink-faint">{app.platforms}</p>
        {app.credit ? <p className="t-note text-ink-faint">{app.credit}</p> : null}
        {app.links.length ? (
          <div className="mt-1 flex flex-wrap gap-3">
            {app.links.map((link, i) => (
              <Button key={link.href} href={link.href} external variant={i === 0 ? "solid" : "outline"}>
                {link.label}
              </Button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

const SPRING = {
  type: "spring" as const,
  stiffness: 260,
  damping: 30,
  mass: 0.8,
};

/**
 * The four product screens as a tablist, bottom-aligned on the band: the
 * selected one wide under a accent outline, the rest narrower and dimmed.
 * Below md, an equal-width snap scroller where a tap selects.
 */
function AppBrowser({ products }: { products: App[] }) {
  const md = useMedia("(min-width: 48rem)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const spring = reduced ? { duration: 0 } : SPRING;
  const { selected, listProps, tabProps, panelProps } = useTabs({
    count: products.length,
    id: "apps-browser",
  });

  return (
    <>
      <div
        {...listProps}
        aria-label={section.label}
        className="no-scrollbar -mx-2 flex snap-x snap-mandatory items-end gap-4 overflow-x-auto p-2 md:snap-none lg:overflow-visible"
      >
        {products.map((app, i) => {
          const isSelected = i === selected;
          return (
            <motion.div
              key={app.name}
              {...tabProps(i)}
              aria-label={app.name}
              initial={false}
              animate={{ width: md && isSelected ? "15rem" : "11rem" }}
              transition={spring}
              className="shrink-0 snap-start rounded-[22px] outline-offset-[10px]"
            >
              <Frame n={FRAME_START.apps + i} label={app.name}>
                {app.screen ? (
                  // Only the screen dims; the caption stays at full contrast on the band.
                  <motion.div initial={false} animate={{ opacity: isSelected ? 1 : 0.7 }} transition={spring}>
                    <Lens
                      src={app.screen.src}
                      under={app.screen.print}
                      alt={app.screen.alt}
                      width={app.screen.width}
                      height={app.screen.height}
                      size={150}
                      className={`aspect-[9/16] w-full touch-pan-x rounded-[22px] border border-line-bright bg-raised ${
                        isSelected ? "outline-2 outline-offset-[6px] outline-accent" : ""
                      }`}
                      imgClassName={`object-cover ${app.screen.focus === "bottom" ? "object-bottom" : "object-top"}`}
                    />
                  </motion.div>
                ) : null}
              </Frame>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-12">
        {products.map((app, i) => (
          <div key={app.name} {...panelProps(i)} className="tab-panel outline-offset-8">
            <AppPanel app={app} />
          </div>
        ))}
      </div>
    </>
  );
}

/** An idea still being validated: one quiet ruled row, no screenshot to oversell it. */
function ConceptRow({ app }: { app: App }) {
  return (
    <article className="rule-row grid gap-x-10 gap-y-3 pb-8 pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
      <div className="flex flex-col gap-2">
        <h3 className="t-h3">{app.name}</h3>
        <p className="t-note text-ink-faint">{app.kind}</p>
        <Status app={app} />
      </div>
      <div className="flex flex-col gap-3">
        <p className="max-w-[65ch]">{app.description}</p>
        <p className="t-note text-ink-faint">{app.platforms}</p>
      </div>
    </article>
  );
}

/**
 * Apps on the night band (SPEC §11.6): the product screens as a row of
 * tabs, the selected product's write-up beneath, the concept as one ruled
 * row below. The title sits above the row, which is too wide for the body
 * column beside it.
 */
export default function Apps() {
  const products = apps.filter((app) => app.status !== "concept" && app.screen);
  const concepts = apps.filter((app) => app.status === "concept");

  return (
    <Section id={section.id} title={section.title} tone="band" stacked>
      <AppBrowser products={products} />
      {concepts.length ? (
        <div className="mt-16 border-b border-line-bright">
          {concepts.map((app) => (
            <ConceptRow key={app.name} app={app} />
          ))}
        </div>
      ) : null}
    </Section>
  );
}
