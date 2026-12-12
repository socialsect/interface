import { SupportPage } from "@/components/redesign/support/SupportPages";
import { buildPageMetadata } from "@/lib/seo";

/** Review preview. The original URL remains unchanged. */
export const metadata = buildPageMetadata({
  path: "/nhs-patients/complaints-new/",
  title: 'Make a Complaint | Interface Clinic NHS',
  description: 'Information for NHS patients on how to submit a complaint to Interface Clinic and what to expect during the review process.',
  noIndex: true,
});

export default function Page() {
  return <SupportPage audience="nhs" kind="complaints" />;
}
