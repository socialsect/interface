import { NHS_PREVIEW_LINKS } from "@/data/nhs-preview-navigation";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { NhsFooter } from "@/components/nhs/NhsFooter";
import { ArticleHeader } from "@/components/redesign/article/ArticleHeader";
import { ArticleSection as Section } from "@/components/redesign/article/ArticleLayout";
import { AboutBody } from "@/components/redesign/about/AboutBody";
import { buildPageMetadata } from "@/lib/seo";

/**
 * Redesigned NHS About Us page, served at /nhs-patients/about-us-new/ for
 * client review. Copy is word-for-word from /nhs-patients/about-us/.
 * Preview only: noindex and not in the sitemap. When it goes live, move it
 * over the original route, switch path back and drop noIndex.
 */
export const metadata = buildPageMetadata({
  path: "/nhs-patients/about-us-new/",
  title: "About Interface Clinic | NHS Dermatology & Minor Surgery",
  description:
    "Learn about Interface Clinic, providing NHS dermatology and minor surgery services with a strong focus on patient safety and clinical standards.",
  ogImage: "/images/about-us-team.jpeg",
  noIndex: true,
});

export default function AboutUsNewPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <NhsHeader subBarStyle="refined" activeTab="About us" showSubBar subBarVariant="about-us" linkOverrides={NHS_PREVIEW_LINKS} />

      <main className="flex-1">
        <ArticleHeader
          title="About Interface Clinic NHS Services"
          currentPath="/nhs-patients/about-us/"
          crumbs={[{ label: "Home", href: "/home-new/" }, { label: "About Us" }]}
        />

        <AboutBody teamHref="/nhs-patients/our-team-new/" imageAlt="Interface Clinic NHS Team">
          <Section>
            <h2>Our History</h2>
            <p>
              Interface Specialist Care Limited has provided medical services to the NHS and
              private patients since 2010. The mainstay of our work is patients referred by primary
              and secondary care NHS services. We work closely with our referring GP and consultant
              colleagues and provide a high level of service.
            </p>
          </Section>

          <Section>
            <h2>Locations</h2>
            <p>
              The service currently operates from three centres in Sutton, Leatherhead, and
              Mitcham. All three have been site inspected by the CQC, and we have received a good
              rating in all five of their assessment categories.
            </p>
          </Section>

          <Section>
            <h2>Our Team</h2>
            <p>
              We are a training practice with GP, medical students, and nurse trainees being
              regularly sent to us. Our lead clinician, Mr. Manu Mehra, is a member of the Epsom and
              Saint Helier skin cancer multidisciplinary team.
            </p>
            <p>
              All our staff are local practitioners from hospital or GP practices. We are an equal
              opportunities employer and respect our duties of good practice towards our patients.
            </p>
          </Section>
        </AboutBody>
      </main>

      <NhsFooter linkOverrides={NHS_PREVIEW_LINKS} />
    </div>
  );
}
