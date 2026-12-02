"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { hero, sections, type SectionDef } from "@/lib/content";
import { site } from "@/lib/site";
import Button from "@/components/ui/Button";

type NavSection = SectionDef & { nav: string };

const navItems: NavSection[] = sections.filter(
  (s): s is NavSection => typeof s.nav === "string"
);

/** Menu and close marks, drawn in one square stroke. */
function MenuGlyph({ open }: { open: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      {open ? (
        <path d="M4 4 18 18M18 4 4 18" stroke="currentColor" strokeWidth="2.5" />
      ) : (
        <path d="M2 6h18M2 11h18M2 16h18" stroke="currentColor" strokeWidth="2.5" />
      )}
    </svg>
  );
}

/**
 * The 64px bar, always visible: the name, the five nav links and the résumé.
 * A hairline appears beneath it once the page has scrolled. Scroll-spied
 * against every section so the nearest earlier nav item stays marked.
 * The phone menu is a white sheet that wipes down; it is focus-trapped and
 * scroll-locked while open.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  const overlayRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 8);
  });

  // Scroll-spy across every registered section; map the currently-nearest
  // section back to the last nav item at or before it in page order.
  useEffect(() => {
    const targets = sections
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (targets.length === 0 || navItems.length === 0) return;

    const visibleTops = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleTops.set(entry.target.id, entry.boundingClientRect.top);
          } else {
            visibleTops.delete(entry.target.id);
          }
        });

        // Nothing registered in view (the hero): no item is active.
        if (visibleTops.size === 0) {
          setActiveId("");
          return;
        }

        const [currentId] = [...visibleTops.entries()].sort(
          (a, b) => Math.abs(a[1]) - Math.abs(b[1])
        )[0];
        const current = sections.find((s) => s.id === currentId);
        if (!current) return;
        if (current.standalone) {
          setActiveId("");
          return;
        }

        const eligible = navItems.filter((n) => n.index <= current.index);
        const target = eligible[eligible.length - 1] ?? navItems[0];
        setActiveId(target.id);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: [0, 0.5, 1] }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = useCallback(() => setOpen(false), []);

  // Body scroll lock + Esc-to-close + focus trap while the sheet is open.
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    // aria-modal on a div dialog isn't self-enforcing: without inert, screen
    // readers browsing by virtual cursor still reach the page behind the
    // sheet. The header stays interactive (it holds the close button).
    const inertTargets = Array.from(document.querySelectorAll<HTMLElement>("#main, footer"));
    inertTargets.forEach((el) => {
      el.inert = true;
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key === "Tab" && overlayRef.current) {
        // The close button lives in the header, above the sheet. Include it
        // in the cycle or keyboard users can never reach it.
        const focusable = [
          toggleRef.current,
          ...overlayRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
        ].filter((el): el is HTMLElement => Boolean(el));
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const toggle = toggleRef.current;
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      inertTargets.forEach((el) => {
        el.inert = false;
      });
      toggle?.focus();
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-void"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b bg-void text-ink ${
          scrolled && !open ? "border-line" : "border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[76rem] items-center justify-between gap-6 px-5 md:px-10">
          <a
            href="#top"
            // While the sheet is open this sits above the dialog, so it leaves
            // the tab order and the a11y tree.
            tabIndex={open ? -1 : undefined}
            aria-hidden={open || undefined}
            className="t-h3 inline-flex min-h-[44px] items-center"
          >
            {site.name}
          </a>

          <div className="hidden items-center gap-6 self-stretch md:flex lg:gap-8">
            <nav aria-label="Primary" className="flex items-stretch gap-5 self-stretch lg:gap-6">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`t-note inline-flex items-center border-b-2 pt-0.5 font-[550] ${
                      isActive ? "border-accent text-ink" : "border-transparent text-ink-dim hover:text-ink"
                    }`}
                  >
                    {item.nav}
                  </a>
                );
              })}
            </nav>

            <Button href={hero.ctaSecondary.href} variant="outline" size="small" download>
              {hero.ctaSecondary.label}
            </Button>
          </div>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav-overlay"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="-mr-2.5 flex h-11 w-11 items-center justify-center md:hidden"
          >
            <MenuGlyph open={open} />
          </button>
        </div>
      </header>

      {/*
        Always mounted, state-driven. An exit-animation unmount proved
        unreliable here (React 19 strict mode) and once left an invisible
        click shield over the page. A permanent element with `inert` and
        pointer-events has no such failure mode: closed means non-interactive
        and out of the a11y tree.
      */}
      <div
        id="mobile-nav-overlay"
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        inert={!open}
        style={{
          pointerEvents: open ? undefined : "none",
          clipPath: open ? "inset(0)" : "inset(0 0 100% 0)",
        }}
        className="fixed inset-0 z-40 flex flex-col bg-void text-ink transition-[clip-path] duration-300 [transition-timing-function:var(--ease-house)] md:hidden"
        onClick={closeMenu}
      >
        <div className="h-16 shrink-0" aria-hidden />
        <nav
          aria-label="Mobile"
          className="flex flex-1 flex-col justify-center px-5 pb-10"
          onClick={(e) => e.stopPropagation()}
        >
          {navItems.map((item, i) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                ref={i === 0 ? firstLinkRef : undefined}
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                onClick={closeMenu}
                className={`t-h2 flex items-baseline border-t border-line-bright py-4 last-of-type:border-b ${
                  isActive ? "underline decoration-accent decoration-2 underline-offset-[0.2em]" : ""
                }`}
              >
                {item.nav}
              </a>
            );
          })}
          <div className="mt-8">
            <Button href={hero.ctaSecondary.href} variant="solid" download>
              {hero.ctaSecondary.label}
            </Button>
          </div>
        </nav>
      </div>
    </>
  );
}
