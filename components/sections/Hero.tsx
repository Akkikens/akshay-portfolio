import { hero, status } from "@/lib/content";
import Button from "@/components/ui/Button";
import Lens from "@/components/motion/Lens";

/** The status line above the name already says this one. */
const facts = status.filter((item) => item.key !== "STATUS");

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

/**
 * The top of the sheet: who he is and what he does on the left, the portrait
 * on the right through the lens. The left column settles in on load and the
 * portrait fades in, both in CSS so they run before hydration.
 */
export default function Hero() {
  return (
    <section id="hero" aria-label="Introduction" className="pb-16 pt-28 md:pb-20 md:pt-32">
      <div className="mx-auto grid max-w-[76rem] items-start gap-y-12 px-5 md:px-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-16">
        <div>
          <p style={delay(0)} className="intro-rise t-note flex items-center gap-2.5 text-ink-dim">
            <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-live" />
            {hero.statusLine}
          </p>

          {/* The only h1 on the page. */}
          <h1 style={delay(1)} className="intro-rise t-name mt-6">
            {hero.firstName} {hero.lastName}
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

        <figure className="mx-auto w-full max-w-[30rem] lg:max-w-none">
          <Lens
            src={hero.portrait.src}
            under={hero.portrait.print}
            alt={hero.portrait.alt}
            width={hero.portrait.width}
            height={hero.portrait.height}
            size={220}
            priority
            hint
            className="intro-fade aspect-[4/5] rounded-[10px] bg-raised"
            imgClassName="object-cover object-[50%_22%]"
          />
          <figcaption className="t-note mt-3 text-ink-faint">{hero.proof.join(" · ")}</figcaption>
        </figure>
      </div>
    </section>
  );
}
