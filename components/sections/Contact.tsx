import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { sectionById, contact, socials } from "@/lib/content";

/**
 * The close of the bill, on the ink band: the headline takes the section
 * title's place, then the blurb, the email address at reading-poster size
 * (the whole line is the mailto link) and the profile links.
 */
export default function Contact() {
  const section = sectionById("contact");

  return (
    <Section {...section} title={contact.headline} tone="band" className="!pb-20">
      <div className="grid gap-x-11 gap-y-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <p className="max-w-[52ch] text-[1.125rem] leading-[1.55] text-band-dim">{contact.blurb}</p>

        <div className="flex flex-col gap-8">
          <a
            href={`mailto:${contact.email}`}
            className="link-sweep text-[clamp(1.375rem,3.4vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] [overflow-wrap:anywhere]"
          >
            {contact.email}
          </a>

          <div className="flex flex-wrap gap-3">
            <Button href={`mailto:${contact.email}`} variant="solid">
              Write to me
            </Button>
            {socials.map((s) => (
              <Button key={s.name} href={s.url} variant="outline" external>
                {s.name}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
