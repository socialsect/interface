import { buildPageMetadata } from "@/lib/seo";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import {
  StickyTocSidebar,
  type TocItem,
} from "@/components/nhs/StickyTocSidebar";
import { NhsFooter } from "@/components/nhs/NhsFooter";

export const metadata = buildPageMetadata({
  path: "/nhs-patients/general-patient-information/",
  title: 'General Patient Information | Interface Clinic',
  description: 'Access general patient information for Interface Clinic’s NHS services. Learn about appointments, preparation, aftercare, and accessibility.',
  ogImage: "/images/general-patient-hero.jpeg",
});

const TOC_ITEMS: TocItem[] = [
  {
    id: "general-patient-information",
    label: "General Patient Information",
    indent: 0,
  },
  { id: "general-info", label: "General Info", indent: 1 },
  {
    id: "food-and-drink-restrictions",
    label: "Food and Drink Restrictions",
    indent: 2,
  },
  { id: "bathing-and-showering", label: "Bathing and Showering", indent: 2 },
  {
    id: "procedures-on-legs-and-feet",
    label: "Procedures on Legs and Feet",
    indent: 2,
  },
  {
    id: "relatives-and-escorts-in-theatre",
    label: "Relatives and Escorts in Theatre",
    indent: 2,
  },
  {
    id: "medical-students-and-medical-observers",
    label: "Medical Students and Medical Observers",
    indent: 2,
  },
  {
    id: "disabled-access-transport-and-interpreters",
    label: "Disabled Access, Transport And Interpreters",
    indent: 0,
  },
  { id: "disabled-access", label: "Disabled Access", indent: 2 },
  {
    id: "transport-and-interpreters",
    label: "Transport and Interpreters",
    indent: 2,
  },
];

export default function GeneralPatientInformationPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <NhsHeader
        activeTab="Patient Info"
        showSubBar
        subBarVariant="patient-info"
      />

      <main className="flex-1">
        {/* Full-Width Consultation Hero Image (640px desktop, no overlay text) */}
        <section
          aria-label="Patient Consultation at Interface Clinic"
          className="w-full min-h-[300px] sm:min-h-[440px] lg:min-h-[640px] bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/general-patient-hero.jpeg')",
          }}
        />

        {/* Sticky TOC + General Patient Info Body */}
        <section className="w-full bg-white py-10 lg:py-14">
          <div className="w-[92%] max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[30%_66%] gap-10 lg:gap-[4%] items-start">
            <StickyTocSidebar items={TOC_ITEMS} />

            <div className="space-y-8 text-[17px] lg:text-[18px] leading-[1.6] tracking-[0.25px] text-black">
              <div
                id="general-patient-information"
                className="scroll-mt-8 space-y-4"
              >
                <h1 className="text-[28px] lg:text-[36px] font-bold leading-[1.2] text-black">
                  General Patient Information
                </h1>
                <p>
                  This enhanced minor surgery service is commissioned by NHS
                  South West London Integrated Care Board (SWL ICB), for
                  patients of Merton and Sutton Borough GP practices, to provide
                  treatment of benign, symptomatic skin and subcutaneous lesions
                  fulfilling NHS England criteria for treatment within the NHS.
                </p>
                <p>
                  SWL ICB commissions this service for patients aged over 18
                  years old.
                </p>
              </div>

              <div id="general-info" className="scroll-mt-8 space-y-3">
                <h2 className="text-[24px] lg:text-[28px] font-semibold leading-[1.2] text-black">
                  General Info
                </h2>
                <p>
                  The procedure will be discussed with you at the appointment
                  before any treatment is carried out, and you can ask any
                  questions you may have.
                </p>
              </div>

              <div
                id="food-and-drink-restrictions"
                className="scroll-mt-8 space-y-3"
              >
                <h2 className="text-[22px] lg:text-[26px] font-semibold leading-[1.2] text-black">
                  Food and Drink Restrictions
                </h2>
                <p>
                  We carry out local anaesthetic procedures with the patient
                  awake. There is no requirement to be nil by mouth or to fast
                  before the procedure.
                </p>
              </div>

              <div id="bathing-and-showering" className="scroll-mt-8 space-y-3">
                <h2 className="text-[22px] lg:text-[26px] font-semibold leading-[1.2] text-black">
                  Bathing and Showering
                </h2>
                <p>
                  We advise you do not get the postoperative dressings and wound
                  wet for 2 days. It is best to take a shower or bath before the
                  appointment. For procedures on the hands, we request you have
                  some washing up gloves (Marigold, etc.) at home to use when
                  doing essential activities that require water.
                </p>
              </div>

              <div
                id="procedures-on-legs-and-feet"
                className="scroll-mt-8 space-y-3"
              >
                <h2 className="text-[22px] lg:text-[26px] font-semibold leading-[1.2] text-black">
                  Procedures on Legs and Feet
                </h2>
                <p>
                  We do not recommend you walk back home or take public
                  transport if you&rsquo;re coming to have removal of a lesion
                  or biopsy on the leg (below the knee) or foot. This is to
                  minimize the risk of postoperative bleeding. If possible,
                  please ask someone to bring you for the procedure itself or
                  organize a taxi back from the clinic. We do appreciate this is
                  not always possible, but please do your best. Walking back is
                  not an issue with freezing or curettage and cautery of lesions
                  on the legs and feet.
                </p>
              </div>

              <div
                id="relatives-and-escorts-in-theatre"
                className="scroll-mt-8 space-y-3"
              >
                <h2 className="text-[22px] lg:text-[26px] font-semibold leading-[1.2] text-black">
                  Relatives and Escorts in Theatre
                </h2>
                <p>
                  Space in theatre can be limited and our air extraction system
                  works better with fewer people in the room. We allow one
                  person to accompany the patient in the theatre if essential.
                  Examples would be children, elderly patients who require help
                  from a caregiver, patients with mental capacity issues,
                  patients who suffer from anxiety or panic disorder where an
                  escort would help, and those with language difficulties. Our
                  staff try to be as accommodating as possible, but please
                  respect the above safety reasons when deciding to bring
                  somebody into theatre with you. Very young children are not
                  allowed in theatre and we request you make arrangements to
                  have them accompanied in the waiting room or arrange
                  childcare.
                </p>
              </div>

              <div
                id="medical-students-and-medical-observers"
                className="scroll-mt-8 space-y-3"
              >
                <h2 className="text-[22px] lg:text-[26px] font-semibold leading-[1.2] text-black">
                  Medical Students and Medical Observers
                </h2>
                <p>
                  We are a medical training practice and regularly have
                  qualified doctors wishing to further themselves in minor
                  surgery, medical students, and work experience students
                  observing in theatre. Your cooperation in helping these
                  doctors (and future doctors) train by allowing them to observe
                  your treatment would be greatly appreciated, but if you do not
                  want an observer present, please let our staff know.
                </p>
              </div>

              <div
                id="disabled-access-transport-and-interpreters"
                className="scroll-mt-8 pt-2"
              >
                <h2 className="text-[24px] lg:text-[28px] font-semibold leading-[1.2] text-black">
                  Disabled Access, Transport And Interpreters
                </h2>
              </div>

              <div id="disabled-access" className="scroll-mt-8 space-y-3">
                <h2 className="text-[22px] lg:text-[26px] font-semibold leading-[1.2] text-black">
                  Disabled Access
                </h2>
                <p>
                  All 3 of our venues at Sutton, Leatherhead, and Mitcham have
                  wheelchair access and disabled toilet facilities.
                </p>
              </div>

              <div
                id="transport-and-interpreters"
                className="scroll-mt-8 space-y-3"
              >
                <h2 className="text-[22px] lg:text-[26px] font-semibold leading-[1.2] text-black">
                  Transport and Interpreters
                </h2>
                <p>
                  We cannot arrange transport or interpreters. If these two
                  facilities are required, please tell the referring doctor at
                  the time of your initial referral appointment.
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
