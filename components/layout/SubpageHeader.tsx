import { site } from "@/lib/site";
import Link from "next/link";

/**
 * Header for pages outside the one-page scroll (/work/…). The homepage Nav
 * scroll-spies section anchors, which don't exist here, so this is a plain
 * ruled bar: name home, all work, contact and the résumé.
 */
export default function SubpageHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink bg-void text-ink">
      <div className="mx-auto flex h-14 max-w-[88rem] items-center justify-between gap-4 px-5 md:px-11">
        <Link href="/" className="display text-[1.5rem] leading-none">
          {site.name}
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-5 text-[0.9375rem] font-semibold sm:gap-7">
          <Link href="/work/" className="hidden text-ink-dim hover:text-ink sm:inline">
            Case studies
          </Link>
          <Link href="/#contact" className="text-ink-dim hover:text-ink">
            Contact
          </Link>
          <a href={site.resume} download className="link-sweep font-bold">
            Résumé
          </a>
        </nav>
      </div>
    </header>
  );
}
