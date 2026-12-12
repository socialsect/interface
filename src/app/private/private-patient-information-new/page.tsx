import { PrivatePatientInfoPreview } from "@/components/redesign/private/PrivateContentPages";
import { buildPageMetadata } from "@/lib/seo";

/** Private redesign preview. Original content URL remains unchanged. */
export const metadata = buildPageMetadata({
  path: "/private/private-patient-information-new/",
  title: 'Private Patient Information | Interface Clinic',
  description: 'Private patient information for Interface Clinic — no GP referral required, shorter waiting times, UK-accredited histology, and aftercare.',
  ogImage: "/images/private/private-patient-info-hero.jpeg",
  noIndex: true,
});

export default function Page() {
  return <PrivatePatientInfoPreview />;
}
