import Section from "@/components/ui/Section";
import { sectionById, certifications } from "@/lib/content";

/**
 * Credentials as a two-column ruled list: the certificate (linked to its PDF
 * when there is one), the issuer and year, and a separate Verify link when a
 * public verification page exists. Entries with neither are plain text.
 */
export default function Certifications() {
  const section = sectionById("certifications");

  return (
    <Section id={section.id} title={section.title}>
      <ul className="grid gap-x-10 xl:grid-cols-2">
        {certifications.map((cert) => (
          <li
            key={cert.name}
            className="rule-row grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1 py-4"
          >
            <h3 className="t-body font-semibold">
              {cert.pdf ? (
                <a
                  href={cert.pdf}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Open ${cert.name} certificate PDF`}
                  className="link-sweep"
                >
                  {cert.name}
                </a>
              ) : (
                cert.name
              )}
            </h3>

            {cert.verify ? (
              <a
                href={cert.verify}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${cert.name} credential`}
                className="row-span-2 inline-flex min-h-[44px] items-center self-center font-semibold"
              >
                <span className="link-sweep">Verify</span>
              </a>
            ) : null}

            <p className="t-note col-start-1 text-ink-faint">
              {cert.issuer}
              {cert.date ? ` · ${cert.date}` : ""}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
