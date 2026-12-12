import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import {
  ArrowRightCircle,
  Check,
  MapPin,
  Stethoscope,
} from "lucide-react";
import { PrivateHeader } from "@/components/private/PrivateHeader";
import { GoogleReviewsWidget } from "@/components/nhs/GoogleReviewsWidget";
import { PrivateFooter } from "@/components/private/PrivateFooter";

export const metadata = buildPageMetadata({
  path: "/private/",
  title: 'Private Dermatology & Minor Surgery | Interface Clinic',
  description: 'Interface Clinic provides private dermatology and minor surgery services with a strong focus on safety, accuracy, and patient care.',
  ogImage: "/images/private/private-hero.jpeg",
});

const PRIVATE_OVERVIEW_LINKS = [
  { label: "Make an Enquiry", href: "/private/contact-us/" },
  {
    label: "Minor Surgery And Treatment",
    href: "/private/minor-surgery-and-treatments-interface-clinic/",
  },
  {
    label: "Skin Cancer Assessments And Mole Checks",
    href: "/private/skin-assessment-and-mole-checks-interface-clinic/",
  },
  {
    label: "General Patient Information",
    href: "/private/general-information-for-patients-interface-clinic/",
  },
];

const PRIVATE_STAFF_LEFT = [
  { name: "Dr. Manu Mehra", role: "Lead Clinician" },
  { name: "Deepti Mehra", role: "Practice Manager and Health Care Assistant" },
  { name: "Barbara Dziobek-Weir", role: "Assistant Practitioner" },
  { name: "Aanya Mehra", role: "Health Care Assistant" },
  { name: "Riza-Mae", role: "Healthcare Assistant" },
];

const PRIVATE_STAFF_RIGHT = [
  { name: "Theodora Cantea", role: "Healthcare Assistant" },
  { name: "Jay Kim", role: "Healthcare Assistant" },
  {
    name: "Kajan Kailayanathan",
    role: "Medical Administration/Receptionist",
  },
  { name: "Olivia Lindo", role: "Medical Administration/Receptionist" },
];

const CQC_LEFT_ITEMS = ["Safe", "Caring", "Well-led"];
const CQC_RIGHT_ITEMS = ["Effective", "Responsive"];

export default function PrivateHomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <PrivateHeader activeTab="Home" showSubBar subBarVariant="home" />

      <main className="flex-1">
        {/* 1. Full-Bleed Private Hero Photograph (100vh desktop, balanced on tablet/mobile) */}
        <section
          aria-label="Interface Clinic Private Care"
          className="w-full min-h-[340px] sm:min-h-[420px] lg:min-h-screen bg-cover bg-top bg-no-repeat"
          style={{ backgroundImage: "url('/images/private/private-hero.jpeg')" }}
        />

        {/* 2. Main H1 + Clinic Overview & Sticky CQC Card */}
        <section className="w-full bg-white">
          <div className="w-[92%] max-w-[1360px] mx-auto">
            {/* Centered Main H1 */}
            <div className="pt-10 pb-4 text-center">
              <h1 className="text-[28px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.2] text-black">
                Private Dermatology and Minor Surgery at Interface Clinic
              </h1>
            </div>

            {/* Clinic Overview Header Row + CQC Badges */}
            <div className="mt-6 mb-[25px] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="lg:max-w-[58%]">
                <h2 className="text-[34px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.2] text-black">
                  Clinic Overview
                </h2>
                <p className="text-[17px] lg:text-[20px] font-normal leading-[1.5] tracking-[0.5px] text-black mt-2">
                  Look at our history, clinic locations, team, and CQC Rating.
                </p>
              </div>

              <div className="flex items-end gap-5 lg:justify-end">
                <a
                  href="https://www.cqc.org.uk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Regulated by Care Quality Commission"
                  className="block rounded-[5px] shadow-[0_0_10px_0_rgba(0,0,0,0.5)] overflow-hidden bg-white hover:opacity-95 transition-opacity"
                >
                  <img
                    src="/images/regulated-by-cqc.svg"
                    alt="Regulated by Care Quality Commission"
                    width={140}
                    height={66}
                    className="w-[130px] sm:w-[140px] h-auto block"
                  />
                </a>
                <a
                  href="https://www.cqc.org.uk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="CQC Inspected and Rated Good"
                  className="block rounded-[5px] shadow-[0_0_10px_0_rgba(0,0,0,0.5)] overflow-hidden bg-white hover:opacity-95 transition-opacity"
                >
                  <img
                    src="/images/good-rating-cqc.svg"
                    alt="CQC Inspected and Rated Good"
                    width={128}
                    height={89}
                    className="w-[115px] sm:w-[128px] h-auto block"
                  />
                </a>
              </div>
            </div>

            {/* 2-Column Overview & Sticky CQC Card */}
            <div className="grid grid-cols-1 lg:grid-cols-[57%_41%] gap-10 lg:gap-[2%] items-start pb-8">
              <div className="lg:pl-[45px]">
                <div className="flex items-start gap-3 lg:-ml-[45px]">
                  <Stethoscope
                    className="w-[30px] h-[30px] text-black shrink-0 mt-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <h2 className="text-[24px] sm:text-[28px] lg:text-[32px] font-semibold leading-[1.2] text-black">
                    Minor Surgery and Treatments
                  </h2>
                </div>

                <p className="text-[17px] lg:text-[20px] font-normal leading-[1.5] tracking-[0.5px] text-black mt-4">
                  Some minor surgical procedures and skin lesion treatments may
                  not be available on the NHS. Some may not fulfil NHS treatment
                  criteria. In these cases, we offer private treatment options
                  to ensure patients can still access the care they need.
                </p>

                <ul className="mt-5 ml-[10px] space-y-2.5">
                  {PRIVATE_OVERVIEW_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-2.5 text-[16px] font-semibold text-black hover:text-[#771D39] transition-colors"
                      >
                        <ArrowRightCircle
                          className="w-[18px] h-[18px] text-[#771D39] shrink-0"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span className="underline">{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="flex items-start gap-3 lg:-ml-[45px] mt-10">
                  <MapPin
                    className="w-[30px] h-[30px] text-black shrink-0 mt-1"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <h2 className="text-[24px] sm:text-[28px] lg:text-[32px] font-semibold leading-[1.2] text-black">
                    Clinic Locations:
                  </h2>
                </div>

                <p className="text-[17px] lg:text-[20px] font-normal leading-[1.5] tracking-[0.5px] text-black mt-4">
                  Our service operates across three clinics located in Sutton,
                  Leatherhead, and Mitcham. Each center has been inspected by
                  the CQC, earning a &lsquo;Good&rsquo; rating across all five
                  assessment categories.
                </p>

                <div className="mt-6">
                  <Link
                    href="/private/clinic-locations-interface-clinic/"
                    className="inline-block bg-[#771D39] hover:bg-[#550921] text-white text-[16px] font-semibold leading-none px-[24px] py-[12px] rounded-[5px] shadow-[0_0_10px_0_#771D39] transition-colors"
                  >
                    Clinic Location Information
                  </Link>
                </div>
              </div>

              {/* Sticky CQC Rating Card */}
              <div className="w-full max-w-[480px] lg:ml-auto lg:sticky lg:top-8 bg-[#EEEEEE] rounded-[1.1rem] p-[24px] sm:p-[30px] shadow-[-2px_-2px_12px_3px_rgba(0,0,0,0.2)]">
                <div className="bg-[#027A48] rounded-[1.1rem] px-6 py-6 min-h-[152px] flex items-center justify-between gap-4 text-white">
                  <div className="min-w-0">
                    <h2 className="text-[20px] font-semibold leading-[1.2] text-white">
                      CQC Rating:
                    </h2>
                    <p className="text-[15px] sm:text-[16px] font-normal leading-[1.45] text-white mt-2">
                      You can see full details of our inspection below…
                    </p>
                  </div>
                  <span className="text-[36px] sm:text-[48px] font-bold leading-[1.2] text-white shrink-0">
                    Good
                  </span>
                </div>

                <div className="py-7 px-2 grid grid-cols-2 gap-x-6 gap-y-3">
                  <ul className="space-y-3">
                    {CQC_LEFT_ITEMS.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-[16px] font-normal text-black"
                      >
                        <Check
                          className="w-[18px] h-[18px] text-[#771D39] shrink-0"
                          strokeWidth={3}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-3">
                    {CQC_RIGHT_ITEMS.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-[16px] font-normal text-black"
                      >
                        <Check
                          className="w-[18px] h-[18px] text-[#771D39] shrink-0"
                          strokeWidth={3}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="https://www.cqc.org.uk/location/1-12611257514/inspection-summary"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-[#771D39] hover:bg-[#550921] text-white text-[16px] font-medium leading-none text-center py-[15px] px-[10px] rounded-[5px] shadow-[0_0_10px_0_rgba(119,29,57,0.4)] transition-colors"
                >
                  See Report
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Our Staff Section */}
        <section
          className="w-full mt-[40px] relative bg-cover bg-center bg-no-repeat min-h-[49vh] shadow-[inset_0_2px_0_0_#ffffff]"
          style={{ backgroundImage: "url('/images/our-staff-bg.jpg')" }}
        >
          <div className="w-full h-full bg-white/85 lg:bg-transparent py-12 lg:py-16">
            <div className="w-[92%] max-w-[1360px] mx-auto">
              <div className="w-full lg:w-[58%]">
                <h2 className="text-[28px] lg:text-[32px] font-semibold leading-[1.2] text-black mb-4">
                  Our Staff
                </h2>
                <p className="text-[16px] lg:text-[19.2px] font-normal leading-[1.5] tracking-[0.5px] text-black mb-6">
                  Interface Clinic is led by Dr Manu Mehra, with a highly
                  trained clinical team specialising in the diagnosis and
                  treatment of skin, hair, and nail conditions. Our approach is
                  rooted in careful assessment and clinical accuracy, taking
                  into account medical history, lifestyle, and environmental
                  factors. This allows us to create personalised treatment plans
                  that are safe, evidence-based, and tailored to each
                  patient&rsquo;s individual needs.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-[15px] lg:text-[16px] font-medium leading-[1.45] text-black">
                  <ul className="space-y-3">
                    {PRIVATE_STAFF_LEFT.map((person) => (
                      <li key={person.name}>
                        <strong className="block font-bold">
                          {person.name}
                        </strong>
                        <span className="block font-medium">{person.role}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-3">
                    {PRIVATE_STAFF_RIGHT.map((person) => (
                      <li key={person.name}>
                        <strong className="block font-bold">
                          {person.name}
                        </strong>
                        <span className="block font-medium">{person.role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Alternating 2-Column Service Highlights */}
        <section className="w-full bg-white py-12 lg:py-16">
          <div className="w-[92%] max-w-[1360px] mx-auto space-y-14 lg:space-y-20">
            {/* Block 1: Minor Surgery And Treatment */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="overflow-hidden rounded-[8px] shadow-[0_2px_14px_rgba(0,0,0,0.12)]">
                <img
                  src="/images/private/minor-surgery-feature.jpg"
                  alt="Minor Surgery and Treatment at Interface Clinic"
                  width={1200}
                  height={675}
                  className="w-full h-auto object-cover block"
                />
              </div>
              <div className="space-y-4">
                <h2 className="text-[26px] lg:text-[32px] font-semibold leading-[1.2] text-black">
                  Minor Surgery And Treatment
                </h2>
                <p className="text-[15.5px] lg:text-[16px] leading-[1.6] tracking-[0.4px] text-black">
                  At Interface Clinic, minor surgery and treatments are carried
                  out with a strong focus on safety, precision, and patient
                  comfort. Led by Dr Manu Mehra, each procedure begins with a
                  thorough clinical assessment to ensure the treatment is
                  appropriate and clearly explained. Common conditions such as
                  cysts, lipomas, moles, skin tags, and other benign skin
                  lesions are treated using evidence-based techniques in a
                  clean, regulated clinical setting. Wherever clinically
                  indicated, removed tissue is sent for histology to check for
                  rare suspicious cells, reflecting our commitment to patient
                  safety and accurate diagnosis. Our goal is to provide
                  effective treatment with minimal disruption, clear aftercare
                  advice, and reassurance at every step of the process.
                </p>
              </div>
            </div>

            {/* Block 2: Skin Cancer Assessments And Mole Checks */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="space-y-4 order-2 lg:order-1">
                <h2 className="text-[26px] lg:text-[32px] font-semibold leading-[1.2] text-black">
                  Skin Cancer Assessments And Mole Checks
                </h2>
                <p className="text-[15.5px] lg:text-[16px] leading-[1.6] tracking-[0.4px] text-black">
                  At Interface Clinic, skin cancer assessments and mole checks
                  are carried out with a careful, methodical approach focused on
                  early detection and patient reassurance. Dr Manu Mehra
                  performs detailed examinations of moles and skin lesions,
                  assessing changes in size, colour, shape, and symptoms, while
                  also considering personal risk factors such as sun exposure
                  and medical history. Where there is any concern, further
                  investigation or removal may be advised, with all removed
                  lesions sent for histology to check for rare suspicious cells.
                  Patients are given clear explanations, honest guidance, and a
                  management plan tailored to their individual findings,
                  ensuring clarity and confidence at every stage of assessment.
                </p>
              </div>
              <div className="overflow-hidden rounded-[8px] shadow-[0_2px_14px_rgba(0,0,0,0.12)] order-1 lg:order-2">
                <img
                  src="/images/private/skin-assessment-feature.jpg"
                  alt="Skin Cancer Assessments and Mole Checks"
                  width={1920}
                  height={1080}
                  className="w-full h-auto object-cover block"
                />
              </div>
            </div>

            {/* Block 3: General Patient Information */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="overflow-hidden rounded-[8px] shadow-[0_2px_14px_rgba(0,0,0,0.12)]">
                <img
                  src="/images/private/general-info-feature.jpg"
                  alt="General Patient Information at Interface Clinic"
                  width={1200}
                  height={675}
                  className="w-full h-auto object-cover block"
                />
              </div>
              <div className="space-y-4">
                <h2 className="text-[26px] lg:text-[32px] font-semibold leading-[1.2] text-black">
                  General Patient Information
                </h2>
                <p className="text-[15.5px] lg:text-[16px] leading-[1.6] tracking-[0.4px] text-black">
                  At Interface Clinic, we aim to make every step of your care
                  clear, calm, and well-informed. From your initial consultation
                  through to treatment and aftercare, Dr Manu Mehra ensures that
                  patients understand their condition, available options, and
                  what to expect at each stage. Appointments are unhurried,
                  questions are encouraged, and treatment decisions are made
                  collaboratively, based on clinical need and patient
                  preference. We prioritise safety, clear communication, and
                  realistic expectations, providing written aftercare guidance
                  and follow-up advice where required to support a smooth and
                  confident recovery.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Google Reviews Widget */}
        <GoogleReviewsWidget />

        {/* 6. Book Your Consultation CTA Banner */}
        <section
          className="w-full relative min-h-[280px] lg:min-h-[300px] bg-cover bg-center bg-no-repeat flex items-center justify-center py-12 px-4"
          style={{
            backgroundImage: "url('/images/private/minor-surgery-feature.jpg')",
          }}
        >
          <div className="absolute inset-0 bg-[#555555]/60" aria-hidden="true" />
          <div className="relative z-10 max-w-[900px] mx-auto text-center text-white space-y-4">
            <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-semibold leading-[1.2] underline">
              Book your consultation
            </h2>
            <p className="text-[16px] sm:text-[18px] text-white/95 max-w-[700px] mx-auto">
              For more information, or to book an appointment with one of our
              dermatologists, please call the clinic or contact us.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <Link
                href="/private/contact-us/"
                className="inline-block bg-[#771D39] hover:bg-[#550921] text-white text-[16px] font-semibold leading-none px-[24px] py-[13px] rounded-[5px] shadow-[0_0_10px_0_rgba(0,0,0,0.5)] transition-colors"
              >
                Send Inquiry
              </Link>
              <a
                href="tel:02083957985"
                className="inline-block bg-[#771D39] hover:bg-[#550921] text-white text-[16px] font-semibold leading-none px-[24px] py-[13px] rounded-[5px] shadow-[0_0_10px_0_rgba(0,0,0,0.5)] transition-colors"
              >
                Call: 020 8395 7985
              </a>
            </div>
          </div>
        </section>
      </main>

      <PrivateFooter />
    </div>
  );
}
