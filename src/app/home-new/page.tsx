import { HOME_LOCATIONS, HOME_STAFF } from "@/data/home-content";
import { NHS_PREVIEW_LINKS } from "@/data/nhs-preview-navigation";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { NhsFooter } from "@/components/nhs/NhsFooter";
import { GoogleReviewsWidget } from "@/components/nhs/GoogleReviewsWidget";
import { HomeHero } from "@/components/redesign/home/HomeHero";
import { HomeFacts } from "@/components/redesign/home/HomeFacts";
import { HomeNhsServices } from "@/components/redesign/home/HomeNhsServices";
import { HomeLocationsCqc } from "@/components/redesign/home/HomeLocationsCqc";
import { HomeStaff } from "@/components/redesign/home/HomeStaff";
import { HomeClinics } from "@/components/redesign/home/HomeClinics";
import { buildPageMetadata } from "@/lib/seo";

/**
 * Redesigned homepage, served at /home-new/ for client review.
 *
 * Same title, description and copy as the live homepage ("/"). While it is a
 * preview it is noindex and left out of the sitemap so it cannot compete with
 * "/". When it replaces the live page: move this file's content into
 * src/app/page.tsx, switch path to "/" and drop noIndex.
 */
export const metadata = buildPageMetadata({
  path: "/home-new/",
  title: "Interface Clinic Minor Surgery Centres in Surrey and London",
  description:
    "Expert dermatology, mole checks, and minor surgery for NHS & private patients in Sutton, Leatherhead & Mitcham. Trusted care with experienced clinicians. | Interface Clinic",
  ogImage: "/images/nhs-hero.jpeg",
  ogType: "website",
  noIndex: true,
});

export default function HomeNewPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <NhsHeader subBarStyle="refined" activeTab="Home" showSubBar linkOverrides={NHS_PREVIEW_LINKS} />

      <main className="flex-1">
        <HomeHero primaryLink={{ label: "Clinic Location Information", href: "/nhs-patients/contact-us-new/" }} />
        <HomeFacts />
        <HomeNhsServices linkOverrides={NHS_PREVIEW_LINKS} />
        <HomeLocationsCqc locations={{ ...HOME_LOCATIONS, cta: { ...HOME_LOCATIONS.cta, href: "/nhs-patients/contact-us-new/" } }} />
        <HomeStaff staff={{ ...HOME_STAFF, teamLink: { ...HOME_STAFF.teamLink, href: "/nhs-patients/our-team-new/" } }} />
        <GoogleReviewsWidget />
        <HomeClinics linkOverrides={NHS_PREVIEW_LINKS} />
      </main>

      <NhsFooter linkOverrides={NHS_PREVIEW_LINKS} />
    </div>
  );
}
