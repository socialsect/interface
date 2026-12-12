"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/cn";

export interface MapLocation {
  id: string;
  name: string;
  address: string;
  /** Optional extra line under the address, e.g. parking details. */
  note?: string;
  mapEmbedUrl: string;
}

/**
 * Venue cards beside one embedded map. On desktop the cards share the map's
 * exact height (they stretch to fill it equally); choosing one swaps the map.
 */
export function LocationMap({ locations }: { locations: MapLocation[] }) {
  const [activeId, setActiveId] = useState(locations[0]?.id ?? "");
  const active = locations.find((l) => l.id === activeId) ?? locations[0];
  if (!active) return null;

  return (
    <div className="grid gap-4 lg:h-[420px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6">
      <div role="tablist" aria-label="Choose a clinic" className="flex flex-col gap-4">
        {locations.map((location) => {
          const isActive = location.id === active.id;
          return (
            <button
              key={location.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="location-map-panel"
              onClick={() => setActiveId(location.id)}
              className={cn(
                "flex flex-1 cursor-pointer flex-col justify-center rounded-2xl p-6 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-nhs-blue sm:p-8",
                isActive
                  ? "bg-nhs-blue text-white"
                  : "bg-[#ECEFF3] text-ink hover:bg-[#E2E7ED]",
              )}
            >
              <MapPin
                aria-hidden="true"
                strokeWidth={2}
                className={cn("size-6", isActive ? "text-white" : "text-nhs-blue")}
              />
              <span className="mt-4 block text-[20px] font-bold leading-snug sm:text-[22px]">
                {location.name}
              </span>
              <span
                className={cn(
                  "mt-1.5 block text-[16px] leading-[1.5]",
                  isActive ? "text-white/85" : "text-ink-muted",
                )}
              >
                {location.address.split(", ").map((part, i, parts) => (
                  <span key={part} className="whitespace-nowrap">
                    {part}
                    {i < parts.length - 1 ? ", " : ""}
                  </span>
                ))}
              </span>
              {location.note && (
                <span
                  className={cn(
                    "mt-2 block text-[15px] leading-[1.5]",
                    isActive ? "text-white/85" : "text-ink-muted",
                  )}
                >
                  {location.note}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div
        id="location-map-panel"
        role="tabpanel"
        className="overflow-hidden rounded-2xl bg-surface-soft"
      >
        <iframe
          key={active.id}
          title={`Map showing ${active.name}`}
          src={active.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-[320px] w-full border-0 lg:h-full"
        />
      </div>
    </div>
  );
}
