"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface ArticleTocItem {
  id: string;
  label: string;
  /** 0 = section (H2), 1 = sub-section (H3). */
  level?: 0 | 1;
}

/** Distance from the viewport top at which a heading counts as "reached". */
const ACTIVE_OFFSET = 100;

/**
 * Scroll-spy: the active item is the last one (in document order) whose
 * element has scrolled past ACTIVE_OFFSET. At the very bottom of the page the
 * last item wins, since short final sections can never reach the top.
 *
 * `scrollTo` jumps to an item and pins it as active until that scroll
 * finishes, so a click always highlights exactly what was clicked.
 */
function useScrollSpy(ids: string[]) {
  const [activeId, setActiveId] = useState(ids[0] ?? "");
  const pinnedRef = useRef<string | null>(null);
  const releaseTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    // Runs directly on every scroll: it only reads a handful of rects, and
    // not waiting for an animation frame keeps it correct in throttled tabs.
    const compute = () => {
      if (pinnedRef.current) return;

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActiveId(ids[ids.length - 1] ?? "");
        return;
      }

      let current = ids[0] ?? "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= ACTIVE_OFFSET) current = id;
      }
      setActiveId(current);
    };

    compute();
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", compute);
    return () => {
      window.removeEventListener("scroll", compute);
      window.removeEventListener("resize", compute);
    };
  }, [ids]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    pinnedRef.current = id;
    setActiveId(id);

    const release = () => {
      pinnedRef.current = null;
      window.clearTimeout(releaseTimer.current);
      window.removeEventListener("scrollend", release);
    };
    window.clearTimeout(releaseTimer.current);
    window.addEventListener("scrollend", release, { once: true });
    // Fallback for browsers without `scrollend`, or when no scroll happens.
    releaseTimer.current = window.setTimeout(release, 1200);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  };

  return [activeId, scrollTo] as const;
}

function TocList({
  items,
  activeId,
  onSelect,
}: {
  items: ArticleTocItem[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <ul className="border-l-2 border-line">
      {items.map((item, index) => {
        const isActive = item.id === activeId;
        const isSub = item.level === 1;
        return (
          <li key={item.id} className={cn(!isSub && index > 0 && "mt-3")}>
            <a
              href={`#${item.id}`}
              onClick={(event) => {
                event.preventDefault();
                onSelect(item.id);
              }}
              aria-current={isActive ? "location" : undefined}
              className={cn(
                "-ml-[2px] block border-l-[3px] py-2.5 leading-[1.4] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--article-accent)]",
                isSub
                  ? "pl-9 text-[16px] font-medium"
                  : "pl-5 text-[17px] font-bold",
                isActive
                  ? "border-[var(--article-accent)] text-[var(--article-accent)]"
                  : cn(
                      "border-transparent hover:text-[var(--article-accent)]",
                      isSub ? "text-ink-muted" : "text-ink",
                    ),
              )}
            >
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * "On this page" navigation. Sticky list on desktop; a collapsible
 * disclosure at the top of the article on smaller screens.
 */
export function ArticleToc({
  items,
  label = "On this page",
}: {
  items: ArticleTocItem[];
  label?: string;
}) {
  const [ids] = useState(() => items.map((item) => item.id));
  const [activeId, scrollTo] = useScrollSpy(ids);
  const detailsRef = useRef<HTMLDetailsElement>(null);

  // Collapse the mobile list first so the layout above the article settles
  // before we measure and scroll; otherwise the target lands off position.
  const selectAndClose = (id: string) => {
    if (detailsRef.current) detailsRef.current.open = false;
    requestAnimationFrame(() => scrollTo(id));
  };

  return (
    <>
      <details ref={detailsRef} className="group rounded-lg border border-line lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-[16px] font-bold text-ink [&::-webkit-details-marker]:hidden">
          {label}
          <ChevronDown
            aria-hidden="true"
            className="size-4 text-ink-muted transition-transform group-open:rotate-180"
          />
        </summary>
        <nav aria-label={label} className="border-t border-line px-4 py-4">
          <TocList items={items} activeId={activeId} onSelect={selectAndClose} />
        </nav>
      </details>

      <nav aria-label={label} className="hidden max-h-[calc(100dvh-5rem)] overflow-y-auto pr-2 lg:sticky lg:top-10 lg:block">
        <p className="mb-5 text-[14px] font-bold uppercase tracking-[0.12em] text-ink">
          {label}
        </p>
        <TocList items={items} activeId={activeId} onSelect={scrollTo} />
      </nav>
    </>
  );
}
