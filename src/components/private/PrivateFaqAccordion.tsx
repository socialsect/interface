"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  question: string;
  answers: React.ReactNode[];
}

export function PrivateFaqAccordion({
  items,
  defaultOpenIndex = null,
}: {
  items: FaqItem[];
  defaultOpenIndex?: number | null;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="space-y-4">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={`${idx}-${item.question}`}
            className="bg-[#EEEEEE] rounded-[10px] overflow-hidden border border-black/5"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left text-[17px] lg:text-[18px] font-semibold text-black hover:text-[#771D39] transition-colors cursor-pointer"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-[#771D39] transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="px-6 pb-6 pt-1 space-y-3 text-[16px] leading-[1.65] text-black/90 border-t border-black/10">
                {item.answers.map((ans, aIdx) => (
                  <p key={aIdx}>{ans}</p>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
