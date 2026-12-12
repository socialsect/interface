"use client";

import { useEffect, useState } from "react";

export interface TocItem {
  id: string;
  label: string;
  indent?: 0 | 1 | 2;
}

interface StickyTocSidebarProps {
  items: TocItem[];
  title?: string;
  accent?: "nhs" | "private";
}

export function StickyTocSidebar({
  items,
  title = "Jump to section...",
  accent = "nhs",
}: StickyTocSidebarProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <aside
      aria-label="Page sections"
      className="w-full lg:sticky lg:top-8 self-start"
    >
      <div className="bg-[#F8F9FA] lg:bg-transparent border border-black/10 lg:border-0 rounded-[8px] p-4 lg:p-0">
        <p className="text-[18px] lg:text-[20px] font-semibold text-black mb-4">
          {title}
        </p>
        <nav>
          <ul className="space-y-2.5 border-l-2 border-[#EEEEEE] pl-4">
            {items.map((item) => {
              const isActive = activeId === item.id;
              const indentClass =
                item.indent === 2
                  ? "pl-6 text-[14px]"
                  : item.indent === 1
                    ? "pl-3 text-[15px]"
                    : "pl-0 text-[16px]";
              return (
                <li key={item.id} className={indentClass}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setActiveId(item.id)}
                    className={`block leading-[1.4] transition-colors ${
                      isActive
                        ? accent === "private"
                          ? "text-[#771D39] font-semibold"
                          : "text-[#005EB8] font-semibold"
                        : accent === "private"
                          ? "text-black/80 hover:text-[#771D39] font-normal"
                          : "text-black/80 hover:text-[#005EB8] font-normal"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
