import { NHS_PREVIEW_LINKS } from "@/data/nhs-preview-navigation";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { NhsFooter } from "@/components/nhs/NhsFooter";
import { ArticleHeader } from "@/components/redesign/article/ArticleHeader";
import { type ArticleTocItem } from "@/components/redesign/article/ArticleToc";
import {
  ArticleLayout,
  ArticleSection as Section,
  ArticleSubheading,
} from "@/components/redesign/article/ArticleLayout";
import { LocationMap, type MapLocation } from "@/components/redesign/article/LocationMap";
import { Container } from "@/components/redesign/ui";
import { buildPageMetadata } from "@/lib/seo";

/**
 * Redesigned Sutton & Merton GP-referred page, served at
 * /nhs-patients/sutton-and-merton-gp-referred-patients-new/ for client review.
 * Copy is word-for-word from /nhs-patients/sutton-and-merton-gp-referred-patients/.
 * Preview only: noindex and not in the sitemap. When it goes live, move it
 * over the original route, switch path back and drop noIndex.
 */
export const metadata = buildPageMetadata({
  path: "/nhs-patients/sutton-and-merton-gp-referred-patients-new/",
  title: "Sutton & Merton GP Referrals | Interface Clinic NHS",
  description:
    "Information for Sutton and Merton GP-referred NHS patients attending Interface Clinic for specialist care.",
  noIndex: true,
});

const TOC_ITEMS: ArticleTocItem[] = [
  { id: "the-referral-process", label: "The Referral Process" },
  { id: "the-initial-assessment", label: "The Initial Assessment" },
  { id: "minor-surgery-operations", label: "Minor Surgery Operations" },
  { id: "duration-and-anaesthetic", label: "Duration and Anaesthetic", level: 1 },
  { id: "allergies-and-reactions", label: "Allergies and Reactions", level: 1 },
  { id: "anaesthetic-effects", label: "Anaesthetic Effects", level: 1 },
  { id: "pre-appointment-preparations", label: "Pre-Appointment Preparations", level: 1 },
  { id: "staff-and-patient-sensitivities", label: "Staff and Patient Sensitivities", level: 1 },
  { id: "post-surgery-care-and-restrictions", label: "Post-Surgery Care and Restrictions", level: 1 },
  { id: "reporting", label: "Reporting", level: 1 },
  { id: "results-and-aftercare", label: "Results And Aftercare" },
];

const REFERRAL_STEPS = [
  "Your GP sends us a completed referral form.",
  "We then contact you, by telephone, to book an appointment for an initial assessment. For the majority of cases no treatment is carried out at this initial assessment appointment unless you are otherwise told by our staff.",
  "Once you have agreed on an appointment time and date suitable for you, a confirmation of the appointment will be sent to you by text message or, in some instances by letter. We are aiming to be a paperless practice as much as possible.",
];

const LOCATIONS: MapLocation[] = [
  {
    id: "interface-clinic",
    name: "The Interface Clinic",
    address: "55 Carshalton Road, Sutton, SM1 4LH",
    note: "(Ample Pay and Display parking on Lind Road.)",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=The%20Interface%20Clinic%2055%20Carshalton%20Road%2C%20Sutton.%20SM1%204LH&t=m&z=18&output=embed&iwloc=near",
  },
  {
    id: "cricket-green",
    name: "Cricket Green Medical Centre",
    address: "75-79 Miles Road Mitcham CR4 3DA",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=75-79%20Miles%20Rd%2C%20Mitcham%20CR4%203DA%2C%20United%20Kingdom&t=m&z=18&output=embed&iwloc=near",
  },
];

export default function SuttonAndMertonGpReferredPatientsNewPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <NhsHeader subBarStyle="refined" activeTab="Patient Info" showSubBar subBarVariant="patient-info" linkOverrides={NHS_PREVIEW_LINKS} />

      <main className="flex-1">
        <ArticleHeader
          title="Information for Sutton and Merton GP-Referred Patients"
          currentPath="/nhs-patients/sutton-and-merton-gp-referred-patients/"
          crumbs={[
            { label: "Home", href: "/home-new/" },
            { label: "Sutton & Merton GP Referred Patients" },
          ]}
        />

        <ArticleLayout toc={TOC_ITEMS}>
          <Section>
            <h2>Sutton And Merton GP Patients</h2>
            <p>
              This enhanced minor surgery service is commissioned by NHS South West London
              Integrated Care Board (SWL ICB), for patients of Merton and Sutton Borough GP
              practices, to provide treatment of benign, symptomatic skin and subcutaneous lesions
              fulfilling NHS England criteria for treatment within the NHS.
            </p>
          </Section>

          <Section id="the-referral-process">
            <h2>The Referral Process</h2>
            <ol className="space-y-5">
              {REFERRAL_STEPS.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-nhs-blue text-[15px] font-bold text-white"
                  >
                    {i + 1}
                  </span>
                  <span>
                    <span className="sr-only">{i + 1}. </span>
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="the-initial-assessment">
            <h2>The Initial Assessment</h2>
            <p>
              The initial, first appointment is to assess the lesion for its suitability for
              treatment in our service and to send a request, with the information gathered at this
              appointment, to South West London Integrated Care Board&rsquo;s Prior Approval Panel
              who decide whether a treatment should be offered on the NHS.
            </p>
            <p>
              The Prior Approvals Panel return their decision within 5 days on average. When we hear
              back from them, we contact you and let you know whether you have been approved for
              treatment or declined.
            </p>
            <p className="border-l-2 border-nhs-blue pl-4 font-medium text-ink">
              If approved, we will book you in for the procedure.
            </p>
            <p>
              In a few cases, the problem you have been referred for may not be suitable for
              treatment by us and may require referral to a different specialty or hospital. In this
              case we will refer you back to your GP.
            </p>
          </Section>

          <Section id="minor-surgery-operations">
            <h2>Minor Surgery Operations</h2>
            <p>
              The procedure will be discussed with you at the appointment before any treatment is
              carried out, and you can ask any questions you may have.
            </p>

            <ArticleSubheading id="duration-and-anaesthetic">Duration and Anaesthetic</ArticleSubheading>
            <p>
              Benign lesion minor surgery procedures are small and typically take 10-40 minutes to
              complete. Local anaesthetic is applied directly to the lesion with a fine needle. The
              local anaesthetic used is Lignocaine with Adrenaline (the same as used by dentists) or
              plain Lignocaine.
            </p>

            <ArticleSubheading id="allergies-and-reactions">Allergies and Reactions</ArticleSubheading>
            <p>
              If you have had a reaction to these local anaesthetics before, please let your GP know
              when you see them initially for the referral, and also inform our staff when you make
              the booking. We will try to provide an alternative.
            </p>

            <ArticleSubheading id="anaesthetic-effects">Anaesthetic Effects</ArticleSubheading>
            <p>
              There are no sedatives or drowsiness-causing compounds used in our practice. The
              anaesthetic will not affect your critical faculties or ability to drive.
            </p>

            <ArticleSubheading id="pre-appointment-preparations">Pre-Appointment Preparations</ArticleSubheading>
            <p>
              Please remove rings prior to the appointment for lesions on the hands/fingers. If you
              take any anticoagulants or antithrombotics (blood thinning medication), please inform
              your GP during the initial referral and also notify our staff member booking your
              appointment.
            </p>

            <ArticleSubheading id="staff-and-patient-sensitivities">Staff and Patient Sensitivities</ArticleSubheading>
            <p>
              Mr. Mehra works with a female nurse/assistant. We strive to be respectful of our
              patients&rsquo; needs and sensitivities.
            </p>

            <ArticleSubheading id="post-surgery-care-and-restrictions">
              Post-Surgery Care and Restrictions
            </ArticleSubheading>
            <p>
              Dressings are applied to the area after surgery and should be kept on and dry for
              typically two days. It is advisable to wash hair and take a shower before the procedure
              if needed. Any special instructions, such as no heavy lifting or prolonged walking, will
              be provided at the appointment. For surgery on the foot, we advise not driving
              immediately after the procedure or using public transport to go home. Please note we
              are not able to issue certificates for time off work.
            </p>

            <ArticleSubheading id="reporting">Reporting</ArticleSubheading>
            <p>A report of your appointment/procedure will be sent to your GP.</p>
          </Section>

          <Section id="results-and-aftercare">
            <h2>Results And Aftercare</h2>
            <p>
              Following the procedure, aftercare instructions will be given to you. We advise you
              keep the surgical wound dry for 48 hours.
            </p>
            <p>
              If you have any concerns after the procedure please contact your GP&rsquo;s surgery in
              the first instance.
            </p>
            <p>
              General wound care such as dressings change are by your GP&rsquo;s practice and we will
              advise you of the after care and management plan following your treatment.
            </p>
            <p>
              Stitches are not always needed. If your procedure requires stitches that need removal,
              this will be by your own GP&rsquo;s Practice Nurse and you will need to book an
              appointment for this.
            </p>
            <p>
              If a specimen is required to be sent for histology, the results of the histology are
              sent to your GP. Results typically take 4 weeks to come back. Any inquiries regarding
              histology results are to be directed to your GP&rsquo;s Practice.
            </p>
          </Section>
        </ArticleLayout>

        <section aria-label="Clinic Locations and Maps" className="border-t border-line py-14 sm:py-20">
          <Container>
            <LocationMap locations={LOCATIONS} />
          </Container>
        </section>
      </main>

      <NhsFooter linkOverrides={NHS_PREVIEW_LINKS} />
    </div>
  );
}
