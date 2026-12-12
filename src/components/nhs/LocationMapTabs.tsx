"use client";

import { useState } from "react";
import { MapPin, Phone } from "lucide-react";

export interface CompactLocationTab {
  id: string;
  name: string;
  address: string;
  mapEmbedUrl: string;
}

export function CompactLocationMapTabs({
  tabs,
}: {
  tabs: CompactLocationTab[];
}) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "");
  const activeTab = tabs.find((t) => t.id === activeId) ?? tabs[0];

  if (!activeTab) return null;

  return (
    <section
      aria-label="Clinic Locations and Maps"
      className="w-full bg-white py-10 lg:py-14"
    >
      <div className="w-[92%] max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[34%_64%] gap-6 lg:gap-[2%] items-stretch">
        <div
          role="tablist"
          aria-label="Select clinic location"
          className="flex flex-col gap-4 justify-center"
        >
          {tabs.map((tab) => {
            const isSelected = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(tab.id)}
                className={`w-full text-left p-6 rounded-[8px] border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#005EB8] text-white border-[#005EB8] shadow-[0_4px_14px_rgba(0,94,184,0.3)]"
                    : "bg-[#EEEEEE] text-black border-transparent hover:bg-[#E2E2E2]"
                }`}
              >
                <span className="block text-[20px] font-semibold leading-[1.3]">
                  {tab.name}
                </span>
                <span
                  className={`block text-[15px] mt-1.5 leading-[1.45] ${
                    isSelected ? "text-white/95" : "text-black/80"
                  }`}
                >
                  {tab.address}
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="w-full rounded-[8px] overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.12)] bg-[#EEEEEE] min-h-[380px] lg:min-h-[450px]"
        >
          <iframe
            key={activeTab.id}
            title={`Google Map for ${activeTab.name}`}
            src={activeTab.mapEmbedUrl}
            className="w-full h-[380px] lg:h-[450px] border-0 block"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

export interface DetailedLocationTab {
  id: string;
  tabTitle: string;
  tabAddressLines: string[];
  notice: string;
  clinicName: string;
  busRoutes: string;
  train: string;
  car: string;
  phone: string;
  phoneHref: string;
  locationLabel: string;
  locationMapsUrl: string;
  mapEmbedUrl: string;
}

export function DetailedLocationMapTabs({
  tabs,
}: {
  tabs: DetailedLocationTab[];
}) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "");
  const activeTab = tabs.find((t) => t.id === activeId) ?? tabs[0];

  if (!activeTab) return null;

  return (
    <section
      aria-label="Interface Clinic NHS Locations"
      className="w-full bg-white pb-14 pt-4"
    >
      <div className="w-[92%] max-w-[1360px] mx-auto">
        {/* 2 Horizontal Equal-Width Tabs */}
        <div
          role="tablist"
          aria-label="Clinic location tabs"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6"
        >
          {tabs.map((tab) => {
            const isSelected = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(tab.id)}
                className={`p-6 rounded-[8px] text-center transition-all cursor-pointer border-2 ${
                  isSelected
                    ? "bg-white text-black border-[#005EB8] shadow-[0_4px_16px_rgba(0,0,0,0.12)]"
                    : "bg-[#EEEEEE] text-black/85 border-transparent hover:bg-[#E4E4E4]"
                }`}
              >
                <span className="block text-[20px] sm:text-[22px] font-bold leading-[1.3] text-black">
                  {tab.tabTitle}
                </span>
                <span className="block text-[15px] text-black/80 mt-2 leading-[1.45]">
                  {tab.tabAddressLines.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Location Details Card */}
        <div
          role="tabpanel"
          className="bg-white rounded-[12px] shadow-[0_2px_18px_rgba(0,0,0,0.14)] border border-black/5 p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[52%_44%] gap-8 lg:gap-[4%] items-start">
            {/* Left Info */}
            <div>
              <h2 className="text-[17px] sm:text-[19px] font-bold leading-[1.35] text-[#005EB8] uppercase tracking-wide mb-4">
                {activeTab.notice}
              </h2>

              <h3 className="text-[26px] sm:text-[30px] font-bold leading-[1.2] text-black mb-5">
                {activeTab.clinicName}
              </h3>

              <div className="space-y-3 text-[16px] sm:text-[17px] leading-[1.6] text-black">
                <p>
                  <strong className="font-semibold">Bus Routes:</strong>{" "}
                  {activeTab.busRoutes}
                </p>
                <p>
                  <strong className="font-semibold">Train:</strong>{" "}
                  {activeTab.train}
                </p>
                <p>
                  <strong className="font-semibold">Car:</strong>{" "}
                  {activeTab.car}
                </p>
              </div>

              <ul className="mt-8 space-y-4 border-t border-black/10 pt-6">
                <li>
                  <a
                    href={activeTab.phoneHref}
                    className="inline-flex items-center gap-3 text-[16px] sm:text-[17px] font-semibold text-black hover:text-[#005EB8] transition-colors"
                  >
                    <Phone
                      className="w-5 h-5 text-[#005EB8] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Phone {activeTab.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={activeTab.locationMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-3 text-[16px] sm:text-[17px] font-semibold text-black hover:text-[#005EB8] transition-colors"
                  >
                    <MapPin
                      className="w-5 h-5 text-[#005EB8] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span className="underline">
                      Location {activeTab.locationLabel}
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Right CQC Badge + Map */}
            <div className="flex flex-col gap-5">
              <div className="flex justify-start lg:justify-end">
                <a
                  href="https://www.cqc.org.uk/location/1-12611257514/inspection-summary"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-[5px] shadow-[0_0_10px_0_rgba(0,0,0,0.3)] overflow-hidden bg-white"
                >
                  <img
                    src="/images/good-rating-cqc.svg"
                    alt="CQC Inspected and Rated Good"
                    width={95}
                    height={66}
                    className="w-[105px] h-auto block"
                  />
                </a>
              </div>

              <div className="w-full rounded-[8px] overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.12)] bg-[#EEEEEE]">
                <iframe
                  key={activeTab.id}
                  title={`Google Map for ${activeTab.clinicName}`}
                  src={activeTab.mapEmbedUrl}
                  className="w-full h-[360px] sm:h-[420px] border-0 block"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
