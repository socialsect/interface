import Link from "next/link";
import { PrivateHeader } from "@/components/private/PrivateHeader";
import { NhsPageTitleBanner } from "@/components/nhs/NhsPageTitleBanner";
import { PrivateFaqAccordion } from "@/components/private/PrivateFaqAccordion";
import { PrivateFooter } from "@/components/private/PrivateFooter";
import { buildTreatmentJsonLd, JsonLdScript } from "@/components/seo/JsonLd";
import type { TreatmentDetailData } from "@/data/treatments";

export function TreatmentDetailView({
  treatment,
}: {
  treatment: TreatmentDetailData;
}) {
  const jsonLd = buildTreatmentJsonLd({
    slug: treatment.slug,
    name: treatment.topBannerTitle ?? treatment.introHeading,
    description: treatment.metaDescription,
    image: treatment.image,
    faqs: treatment.faqs,
  });

  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <JsonLdScript data={jsonLd} />
      <PrivateHeader activeTab="None" showSubBar subBarVariant="services" />

      <main className="flex-1">
        {/* Optional Centered Top H1 Banner */}
        {treatment.topBannerTitle && (
          <NhsPageTitleBanner title={treatment.topBannerTitle} />
        )}

        {/* Intro 2-Column Split */}
        <section className="w-full bg-white py-8 lg:py-12">
          <div className="w-[92%] max-w-[1360px] mx-auto space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
              {/* Left: Heading + Clinical 16:9 Image */}
              <div className="space-y-5">
                {treatment.topBannerTitle ? (
                  <h2 className="text-[34px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.15] text-black">
                    {treatment.introHeading}
                  </h2>
                ) : (
                  <h1 className="text-[34px] sm:text-[42px] lg:text-[52px] font-bold leading-[1.15] text-black">
                    {treatment.introHeading}
                  </h1>
                )}

                <div className="overflow-hidden rounded-[10px] shadow-[0_2px_14px_rgba(0,0,0,0.12)]">
                  <img
                    src={treatment.image}
                    alt={treatment.introHeading}
                    width={1920}
                    height={1080}
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </div>

              {/* Right: Intro Prose */}
              <div className="space-y-4 text-[17px] lg:text-[18px] leading-[1.65] text-black lg:pt-2">
                {treatment.introParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            {/* Optional Full-Width Continuation Prose (e.g. Lipoma) */}
            {treatment.introContinuation &&
              treatment.introContinuation.length > 0 && (
                <div className="space-y-4 text-[17px] lg:text-[18px] leading-[1.65] text-black pt-2 border-t border-black/10">
                  {treatment.introContinuation.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              )}
          </div>
        </section>

        {/* Alternating Detail Sections (white / #EEEEEE bands) */}
        {treatment.detailSections.map((section) => (
          <section
            key={section.heading}
            className={`w-full py-10 lg:py-14 ${
              section.grayBg ? "bg-[#EEEEEE]" : "bg-white"
            }`}
          >
            <div className="w-[92%] max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[36%_60%] gap-6 lg:gap-[4%] items-start">
              <h2 className="text-[30px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.15] text-black">
                {section.heading}
              </h2>

              <div className="space-y-4 text-[17px] lg:text-[18px] leading-[1.65] text-black">
                {section.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc pl-6 space-y-2 marker:text-[#771D39]">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {section.afterBullets &&
                  section.afterBullets.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
              </div>
            </div>
          </section>
        ))}

        {/* FAQs 2-Column Section */}
        <section className="w-full bg-white py-12 lg:py-16">
          <div className="w-[92%] max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[34%_62%] gap-10 lg:gap-[4%] items-start">
            <div className="space-y-4 lg:sticky lg:top-8">
              <h2 className="text-[34px] lg:text-[44px] font-bold leading-[1.15] text-black">
                FAQs
              </h2>
              <p className="text-[17px] lg:text-[18px] text-black/85">
                Answers to your frequently asked questions…
              </p>
              <div className="pt-2">
                <Link
                  href="/private/contact-us/"
                  className="inline-block bg-[#550921] hover:bg-transparent text-white hover:text-[#550921] border border-[#550921] text-[16px] font-semibold leading-none px-[28px] py-[14px] rounded-[5px] shadow-[0_0_10px_0_rgba(85,9,33,0.3)] transition-colors"
                >
                  Contact us
                </Link>
              </div>
            </div>

            <PrivateFaqAccordion
              items={treatment.faqs}
              defaultOpenIndex={treatment.defaultOpenFaqIndex ?? null}
            />
          </div>
        </section>

        {/* Alternative Names Band (#EEEEEE) */}
        <section className="w-full bg-[#EEEEEE] py-10 lg:py-14">
          <div className="w-[92%] max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[44%_52%] gap-6 lg:gap-[4%] items-center">
            <h2 className="text-[28px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.2] text-black">
              {treatment.alternativeNamesTitle}
            </h2>
            <ul className="space-y-2.5 text-[18px] lg:text-[20px] leading-[1.5] text-black list-disc pl-6 marker:text-[#771D39]">
              {treatment.alternativeNames.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <PrivateFooter />
    </div>
  );
}
