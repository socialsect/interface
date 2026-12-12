import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PrivateHeader } from "@/components/private/PrivateHeader";
import { PrivateFooter } from "@/components/private/PrivateFooter";

export const metadata = buildPageMetadata({
  path: "/private/private-patient-information/",
  title: 'Private Patient Information | Interface Clinic',
  description: 'Private patient information for Interface Clinic — no GP referral required, shorter waiting times, UK-accredited histology, and aftercare.',
  ogImage: "/images/private/private-patient-info-hero.jpeg",
});

const PRIVATE_BENEFITS = [
  "Aftercare Provided at Our Clinics",
  "Histology by UK-Accredited Labs",
  "Treatment for Aesthetic Concerns",
  "No GP Referral Required",
  "Shorter Waiting Times",
];

export default function PrivatePatientInformationPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <PrivateHeader
        activeTab="Patient Info"
        showSubBar
        subBarVariant="patient-info"
      />

      <main className="flex-1">
        {/* Hero Photo (90vh desktop, no overlay text) */}
        <section
          aria-label="Private Patient Consultation"
          className="w-full min-h-[320px] sm:min-h-[480px] lg:min-h-[85vh] bg-cover bg-top bg-no-repeat"
          style={{
            backgroundImage:
              "url('/images/private/private-patient-info-hero.jpeg')",
          }}
        />

        {/* 2-Column Overview Section */}
        <section className="w-full bg-white py-12 lg:py-16">
          <div className="w-[92%] max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            <div className="space-y-5">
              <h1 className="text-[32px] lg:text-[40px] font-bold leading-[1.2] text-black">
                Private Patient Information
              </h1>
              <ul className="space-y-3">
                {PRIVATE_BENEFITS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-[17px] lg:text-[18px] font-medium text-black"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-[#771D39] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5 text-[17px] lg:text-[18px] leading-[1.65] text-black">
              <p>
                Some patients may not meet the NHS criteria for skin lesion
                treatment or prefer not to wait for an NHS appointment. Others
                are unable to obtain a GP referral for assessment or treatment.
              </p>
              <p>
                Private care offers an alternative for those seeking timely
                access to minor surgery and skin assessments.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/private/contact-us/"
                  className="inline-block bg-[#550921] hover:bg-[#771D39] text-white text-[16px] font-semibold leading-none px-[26px] py-[14px] rounded-[5px] shadow-[0_0_10px_0_rgba(85,9,33,0.4)] transition-colors"
                >
                  Make an Enquiry
                </Link>
                <Link
                  href="/private/minor-surgery-and-treatments-interface-clinic/"
                  className="inline-flex items-center gap-2 text-[16px] font-semibold text-black hover:text-[#771D39] px-4 py-3 transition-colors"
                >
                  <span>All services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2-Column Service Highlight Cards */}
        <section className="w-full bg-[#F8F8F8] py-12 lg:py-16">
          <div className="w-[92%] max-w-[1360px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <article className="bg-white rounded-[12px] shadow-[0_2px_16px_rgba(0,0,0,0.1)] p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <h2 className="text-[24px] lg:text-[28px] font-bold leading-[1.25] text-black">
                  Skin Cancer Assessment And Mole Checks
                </h2>
                <p className="text-[16.5px] leading-[1.65] text-black">
                  For patients concerned about a skin lesion and wanting a skin
                  cancer check, a{" "}
                  <Link
                    href="/private/skin-assessment-and-mole-checks-interface-clinic/"
                    className="text-[#771D39] font-semibold underline hover:text-[#550921]"
                  >
                    top-to-toe skin check
                  </Link>{" "}
                  is also included in the consultation if the patient chooses to
                  have one.
                </p>
              </div>
              <div>
                <Link
                  href="/private/skin-assessment-and-mole-checks-interface-clinic/"
                  className="inline-block bg-[#550921] hover:bg-[#771D39] text-white text-[16px] font-semibold leading-none px-[26px] py-[13px] rounded-[5px] shadow-[0_0_10px_0_rgba(85,9,33,0.35)] transition-colors"
                >
                  View more
                </Link>
              </div>
            </article>

            <article className="bg-white rounded-[12px] shadow-[0_2px_16px_rgba(0,0,0,0.1)] p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <h2 className="text-[24px] lg:text-[28px] font-bold leading-[1.25] text-black">
                  Minor Surgery And Treatments
                </h2>
                <p className="text-[16.5px] leading-[1.65] text-black">
                  We offer private treatment for lesions and conditions which do
                  not fulfil NHS criteria or are of an aesthetic (cosmetic)
                  concern.
                </p>
                <p className="text-[16.5px] leading-[1.65] text-black">
                  These services are not exhaustive, please{" "}
                  <Link
                    href="/private/contact-us/"
                    className="text-[#771D39] font-semibold underline hover:text-[#550921]"
                  >
                    contact us
                  </Link>{" "}
                  for further information.
                </p>
              </div>
              <div>
                <Link
                  href="/private/minor-surgery-and-treatments-interface-clinic/"
                  className="inline-block bg-[#550921] hover:bg-[#771D39] text-white text-[16px] font-semibold leading-none px-[26px] py-[13px] rounded-[5px] shadow-[0_0_10px_0_rgba(85,9,33,0.35)] transition-colors"
                >
                  View all
                </Link>
              </div>
            </article>
          </div>
        </section>
      </main>

      <PrivateFooter />
    </div>
  );
}
