import OriginalPolicyPage, { metadata as originalMetadata } from "../data-protection-policy/page";
import { PolicyPreview } from "@/components/redesign/policy/PolicyPreview";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/nhs-patients/data-protection-policy-new/",
  title: typeof originalMetadata.title === "string" ? originalMetadata.title : "Patient Policy | Interface Clinic",
  description: originalMetadata.description ?? "Interface Clinic patient policy.",
  noIndex: true,
});

export default function Page() {
  return <PolicyPreview source={OriginalPolicyPage()} audience="nhs" slug="data-protection-policy" description={originalMetadata.description ?? undefined} />;
}
