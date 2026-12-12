import { PrivateSkinChecksPreview } from "@/components/redesign/private/PrivateContentPages";
import { buildPageMetadata } from "@/lib/seo";

/** Private redesign preview. Original content URL remains unchanged. */
export const metadata = buildPageMetadata({
  path: "/private/skin-assessment-and-mole-checks-interface-clinic-new/",
  title: 'Skin Assessments & Mole Checks | Interface Clinic',
  description: 'Professional skin assessments and mole checks at Interface Clinic, with careful evaluation and clear patient guidance.',
  ogImage: "/images/private/skin-assessment-feature.jpg",
  noIndex: true,
});

export default function Page() {
  return <PrivateSkinChecksPreview />;
}
