import Section from "@/components/ui/Section";
import { sectionById, testimonials } from "@/lib/content";

/**
 * Kind words: the first quote as a pull quote at lead size under a accent
 * rule, the rest in a ruled row beneath, each signed with the author's name
 * and role. Static; the words do the work.
 */
export default function Testimonials() {
  const section = sectionById("testimonials");
  const [first, ...rest] = testimonials;

  return (
    <Section id={section.id} title={section.title}>
      {first ? (
        <figure className="entry flex flex-col gap-5 border-t-[3px] border-accent pb-10 pt-6">
          <blockquote>
            <p className="t-lead">{first.quote}</p>
          </blockquote>
          <figcaption className="t-note">
            <span className="block font-[650] text-ink">{first.author}</span>
            <span className="block text-ink-faint">{first.role}</span>
          </figcaption>
        </figure>
      ) : null}
      <div className="grid gap-x-8 xl:grid-cols-3">
        {rest.map((t) => (
          <figure key={t.author} className="rule-row flex flex-col gap-4 pb-8 pt-6">
            <blockquote className="max-w-[65ch]">
              <p>{t.quote}</p>
            </blockquote>
            <figcaption className="t-note mt-auto">
              <span className="block font-[650] text-ink">{t.author}</span>
              <span className="block text-ink-faint">{t.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
