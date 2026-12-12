import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TreatmentPreview } from "@/components/redesign/treatment/TreatmentPreview";
import { TreatmentDetailView } from "@/components/private/TreatmentDetailView";
import { getTreatmentBySlug, TREATMENTS_DATA } from "@/data/treatments";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return TREATMENTS_DATA.flatMap((treatment) => [
    { slug: treatment.slug },
    { slug: `${treatment.slug}-new` },
  ]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const preview = slug.endsWith("-new");
  const treatment = getTreatmentBySlug(preview ? slug.slice(0, -4) : slug);
  if (!treatment) {
    return {
      title: "Treatment Not Found | Interface Clinic",
    };
  }
  return buildPageMetadata({
    path: `/services/${slug}/`,
    title: treatment.metaTitle,
    description: treatment.metaDescription,
    ogImage: treatment.image,
    ogType: "article",
    noIndex: preview,
  });
}

async function TreatmentServiceContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const preview = slug.endsWith("-new");
  const treatment = getTreatmentBySlug(preview ? slug.slice(0, -4) : slug);
  if (!treatment) {
    notFound();
  }
  return preview ? <TreatmentPreview treatment={treatment} /> : <TreatmentDetailView treatment={treatment} />;
}

export default function TreatmentServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <TreatmentServiceContent params={params} />
    </Suspense>
  );
}
