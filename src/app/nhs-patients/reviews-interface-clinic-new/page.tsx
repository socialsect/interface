import { SupportPage } from "@/components/redesign/support/SupportPages";
import { buildPageMetadata } from "@/lib/seo";

/** Review preview. The original URL remains unchanged. */
export const metadata = buildPageMetadata({
  path: "/nhs-patients/reviews-interface-clinic-new/",
  title: 'NHS Patient Reviews | Interface Clinic',
  description: 'Read reviews from NHS patients about their experience at Interface Clinic, focusing on care, communication, and safety.',
  noIndex: true,
});

export default function Page() {
  return <SupportPage audience="nhs" kind="reviews" />;
}
