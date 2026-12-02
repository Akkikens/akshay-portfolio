import Section from "@/components/ui/Section";
import { sectionById, testimonials } from "@/lib/content";

/**
 * Kind words: four quotes in two ruled columns at reading size, each signed
 * with the author's name and role. Static; the words do the work.
 */
export default function Testimonials() {
  const section = sectionById("testimonials");

  return (
    <Section id={section.id} title={section.title}>
      <div className="grid gap-x-10 xl:grid-cols-2">
        {testimonials.map((t) => (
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
