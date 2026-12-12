import { PrivateHomePreview } from "@/components/redesign/private/PrivateHomePreview";
import { buildPageMetadata } from "@/lib/seo";

/** Private redesign preview. Original content URL remains unchanged. */
export const metadata = buildPageMetadata({
  path: "/private-new/",
  title: 'Private Dermatology & Minor Surgery | Interface Clinic',
  description: 'Interface Clinic provides private dermatology and minor surgery services with a strong focus on safety, accuracy, and patient care.',
  ogImage: "/images/private-new/private-hero.jpeg",
  noIndex: true,
});

export default function Page() {
  return <PrivateHomePreview />;
}
