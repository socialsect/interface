import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PrivateHeader } from "@/components/private/PrivateHeader";
import { NhsPageTitleBanner } from "@/components/nhs/NhsPageTitleBanner";
import { PrivateFooter } from "@/components/private/PrivateFooter";

export const metadata = buildPageMetadata({
  path: "/private/about-us/",
  title: 'About Interface Clinic | Private Medical Care',
  description: 'Learn about Interface Clinic’s private services, clinical standards, and commitment to safe, patient-centred care.',
  ogImage: "/images/about-us-team.jpeg",
});

export default function PrivateAboutUsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <PrivateHeader activeTab="About us" showSubBar subBarVariant="about-us" />

      <main className="flex-1">
        <NhsPageTitleBanner title="About Interface Clinic Private Care" />

        <section className="w-full bg-white py-8 lg:py-12 pb-16">
          <div className="w-[92%] max-w-[1060px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 items-start">
            <div className="space-y-5">
              <h2 className="text-[28px] lg:text-[32px] font-bold leading-[1.2] text-black">
                About Us
              </h2>
              <p className="text-[17px] lg:text-[18px] leading-[1.6] text-black">
                Read a little about our history and clinic locations.
              </p>
              <div>
                <Link
                  href="/private/our-team-interface-clinic/"
                  className="inline-block bg-[#771D39] hover:bg-[#550921] text-white text-[16px] font-semibold leading-none px-[24px] py-[13px] rounded-[5px] shadow-[0_0_10px_0_rgba(119,29,57,0.4)] transition-colors"
                >
                  Meet our team!
                </Link>
              </div>
              <div className="pt-2">
                <img
                  src="/images/about-us-team.jpeg"
                  alt="Interface Clinic Team"
                  width={800}
                  height={600}
                  className="w-full max-w-[460px] h-auto rounded-[6px] shadow-[0_2px_12px_rgba(0,0,0,0.12)] block"
                />
              </div>
            </div>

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
            </div>
          </div>
        </section>

        {/* Bottom Need More Information Banner */}
        <section className="w-full bg-[#550921] text-white py-14 px-4 text-center">
          <div className="max-w-[760px] mx-auto space-y-5">
            <h2 className="text-[30px] lg:text-[38px] font-bold leading-[1.2]">
              Need more information?
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
              <a
                href="tel:02083957985"
                className="inline-block bg-white hover:bg-[#EEEEEE] text-[#550921] text-[16px] font-semibold leading-none px-7 py-3.5 rounded-[5px] transition-colors"
              >
                Telephone
              </a>
              <Link
                href="/private/contact-us/"
                className="inline-block bg-[#771D39] hover:bg-[#8E2445] border border-white/40 text-white text-[16px] font-semibold leading-none px-7 py-3.5 rounded-[5px] transition-colors"
              >
                Send an Enquiry
              </Link>
            </div>
          </div>
        </section>
      </main>

      <PrivateFooter />
    </div>
  );
}
