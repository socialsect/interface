import OriginalPolicyPage, { metadata as originalMetadata } from "../duty-of-candour-policy/page";
import { PolicyPreview } from "@/components/redesign/policy/PolicyPreview";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/nhs-patients/duty-of-candour-policy-new/",
  title: typeof originalMetadata.title === "string" ? originalMetadata.title : "Patient Policy | Interface Clinic",
  description: originalMetadata.description ?? "Interface Clinic patient policy.",
  noIndex: true,
});

export default function Page() {
  return <PolicyPreview source={OriginalPolicyPage()} audience="nhs" slug="duty-of-candour-policy" description={originalMetadata.description ?? undefined} />;
}
