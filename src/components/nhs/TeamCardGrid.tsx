"use client";

import { useState } from "react";

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string[];
}

export function TeamCardGrid({ members }: { members: TeamMember[] }) {
  const [expandedNames, setExpandedNames] = useState<Record<string, boolean>>(
    {}
  );

  const toggle = (name: string) => {
    setExpandedNames((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
      {members.map((member) => {
        const hasBio = member.bio.length > 0;
        const isOpen = !!expandedNames[member.name];
        return (
          <article
            key={member.name}
            className="bg-white rounded-[14px] shadow-[0_2px_16px_rgba(0,0,0,0.12)] overflow-hidden flex flex-col"
          >
            <div className="w-full aspect-[700/747] bg-[#F2F2F2] overflow-hidden">
              <img
                src={member.image}
                alt={member.name}
                width={700}
                height={747}
                className="w-full h-full object-cover object-top block"
              />
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col">
              <h2 className="text-[20px] sm:text-[22px] font-bold leading-[1.25] text-black">
                {member.name}
              </h2>
              <p className="text-[15px] sm:text-[16px] font-normal text-black/80 mt-1">
                {member.role}
              </p>

              {hasBio && (
                <div className="mt-4 pt-3 border-t border-black/10">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggle(member.name)}
                    className="w-full text-center text-[15px] font-medium text-black hover:text-[#005EB8] transition-colors cursor-pointer py-1"
                  >
                    {isOpen ? "Read Less.." : "Read More.."}
                  </button>

                  {isOpen && (
                    <div className="mt-3 space-y-3 text-[14.5px] leading-[1.6] text-black/90">
                      {member.bio.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
