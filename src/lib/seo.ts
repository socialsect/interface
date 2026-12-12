import type { Metadata } from "next";

export const SITE_URL = "https://interfaceclinic.co.uk";
export const SITE_NAME = "Interface Clinic";
export const DEFAULT_OG_IMAGE = "/images/nhs-hero.jpeg";

export interface PageSeoInput {
  /** Path starting with "/" and ending with "/" (e.g. "/private/" or "/") */
  path: string;
  title: string;
  description: string;
  ogImage?: string;
  ogType?: "website" | "article";
  noIndex?: boolean;
}

export function buildPageMetadata({
  path,
  title,
  description,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = "article",
  noIndex = false,
}: PageSeoInput): Metadata {
  const normalizedPath =
    path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const absoluteOgImage = ogImage.startsWith("http")
    ? ogImage
    : `${SITE_URL}${ogImage}`;

  return {
    title,
    description,
    alternates: noIndex
      ? undefined
      : {
          canonical: canonicalUrl,
        },
    robots: noIndex
      ? {
          index: false,
          follow: true,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_GB",
      type: ogType,
      images: [
        {
          url: absoluteOgImage,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteOgImage],
    },
  };
}
