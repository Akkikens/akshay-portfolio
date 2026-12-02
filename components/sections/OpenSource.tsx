import Section from "@/components/ui/Section";
import { sectionById, contributions } from "@/lib/content";

/**
 * The open-source ledger: one ruled row per contribution, with its place in
 * the list, the organisation and project (linked out), what was built, and
 * the stack. A row inverts to coral on hover or focus.
 */
export default function OpenSource() {
  const section = sectionById("opensource");

  return (
    <Section {...section}>
      <div className="border-b border-line-bright">
        {contributions.map((contribution, i) => (
          <article
            key={contribution.name}
            className="rule-row rule-row--hover -mx-3 grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 gap-y-3 px-3 py-7 md:grid-cols-[4rem_minmax(0,1.1fr)_minmax(0,1.6fr)] md:gap-x-9"
          >
            <p aria-hidden="true" className="display text-[2.25rem] text-coral">
              {String(i + 1).padStart(2, "0")}
            </p>

            <div className="min-w-0">
              <h3 className="text-[1.5rem] font-bold leading-[1.15] tracking-[-0.015em]">
                <a href={contribution.url} target="_blank" rel="noopener noreferrer" className="link-sweep">
                  {contribution.name}
                </a>
              </h3>
              <p className="mt-2 text-[0.9375rem] font-semibold text-ink-faint">{contribution.org}</p>
            </div>

            <div className="col-span-2 flex flex-col gap-3 md:col-span-1">
              <p className="max-w-[66ch] text-ink-dim">{contribution.description}</p>
              <p className="text-[0.9375rem] font-semibold text-ink-faint">{contribution.tech.join(" / ")}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
