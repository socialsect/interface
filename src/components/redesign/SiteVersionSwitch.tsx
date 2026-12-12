"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/cn";
import { NEW_HOME, NEW_TO_OLD, OLD_HOME, OLD_TO_NEW, withSlash } from "@/data/site-versions";

const STORAGE_KEY = "interface-site-version";

type Version = "old" | "new";

function remember(version: Version) {
  try {
    localStorage.setItem(STORAGE_KEY, version);
  } catch {
    // Storage can be blocked (private mode); the switch still works per click.
  }
}

/**
 * Review switch pinned to the right edge: flips between the original website
 * and the redesigned "-new" pages, landing on the same page in the other
 * version. While "New" is chosen, any original page that has a redesigned twin
 * opens as the new one, so the whole site stays in the new design.
 */
export function SiteVersionSwitch() {
  const router = useRouter();
  const path = withSlash(usePathname() ?? "/");
  const current: Version = path in NEW_TO_OLD ? "new" : "old";

  useEffect(() => {
    if (current === "new") return remember("new");
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {}
    const twin = OLD_TO_NEW[path];
    if (saved === "new" && twin) router.replace(twin);
  }, [current, path, router]);

  const go = (version: Version) => {
    if (version === current) return;
    remember(version);
    router.push(version === "new" ? (OLD_TO_NEW[path] ?? NEW_HOME) : (NEW_TO_OLD[path] ?? OLD_HOME));
  };

  return (
    <div
      role="radiogroup"
      aria-label="Website version"
      className="fixed right-0 top-1/2 z-[60] flex -translate-y-1/2 flex-col items-center gap-1 rounded-l-2xl bg-[#212B32]/95 p-1.5 pr-1 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] ring-1 ring-white/10 backdrop-blur print:hidden"
    >
      <span aria-hidden="true" className="px-1 pb-0.5 pt-1 text-[9px] font-bold uppercase tracking-[0.12em] text-white/55">
        Site
      </span>
      {(["new", "old"] as const).map((version) => {
        const active = version === current;
        return (
          <button
            key={version}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => go(version)}
            className={cn(
              "flex size-11 items-center justify-center rounded-xl text-[12px] font-bold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
              active ? "bg-white text-[#212B32]" : "text-white/70 hover:bg-white/10 hover:text-white",
            )}
          >
            {version === "new" ? "New" : "Old"}
          </button>
        );
      })}
    </div>
  );
}
