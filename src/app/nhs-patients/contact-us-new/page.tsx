import { SupportPage } from "@/components/redesign/support/SupportPages";
import { buildPageMetadata } from "@/lib/seo";

/** Review preview. The original URL remains unchanged. */
export const metadata = buildPageMetadata({
  path: "/nhs-patients/contact-us-new/",
  title: 'Contact Interface Clinic | NHS Patient Enquiries',
  description: 'Get in touch with Interface Clinic for NHS referrals, appointments, clinic locations, and patient support. Clear contact details for NHS patients.',
  noIndex: true,
});

export default function Page() {
  return <SupportPage audience="nhs" kind="contact" />;
}
