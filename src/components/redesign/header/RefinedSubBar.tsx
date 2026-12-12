"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

export interface SubBarLink {
  label: string;
  href: string;
}

// Full class names so Tailwind can see them.
const TONES = {
  private: {
    bar: "bg-[#550921]",
    current: "bg-white text-[#550921]",
    idle: "hover:text-[#550921]",
    currentArrow: "bg-[#771D39] text-white",
    idleArrow: "group-hover:bg-[#771D39]",
  },
  nhs: {
    bar: "bg-[#004B93]",
    current: "bg-white text-[#004B93]",
    idle: "hover:text-[#004B93]",
    currentArrow: "bg-[#005EB8] text-white",
    idleArrow: "group-hover:bg-[#005EB8]",
  },
} as const;

const normalise = (path: string) => path.replace(/\/+$/, "") || "/";

type Layout =
  | { mode: "stack" }
  | { mode: "row" }
  | { mode: "grid"; cols: number }
  | { mode: "compact"; width: number };

/**
 * From tablet up, labels stay on one line.
 * Bars with 2 or 3 buttons stay compact and centred: each button is as wide as
 * one column of a 4-button bar (wider only if a label needs it).
 * Bars with 4 or more buttons fill the full row:
 * 1. all fit at the same width -> one row of equal buttons;
 * 2. otherwise all fit in one row -> one row, spare space shared out equally;
 * 3. otherwise -> balanced rows of equal buttons (4 become 2 + 2, 6 become 3 + 3).
 */
function useSubBarLayout(count: number) {
  const listRef = useRef<HTMLUListElement>(null);
  const [layout, setLayout] = useState<Layout>({ mode: "stack" });

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const wide = window.matchMedia("(min-width: 640px)");

    const update = () => {
      if (!wide.matches) return setLayout({ mode: "stack" });
      const needs: number[] = [];
      list.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
        const label = link.firstElementChild as HTMLElement | null;
        const arrow = link.lastElementChild as HTMLElement | null;
        const cs = getComputedStyle(link);
        const chrome =
          parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + parseFloat(cs.columnGap) + (arrow?.offsetWidth ?? 0);
        needs.push(Math.ceil((label?.scrollWidth ?? 0) + chrome) + 2);
      });
      const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
      const room = list.clientWidth + gap;
      const widest = Math.max(...needs);
      if (count < 4) {
        const width = Math.ceil(Math.max((list.clientWidth - 3 * gap) / 4, widest));
        if (count * width + (count - 1) * gap <= list.clientWidth) {
          return setLayout((prev) => (prev.mode === "compact" && prev.width === width ? prev : { mode: "compact", width }));
        }
      }
      const fit = Math.max(1, Math.min(count, Math.floor(room / (widest + gap))));
      if (fit === count) return setLayout({ mode: "grid", cols: count });
      if (needs.reduce((sum, w) => sum + w + gap, 0) <= room) return setLayout({ mode: "row" });
      const cols = Math.ceil(count / Math.ceil(count / fit));
      setLayout((prev) => (prev.mode === "grid" && prev.cols === cols ? prev : { mode: "grid", cols }));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(list);
    wide.addEventListener("change", update);
    document.fonts?.ready.then(update);
    return () => {
      observer.disconnect();
      wide.removeEventListener("change", update);
    };
  }, [count]);

  return { listRef, layout };
}

/**
 * Redesigned header sub-bar for the -new preview pages: quiet translucent
 * buttons on the dark bar, a white "you are here" state for the current page
 * and an arrow that slides on hover. Same links and labels as the original
 * sub-bar; only the styling differs.
 */
export function RefinedSubBar({ links, tone }: { links: SubBarLink[]; tone: keyof typeof TONES }) {
  const pathname = normalise(usePathname() ?? "/");
  const t = TONES[tone];
  const many = links.length > 4;
  const { listRef, layout } = useSubBarLayout(links.length);
  const cols = layout.mode === "grid" ? layout.cols : 0;
  const leftover = cols ? links.length % cols : 0;

  return (
    <nav aria-label="Section" className={cn("w-full py-4 lg:py-5", t.bar)}>
      <ul
        ref={listRef}
        style={
          layout.mode === "grid"
            ? { display: "grid", gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }
            : layout.mode === "row"
              ? { display: "flex", flexWrap: "nowrap" }
              : layout.mode === "compact"
                ? { display: "flex", flexWrap: "nowrap", justifyContent: "center" }
                : undefined
        }
        className={cn(
          "mx-auto w-[95%] max-w-[1520px] gap-2.5 sm:flex sm:flex-wrap lg:gap-3",
          many ? "grid grid-cols-2" : "flex flex-col sm:flex-row",
        )}
      >
        {links.map((item, index) => {
          const current = normalise(item.href) === pathname;
          // A short last row stretches its final button so the row stays full.
          const span = cols && leftover && index === links.length - 1 ? cols - leftover + 1 : 1;
          return (
            <li
              key={item.href + item.label}
              className={cn(
                layout.mode === "stack" && "sm:min-w-max sm:flex-[1_1_0%]",
                layout.mode === "row" && "flex-[1_1_auto]",
              )}
              style={
                layout.mode === "compact"
                  ? { width: layout.width, flex: "none" }
                  : span > 1
                    ? { gridColumn: `span ${span}` }
                    : undefined
              }
            >
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "group flex h-full min-h-[52px] items-center justify-between gap-3 rounded-xl py-2.5 pr-2.5 text-[15px] font-semibold leading-[1.25] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 sm:whitespace-nowrap lg:min-h-[56px] lg:text-[16px]",
                  many ? "pl-4 text-[14px] sm:pl-5 sm:text-[15px]" : "pl-5",
                  "focus-visible:outline-white",
                  current
                    ? cn("shadow-[0_6px_20px_-8px_rgba(0,0,0,0.45)]", t.current)
                    : cn("bg-white/[0.07] text-white ring-1 ring-inset ring-white/15 hover:bg-white", t.idle),
                )}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200",
                    many ? "hidden sm:inline-flex" : "inline-flex",
                    current ? t.currentArrow : cn("bg-white/10 text-white group-hover:text-white", t.idleArrow),
                  )}
                >
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none" strokeWidth={2.25} />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
