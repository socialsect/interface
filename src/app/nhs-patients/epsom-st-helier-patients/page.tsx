import { buildPageMetadata } from "@/lib/seo";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { NhsPageTitleBanner } from "@/components/nhs/NhsPageTitleBanner";
import {
  StickyTocSidebar,
  type TocItem,
} from "@/components/nhs/StickyTocSidebar";
import {
  CompactLocationMapTabs,
  type CompactLocationTab,
} from "@/components/nhs/LocationMapTabs";
import { NhsFooter } from "@/components/nhs/NhsFooter";

export const metadata = buildPageMetadata({
  path: "/nhs-patients/epsom-st-helier-patients/",
  title: 'Epsom & St Helier NHS Patients | Interface Clinic',
  description: 'Information for Epsom and St Helier NHS patients referred to Interface Clinic for dermatology and minor surgery care.',
});

const TOC_ITEMS: TocItem[] = [
  { id: "appointment-booking", label: "Appointment Booking", indent: 0 },
  {
    id: "the-minor-surgery-procedure",
    label: "The Minor Surgery Procedure",
    indent: 0,
  },
  { id: "duration-and-anaesthetic", label: "Duration and Anaesthetic", indent: 1 },
  { id: "allergies-and-reactions", label: "Allergies and Reactions", indent: 1 },
  { id: "anaesthetic-effects", label: "Anaesthetic Effects", indent: 1 },
  {
    id: "pre-appointment-preparations",
    label: "Pre-Appointment Preparations",
    indent: 1,
  },
  {
    id: "staff-and-patient-sensitivities",
    label: "Staff and Patient Sensitivities",
    indent: 1,
  },
  {
    id: "post-surgery-care-and-restrictions",
    label: "Post-Surgery Care and Restrictions",
    indent: 1,
  },
  { id: "results-and-aftercare", label: "Results And Aftercare", indent: 0 },
];

const LOCATION_TABS: CompactLocationTab[] = [
  {
    id: "interface-clinic",
    name: "The Interface Clinic",
    address: "55 Carshalton Road, Sutton, SM1 4LH",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=The%20Interface%20Clinic%2055%20Carshalton%20Road%2C%20Sutton.%20SM1%204LH&t=m&z=18&output=embed&iwloc=near",
  },
  {
    id: "leatherhead",
    name: "Leatherhead Community Hospital",
    address: "Poplar Road, Leatherhead, KT22 8SD",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Leatherhead%20Community%20Hospital%2C%20Poplar%20Road%2C%20Leatherhead%2C%20KT22%208SD&t=m&z=17&output=embed&iwloc=near",
  },
];

export default function EpsomStHelierPatientsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <NhsHeader
        activeTab="Patient Info"
        showSubBar
        subBarVariant="patient-info"
      />

      <main className="flex-1">
        <NhsPageTitleBanner title="Information for Epsom and St Helier NHS Patients" />

        <section className="w-full bg-white py-6 lg:py-10">
          <div className="w-[92%] max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[30%_66%] gap-10 lg:gap-[4%] items-start">
            <StickyTocSidebar items={TOC_ITEMS} />

            <div className="space-y-8 text-[17px] lg:text-[18px] leading-[1.6] tracking-[0.25px] text-black">
              <div className="space-y-4">
                <h2 className="text-[26px] lg:text-[32px] font-semibold leading-[1.2] text-black">
                  Epsom And St Helier Referred Patients
                </h2>
                <p>
                  Interface Specialist Care has a Service Level Agreement with
                  the Department of Dermatology of Epsom and St Heliers
                  Hospitals NHS Trust to provide minor surgical procedures and
                  consultation appointments for their patients.
                </p>
                <p className="font-medium">
                  We cannot treat children below the age of 13 years.
                </p>
              </div>

              <div id="appointment-booking" className="scroll-mt-8 space-y-3">
                <h2 className="text-[24px] lg:text-[28px] font-semibold leading-[1.2] text-black">
                  Appointment Booking
                </h2>
                <p>
                  The appointment is booked by the administrative staff of the
                  Department of Dermatology at Epsom and St Helier Hospitals and
                  all appointment queries are dealt by them.
                </p>
                <div className="space-y-1.5 pt-1">
                  <p>
                    St Helier Hospital Telephone:{" "}
                    <a
                      href="tel:02082963110"
                      className="text-[#005EB8] font-semibold underline hover:text-[#004B93]"
                    >
                      0208 296 3110
                    </a>
                  </p>
                  <p>
                    Epsom Hospital Telephone:{" "}
                    <a
                      href="tel:01372735120"
                      className="text-[#005EB8] font-semibold underline hover:text-[#004B93]"
                    >
                      01372 735 120
                    </a>
                  </p>
                  <p>
                    Email:{" "}
                    <a
                      href="mailto:dermatology-sth@nhs.net"
                      className="text-[#005EB8] font-semibold underline hover:text-[#004B93]"
                    >
                      dermatology-sth@nhs.net
                    </a>
                  </p>
                </div>
              </div>

              <div
                id="the-minor-surgery-procedure"
                className="scroll-mt-8 space-y-3"
              >
                <h2 className="text-[24px] lg:text-[28px] font-semibold leading-[1.2] text-black">
                  The Minor Surgery Procedure
                </h2>
                <p>
                  The procedure will be discussed with you at the appointment
                  before any treatment is carried out, and you can ask any
                  questions you may have.
                </p>
              </div>

              <div
                id="duration-and-anaesthetic"
                className="scroll-mt-8 space-y-3"
              >
                <h2 className="text-[22px] lg:text-[26px] font-semibold leading-[1.2] text-black">
                  Duration and Anaesthetic
                </h2>
                <p>
                  Minor surgery procedures are small and typically take 20-60
                  minutes to complete. Local anaesthetic is applied directly to
                  the lesion with a fine needle. The local anaesthetic used is
                  Lignocaine with Adrenaline – the same as used by dentists, or
                  we may use plain Lignocaine.
                </p>
              </div>

              <div
                id="allergies-and-reactions"
                className="scroll-mt-8 space-y-3"
              >
                <h2 className="text-[22px] lg:text-[26px] font-semibold leading-[1.2] text-black">
                  Allergies and Reactions
                </h2>
                <p>
                  If you have had a reaction to these local anaesthetics before,
                  please let your Dermatology Consultant know prior to your
                  minor surgery appointment date with us, and we will try to get
                  an alternative.
                </p>
              </div>

              <div id="anaesthetic-effects" className="scroll-mt-8 space-y-3">
                <h2 className="text-[22px] lg:text-[26px] font-semibold leading-[1.2] text-black">
                  Anaesthetic Effects
                </h2>
                <p>
                  There are no sedatives or drowsiness-causing compounds used in
                  our practice. The anaesthetic will not affect your critical
                  faculties or ability to drive.
                </p>
              </div>

              <div
                id="pre-appointment-preparations"
                className="scroll-mt-8 space-y-3"
              >
                <h2 className="text-[22px] lg:text-[26px] font-semibold leading-[1.2] text-black">
                  Pre-Appointment Preparations
                </h2>
                <p>
                  Please remove rings prior to the appointment for lesions on
                  the hands/fingers. If you take any anticoagulants or
                  antithrombotics (blood thinning medication), please tell the
                  Dermatologist you see at the hospital.
                </p>
              </div>

              <div
                id="staff-and-patient-sensitivities"
                className="scroll-mt-8 space-y-3"
              >
                <h2 className="text-[22px] lg:text-[26px] font-semibold leading-[1.2] text-black">
                  Staff and Patient Sensitivities
                </h2>
                <p>
                  Mr. Mehra works with a female nurse/assistant. We strive to be
                  respectful of our patients&rsquo; needs and sensitivities.
                </p>
              </div>

              <div
                id="post-surgery-care-and-restrictions"
                className="scroll-mt-8 space-y-3"
              >
                <h2 className="text-[22px] lg:text-[26px] font-semibold leading-[1.2] text-black">
                  Post-Surgery Care and Restrictions
                </h2>
                <p>
                  Dressings are applied to the area after surgery and should be
                  kept on and dry for typically two days. It is advisable to
                  wash hair and take a shower before the procedure if needed.
                  Any special instructions, such as no heavy lifting or
                  prolonged walking, will be provided at the appointment. For
                  surgery on the foot, we advise not driving or using public
                  transport immediately after the procedure. Please note we are
                  not able to issue certificates for time off work.
                </p>
              </div>

              <div id="results-and-aftercare" className="scroll-mt-8 space-y-4">
                <h2 className="text-[24px] lg:text-[28px] font-semibold leading-[1.2] text-black">
                  Results And Aftercare
                </h2>
                <p>
                  Following the procedure, aftercare instructions will be given
                  to you. We ask you keep the surgical wound dry for 48 hours.
                </p>
                <p>
                  If you have any concerns after the procedure please contact
                  your GP&rsquo;s surgery in the first instance.
                </p>
                <p>
                  General wound care such as dressings change are by your
                  GP&rsquo;s practice and we will advise you of the after care
                  and management plan following your treatment.
                </p>
                <p>
                  Stitches are not always needed and some, but not all, wounds
                  can be closed with absorbable sutures only. Many wounds
                  require both absorbable and removable sutures.
                </p>
                <p>
                  If your procedure requires stitches that need removal, this
                  will be by your own GP&rsquo;s Practice Nurse and you will
                  need to book an appointment for this.
                </p>
                <p>
                  If there are any issues postoperatively that your GP&rsquo;s
                  practice feel require more help, then a wound review clinic at
                  St Heliers Hospital is also available.
                </p>
                <p>
                  If a specimen is required to be sent for histology, the
                  results of the histology will be given to you by the
                  dermatology consultant who referred you for the procedure.
                  Results typically take up to 4 weeks to come back. Any
                  inquiries regarding histology results are to be directed to
                  the department of dermatology, Epsom and St Heliers Hospitals
                  NHS Trust.
                </p>
              </div>
            </div>
          </div>
        </section>

        <CompactLocationMapTabs tabs={LOCATION_TABS} />
      </main>

      <NhsFooter />
    </div>
  );
}
