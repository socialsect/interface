import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PrivateHeader } from "@/components/private/PrivateHeader";
import { NhsPageTitleBanner } from "@/components/nhs/NhsPageTitleBanner";
import { PrivateFooter } from "@/components/private/PrivateFooter";

export const metadata = buildPageMetadata({
  path: "/private/minor-surgery-and-treatments-interface-clinic/",
  title: 'Minor Surgery & Treatments | Interface Clinic',
  description: 'Interface Clinic provides safe minor surgery and dermatological treatments with careful assessment and aftercare.',
  ogImage: "/images/treatments/mole-removal.jpg",
});

const TREATMENT_CARDS = [
  {
    title: "Mole Removal",
    image: "/images/treatments/mole-removal.jpg",
    href: "/services/mole-removal/",
  },
  {
    title: "Skin Tag Removal",
    image: "/images/treatments/skin-tag-removal.jpg",
    href: "/services/skin-tag-removal/",
  },
  {
    title: "Cyst Removal",
    image: "/images/treatments/cyst-removal.jpg",
    href: "/services/cyst-removal/",
  },
  {
    title: "Lipoma Removal",
    image: "/images/treatments/lipoma-removal.jpg",
    href: "/services/lipoma-removal/",
  },
  {
    title: "Dermatofibroma Removal",
    image: "/images/treatments/dermatofibroma-removal.jpg",
    href: "/services/dermatofibroma-removal/",
  },
  {
    title: "Seborrhoeic Keratoses Removal",
    image: "/images/treatments/seborrhoeic-keratoses-removal.jpg",
    href: "/services/seborrhoeic-keratoses-removal/",
  },
  {
    title: "Haemangioma Removal",
    image: "/images/treatments/haemangioma-removal.jpg",
    href: "/services/haemangioma-removal/",
  },
  {
    title: "Dermatosis Papulosa Nigra",
    image: "/images/treatments/dermatosis-papulosa-nigra.jpg",
    href: "/services/dermatosis-papulosa-nigra/",
  },
  {
    title: "Sebaceous Hyperplasia",
    image: "/images/treatments/sebaceous-hyperplasia.jpg",
    href: "/services/sebaceous-hyperplasia/",
  },
  {
    title: "Xanthelasma",
    image: "/images/treatments/xanthelasma.jpg",
    href: "/services/xanthelasma/",
  },
  {
    title: "Foreign Body Removal",
    image: "/images/treatments/foreign-body-removal.jpg",
    href: "/services/foreign-body-removal/",
  },
];

export default function MinorSurgeryAndTreatmentsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <PrivateHeader activeTab="None" showSubBar subBarVariant="services" />

      <main className="flex-1">
        {/* Hero Image (90vh desktop, no overlay text) */}
        <section
          aria-label="Minor Surgery and Treatments Hero"
          className="w-full min-h-[340px] sm:min-h-[480px] lg:min-h-[85vh] bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/private/minor-surgery-hero.jpg')",
          }}
        />

        <NhsPageTitleBanner title="Minor Surgery and Treatments at Interface Clinic" />

        {/* Intro + Make an Enquiry Row */}
        <section className="w-full bg-white py-6 lg:py-8">
          <div className="w-[92%] max-w-[1360px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-[780px]">
              <h2 className="text-[26px] lg:text-[32px] font-semibold leading-[1.2] text-black">
                Minor Surgery &amp; Treatments
              </h2>
              <p className="text-[17px] lg:text-[18px] leading-[1.6] text-black">
                The conditions listed below are not exhaustive, we treat many
                more, please{" "}
                <Link
                  href="/private/contact-us/"
                  className="text-[#771D39] font-semibold underline hover:text-[#550921]"
                >
                  contact us
                </Link>{" "}
                for further information.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                href="/private/contact-us/"
                className="inline-block bg-[#550921] hover:bg-[#771D39] text-white text-[16px] font-semibold leading-none px-[26px] py-[14px] rounded-[5px] shadow-[0_0_10px_0_rgba(85,9,33,0.4)] transition-colors"
              >
                Make an Enquiry
              </Link>
            </div>
          </div>
        </section>

        {/* 3-Column Grid of 11 Treatment Cards */}
        <section className="w-full bg-white py-6 lg:py-10">
          <div className="w-[92%] max-w-[1360px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-7">
            {TREATMENT_CARDS.map((card) => (
              <article
                key={card.title}
                className="bg-[#EEEEEE] rounded-[12px] overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.1)] flex flex-col"
              >
                <div className="w-full aspect-[650/700] bg-black/5 overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    width={650}
                    height={700}
                    className="w-full h-full object-cover block"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <h2 className="text-[22px] font-semibold leading-[1.25] text-black">
                    {card.title}
                  </h2>
                  <div>
                    <Link
                      href={card.href}
                      className="inline-block bg-white hover:bg-[#550921] text-black hover:text-white text-[15px] font-semibold leading-none px-6 py-3 rounded-[5px] shadow-[0_-2px_10px_rgba(0,0,0,0.12)] transition-colors"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Bottom Enquiry Strip */}
        <section className="w-full bg-white py-10">
          <div className="w-[92%] max-w-[1360px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-black/10 pt-8">
            <p className="text-[17px] lg:text-[18px] text-black text-center sm:text-left">
              These services are not exhaustive, please contact us for further
              information.
            </p>
            <Link
              href="/private/contact-us/"
              className="inline-block bg-[#550921] hover:bg-[#771D39] text-white text-[16px] font-semibold leading-none px-[26px] py-[14px] rounded-[5px] shadow-[0_0_10px_0_rgba(85,9,33,0.4)] transition-colors shrink-0"
            >
              Make an Enquiry
            </Link>
          </div>
        </section>
      </main>

      <PrivateFooter />
    </div>
  );
}
