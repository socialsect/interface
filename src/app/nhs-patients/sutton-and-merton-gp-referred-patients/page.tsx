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
  path: "/nhs-patients/sutton-and-merton-gp-referred-patients/",
  title: 'Sutton & Merton GP Referrals | Interface Clinic NHS',
  description: 'Information for Sutton and Merton GP-referred NHS patients attending Interface Clinic for specialist care.',
});

const TOC_ITEMS: TocItem[] = [
  { id: "the-referral-process", label: "The Referral Process", indent: 0 },
  { id: "the-initial-assessment", label: "The Initial Assessment", indent: 0 },
  {
    id: "minor-surgery-operations",
    label: "Minor Surgery Operations",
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
  { id: "reporting", label: "Reporting", indent: 1 },
  { id: "results-and-aftercare", label: "Results And Aftercare", indent: 0 },
];

const LOCATION_TABS: CompactLocationTab[] = [
  {
    id: "interface-clinic",
    name: "The Interface Clinic",
    address:
      "55 Carshalton Road, Sutton, SM1 4LH (Ample Pay and Display parking on Lind Road.)",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=The%20Interface%20Clinic%2055%20Carshalton%20Road%2C%20Sutton.%20SM1%204LH&t=m&z=18&output=embed&iwloc=near",
  },
  {
    id: "cricket-green",
    name: "Cricket Green Medical Centre",
    address: "75-79 Miles Road, Mitcham, CR4 3DA",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=75-79%20Miles%20Rd%2C%20Mitcham%20CR4%203DA%2C%20United%20Kingdom&t=m&z=18&output=embed&iwloc=near",
  },
];

export default function SuttonAndMertonGpReferredPatientsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <NhsHeader
        activeTab="Patient Info"
        showSubBar
        subBarVariant="patient-info"
      />

      <main className="flex-1">
        <NhsPageTitleBanner title="Information for Sutton and Merton GP-Referred Patients" />

        <section className="w-full bg-white py-6 lg:py-10">
          <div className="w-[92%] max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[30%_66%] gap-10 lg:gap-[4%] items-start">
            <StickyTocSidebar items={TOC_ITEMS} />

            <div className="space-y-8 text-[17px] lg:text-[18px] leading-[1.6] tracking-[0.25px] text-black">
              <div className="space-y-4">
                <h2 className="text-[26px] lg:text-[32px] font-semibold leading-[1.2] text-black">
                  Sutton And Merton GP Patients
                </h2>
                <p>
                  This enhanced minor surgery service is commissioned by NHS
                  South West London Integrated Care Board (SWL ICB), for
                  patients of Merton and Sutton Borough GP practices, to provide
                  treatment of benign, symptomatic skin and subcutaneous lesions
                  fulfilling NHS England criteria for treatment within the NHS.
                </p>
              </div>

              <div id="the-referral-process" className="scroll-mt-8 space-y-3">
                <h2 className="text-[24px] lg:text-[28px] font-semibold leading-[1.2] text-black">
                  The Referral Process
                </h2>
                <ol className="list-decimal pl-6 space-y-3">
                  <li>Your GP sends us a completed referral form.</li>
                  <li>
                    We then contact you, by telephone, to book an appointment
                    for an initial assessment. For the majority of cases no
                    treatment is carried out at this initial assessment
                    appointment unless you are otherwise told by our staff.
                  </li>
                  <li>
                    Once you have agreed on an appointment time and date
                    suitable for you, a confirmation of the appointment will be
                    sent to you by text message or, in some instances by letter.
                    We are aiming to be a paperless practice as much as
                    possible.
                  </li>
                </ol>
              </div>

              <div
                id="the-initial-assessment"
                className="scroll-mt-8 space-y-4"
              >
                <h2 className="text-[24px] lg:text-[28px] font-semibold leading-[1.2] text-black">
                  The Initial Assessment
                </h2>
                <p>
                  The initial, first appointment is to assess the lesion for its
                  suitability for treatment in our service and to send a
                  request, with the information gathered at this appointment, to
                  South West London Integrated Care Board&rsquo;s Prior Approval
                  Panel who decide whether a treatment should be offered on the
                  NHS.
                </p>
                <p>
                  The Prior Approvals Panel return their decision within 5 days
                  on average. When we hear back from them, we contact you and
                  let you know whether you have been approved for treatment or
                  declined.
                </p>
                <p>If approved, we will book you in for the procedure.</p>
                <p>
                  In a few cases, the problem you have been referred for may not
                  be suitable for treatment by us and may require referral to a
                  different specialty or hospital. In this case we will refer
                  you back to your GP.
                </p>
              </div>

              <div
                id="minor-surgery-operations"
                className="scroll-mt-8 space-y-3"
              >
                <h2 className="text-[24px] lg:text-[28px] font-semibold leading-[1.2] text-black">
                  Minor Surgery Operations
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
                  Benign lesion minor surgery procedures are small and typically
                  take 10-40 minutes to complete. Local anaesthetic is applied
                  directly to the lesion with a fine needle. The local
                  anaesthetic used is Lignocaine with Adrenaline (the same as
                  used by dentists) or plain Lignocaine.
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
                  please let your GP know when you see them initially for the
                  referral, and also inform our staff when you make the booking.
                  We will try to provide an alternative.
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
                  antithrombotics (blood thinning medication), please inform
                  your GP during the initial referral and also notify our staff
                  member booking your appointment.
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
                  surgery on the foot, we advise not driving immediately after
                  the procedure or using public transport to go home. Please
                  note we are not able to issue certificates for time off work.
                </p>
              </div>

              <div id="reporting" className="scroll-mt-8 space-y-3">
                <h2 className="text-[22px] lg:text-[26px] font-semibold leading-[1.2] text-black">
                  Reporting
                </h2>
                <p>A report of your appointment/procedure will be sent to your GP.</p>
              </div>

              <div id="results-and-aftercare" className="scroll-mt-8 space-y-4">
                <h2 className="text-[24px] lg:text-[28px] font-semibold leading-[1.2] text-black">
                  Results And Aftercare
                </h2>
                <p>
                  Following the procedure, aftercare instructions will be given
                  to you. We advise you keep the surgical wound dry for 48
                  hours.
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
                  Stitches are not always needed. If your procedure requires
                  stitches that need removal, this will be by your own
                  GP&rsquo;s Practice Nurse and you will need to book an
                  appointment for this.
                </p>
                <p>
                  If a specimen is required to be sent for histology, the
                  results of the histology are sent to your GP. Results
                  typically take 4 weeks to come back. Any inquiries regarding
                  histology results are to be directed to your GP&rsquo;s
                  Practice.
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
