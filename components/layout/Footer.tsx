import { footer, socials } from "@/lib/content";
import { site } from "@/lib/site";
import Link from "next/link";

/**
 * The foot of the bill: an ink band with the imprint line. Copyright, the
 * repo credit and the social links on one row; case studies, privacy and
 * `/llms.txt` beneath. Plain structural routes, not content copy.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-band border-t border-band-line bg-band text-band-ink">
      <div className="mx-auto max-w-[88rem] px-5 py-9 md:px-11">
        <div className="flex flex-col gap-5 text-[0.9375rem] font-semibold md:flex-row md:items-baseline md:justify-between">
          <p>
            © {year} {site.name}
          </p>

          <a href={footer.repo} target="_blank" rel="noopener noreferrer" className="link-sweep">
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

        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-band-line pt-5 text-[0.875rem] font-medium text-band-dim">
          <Link href="/work/" className="hover:text-band-ink">
            Case studies
          </Link>
          <Link href="/privacy-policy/" className="hover:text-band-ink">
            Privacy Policy
          </Link>
          <a href="/llms.txt" className="hover:text-band-ink">
            humans: /llms.txt
          </a>
        </div>
      </div>

      {/* The finale: the name at the full width of the page, rising as the page ends. */}
      <div aria-hidden="true" className="overflow-hidden px-5 pb-5 pt-6 md:px-11 md:pb-8">
        <p className="display finale text-coral">{site.name}</p>
      </div>
    </footer>
  );
}
