import { PrivateLocationsPreview } from "@/components/redesign/private/PrivateContentPages";
import { buildPageMetadata } from "@/lib/seo";

/** Private redesign preview. Original content URL remains unchanged. */
export const metadata = buildPageMetadata({
  path: "/private/clinic-locations-interface-clinic-new/",
  title: 'Clinic Locations | Interface Clinic Private Care',
  description: 'Find Interface Clinic private clinic locations, directions, and access information before your appointment.',
  noIndex: true,
});

export default function Page() {
  return <PrivateLocationsPreview />;
}
