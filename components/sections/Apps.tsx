import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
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

function Status({ app }: { app: App }) {
  return (
    <div className="flex flex-col gap-1.5">
      <ul className="flex flex-wrap gap-2" aria-label="Status">
        {app.chips.map((chip) => (
          <li
            key={chip}
            className={`border border-current px-2 py-0.5 text-[0.875rem] font-bold ${CHIP[chip].className}`}
          >
            {CHIP[chip].label}
          </li>
        ))}
      </ul>
      <p className="text-[0.9375rem] leading-snug text-ink-faint">{app.statusLabel}</p>
    </div>
  );
}

/** The app's real screen in a plain ruled phone outline. */
function DevicePreview({ app, index }: { app: App; index: number }) {
  if (!app.screen) return null;
  const { screen } = app;
  return (
    <div
      className="lift phone-frame mx-auto w-[min(70%,14rem)]"
      style={{ "--lift": `${1.5 + (index % 2) * 2.5}rem` } as React.CSSProperties}
    >
      <div className="relative aspect-[9/16]">
        <img
          src={screen.src}
          width={screen.width}
          height={screen.height}
          loading="lazy"
          decoding="async"
          alt={screen.alt}
          className={`absolute inset-0 h-full w-full object-cover ${
            screen.focus === "bottom" ? "object-bottom" : "object-top"
          }`}
        />
      </div>
    </div>
  );
}

/** One shipped or in-progress app: a column of the band, divided from its neighbours by a rule. */
function AppColumn({ app, index }: { app: App; index: number }) {
  return (
    <article className="flex h-full flex-col gap-5 border-t border-line-bright py-8 xl:border-l xl:border-t-0 xl:px-7 xl:py-2 xl:first:border-l-0 xl:first:pl-0 xl:last:pr-0">
      <DevicePreview app={app} index={index} />
      <div className="mt-2 flex items-center gap-3.5">
        {app.icon ? (
          <img
            src={app.icon.src}
            width={52}
            height={52}
            loading="lazy"
            decoding="async"
            alt={app.icon.alt}
            className="h-13 w-13 flex-none rounded-[22%]"
          />
        ) : null}
        <div className="min-w-0">
          <h3 className="display text-[2.5rem]">{app.name}</h3>
          <p className="mt-1 font-semibold leading-snug">{app.kind}</p>
        </div>
      </div>
      <Status app={app} />
      <p className="text-ink-dim">{app.description}</p>
      <ul className="list-disc space-y-1.5 pl-5 marker:text-coral">
        {app.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="mt-auto flex flex-col gap-3 pt-2">
        <p className="text-[0.9375rem] font-semibold text-ink-faint">{app.platforms}</p>
        {app.credit ? <p className="text-[0.9375rem] leading-[1.45] text-ink-faint">{app.credit}</p> : null}
        {app.links.length ? (
          <div className="flex flex-wrap gap-3">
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
    <article className="rule-row grid gap-x-11 gap-y-4 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
      <div className="flex flex-col gap-2.5">
        <h3 className="display text-[2.5rem]">{app.name}</h3>
        <p className="font-semibold">{app.kind}</p>
        <Status app={app} />
      </div>
      <div className="flex flex-col gap-3">
        <p className="max-w-[66ch] text-ink-dim">{app.description}</p>
        <p className="text-[0.9375rem] font-semibold text-ink-faint">{app.platforms}</p>
      </div>
    </article>
  );
}

export default function Apps() {
  const products = apps.filter((app) => app.status !== "concept");
  const concepts = apps.filter((app) => app.status === "concept");

  return (
    <Section {...section}>
      <div className="grid grid-cols-1 gap-x-11 md:grid-cols-2 xl:grid-cols-4 xl:gap-x-0">
        {products.map((app, i) => (
          <AppColumn key={app.name} app={app} index={i} />
        ))}
      </div>
      {concepts.length ? (
        <div className="mt-10 border-b border-line-bright">
          {concepts.map((app) => (
            <ConceptRow key={app.name} app={app} />
          ))}
        </div>
      ) : null}
    </Section>
  );
}
