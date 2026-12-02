import Section from "@/components/ui/Section";
import { sectionById, contributions } from "@/lib/content";

/**
 * Open-source work, one ruled entry each: the project (linked out), the
 * organisation, what was built, and the stack.
 */
export default function OpenSource() {
  const section = sectionById("opensource");

  return (
    <Section id={section.id} title={section.title}>
      <div className="border-b border-line-bright">
        {contributions.map((contribution) => (
          <article key={contribution.name} className="rule-row flex flex-col gap-3 pb-8 pt-6">
            <div>
              <h3 className="t-h3">
                <a href={contribution.url} target="_blank" rel="noopener noreferrer" className="link-sweep">
                  {contribution.name}
                </a>
              </h3>
              <p className="t-note mt-1 text-ink-faint">{contribution.org}</p>
            </div>
            <p className="max-w-[65ch]">{contribution.description}</p>
            <p className="t-note text-ink-faint">{contribution.tech.join(" / ")}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
