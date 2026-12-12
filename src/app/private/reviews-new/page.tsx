import { SupportPage } from "@/components/redesign/support/SupportPages";
import { buildPageMetadata } from "@/lib/seo";

/** Review preview. The original URL remains unchanged. */
export const metadata = buildPageMetadata({
  path: "/private/reviews-new/",
  title: 'Private Patient Reviews | Interface Clinic',
  description: 'Read reviews from private patients about their experience at Interface Clinic and the care received.',
  noIndex: true,
});

export default function Page() {
  return <SupportPage audience="private" kind="reviews" />;
}
