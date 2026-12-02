import Section from "@/components/ui/Section";
import { about, sectionById } from "@/lib/content";

const aboutSection = sectionById("about");

/**
 * The bio at reading size, the mission as a plain run-in paragraph, the six
 * career figures in a ruled grid, and the skill groups as a definition list.
 */
export default function About() {
  return (
    <Section id={aboutSection.id} title={aboutSection.title}>
      <div className="max-w-[65ch] space-y-5">
        {about.paragraphs.map((paragraph, i) => (
          <p key={`about-p-${i}`} className={i === 0 ? "t-lead" : undefined}>
            {paragraph}
          </p>
        ))}
        <p>
          <strong className="font-bold">Mission.</strong> {about.mission}
        </p>
      </div>

      <dl className="mt-12 grid grid-cols-2 border-b border-line-bright sm:grid-cols-3">
        {about.metrics.map((metric) => (
          <div key={metric.label} className="entry flex flex-col gap-1 border-t border-line-bright py-5 pr-4">
            <dt className="t-note order-2 text-ink-faint">{metric.label}</dt>
            <dd className="t-figure order-1 m-0">{metric.value}</dd>
          </div>
        ))}
      </dl>

      <dl className="mt-12">
        {about.skillGroups.map((group) => (
          <div key={group.label} className="rule-row grid gap-x-8 gap-y-1 py-4 lg:grid-cols-[11rem_minmax(0,1fr)]">
            <dt className="sentence t-note pt-0.5 font-[650]">{group.label}</dt>
            <dd className="m-0 text-ink-dim">{group.skills.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
