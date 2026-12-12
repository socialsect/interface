import Link from "next/link";
import {
  ArrowRightCircle,
  Check,
  FileText,
  MapPin,
} from "lucide-react";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { GoogleReviewsWidget } from "@/components/nhs/GoogleReviewsWidget";
import { NhsFooter } from "@/components/nhs/NhsFooter";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/",
  title: "Interface Clinic Minor Surgery Centres in Surrey and London",
  description:
    "Expert dermatology, mole checks, and minor surgery for NHS & private patients in Sutton, Leatherhead & Mitcham. Trusted care with experienced clinicians. | Interface Clinic",
  ogImage: "/images/nhs-hero.jpeg",
  ogType: "website",
});

const OVERVIEW_LINKS = [
  {
    label: "General Patient Information",
    href: "/nhs-patients/general-patient-information/",
  },
  {
    label: "Epsom And St Helier Referred Patients",
    href: "/nhs-patients/epsom-st-helier-patients/",
  },
  {
    label: "Sutton And Merton GP Referred Patients",
    href: "/nhs-patients/sutton-and-merton-gp-referred-patients/",
  },
];

const STAFF_LEFT_COLUMN = [
  { name: "Dr. Manu Mehra", role: "Lead Clinician" },
  { name: "Dr. Grace Wong", role: "Clinician" },
  { name: "Dr. Bhavika Patel", role: "Clinician" },
  { name: "Deepti Mehra", role: "Practice Manager and Health Care Assistant" },
  { name: "Barbara Dziobek-Weir", role: "Assistant Practitioner" },
  { name: "Aanya Mehra", role: "Healthcare Assistant" },
];

const STAFF_RIGHT_COLUMN = [
  { name: "Riza-Mae", role: "Healthcare Assistant" },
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

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <NhsHeader activeTab="Home" showSubBar />

      <main className="flex-1">
        {/* 1. Full-Bleed Hero Photograph (100vh on desktop, balanced on tablet/mobile) */}
        <section
          aria-label="Interface Clinic Consultation"
          className="w-full min-h-[340px] sm:min-h-[420px] lg:min-h-screen bg-cover bg-top bg-no-repeat"
          style={{ backgroundImage: "url('/images/nhs-hero.jpeg')" }}
        />

        {/* 2. Clinic Overview & CQC Rating Card */}
        <section className="w-full bg-white">
          <div className="w-[92%] max-w-[1360px] mx-auto">
            {/* Header Row */}
            <div className="mt-[40px] lg:mt-[50px] mb-[25px] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="lg:max-w-[58%]">
                <h1 className="text-[34px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.2] text-black">
                  Clinic Overview
                </h1>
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

            {/* Body Row: 2-Column Split */}
            <div className="grid grid-cols-1 lg:grid-cols-[57%_41%] gap-10 lg:gap-[2%] items-start pb-8">
              {/* Left Info Column */}
              <div className="lg:pl-[45px]">
                {/* Heading 1: Services for NHS-referred Patients */}
                <div className="flex items-start gap-3 lg:-ml-[45px]">
                  <FileText
                    className="w-[30px] h-[30px] text-[#005EB8] shrink-0 mt-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <h2 className="text-[24px] sm:text-[28px] lg:text-[32px] font-semibold leading-[1.2] text-black">
                    Services for NHS-referred Patients:
                  </h2>
                </div>

                <p className="text-[17px] lg:text-[20px] font-normal leading-[1.5] tracking-[0.5px] text-black mt-4">
                  Since 2010, Interface Specialist Care Limited has been
                  delivering medical services to both NHS and private patients.
                  Our core focus is on treating patients referred by primary and
                  secondary care NHS services. We work closely with referring
                  GPs and consultant colleagues to ensure a high standard of
                  care and service.
                </p>

                <ul className="mt-5 ml-[10px] space-y-2.5">
                  {OVERVIEW_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-2.5 text-[16px] font-semibold text-black hover:text-[#005EB8] transition-colors"
                      >
                        <ArrowRightCircle
                          className="w-[18px] h-[18px] text-[#005EB8] shrink-0"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span className="underline">{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>

                {/* Heading 2: Clinic Locations */}
                <div className="flex items-start gap-3 lg:-ml-[45px] mt-10">
                  <MapPin
                    className="w-[30px] h-[30px] text-[#005EB8] shrink-0 mt-1"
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
                    href="/nhs-patients/contact-us/"
                    className="inline-block bg-[#005EB8] hover:bg-[#004B93] text-white text-[16px] font-semibold leading-none px-[24px] py-[12px] rounded-[5px] shadow-[0_0_10px_0_rgba(0,0,0,0.5)] transition-colors"
                  >
                    Clinic Location Information
                  </Link>
                </div>
              </div>

              {/* Right Column: CQC Rating Card */}
              <div className="w-full max-w-[480px] lg:ml-auto bg-[#EEEEEE] rounded-[1.1rem] p-[24px] sm:p-[30px] shadow-[-2px_-2px_12px_3px_rgba(0,0,0,0.2)]">
                {/* Green CQC Header */}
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

                {/* 5-Category Checklist */}
                <div className="py-7 px-2 grid grid-cols-2 gap-x-6 gap-y-3">
                  <ul className="space-y-3">
                    {CQC_LEFT_ITEMS.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-[16px] font-normal text-black"
                      >
                        <Check
                          className="w-[18px] h-[18px] text-[#005EB8] shrink-0"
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
                          className="w-[18px] h-[18px] text-[#005EB8] shrink-0"
                          strokeWidth={3}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* See Report Button */}
                <a
                  href="https://www.cqc.org.uk/location/1-12611257514/inspection-summary"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-[#004B93] hover:bg-[#005EB8] text-white text-[16px] font-medium leading-none text-center py-[15px] px-[10px] rounded-[5px] shadow-[0_0_10px_0_#00509C] transition-colors"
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
          {/* Mobile readability wash only; desktop preserves exact baked-in JPEG fade */}
          <div className="w-full h-full bg-white/85 lg:bg-transparent py-12 lg:py-16">
            <div className="w-[92%] max-w-[1360px] mx-auto">
              <div className="w-full lg:w-[58%]">
                <h2 className="text-[28px] lg:text-[32px] font-semibold leading-[1.2] text-black mb-4">
                  Our Staff
                </h2>

                <div className="text-[16px] lg:text-[19.2px] font-normal leading-[1.5] tracking-[0.5px] text-black space-y-4 mb-6">
                  <p>
                    Interface Specialist Care is led by Dr Manu Mehra with a
                    highly trained clinical team specialising in the diagnosis
                    and treatment of skin lesions and conditions and their
                    surgical and medical management.
                  </p>
                  <p>
                    Our approach is rooted in careful assessment, clear
                    explanation to our patients and offering personalised
                    treatment plans that are safe, evidence-based, and take into
                    account each patient&rsquo;s individual needs.
                  </p>
                </div>

                {/* 2-Column Staff Directory */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-[15px] lg:text-[16px] font-medium leading-[1.45] text-black">
                  <ul className="space-y-3">
                    {STAFF_LEFT_COLUMN.map((person) => (
                      <li key={person.name}>
                        <strong className="block font-bold">
                          {person.name}
                        </strong>
                        <span className="block font-medium">{person.role}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-3">
                    {STAFF_RIGHT_COLUMN.map((person) => (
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

        {/* 4. EmbedSocial Google Reviews Widget */}
        <GoogleReviewsWidget />
      </main>

      <NhsFooter />
    </div>
  );
}
