import OriginalPolicyPage, { metadata as originalMetadata } from "../complaints-policy/page";
import { PolicyPreview } from "@/components/redesign/policy/PolicyPreview";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/nhs-patients/complaints-policy-new/",
  title: typeof originalMetadata.title === "string" ? originalMetadata.title : "Patient Policy | Interface Clinic",
  description: originalMetadata.description ?? "Interface Clinic patient policy.",
  noIndex: true,
});

export default function Page() {
  return <PolicyPreview source={OriginalPolicyPage()} audience="nhs" slug="complaints-policy" description={originalMetadata.description ?? undefined} />;
}
