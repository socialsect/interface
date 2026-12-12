import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/seo";
import { Container } from "@/components/redesign/ui";

export interface Crumb {
  label: string;
  /** Path starting with "/"; omit for the current page. */
  href?: string;
}

/**
 * Title block for long-read information pages: breadcrumb (with
 * BreadcrumbList structured data) and the page's single H1.
 */
export function ArticleHeader({
  title,
  crumbs,
  currentPath,
  description,
  label,
  image,
}: {
  title: string;
  /** Page photo from the live site, shown beside the title. */
  image?: { src: string; alt: string };
  crumbs: Crumb[];
  description?: string;
  label?: string;
  /** Canonical path of this page, used for the last breadcrumb item. */
  currentPath: string;
}) {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: `${SITE_URL}${crumb.href ?? currentPath}`,
    })),
  };

  return (
    <header className="border-b border-line bg-surface-soft">
      <JsonLdScript data={breadcrumbJsonLd} />
      <Container
        className={
          image
            ? "grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14 lg:py-16"
            : "py-10 sm:py-14 lg:py-16"
        }
      >
        <div>
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-[14px] text-ink-muted">
            {crumbs.map((crumb, index) => {
              const isLast = index === crumbs.length - 1;
              return (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  {crumb.href && !isLast ? (
                    <Link href={crumb.href} className="hover:text-nhs-blue hover:underline underline-offset-4">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current={isLast ? "page" : undefined} className={isLast ? "text-ink" : undefined}>
                      {crumb.label}
                    </span>
                  )}
                  {!isLast && <ChevronRight aria-hidden="true" className="size-3.5 opacity-60" />}
                </li>
              );
            })}
          </ol>
        </nav>
        {label && (
          <p className="mt-8 text-[14px] font-semibold text-[var(--support-accent)]">
            {label}
          </p>
        )}
        <h1 className="mt-5 max-w-[22ch] text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-[44px] lg:text-[52px]">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-[62ch] text-[17px] leading-[1.7] text-ink-muted sm:text-[18px]">
            {description}
          </p>
        )}
        </div>
        {image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1520px) 700px, (min-width: 1024px) 46vw, 100vw"
              className="object-cover"
              preload
              loading="eager"
              fetchPriority="high"
            />
          </div>
        )}
      </Container>
    </header>
  );
}
