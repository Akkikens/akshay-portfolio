import { about, hero, status } from "@/lib/content";
import AgentScene from "@/components/motion/AgentScene";
import Button from "@/components/ui/Button";
import Lens from "@/components/motion/Lens";
import Frame, { FrameCaption } from "@/components/ui/Frame";
import { FRAME_START } from "@/lib/frames";

/** The status line above the name already says this one. */
const facts = status.filter((item) => item.key !== "STATUS");

/** The agent skills that orbit him under the lens. */
const sceneLabels = about.skillGroups[0].skills.slice(0, 4);

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** A loose two-pass pen stroke under the name, drawn once on load (SPEC §11.2). */
function Scribble() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 600 40"
      fill="none"
      className="scribble mt-2 block h-auto w-full overflow-visible text-accent"
    >
      <path
        pathLength={1}
        d="M6 21C96 11 214 8 332 12S522 20 594 11M38 33C150 23 296 20 420 24S538 30 578 25"
        stroke="currentColor"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * The top of the sheet, filling the first screen on lg+ over a faint dot
 * grid: who he is and what he does on the left; on the right a stack of two
 * prints, the print twin behind and the photograph in front under the lens.
 * The left column settles in on load and the stack fades in, both in CSS so
 * they run before hydration.
 */
export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative isolate pb-16 pt-28 md:pb-20 md:pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-16 lg:pt-24"
    >
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 -z-10" />
      <div className="mx-auto grid w-full max-w-[76rem] items-center gap-y-14 px-5 md:px-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-x-16">
        <div>
          <p style={delay(0)} className="intro-rise t-note flex items-center gap-2.5 text-ink-dim">
            <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-live" />
            {hero.statusLine}
          </p>

          {/* The only h1 on the page. */}
          <h1 style={delay(1)} className="intro-rise t-name-hero mt-6 inline-block max-[30rem]:w-min lg:w-min">
            {hero.firstName} {hero.lastName}
            <Scribble />
          </h1>

          <p style={delay(2)} className="intro-rise t-lead mt-6 max-w-[40ch]">
            {hero.role}
          </p>
          <p style={delay(3)} className="intro-rise mt-4 max-w-[52ch] text-ink-dim">
            {hero.tagline}
          </p>

          <div style={delay(4)} className="intro-rise mt-8 flex flex-wrap items-center gap-3">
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

          <dl
            style={delay(5)}
            aria-label="Current status"
            className="intro-rise t-note mt-10 grid grid-cols-1 gap-x-8 gap-y-3 border-t border-line-bright pt-5 sm:grid-cols-2"
          >
            {facts.map((item) => (
              <div key={item.key} className="flex flex-col">
                <dt className="sentence text-ink-faint">{item.key}</dt>
                <dd className="m-0 text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="intro-fade mx-auto w-full max-w-[30rem] lg:max-w-none">
          <div className="print-stack relative mx-auto w-[min(100%,calc(76svh*0.8))]">
            {/* The print twin as its own print, lying behind. */}
            <div aria-hidden className="print-back absolute inset-0 border border-line-bright bg-void p-2">
              <img
                src={hero.portrait.print}
                alt=""
                width={hero.portrait.width}
                height={hero.portrait.height}
                decoding="async"
                className="h-full w-full object-cover object-[50%_22%]"
              />
            </div>
            <div className="print-front relative border border-line-bright bg-void p-2">
              <Frame still>
                <Lens
                  src={hero.portrait.src}
                  under={hero.portrait.print}
                  alt={hero.portrait.alt}
                  width={hero.portrait.width}
                  height={hero.portrait.height}
                  size={260}
                  priority
                  hint
                  scene={<AgentScene labels={sceneLabels} companion={hero.proof[2]} />}
                  className="aspect-[4/5] bg-raised"
                  imgClassName="object-cover object-[50%_22%]"
                />
              </Frame>
            </div>
          </div>
          <p className="mx-auto mt-8 w-[min(100%,calc(76svh*0.8))]">
            <FrameCaption n={FRAME_START.hero} label={hero.proof.join(" · ")} />
          </p>
        </div>
      </div>
    </section>
  );
}
