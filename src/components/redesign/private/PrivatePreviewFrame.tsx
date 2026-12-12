import Link from "next/link";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { PrivateHeader, type PrivateSubBarVariant } from "@/components/private/PrivateHeader";
import { PrivateFooter } from "@/components/private/PrivateFooter";
import { ArticleHeader } from "@/components/redesign/article/ArticleHeader";
import { Container } from "@/components/redesign/ui";
import { PRIVATE_PREVIEW_LINKS } from "@/data/private-preview-navigation";

export const PRIVATE_FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-private-burgundy";
export const PRIVATE_LINK = `inline-flex min-h-11 items-center font-semibold text-private-burgundy underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current ${PRIVATE_FOCUS}`;
export const PRIVATE_BUTTON = `inline-flex min-h-12 items-center justify-center rounded-full bg-private-burgundy px-6 py-3 text-[16px] font-semibold text-white transition-colors hover:bg-private-maroon active:translate-y-px ${PRIVATE_FOCUS}`;
export const PRIVATE_HEADING = "text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-ink sm:text-[34px] lg:text-[38px]";
export const PRIVATE_BODY = "text-[17px] leading-[1.75] text-ink";
/** Shared redesign components use the NHS accent tokens; on private pages
 * those tokens point at the private burgundy, so no NHS blue appears. */
export const PRIVATE_STYLES = {
  "--support-accent": "var(--private-burgundy)",
  "--nhs-blue": "var(--private-burgundy)",
  "--nhs-dark-blue": "var(--private-dark-maroon)",
} as CSSProperties;

export function PrivatePreviewFrame({
  title, description, path, activeTab = "None", subBarVariant, crumbs = [], image, children,
}: {
  title?: string;
  /** Page photo from the live site, shown beside the title. */
  image?: { src: string; alt: string };
  /** Breadcrumbs between Home and this page. */
  crumbs?: { label: string; href: string }[];
  description?: string;
  path: string;
  activeTab?: "Home" | "Patient Info" | "About us" | "Feedback" | "None";
  subBarVariant: PrivateSubBarVariant;
  children: ReactNode;
}) {
  return (
    <div style={PRIVATE_STYLES} className="flex min-h-screen flex-col bg-white text-ink">
      <a href="#private-content" className="sr-only z-[150] bg-white px-5 py-3 font-semibold focus:not-sr-only focus:absolute focus:left-5 focus:top-5">Skip to content</a>
      <PrivateHeader subBarStyle="refined" activeTab={activeTab} showSubBar subBarVariant={subBarVariant} linkOverrides={PRIVATE_PREVIEW_LINKS} />
      <main id="private-content" className="flex-1 scroll-mt-4">
        {title && <ArticleHeader title={title} description={description} image={image} currentPath={path} crumbs={[{ label: "Home", href: "/private-new/" }, ...crumbs, { label: title }]} />}
        {children}
      </main>
      <PrivateFooter linkOverrides={PRIVATE_PREVIEW_LINKS} />
    </div>
  );
}

export function PrivatePhoto({ src, alt, className = "", eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-surface-soft ${className || "aspect-[4/3]"}`}>
      <Image src={src} alt={alt} fill sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, 100vw" className="object-cover object-center" {...(eager ? { preload: true, loading: "eager" as const, fetchPriority: "high" as const } : {})} />
    </div>
  );
}

export function PrivateContactBand({ description = "For more information, or to book an appointment with one of our dermatologists, please call the clinic or contact us." }: { description?: string }) {
  return (
    <section aria-labelledby="private-contact-title" className="border-t border-line bg-surface-soft py-12 sm:py-16">
      <Container className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="max-w-[65ch]">
          <h2 id="private-contact-title" className={PRIVATE_HEADING}>Book your consultation</h2>
          <p className={`mt-4 ${PRIVATE_BODY}`}>{description}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
          <Link href="/private/contact-us-new/" className={PRIVATE_BUTTON}>Make an enquiry</Link>
          <a href="tel:02083957985" className={`min-h-12 justify-center text-[16px] ${PRIVATE_LINK}`}>Call 020 8395 7985</a>
        </div>
      </Container>
    </section>
  );
}

/** "Need more information?" band, as on the live private About, Team and
 * General Information pages (Telephone + Send an Enquiry). */
export function PrivateNeedMoreInfo() {
  return (
    <section aria-labelledby="private-more-info-title" className="border-t border-line bg-surface-soft py-12 sm:py-16">
      <Container className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between sm:gap-12">
        <h2 id="private-more-info-title" className={PRIVATE_HEADING}>Need more information?</h2>
        <div className="flex shrink-0 flex-wrap gap-3">
          <a href="tel:02083957985" className={PRIVATE_BUTTON}>Telephone<span className="sr-only">: 020 8395 7985</span></a>
          <Link href="/private/contact-us-new/" className={`${PRIVATE_BUTTON} border border-private-burgundy bg-white !text-private-burgundy hover:!bg-private-burgundy hover:!text-white`}>Send an Enquiry</Link>
        </div>
      </Container>
    </section>
  );
}
