import { SupportPage } from "@/components/redesign/support/SupportPages";
import { buildPageMetadata } from "@/lib/seo";

/** Review preview. The original URL remains unchanged. */
export const metadata = buildPageMetadata({
  path: "/private/contact-us-new/",
  title: 'Contact Interface Clinic | Private Appointments',
  description: 'Contact Interface Clinic to enquire about private consultations, procedures, clinic locations, or patient information.',
  noIndex: true,
});

export default function Page() {
  return <SupportPage audience="private" kind="contact" />;
}
