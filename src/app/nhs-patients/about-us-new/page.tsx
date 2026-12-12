import { NHS_PREVIEW_LINKS } from "@/data/nhs-preview-navigation";
import Image from "next/image";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { NhsFooter } from "@/components/nhs/NhsFooter";
import { ArticleHeader } from "@/components/redesign/article/ArticleHeader";
import { ArticleSection as Section } from "@/components/redesign/article/ArticleLayout";
import { ButtonLink, Container } from "@/components/redesign/ui";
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
      <NhsHeader activeTab="About us" showSubBar subBarVariant="about-us" linkOverrides={NHS_PREVIEW_LINKS} />

      <main className="flex-1">
        <ArticleHeader
          title="About Interface Clinic NHS Services"
          currentPath="/nhs-patients/about-us/"
          crumbs={[{ label: "Home", href: "/home-new/" }, { label: "About Us" }]}
        />

        <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-12 lg:gap-16 lg:py-20">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-10">
              <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.015em] text-ink sm:text-[32px]">
                About Us
              </h2>
              <p className="mt-3 text-[17px] leading-[1.7] text-ink lg:text-[18px]">
                Read a little about our history and clinic locations.
              </p>
              <ButtonLink href="/nhs-patients/our-team-new/" className="mt-6">
                Meet our team!
              </ButtonLink>
              <Image
                src="/images/about-us-team.jpeg"
                alt="Interface Clinic NHS Team"
                width={800}
                height={600}
                sizes="(min-width: 1280px) 460px, (min-width: 1024px) 38vw, 100vw"
                preload
                fetchPriority="high"
                loading="eager"
                className="mt-10 block h-auto w-full rounded-2xl"
              />
            </div>
          </div>

          <div className="space-y-10 lg:col-span-7 lg:max-w-[680px]">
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
          </div>
        </Container>
      </main>

      <NhsFooter linkOverrides={NHS_PREVIEW_LINKS} />
    </div>
  );
}
