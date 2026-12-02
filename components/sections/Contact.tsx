import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { sectionById, contact, socials } from "@/lib/content";

/**
 * The close of the sheet, on the band: the headline takes the section
 * title's place, then the blurb, the email address at lead size and the
 * three actions. The footer continues the band below.
 */
export default function Contact() {
  const section = sectionById("contact");

  return (
    <Section id={section.id} title={contact.headline} tone="band" className="!pb-12">
      <p className="max-w-[65ch] text-band-dim">{contact.blurb}</p>

      <a
        href={`mailto:${contact.email}`}
        className="link-sweep t-lead mt-6 inline-block font-semibold [overflow-wrap:anywhere]"
      >
        {contact.email}
      </a>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button href={`mailto:${contact.email}`} variant="solid">
          Write to me
        </Button>
        {socials.map((s) => (
          <Button key={s.name} href={s.url} variant="outline" external>
            {s.name}
          </Button>
        ))}
      </div>
    </Section>
  );
}
