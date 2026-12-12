import { NHS_PREVIEW_LINKS } from "@/data/nhs-preview-navigation";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { NhsFooter } from "@/components/nhs/NhsFooter";
import { ArticleHeader } from "@/components/redesign/article/ArticleHeader";
import { ClinicLocationList, type Clinic } from "@/components/redesign/locations/ClinicLocationList";
import { MITCHAM_CLINIC, SUTTON_CLINIC } from "@/data/clinic-locations";
import { buildPageMetadata } from "@/lib/seo";

/**
 * Redesigned NHS clinic locations page, served at
 * /nhs-patients/clinic-locations-new/ for client review.
 * Copy is word-for-word from /nhs-patients/clinic-locations/; both venues are
 * shown in full instead of behind tabs.
 * Preview only: noindex and not in the sitemap. When it goes live, move it
 * over the original route, switch path back and drop noIndex.
 */
export const metadata = buildPageMetadata({
  path: "/nhs-patients/clinic-locations-new/",
  title: "Clinic Locations | Interface Clinic NHS Services",
  description:
    "View Interface Clinic NHS clinic locations, including directions and accessibility information for referred NHS patients.",
  noIndex: true,
});

const CLINICS: Clinic[] = [SUTTON_CLINIC, MITCHAM_CLINIC];


export default function ClinicLocationsNewPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <NhsHeader subBarStyle="refined" activeTab="Patient Info" showSubBar subBarVariant="patient-info" linkOverrides={NHS_PREVIEW_LINKS} />

      <main className="flex-1">
        <ArticleHeader
          title="Interface Clinic NHS Locations"
          currentPath="/nhs-patients/clinic-locations/"
          crumbs={[{ label: "Home", href: "/home-new/" }, { label: "Clinic Locations" }]}
        />

        <ClinicLocationList clinics={CLINICS} />
      </main>

      <NhsFooter linkOverrides={NHS_PREVIEW_LINKS} />
    </div>
  );
}
