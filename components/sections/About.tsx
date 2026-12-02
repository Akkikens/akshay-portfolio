import Section from "@/components/ui/Section";
import CountUp from "@/components/motion/CountUp";
import { about, sectionById } from "@/lib/content";

const aboutSection = sectionById("about");

/**
 * The first band after the bill's face: the bio at reading size with the
 * mission set on a coral block, the skills as a ruled listing beside it, and
 * the six career figures in a full-width grid where each owns one cell.
 */
export default function About() {
  return (
    <Section {...aboutSection}>
      <div className="grid gap-x-11 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div>
          <div className="max-w-[66ch] space-y-5">
            {about.paragraphs.map((paragraph, i) => (
              <p
                key={`about-p-${i}`}
                className={
                  i === 0
                    ? "text-[clamp(1.25rem,1.9vw,1.5rem)] font-medium leading-[1.4] tracking-[-0.01em]"
                    : "text-ink-dim"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="on-coral mt-9 max-w-[66ch] bg-coral p-6 text-on-coral sm:p-8">
            <h3 className="display text-[1.75rem]">Mission</h3>
            <p className="mt-3 text-[1.125rem] font-medium leading-[1.5]">{about.mission}</p>
          </div>
        </div>

        <dl className="self-start border-b border-line-bright">
          {about.skillGroups.map((group) => (
            <div key={group.label} className="rule-row grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[9.5rem_minmax(0,1fr)]">
              <dt className="text-[0.875rem] font-bold tracking-[0.03em]">{group.label}</dt>
              <dd className="m-0 text-ink-dim">{group.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>

      <dl className="mt-14 grid grid-cols-2 border-t-[3px] border-ink md:mt-20 md:grid-cols-3 xl:grid-cols-6">
        {about.metrics.map((metric) => (
          <div key={metric.label} className="flex flex-col gap-2 border-b border-line-bright py-6 pr-4">
            <dt className="order-2 text-[0.9375rem] font-semibold text-ink-dim">{metric.label}</dt>
            <dd className="display order-1 m-0 text-[clamp(3rem,5.4vw,4.75rem)]">
              <CountUp value={metric.value} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
