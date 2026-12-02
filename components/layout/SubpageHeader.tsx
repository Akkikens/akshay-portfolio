import { site } from "@/lib/site";
import Link from "next/link";
import Button from "@/components/ui/Button";

/**
 * Header for pages outside the one-page scroll (/work/…). It matches the
 * homepage bar (64px, name on the left, note-size links, résumé as a small
 * outline button) without the scroll-spy, since the section anchors don't
 * exist here.
 */
export default function SubpageHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-void text-ink">
      <div className="mx-auto flex h-16 max-w-[76rem] items-center justify-between gap-4 px-5 md:px-10">
        <Link href="/" className="t-h3 inline-flex min-h-[44px] items-center">
          {site.name}
        </Link>
        <nav aria-label="Primary" className="t-note flex items-center gap-5 font-[550] sm:gap-6">
          <Link href="/work/" className="hidden min-h-[44px] items-center text-ink-dim hover:text-ink sm:inline-flex">
            Case studies
          </Link>
          <Link href="/#contact" className="inline-flex min-h-[44px] items-center text-ink-dim hover:text-ink">
            Contact
          </Link>
          <Button href={site.resume} variant="outline" size="small" download>
            Résumé
          </Button>
        </nav>
      </div>
    </header>
  );
}
