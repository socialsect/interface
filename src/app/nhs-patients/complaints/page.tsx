import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { NhsFooter } from "@/components/nhs/NhsFooter";

export const metadata = buildPageMetadata({
  path: "/nhs-patients/complaints/",
  title: 'Make a Complaint | Interface Clinic NHS',
  description: 'Information for NHS patients on how to submit a complaint to Interface Clinic and what to expect during the review process.',
  noIndex: true,
});

export default function NhsComplaintsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <NhsHeader activeTab="Feedback" showSubBar subBarVariant="feedback" />

      <main className="flex-1 flex items-center">
        <section className="w-full bg-white py-14 lg:py-20">
          <div className="w-[92%] max-w-[860px] mx-auto text-center space-y-5">
            <h1 className="text-[28px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.25] text-black">
              How to Make a Complaint as an NHS Patient
            </h1>

            <h2 className="text-[26px] lg:text-[32px] font-semibold leading-[1.2] text-black pt-2">
              Complaints
            </h2>

            <p className="text-[17px] lg:text-[18px] leading-[1.6] text-black">
              Please use the designated NHS complaint procedure for this
              service. In the first instance, please speak with your GP.
            </p>

            <p className="text-[17px] lg:text-[18px] leading-[1.6] text-black">
              Our complaints policy is also available below:
            </p>

            <div className="pt-3">
              <Link
                href="/nhs-patients/complaints-policy/"
                className="inline-block bg-[#005EB8] hover:bg-[#004B93] text-white text-[16px] font-semibold leading-none px-[28px] py-[14px] rounded-[5px] shadow-[0_0_10px_0_rgba(0,0,0,0.4)] transition-colors"
              >
                Complaints Policy
              </Link>
            </div>
          </div>
        </section>
      </main>

      <NhsFooter />
    </div>
  );
}
