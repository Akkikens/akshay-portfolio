"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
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
 * The slim bar that takes over once the bill's own running order has scrolled
 * away. At the top of the page the hero is the navigation, so on desktop the
 * bar is absent and on phones only the menu button shows. Scroll-spied
 * against every section so the nearest earlier nav item stays marked.
 * The phone menu is a coral sheet that wipes down; it is focus-trapped and
 * scroll-locked while open.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  const overlayRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const { scrollY, scrollYProgress } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > window.innerHeight * 0.6);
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

  const barShown = scrolled && !open;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-void"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 ${
          barShown ? "border-b border-ink bg-void text-ink" : "text-on-coral md:invisible"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-[88rem] items-center justify-between gap-6 px-5 md:px-11">
          <a
            href="#top"
            // Hidden with the bar; while the sheet is open it would sit above
            // the dialog, so it leaves the tab order and a11y tree too.
            tabIndex={barShown ? undefined : -1}
            aria-hidden={!barShown || undefined}
            className={`display text-[1.5rem] leading-none ${barShown ? "" : "invisible"}`}
          >
            {site.name}
          </a>

          <nav aria-label="Primary" className={`hidden items-stretch gap-7 self-stretch md:flex ${barShown ? "" : "invisible"}`}>
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`inline-flex items-center border-b-[3px] pt-[3px] text-[0.9375rem] font-semibold ${
                    isActive ? "border-coral text-ink" : "border-transparent text-ink-dim hover:border-ink hover:text-ink"
                  }`}
                >
                  {item.nav}
                </a>
              );
            })}
          </nav>

          <div className={`hidden md:block ${barShown ? "" : "invisible"}`}>
            <a
              href={hero.ctaSecondary.href}
              download
              className="link-sweep text-[0.9375rem] font-bold"
            >
              {hero.ctaSecondary.label}
            </a>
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
        {/* How far down the bill you are, drawn along the bar's lower edge. */}
        {barShown ? (
          <motion.div
            aria-hidden
            style={{ scaleX: scrollYProgress }}
            className="absolute inset-x-0 -bottom-px h-[3px] origin-left bg-coral"
          />
        ) : null}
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
        className="on-coral fixed inset-0 z-40 flex flex-col bg-coral text-on-coral transition-[clip-path] duration-300 [transition-timing-function:var(--ease-house)] md:hidden"
        onClick={closeMenu}
      >
        <div className="h-14 shrink-0" aria-hidden />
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
                className="display flex items-baseline gap-4 border-t border-on-coral py-3 text-[clamp(2.75rem,15vw,4.5rem)] last-of-type:border-b"
              >
                <span aria-hidden className="w-[1.3em] text-band-ink">
                  {String(item.index).padStart(2, "0")}
                </span>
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
