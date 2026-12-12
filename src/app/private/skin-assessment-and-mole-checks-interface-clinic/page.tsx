import { buildPageMetadata, SITE_URL } from "@/lib/seo";
import { JsonLdScript } from "@/components/seo/JsonLd";
import Link from "next/link";
import { PrivateHeader } from "@/components/private/PrivateHeader";
import { NhsPageTitleBanner } from "@/components/nhs/NhsPageTitleBanner";
import {
  PrivateFaqAccordion,
  type FaqItem,
} from "@/components/private/PrivateFaqAccordion";
import { PrivateFooter } from "@/components/private/PrivateFooter";

export const metadata = buildPageMetadata({
  path: "/private/skin-assessment-and-mole-checks-interface-clinic/",
  title: 'Skin Assessments & Mole Checks | Interface Clinic',
  description: 'Professional skin assessments and mole checks at Interface Clinic, with careful evaluation and clear patient guidance.',
  ogImage: "/images/private/skin-assessment-feature.jpg",
});

const MOLE_CHECK_FAQS: FaqItem[] = [
  {
    question:
      "What happens if you find a suspicious mole or other skin lesion as a result of the examination?",
    answers: [
      "We mark the lesion and take a photograph of it.",
      "You have the choice of further management privately or on the NHS.",
      "We give you a clinic summary which you can take to your GP and seek their advice on NHS treatment and referral. We can email most GP practices in our locality on your behalf also. It is helpful if you also have the email address your GP accepts confidential information on. We do not email information to external, non NHS email addresses.",
      "In some cases where the degree of suspicion is low, we may advise that the mole be left alone for now and then reassessed in 3 months’ time. If there are any changes at that stage then it can be removed.",
    ],
  },
  {
    question:
      "Can I have the lesion removed at the Interface Clinic by yourselves?",
    answers: [
      "We can offer you biopsy of the lesion and histological analysis. Quite often the biopsy procedure is full removal of the lesion but sometimes, and in appropriate cases, it means taking a part of the lesion to send for analysis to see if it is cancerous or benign. The choice of procedure would be fully explained to you before carrying it out.",
    ],
  },
  {
    question: "What is mole mapping?",
    answers: [
      "Mole mapping is a taking of photographs of sections of body to show moles on the skin.",
      "Mole mapping can be a useful aid in monitoring moles, particularly in individuals who have many of them. It is only useful if regular monitoring is being carried out, by an experienced dermatologist, so that these pictures are being used for comparison at later dates.",
      "For individuals with fewer moles, it is more useful to photograph the individual lesions.",
      "We can arrange mole mapping if needed.",
    ],
  },
  {
    question:
      "Where can I get information on monitoring my skin lesions myself?",
    answers: [
      <span key="abcde-leaflet">
        Information can be found{" "}
        <a
          href="https://www.skinhealthinfo.org.uk/wp-content/uploads/2020/10/ABCDEasy-Leaflet.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#771D39] font-semibold underline hover:text-[#550921]"
        >
          here
        </a>
        .
      </span>,
    ],
  },
];

const ALTERNATIVE_NAMES = [
  "Mole Check",
  "Skin Cancer Examination",
  "Skin Lesion Assessment",
  "Skin Examination",
  "Skin Lesion Screening",
];

const MOLE_CHECK_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalProcedure",
      name: "Top-to-Toe Skin Cancer Assessment & Mole Check",
      description:
        "Professional skin assessments and mole checks at Interface Clinic, carried out by experienced NHS dermatologists with a chaperone present throughout.",
      url: `${SITE_URL}/private/skin-assessment-and-mole-checks-interface-clinic/`,
      provider: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What happens if you find a suspicious mole or other skin lesion as a result of the examination?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We mark the lesion and take a photograph of it. You have the choice of further management privately or on the NHS. We give you a clinic summary which you can take to your GP and seek their advice on NHS treatment and referral.",
          },
        },
        {
          "@type": "Question",
          name: "Can I have the lesion removed at the Interface Clinic by yourselves?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We can offer you biopsy of the lesion and histological analysis. The choice of procedure would be fully explained to you before carrying it out.",
          },
        },
        {
          "@type": "Question",
          name: "What is mole mapping?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Mole mapping is taking photographs of sections of the body to show moles on the skin for comparison at later dates by an experienced dermatologist. We can arrange mole mapping if needed.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I get information on monitoring my skin lesions myself?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Information can be found in the British Association of Dermatologists ABCDEasy Leaflet at https://www.skinhealthinfo.org.uk/wp-content/uploads/2020/10/ABCDEasy-Leaflet.pdf.",
          },
        },
      ],
    },
  ],
};

export default function SkinAssessmentAndMoleChecksPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <JsonLdScript data={MOLE_CHECK_JSON_LD} />
      <PrivateHeader activeTab="None" showSubBar subBarVariant="services" />

      <main className="flex-1">
        <NhsPageTitleBanner title="Skin Assessments and Mole Checks" />

        {/* 2-Column Overview */}
        <section className="w-full bg-white py-8 lg:py-12">
          <div className="w-[92%] max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            <div className="space-y-5">
              <h2 className="text-[26px] lg:text-[32px] font-semibold leading-[1.2] text-black">
                Skin Assessment And Mole Checks
              </h2>
              <div className="overflow-hidden rounded-[8px] shadow-[0_2px_14px_rgba(0,0,0,0.12)]">
                <img
                  src="/images/private/skin-assessment-feature.jpg"
                  alt="Skin Assessment and Mole Checks"
                  width={1600}
                  height={900}
                  className="w-full h-auto object-cover block"
                />
              </div>
            </div>

            <div className="space-y-4 text-[17px] lg:text-[18px] leading-[1.6] text-black">
              <p>
                A full top to toe skin cancer assessment looks not just at
                coloured moles but also other skin lesions that may possibly be
                a problem.
              </p>
              <p>
                The majority of skin cancers arise from skin lesions that are
                not dark moles and a full skin cancer assessment should be able
                to highlight these lesions too.
              </p>
              <p>
                Our skin cancer assessments are carried out by experienced
                dermatologists who run skin cancer assessment and skin lesions
                clinics within the NHS.
              </p>
              <p>
                Again, it is important to point out that if you are concerned
                about a skin lesion which is rapidly changing or becoming
                symptomatic then please see your GP first.
              </p>
              <p>
                If generally concerned about your moles or have not had the
                reassurance you were looking for on a particular lesion then
                please book an appointment with us.
              </p>
              <p>
                It is very often the case that screening for moles and
                suspicious skin lesions is not offered on the NHS unless there
                are defined, guideline medical reasons for having regular skin
                assessments.
              </p>
            </div>
          </div>
        </section>

        {/* Procedure Band (#EEEEEE) */}
        <section className="w-full bg-[#EEEEEE] py-10 lg:py-12">
          <div className="w-[92%] max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[32%_64%] gap-6 lg:gap-[4%] items-center">
            <h2 className="text-[28px] lg:text-[32px] font-semibold leading-[1.2] text-black">
              Procedure
            </h2>
            <p className="text-[17px] lg:text-[18px] leading-[1.6] text-black">
              It is entirely your choice if you want to show us one skin
              lesion, particular ones or have a full top to toe skin check. A
              chaperone is present throughout the skin cancer assessments and
              consultations.
            </p>
          </div>
        </section>

        {/* Centered Image Section */}
        <section className="w-full bg-white py-10 lg:py-12">
          <div className="w-[92%] max-w-[540px] mx-auto">
            <img
              src="/images/private/mole-check-patients.jpg"
              alt="Mole Check Patient Consultation"
              width={512}
              height={512}
              className="w-full h-auto rounded-[10px] shadow-[0_2px_14px_rgba(0,0,0,0.12)] block"
            />
          </div>
        </section>

        {/* FAQs 2-Column Section */}
        <section className="w-full bg-white py-10 lg:py-14">
          <div className="w-[92%] max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[32%_64%] gap-10 lg:gap-[4%] items-start">
            <div className="space-y-4">
              <h2 className="text-[30px] lg:text-[36px] font-bold leading-[1.2] text-black">
                FAQs
              </h2>
              <p className="text-[17px] text-black/85">
                Answers to your frequently asked questions…
              </p>
              <div className="pt-2">
                <Link
                  href="/private/contact-us/"
                  className="inline-block bg-[#550921] hover:bg-[#771D39] text-white text-[16px] font-semibold leading-none px-[26px] py-[13px] rounded-[5px] shadow-[0_0_10px_0_rgba(85,9,33,0.4)] transition-colors"
                >
                  Contact us
                </Link>
              </div>
            </div>

            <PrivateFaqAccordion items={MOLE_CHECK_FAQS} />
          </div>
        </section>

        {/* Alternative Names Band (#EEEEEE) */}
        <section className="w-full bg-[#EEEEEE] py-10 lg:py-12">
          <div className="w-[92%] max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[44%_52%] gap-6 lg:gap-[4%] items-center">
            <h2 className="text-[24px] lg:text-[28px] font-semibold leading-[1.3] text-black">
              Alternative Names for Top-To-Toe Skin Cancer Assessment
            </h2>
            <ul className="space-y-2.5 text-[17px] text-black list-disc pl-6 marker:text-[#771D39]">
              {ALTERNATIVE_NAMES.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <PrivateFooter />
    </div>
  );
}
