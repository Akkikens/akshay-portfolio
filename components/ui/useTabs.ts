"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

/** A media query as live state; false on the server and before hydration. */
export function useMedia(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query]
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
}

/** How long the outgoing panel takes to fade before the next one shows. */
const LEAVE_MS = 150;

/**
 * ARIA tabs with a roving tabindex and automatic activation: arrow keys
 * (Up/Down when vertical, Left/Right when horizontal), Home and End move
 * focus and selection; click selects; hover does nothing. Selection flips
 * at once for assistive tech; the panels cross-fade (SPEC §11.4).
 * Every panel is rendered; unselected ones carry `hidden`.
 */
export function useTabs({
  count,
  id,
  orientation = "horizontal",
}: {
  count: number;
  id: string;
  orientation?: "horizontal" | "vertical";
}) {
  const [selected, setSelected] = useState(0);
  const [shown, setShown] = useState(0);
  const [leaving, setLeaving] = useState(false);
  // The first panel is simply there; only switches animate.
  const [switched, setSwitched] = useState(false);
  const tabRefs = useRef<(HTMLElement | null)[]>([]);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const select = useCallback(
    (next: number) => {
      if (next === selected) return;
      setSelected(next);
      setSwitched(true);
      window.clearTimeout(timer.current);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setShown(next);
        setLeaving(false);
        return;
      }
      setLeaving(true);
      timer.current = window.setTimeout(() => {
        setShown(next);
        setLeaving(false);
      }, LEAVE_MS);
    },
    [selected]
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    const back = orientation === "vertical" ? "ArrowUp" : "ArrowLeft";
    const forward = orientation === "vertical" ? "ArrowDown" : "ArrowRight";
    let next: number | null = null;
    if (e.key === back) next = (selected - 1 + count) % count;
    else if (e.key === forward) next = (selected + 1) % count;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = count - 1;
    else if (e.key === "Enter" || e.key === " ") {
      // Activation is automatic; keep Space from scrolling the page.
      e.preventDefault();
      return;
    }
    if (next === null) return;
    e.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  const tabId = (i: number) => `${id}-tab-${i}`;
  const panelId = (i: number) => `${id}-panel-${i}`;

  const listProps = { role: "tablist" as const, "aria-orientation": orientation };

  const tabProps = (i: number) => ({
    ref: (el: HTMLElement | null) => {
      tabRefs.current[i] = el;
    },
    id: tabId(i),
    role: "tab" as const,
    "aria-selected": i === selected,
    "aria-controls": panelId(i),
    tabIndex: i === selected ? 0 : -1,
    onClick: () => select(i),
    onKeyDown,
  });

  const panelProps = (i: number) => ({
    id: panelId(i),
    role: "tabpanel" as const,
    "aria-labelledby": tabId(i),
    tabIndex: 0,
    hidden: i !== shown,
    "data-leaving": i === shown && leaving ? "" : undefined,
    "data-entering": i === shown && switched && !leaving ? "" : undefined,
  });

  return { selected, listProps, tabProps, panelProps };
}
