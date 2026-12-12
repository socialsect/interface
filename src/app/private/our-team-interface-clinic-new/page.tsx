import { PrivateTeamPreview } from "@/components/redesign/private/PrivateContentPages";
import { buildPageMetadata } from "@/lib/seo";

/** Private redesign preview. Original content URL remains unchanged. */
export const metadata = buildPageMetadata({
  path: "/private/our-team-interface-clinic-new/",
  title: 'Our Private Clinical Team | Interface Clinic',
  description: 'Meet the Interface Clinic clinical and administrative team delivering private dermatology, mole checks, minor surgery, and iron clinic care.',
  ogImage: "/images/team/dr-manu-mehra.jpg",
  noIndex: true,
});

export default function Page() {
  return <PrivateTeamPreview />;
}
