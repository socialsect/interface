import { SupportPage } from "@/components/redesign/support/SupportPages";
import { buildPageMetadata } from "@/lib/seo";

/** Review preview. The original URL remains unchanged. */
export const metadata = buildPageMetadata({
  path: "/private/policies-new/",
  title: 'Private Policies | Interface Clinic',
  description: 'View Interface Clinic’s private patient policies ensuring transparency, confidentiality, safety, and accountability.',
  noIndex: true,
});

export default function Page() {
  return <SupportPage audience="private" kind="policies" />;
}
