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
 * Redesigned Epsom & St Helier page, served at
 * /nhs-patients/epsom-st-helier-patients-new/ for client review.
 * Copy is word-for-word from /nhs-patients/epsom-st-helier-patients/.
 * Preview only: noindex and not in the sitemap. When it goes live, move it
 * over the original route, switch path back and drop noIndex.
 */
export const metadata = buildPageMetadata({
  path: "/nhs-patients/epsom-st-helier-patients-new/",
  title: "Epsom & St Helier NHS Patients | Interface Clinic",
  description:
    "Information for Epsom and St Helier NHS patients referred to Interface Clinic for dermatology and minor surgery care.",
  noIndex: true,
});

const TOC_ITEMS: ArticleTocItem[] = [
  { id: "appointment-booking", label: "Appointment Booking" },
  { id: "the-minor-surgery-procedure", label: "The Minor Surgery Procedure" },
  { id: "duration-and-anaesthetic", label: "Duration and Anaesthetic", level: 1 },
  { id: "allergies-and-reactions", label: "Allergies and Reactions", level: 1 },
  { id: "anaesthetic-effects", label: "Anaesthetic Effects", level: 1 },
  { id: "pre-appointment-preparations", label: "Pre-Appointment Preparations", level: 1 },
  { id: "staff-and-patient-sensitivities", label: "Staff and Patient Sensitivities", level: 1 },
  { id: "post-surgery-care-and-restrictions", label: "Post-Surgery Care and Restrictions", level: 1 },
  { id: "results-and-aftercare", label: "Results And Aftercare" },
];

const LOCATIONS: MapLocation[] = [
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

const CONTACTS = [
  { label: "St Helier Hospital Telephone", value: "0208 296 3110", href: "tel:02082963110" },
  { label: "Epsom Hospital Telephone", value: "01372 735 120", href: "tel:01372735120" },
  { label: "Email", value: "dermatology-sth@nhs.net", href: "mailto:dermatology-sth@nhs.net" },
];

export default function EpsomStHelierPatientsNewPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <NhsHeader subBarStyle="refined" activeTab="Patient Info" showSubBar subBarVariant="patient-info" linkOverrides={NHS_PREVIEW_LINKS} />

      <main className="flex-1">
        <ArticleHeader
          title="Information for Epsom and St Helier NHS Patients"
          currentPath="/nhs-patients/epsom-st-helier-patients/"
          crumbs={[
            { label: "Home", href: "/home-new/" },
            { label: "Epsom & St Helier Referred Patients" },
          ]}
        />

        <ArticleLayout toc={TOC_ITEMS}>
            <Section>
              <h2>Epsom And St Helier Referred Patients</h2>
              <p>
                Interface Specialist Care has a Service Level Agreement with the Department of
                Dermatology of Epsom and St Heliers Hospitals NHS Trust to provide minor surgical
                procedures and consultation appointments for their patients.
              </p>
              <p className="border-l-2 border-nhs-blue pl-4 font-medium text-ink">
                We cannot treat children below the age of 13 years.
              </p>
            </Section>

            <Section id="appointment-booking">
              <h2>Appointment Booking</h2>
              <p>
                The appointment is booked by the administrative staff of the Department of
                Dermatology at Epsom and St Helier Hospitals and all appointment queries are dealt
                by them.
              </p>
              <dl className="divide-y divide-line border-t border-line text-[16px]">
                {CONTACTS.map((contact) => (
                  <div
                    key={contact.label}
                    className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <dt>{contact.label}</dt>
                    <dd>
                      <a href={contact.href}>{contact.value}</a>
                    </dd>
                  </div>
                ))}
              </dl>
            </Section>

            <Section id="the-minor-surgery-procedure">
              <h2>The Minor Surgery Procedure</h2>
              <p>
                The procedure will be discussed with you at the appointment before any treatment is
                carried out, and you can ask any questions you may have.
              </p>

              <ArticleSubheading id="duration-and-anaesthetic">Duration and Anaesthetic</ArticleSubheading>
              <p>
                Minor surgery procedures are small and typically take 20-60 minutes to complete.
                Local anaesthetic is applied directly to the lesion with a fine needle. The local
                anaesthetic used is Lignocaine with Adrenaline &ndash; the same as used by dentists,
                or we may use plain Lignocaine.
              </p>

              <ArticleSubheading id="allergies-and-reactions">Allergies and Reactions</ArticleSubheading>
              <p>
                If you have had a reaction to these local anaesthetics before, please let your
                Dermatology Consultant know prior to your minor surgery appointment date with us,
                and we will try to get an alternative.
              </p>

              <ArticleSubheading id="anaesthetic-effects">Anaesthetic Effects</ArticleSubheading>
              <p>
                There are no sedatives or drowsiness-causing compounds used in our practice. The
                anaesthetic will not affect your critical faculties or ability to drive.
              </p>

              <ArticleSubheading id="pre-appointment-preparations">Pre-Appointment Preparations</ArticleSubheading>
              <p>
                Please remove rings prior to the appointment for lesions on the hands/fingers. If you
                take any anticoagulants or antithrombotics (blood thinning medication), please tell
                the Dermatologist you see at the hospital.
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
                typically two days. It is advisable to wash hair and take a shower before the
                procedure if needed. Any special instructions, such as no heavy lifting or prolonged
                walking, will be provided at the appointment. For surgery on the foot, we advise not
                driving or using public transport immediately after the procedure. Please note we
                are not able to issue certificates for time off work.
              </p>
            </Section>

            <Section id="results-and-aftercare">
              <h2>Results And Aftercare</h2>
              <p>
                Following the procedure, aftercare instructions will be given to you. We ask you keep
                the surgical wound dry for 48 hours.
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
                Stitches are not always needed and some, but not all, wounds can be closed with
                absorbable sutures only. Many wounds require both absorbable and removable sutures.
              </p>
              <p>
                If your procedure requires stitches that need removal, this will be by your own
                GP&rsquo;s Practice Nurse and you will need to book an appointment for this.
              </p>
              <p>
                If there are any issues postoperatively that your GP&rsquo;s practice feel require more
                help, then a wound review clinic at St Heliers Hospital is also available.
              </p>
              <p>
                If a specimen is required to be sent for histology, the results of the histology will
                be given to you by the dermatology consultant who referred you for the procedure.
                Results typically take up to 4 weeks to come back. Any inquiries regarding histology
                results are to be directed to the department of dermatology, Epsom and St Heliers
                Hospitals NHS Trust.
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
