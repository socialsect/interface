import { SupportPage } from "@/components/redesign/support/SupportPages";
import { buildPageMetadata } from "@/lib/seo";

/** Review preview. The original URL remains unchanged. */
export const metadata = buildPageMetadata({
  path: "/private/complaints-new/",
  title: 'Private Patient Complaints | Interface Clinic',
  description: 'Information on how private patients can raise concerns or complaints at Interface Clinic.',
  noIndex: true,
});

export default function Page() {
  return <SupportPage audience="private" kind="complaints" />;
}
