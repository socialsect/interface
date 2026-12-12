import { PrivateTreatmentsPreview } from "@/components/redesign/private/PrivateContentPages";
import { buildPageMetadata } from "@/lib/seo";

/** Private redesign preview. Original content URL remains unchanged. */
export const metadata = buildPageMetadata({
  path: "/private/minor-surgery-and-treatments-interface-clinic-new/",
  title: 'Minor Surgery & Treatments | Interface Clinic',
  description: 'Interface Clinic provides safe minor surgery and dermatological treatments with careful assessment and aftercare.',
  ogImage: "/images/treatments/mole-removal.jpg",
  noIndex: true,
});

export default function Page() {
  return <PrivateTreatmentsPreview />;
}
