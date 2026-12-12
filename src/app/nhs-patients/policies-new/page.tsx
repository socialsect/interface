import { SupportPage } from "@/components/redesign/support/SupportPages";
import { buildPageMetadata } from "@/lib/seo";

/** Review preview. The original URL remains unchanged. */
export const metadata = buildPageMetadata({
  path: "/nhs-patients/policies-new/",
  title: 'NHS Policies | Interface Clinic',
  description: 'Discover Interface Clinic NHS patient policies. Clear guidance on care, safety, and procedures for NHS-referred dermatology services.',
  noIndex: true,
});

export default function Page() {
  return <SupportPage audience="nhs" kind="policies" />;
}
