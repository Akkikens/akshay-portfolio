import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import Lens from "@/components/motion/Lens";
import { sectionById, apps, type App, type AppChip } from "@/lib/content";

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

/** One product: its phone screen through the lens beside the write-up. */
function AppEntry({ app }: { app: App }) {
  return (
    <article className="rule-row flex flex-col gap-6 pb-10 pt-6 sm:flex-row">
      {app.screen ? (
        <Lens
          src={app.screen.src}
          under={app.screen.print}
          alt={app.screen.alt}
          width={app.screen.width}
          height={app.screen.height}
          size={150}
          className="aspect-[9/16] w-[11rem] shrink-0 self-start rounded-[22px] border border-line-bright bg-raised"
          imgClassName={`object-cover ${app.screen.focus === "bottom" ? "object-bottom" : "object-top"}`}
        />
      ) : null}

      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex items-center gap-3">
          {app.icon ? (
            <img
              src={app.icon.src}
              width={40}
              height={40}
              loading="lazy"
              decoding="async"
              alt={app.icon.alt}
              className="h-10 w-10 flex-none rounded-[22%]"
            />
          ) : null}
          <h3 className="t-h3">{app.name}</h3>
        </div>
        <p className="t-note text-ink-faint">{app.kind}</p>
        <Status app={app} />
        <p>{app.description}</p>
        <ul className="list-disc space-y-1 pl-5 marker:text-coral">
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
    </article>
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

export default function Apps() {
  const products = apps.filter((app) => app.status !== "concept");
  const concepts = apps.filter((app) => app.status === "concept");

  return (
    <Section id={section.id} title={section.title}>
      {/* One product per row: inside the section's body column a 2 × 2 grid
          leaves the text beside an 11rem screen about 200px wide. */}
      <div className="grid gap-x-10">
        {products.map((app) => (
          <AppEntry key={app.name} app={app} />
        ))}
      </div>
      {concepts.length ? (
        <div className="mt-6 border-b border-line-bright">
          {concepts.map((app) => (
            <ConceptRow key={app.name} app={app} />
          ))}
        </div>
      ) : null}
    </Section>
  );
}
