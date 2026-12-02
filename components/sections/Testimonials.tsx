import Section from "@/components/ui/Section";
import { sectionById, testimonials } from "@/lib/content";

/**
 * Kind words, set on the coral field: four quotes in two ruled columns, each
 * signed with the author's name and role. Static; the words do the work.
 */
export default function Testimonials() {
  const section = sectionById("testimonials");

  return (
    <Section {...section} tone="coral">
      <div className="grid gap-x-11 md:grid-cols-2">
        {testimonials.map((t) => (
          <figure key={t.author} className="scrub-in flex flex-col gap-5 border-t border-on-coral py-7">
            <blockquote className="max-w-[60ch] text-[1.1875rem] font-medium leading-[1.5]">
              <p>{t.quote}</p>
            </blockquote>
            <figcaption className="mt-auto text-[0.9375rem]">
              <span className="block font-bold">{t.author}</span>
              <span className="block font-medium">{t.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
