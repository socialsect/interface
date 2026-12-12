import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, ChevronDown, ChevronRight } from "lucide-react";
import { Container, ButtonLink, Eyebrow } from "@/components/redesign/ui";
import { ArticleLayout, ArticleSection } from "@/components/redesign/article/ArticleLayout";
import { PrivatePreviewFrame, PrivateContactBand, PRIVATE_FOCUS } from "@/components/redesign/private/PrivatePreviewFrame";
import { buildTreatmentJsonLd, JsonLdScript } from "@/components/seo/JsonLd";
import { TREATMENTS_DATA, type TreatmentDetailData } from "@/data/treatments";

const THEME = { "--nhs-blue": "var(--private-burgundy)", "--nhs-dark-blue": "var(--private-dark-maroon)" } as CSSProperties;
const TREATMENTS_PATH = "/private/minor-surgery-and-treatments-interface-clinic-new/";

function sectionId(index: number) { return `treatment-section-${index + 1}`; }

export function TreatmentPreview({ treatment }: { treatment: TreatmentDetailData }) {
  const title = treatment.topBannerTitle ?? treatment.introHeading;
  const toc = [
    { id: "treatment-overview", label: "Overview" },
    ...treatment.detailSections.map((section, index) => ({ id: sectionId(index), label: section.heading })),
    { id: "treatment-faqs", label: "FAQs" },
    { id: "alternative-names", label: "Alternative names" },
  ];
  const related = TREATMENTS_DATA.filter((item) => item.slug !== treatment.slug).slice(0, 3);

  return (
    <PrivatePreviewFrame path={`/services/${treatment.slug}-new/`} subBarVariant="services">
      <div style={THEME}>
        <JsonLdScript data={buildTreatmentJsonLd({ slug: treatment.slug, name: title, description: treatment.metaDescription, image: treatment.image, faqs: treatment.faqs, preview: true })} />
        <section aria-labelledby="treatment-title" className="border-b border-line bg-surface-soft">
          <Container className="py-8 sm:py-12 lg:py-16">
            <nav aria-label="Breadcrumb" className="mb-8 sm:mb-10">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 text-[14px] leading-[1.5] text-ink-muted">
                <li className="flex items-center gap-2"><Link href="/private-new/" className={`hover:text-private-burgundy hover:underline ${PRIVATE_FOCUS}`}>Home</Link><ChevronRight aria-hidden="true" className="size-3.5" /></li>
                <li className="flex items-center gap-2"><Link href={TREATMENTS_PATH} className={`hover:text-private-burgundy hover:underline ${PRIVATE_FOCUS}`}>Minor surgery & treatments</Link><ChevronRight aria-hidden="true" className="size-3.5" /></li>
                <li aria-current="page" className="text-ink">{treatment.introHeading}</li>
              </ol>
            </nav>
            <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
              <div>
                <Eyebrow>Private treatments</Eyebrow>
                <h1 id="treatment-title" className="mt-5 text-[36px] font-bold leading-[1.08] tracking-[-0.025em] text-ink [overflow-wrap:anywhere] sm:text-[44px] lg:text-[52px]">{title}</h1>
                <p className="mt-5 max-w-[48ch] text-[17px] leading-[1.7] text-ink sm:text-[18px]">{treatment.metaDescription}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <ButtonLink href="/private/contact-us-new/">Make an Enquiry</ButtonLink>
                  <ButtonLink href="#treatment-faqs" variant="secondary">Read FAQs</ButtonLink>
                </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-line lg:aspect-[6/5]">
                <Image src={treatment.image} alt={treatment.introHeading} fill preload fetchPriority="high" loading="eager" sizes="(min-width: 1280px) 680px, (min-width: 1024px) 54vw, 100vw" className="object-cover" />
              </div>
            </div>
          </Container>
        </section>

        <ArticleLayout toc={toc} accent="private">
          <ArticleSection id="treatment-overview">
            <h2>{treatment.topBannerTitle ? treatment.introHeading : "Treatment overview"}</h2>
            {treatment.introParagraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            {treatment.introContinuation?.map((paragraph, index) => <p key={`continued-${index}`}>{paragraph}</p>)}
          </ArticleSection>
          {treatment.detailSections.map((section, index) => (
            <ArticleSection key={sectionId(index)} id={sectionId(index)}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
              {section.bullets && <ul className="list-disc space-y-2 pl-6 marker:text-private-burgundy">{section.bullets.map((bullet, bulletIndex) => <li key={bulletIndex}>{bullet}</li>)}</ul>}
              {section.afterBullets?.map((paragraph, paragraphIndex) => <p key={`after-${paragraphIndex}`}>{paragraph}</p>)}
            </ArticleSection>
          ))}
          <section id="treatment-faqs" aria-labelledby="treatment-faq-heading" className="scroll-mt-8 border-t border-line pt-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 id="treatment-faq-heading" className="text-[26px] font-bold leading-[1.25] tracking-[-0.015em] lg:text-[30px]">FAQs</h2>
                <p className="mt-4 text-[17px] leading-[1.7] text-ink-muted">Answers to your frequently asked questions…</p>
              </div>
              <ButtonLink href="/private/contact-us-new/" className="shrink-0">Contact us</ButtonLink>
            </div>
            <div className="mt-7 space-y-3">
              {treatment.faqs.map((faq, index) => (
                <details key={faq.question} open={index === treatment.defaultOpenFaqIndex} className="group overflow-hidden rounded-xl border border-line bg-white open:bg-surface-soft">
                  <summary className={`flex cursor-pointer list-none items-center justify-between gap-5 p-5 text-[17px] font-bold leading-[1.5] sm:p-6 [&::-webkit-details-marker]:hidden ${PRIVATE_FOCUS}`}><span>{faq.question}</span><ChevronDown aria-hidden="true" className="size-5 shrink-0 text-private-burgundy transition-transform group-open:rotate-180 motion-reduce:transition-none" /></summary>
                  <div className="space-y-4 border-t border-line px-5 py-5 text-[16px] leading-[1.75] text-ink [overflow-wrap:anywhere] sm:px-6">{faq.answers.map((answer, answerIndex) => <p key={answerIndex}>{answer}</p>)}</div>
                </details>
              ))}
            </div>
          </section>
          <ArticleSection id="alternative-names">
            <h2>{treatment.alternativeNamesTitle}</h2>
            <ul className="list-disc space-y-2 pl-6 marker:text-private-burgundy">{treatment.alternativeNames.map((name) => <li key={name}>{name}</li>)}</ul>
          </ArticleSection>
        </ArticleLayout>

        <section aria-labelledby="related-treatments" className="border-t border-line bg-surface-soft py-12 sm:py-16 lg:py-20">
          <Container>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 id="related-treatments" className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] sm:text-[34px]">Other treatments</h2>
              <Link href={TREATMENTS_PATH} className={`inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-private-burgundy hover:underline ${PRIVATE_FOCUS}`}>View all treatments<ArrowRight aria-hidden="true" className="size-4" /></Link>
            </div>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => <li key={item.slug} className="min-w-0"><Link href={`/services/${item.slug}-new/`} className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-[transform,border-color] hover:-translate-y-0.5 hover:border-private-burgundy motion-reduce:transform-none ${PRIVATE_FOCUS}`}><div className="relative aspect-[16/9] overflow-hidden"><Image src={item.image} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transform-none" /></div><div className="flex flex-1 flex-col p-6"><h3 className="text-[22px] font-bold leading-[1.3]">{item.introHeading}</h3><span className="mt-5 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-private-burgundy group-hover:underline">Read about treatment<ArrowRight aria-hidden="true" className="size-4" /></span></div></Link></li>)}
            </ul>
          </Container>
        </section>
        <PrivateContactBand />
      </div>
    </PrivatePreviewFrame>
  );
}
