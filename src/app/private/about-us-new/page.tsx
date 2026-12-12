import { PrivateAboutPreview } from "@/components/redesign/private/PrivateContentPages";
import { buildPageMetadata } from "@/lib/seo";

/** Private redesign preview. Original content URL remains unchanged. */
export const metadata = buildPageMetadata({
  path: "/private/about-us-new/",
  title: 'About Interface Clinic | Private Medical Care',
  description: 'Learn about Interface Clinic’s private services, clinical standards, and commitment to safe, patient-centred care.',
  ogImage: "/images/about-us-team.jpeg",
  noIndex: true,
});

export default function Page() {
  return <PrivateAboutPreview />;
}
