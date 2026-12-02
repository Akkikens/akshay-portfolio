import { hero, sections, status } from "@/lib/content";
import Button from "@/components/ui/Button";

const location = status.find((item) => item.key === "LOCATION")?.value;

/**
 * The bill's face. A coral field carries the name at poster scale, the role
 * and the two actions; the portrait stands full height beside it; and the
 * eight sections run along the foot as a numbered running order, which is
 * also the page's navigation. Everything is server-rendered.
 */
export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="lg:grid lg:min-h-[100svh] lg:grid-rows-[minmax(0,1fr)_auto]"
    >
      <div className="grid lg:grid-cols-[3fr_2fr]">
        <div className="on-coral flex flex-col bg-coral px-5 pb-8 pt-5 text-on-coral md:px-11 md:pb-10 md:pt-8">
          <div className="flex items-baseline justify-between gap-6 pr-12 text-[0.9375rem] font-semibold md:pr-0">
            <p>{hero.statusLine}</p>
            {location ? <p className="hidden whitespace-nowrap sm:block">{location}</p> : null}
          </div>

          {/* The only h1 on the page. */}
          <h1 className="display mt-9 text-[min(21.5vw,11rem)] lg:mt-[3svh] lg:text-[min(13.4vw,19.5svh)]">
            <span className="wipe-up block">{hero.firstName}</span>{" "}
            <span className="wipe-up wipe-up--late block">{hero.lastName}</span>
          </h1>

          <div className="mt-auto pt-9">
            <p className="max-w-[34ch] text-[clamp(1.375rem,2.3vw,2rem)] font-semibold leading-[1.14] tracking-[-0.015em]">
              {hero.role}
            </p>
            <p className="mt-4 max-w-[58ch] text-[1.0625rem] leading-[1.5]">{hero.tagline}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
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

        <div className="relative aspect-[5/4] overflow-hidden bg-raised sm:aspect-[16/10] lg:aspect-auto">
          <img
            src={hero.portrait.src}
            width={hero.portrait.width}
            height={hero.portrait.height}
            alt={hero.portrait.alt}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-[50%_16%]"
          />
          <ul
            aria-label="Agent work at a glance"
            className="absolute bottom-0 right-0 flex flex-col items-end gap-px"
          >
            {hero.proof.map((item) => (
              <li key={item} className="bg-on-coral px-3.5 py-2 text-[0.9375rem] font-semibold text-band-ink">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <nav aria-label="Running order" className="on-band bg-band px-5 pb-7 pt-5 text-band-ink md:px-11">
        <ol className="grid gap-x-9 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-4 lg:grid-cols-4 lg:grid-rows-2">
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="bill-row">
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
    </section>
  );
}
