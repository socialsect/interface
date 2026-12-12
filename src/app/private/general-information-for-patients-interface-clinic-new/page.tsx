import { PRIVATE_PREVIEW_LINKS } from "@/data/private-preview-navigation";
import { PRIVATE_STYLES } from "@/components/redesign/private/PrivatePreviewFrame";
import { PrivateHeader } from "@/components/private/PrivateHeader";
import { PrivateFooter } from "@/components/private/PrivateFooter";
import { ArticleHeader } from "@/components/redesign/article/ArticleHeader";
import { type ArticleTocItem } from "@/components/redesign/article/ArticleToc";
import {
  ArticleLayout,
  ArticleSection,
  ArticleSubheading,
} from "@/components/redesign/article/ArticleLayout";
import { buildPageMetadata } from "@/lib/seo";

/** Private patient preview using the Epsom redesign. Original route stays unchanged. */
export const metadata = buildPageMetadata({
  path: "/private/general-information-for-patients-interface-clinic-new/",
  title: "General Patient Information | Interface Clinic",
  description:
    "Essential information for private patients attending Interface Clinic, including appointments, safety, and aftercare.",
  ogImage: "/images/general-patient-hero.jpeg",
  noIndex: true,
});

const TOC_ITEMS: ArticleTocItem[] = [
  { id: "general-patient-information", label: "General Patient Information" },
  { id: "general-info", label: "General Info" },
  { id: "food-and-drink-restrictions", label: "Food and Drink Restrictions", level: 1 },
  { id: "bathing-and-showering", label: "Bathing and Showering", level: 1 },
  { id: "procedures-on-legs-and-feet", label: "Procedures on Legs and Feet", level: 1 },
  { id: "relatives-and-escorts-in-theatre", label: "Relatives and Escorts in Theatre", level: 1 },
  {
    id: "medical-students-and-medical-observers",
    label: "Medical Students and Medical Observers",
    level: 1,
  },
  {
    id: "disabled-access-transport-and-interpreters",
    label: "Disabled Access, Transport And Interpreters",
  },
  { id: "disabled-access", label: "Disabled Access", level: 1 },
  { id: "transport-and-interpreters", label: "Transport and Interpreters", level: 1 },
];

export default function GeneralInformationForPrivatePatientsNewPage() {
  return (
    <div style={PRIVATE_STYLES} className="flex min-h-screen flex-col bg-white text-ink">
      <PrivateHeader subBarStyle="refined" linkOverrides={PRIVATE_PREVIEW_LINKS} activeTab="Patient Info" showSubBar subBarVariant="patient-info" />

      <main className="flex-1">
        <ArticleHeader
          title="General Information for Private Patients"
          image={{ src: "/images/general-patient-hero.jpeg", alt: "Clinician and patient reviewing information together" }}
          currentPath="/private/general-information-for-patients-interface-clinic/"
          crumbs={[
            { label: "Home", href: "/private-new/" },
            { label: "General Information for Patients" },
          ]}
        />

        <ArticleLayout toc={TOC_ITEMS} accent="private">
          <ArticleSection id="general-patient-information">
            <h2 id="general-info" className="scroll-mt-8">General Information</h2>
            <p>
              The procedure will be discussed with you at the appointment before any treatment is
              carried out, and you can ask any questions you may have.
            </p>

            <ArticleSubheading id="food-and-drink-restrictions">
              Food and Drink Restrictions
            </ArticleSubheading>
            <p>
              We carry out local anaesthetic procedures with the patient awake. There is no
              requirement to be nil by mouth or to fast before the procedure.
            </p>

            <ArticleSubheading id="bathing-and-showering">Bathing and Showering</ArticleSubheading>
            <p>
              We advise you do not get the postoperative dressings and wound wet for 2 days. It is
              best to take a shower or bath before the appointment. For procedures on the hands, we
              request you have some washing up gloves (Marigold, etc.) at home to use when doing
              essential activities that require water.
            </p>

            <ArticleSubheading id="procedures-on-legs-and-feet">
              Procedures on Legs and Feet
            </ArticleSubheading>
            <p>
              We do not recommend you walk back home or take public transport if you&rsquo;re coming
              to have removal of a lesion or biopsy on the leg (below the knee) or foot. This is to
              minimize the risk of postoperative bleeding. If possible, please ask someone to bring
              you for the procedure itself or organize a taxi back from the clinic. We do appreciate
              this is not always possible, but please do your best. Walking back is not an issue with
              freezing or curettage and cautery of lesions on the legs and feet.
            </p>

            <ArticleSubheading id="relatives-and-escorts-in-theatre">
              Relatives and Escorts in Theatre
            </ArticleSubheading>
            <p>
              Space in theatre can be limited and our air extraction system works better with fewer
              people in the room. We allow one person to accompany the patient in the theatre if
              essential. Examples would be children, elderly patients who require help from a
              caregiver, patients with mental capacity issues, patients who suffer from anxiety or
              panic disorder where an escort would help, and those with language difficulties. Our
              staff try to be as accommodating as possible, but please respect the above safety
              reasons when deciding to bring somebody into theatre with you. Very young children are
              not allowed in theatre and we request you make arrangements to have them accompanied in
              the waiting room or arrange childcare.
            </p>

            <ArticleSubheading id="medical-students-and-medical-observers">
              Medical Students and Medical Observers
            </ArticleSubheading>
            <p>
              We are a medical training practice and regularly have qualified doctors wishing to
              further themselves in minor surgery, medical students, and work experience students
              observing in theatre. Your cooperation in helping these doctors (and future doctors)
              train by allowing them to observe your treatment would be greatly appreciated, but if
              you do not want an observer present, please let our staff know.
            </p>
          </ArticleSection>

          <ArticleSection id="disabled-access-transport-and-interpreters">
            <h2>Disabled Access, Transport And Interpreters</h2>

            <ArticleSubheading id="disabled-access">Disabled Access</ArticleSubheading>
            <p>
              All 3 of our venues at Sutton, Leatherhead, and Mitcham have wheelchair access and
              disabled toilet facilities.
            </p>

            <ArticleSubheading id="transport-and-interpreters">
              Transport and Interpreters
            </ArticleSubheading>
            <p>
              We cannot arrange transport or interpreters. If these two facilities are required,
              please tell the referring doctor at the time of your initial referral appointment.
            </p>
          </ArticleSection>
          <ArticleSection>
            <h2>Need more information?</h2>
            <p>
              <a href="tel:02083957985">Telephone: 020 8395 7985</a>
            </p>
          </ArticleSection>
        </ArticleLayout>
      </main>

      <PrivateFooter linkOverrides={PRIVATE_PREVIEW_LINKS} />
    </div>
  );
}
