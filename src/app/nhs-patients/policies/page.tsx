import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { NhsFooter } from "@/components/nhs/NhsFooter";

export const metadata = buildPageMetadata({
  path: "/nhs-patients/policies/",
  title: 'NHS Policies | Interface Clinic',
  description: 'Discover Interface Clinic NHS patient policies. Clear guidance on care, safety, and procedures for NHS-referred dermatology services.',
});

const POLICY_CARDS = [
  {
    title: "Equality Diversity Policy",
    description:
      "Guidelines for promoting equality and preventing discrimination.",
    href: "/nhs-patients/equality-diversity-policy/",
  },
  {
    title: "Complaints",
    description: "Complaints Policy Patient Rights and Procedures Guide.",
    href: "/nhs-patients/complaints-policy/",
  },
  {
    title: "Data Protection Policy",
    description: "Privacy Notice Data Collection, Use, and Rights Guide.",
    href: "/nhs-patients/data-protection-policy/",
  },
  {
    title: "Chaperone Policy",
    description: "Our Chaperone Policy, Patient Rights and Staff Guidelines.",
    href: "/nhs-patients/chaperone-policy/",
  },
  {
    title: "Duty of Candour",
    description: "Ensuring transparency and accountability in patient safety.",
    href: "/nhs-patients/duty-of-candour-policy/",
  },
  {
    title: "PSIRF Policy",
    description: "Framework guiding NHS response to patient safety incidents.",
    href: "/nhs-patients/psirf-policy/",
  },
];

export default function NhsPoliciesIndexPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <NhsHeader activeTab="None" showSubBar subBarVariant="about-us" />

      <main className="flex-1">
        <section className="w-full bg-white py-12 lg:py-16">
          <div className="w-[92%] max-w-[1360px] mx-auto">
            {/* Centered Header */}
            <div className="text-center max-w-[760px] mx-auto mb-12 space-y-2.5">
              <p className="text-[15px] font-semibold uppercase tracking-wide text-[#005EB8]">
                Interface Specialist Care Ltd
              </p>
              <h1 className="text-[32px] sm:text-[40px] lg:text-[46px] font-bold leading-[1.2] text-black">
                Policies &amp; Procedures
              </h1>
              <p className="text-[17px] lg:text-[19px] text-black/80">
                Guidelines ensuring transparency and accountability.
              </p>
            </div>

            {/* 4-Column Grid of Rounded #005EB8 Policy Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {POLICY_CARDS.map((card) => (
                <article
                  key={card.href}
                  className="bg-[#005EB8] text-white rounded-[12px] p-7 shadow-[0_4px_16px_rgba(0,94,184,0.22)] flex flex-col justify-between min-h-[260px]"
                >
                  <div className="space-y-3">
                    <h2 className="text-[22px] font-bold leading-[1.25] text-white">
                      {card.title}
                    </h2>
                    <p className="text-[15px] leading-[1.55] text-white/95">
                      {card.description}
                    </p>
                  </div>

                  <div className="pt-6">
                    <Link
                      href={card.href}
                      className="inline-flex items-center justify-center w-full h-[48px] bg-white hover:bg-[#EEEEEE] text-[#005EB8] text-[16px] font-semibold rounded-[5px] transition-colors"
                    >
                      Read More
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <NhsFooter />
    </div>
  );
}
