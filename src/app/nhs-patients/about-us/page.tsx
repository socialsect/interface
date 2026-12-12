import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { NhsPageTitleBanner } from "@/components/nhs/NhsPageTitleBanner";
import { NhsFooter } from "@/components/nhs/NhsFooter";

export const metadata = buildPageMetadata({
  path: "/nhs-patients/about-us/",
  title: 'About Interface Clinic | NHS Dermatology & Minor Surgery',
  description: 'Learn about Interface Clinic, providing NHS dermatology and minor surgery services with a strong focus on patient safety and clinical standards.',
  ogImage: "/images/about-us-team.jpeg",
});

export default function AboutUsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <NhsHeader activeTab="About us" showSubBar subBarVariant="about-us" />

      <main className="flex-1">
        <NhsPageTitleBanner title="About Interface Clinic NHS Services" />

        <section className="w-full bg-white py-8 lg:py-12">
          <div className="w-[92%] max-w-[1060px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 items-start">
            {/* Left Column */}
            <div className="space-y-5">
              <h2 className="text-[28px] lg:text-[32px] font-bold leading-[1.2] text-black">
                About Us
              </h2>
              <p className="text-[17px] lg:text-[18px] leading-[1.6] text-black">
                Read a little about our history and clinic locations.
              </p>
              <div>
                <Link
                  href="/nhs-patients/our-team/"
                  className="inline-block bg-[#005EB8] hover:bg-[#004B93] text-white text-[16px] font-semibold leading-none px-[24px] py-[13px] rounded-[5px] shadow-[0_0_10px_0_rgba(0,0,0,0.4)] transition-colors"
                >
                  Meet our team!
                </Link>
              </div>
              <div className="pt-2">
                <img
                  src="/images/about-us-team.jpeg"
                  alt="Interface Clinic NHS Team"
                  width={800}
                  height={600}
                  className="w-full max-w-[460px] h-auto rounded-[6px] shadow-[0_2px_12px_rgba(0,0,0,0.12)] block"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-8 text-[17px] lg:text-[18px] leading-[1.6] tracking-[0.25px] text-black">
              <div className="space-y-3">
                <h2 className="text-[24px] lg:text-[28px] font-semibold leading-[1.2] text-black">
                  Our History
                </h2>
                <p>
                  Interface Specialist Care Limited has provided medical
                  services to the NHS and private patients since 2010. The
                  mainstay of our work is patients referred by primary and
                  secondary care NHS services. We work closely with our
                  referring GP and consultant colleagues and provide a high
                  level of service.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="text-[24px] lg:text-[28px] font-semibold leading-[1.2] text-black">
                  Locations
                </h2>
                <p>
                  The service currently operates from three centres in Sutton,
                  Leatherhead, and Mitcham. All three have been site inspected by
                  the CQC, and we have received a good rating in all five of
                  their assessment categories.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="text-[24px] lg:text-[28px] font-semibold leading-[1.2] text-black">
                  Our Team
                </h2>
                <p>
                  We are a training practice with GP, medical students, and
                  nurse trainees being regularly sent to us. Our lead clinician,
                  Mr. Manu Mehra, is a member of the Epsom and Saint Helier skin
                  cancer multidisciplinary team.
                </p>
                <p>
                  All our staff are local practitioners from hospital or GP
                  practices. We are an equal opportunities employer and respect
                  our duties of good practice towards our patients.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <NhsFooter />
    </div>
  );
}
