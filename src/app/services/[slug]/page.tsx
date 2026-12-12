import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TreatmentDetailView } from "@/components/private/TreatmentDetailView";
import { getTreatmentBySlug, TREATMENTS_DATA } from "@/data/treatments";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return TREATMENTS_DATA.map((treatment) => ({
    slug: treatment.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) {
    return {
      title: "Treatment Not Found | Interface Clinic",
    };
  }
  return buildPageMetadata({
    path: `/services/${treatment.slug}/`,
    title: treatment.metaTitle,
    description: treatment.metaDescription,
    ogImage: treatment.image,
    ogType: "article",
  });
}

async function TreatmentServiceContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) {
    notFound();
  }
  return <TreatmentDetailView treatment={treatment} />;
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
