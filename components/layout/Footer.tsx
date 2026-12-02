import { footer, socials } from "@/lib/content";
import { site } from "@/lib/site";
import Link from "next/link";

/**
 * The foot of the sheet, continuing the band: copyright, the repo credit and
 * the profile links on one row; case studies, privacy and `/llms.txt`
 * beneath. Plain structural routes, not content copy.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-band bg-band text-band-ink">
      <div className="mx-auto max-w-[76rem] px-5 pb-10 pt-8 md:px-10">
        <div className="t-note flex flex-col gap-4 border-t border-band-line pt-6 md:flex-row md:items-baseline md:justify-between">
          <p>
            © {year} {site.name}
          </p>

          <a href={footer.repo} target="_blank" rel="noopener noreferrer" className="link-sweep self-start md:self-auto">
            {footer.sourceLabel}
          </a>

          <ul className="flex items-baseline gap-6">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-sweep">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="t-note mt-5 flex flex-wrap items-center gap-x-7 gap-y-2 text-band-dim">
          <Link href="/work/" className="inline-flex min-h-[44px] items-center hover:text-band-ink">
            Case studies
          </Link>
          <Link href="/privacy-policy/" className="inline-flex min-h-[44px] items-center hover:text-band-ink">
            Privacy Policy
          </Link>
          <a href="/llms.txt" className="inline-flex min-h-[44px] items-center hover:text-band-ink">
            humans: /llms.txt
          </a>
        </div>
      </div>
    </footer>
  );
}
