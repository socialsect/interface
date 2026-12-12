import { PRIVATE_PREVIEW_LINKS } from "@/data/private-preview-navigation";
import { PRIVATE_STYLES } from "@/components/redesign/private/PrivatePreviewFrame";
import Image from "next/image";
import Link from "next/link";
import { PrivateHeader } from "@/components/private/PrivateHeader";
import { PrivateFooter } from "@/components/private/PrivateFooter";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/redesign/ui";
import { type ArticleTocItem } from "@/components/redesign/article/ArticleToc";
import { ArticleLayout, ArticleSection as Section } from "@/components/redesign/article/ArticleLayout";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";
/** Private Iron Clinic preview using the Epsom redesign, preserving its content and fees. */
export const metadata = buildPageMetadata({
  path: "/private/interface-iron-clinic-consultations-infusions-and-care-new/",
  title: "Iron Infusions | Interface Clinic",
  description: "Interface Clinic provides intravenous iron therapy and iron infusion services to treat iron deficiency safely and effectively.",
  ogImage: "/images/private/iron-1.jpeg",
  noIndex: true,
});
const IRON_TOC: ArticleTocItem[] = [
  { id: "why-do-you-need-iron", label: "Why Do You Need Iron?", level: 0 },
  {
    id: "what-happens-if-not-enough-iron",
    label: "What Happens If You Do Not Have Enough Iron?",
    level: 0,
  },
  {
    id: "who-is-at-risk",
    label: "Who Is at Risk of Low Iron?",
    level: 0,
  },
  {
    id: "how-is-it-diagnosed",
    label: "How Are Iron Deficiency and Iron Deficiency Anemia Diagnosed?",
    level: 0,
  },
  {
    id: "what-is-iv-iron",
    label: "What Is an Intravenous Iron Infusion?",
    level: 0,
  },
  {
    id: "how-do-i-know",
    label: "How Do I Know If I Need an Intravenous Iron Infusion?",
    level: 0,
  },
  {
    id: "what-does-treatment-involve",
    label: "What Does the Treatment Involve?",
    level: 0,
  },
  { id: "iron-services", label: "Iron Services", level: 0 },
];
const IRON_SERVICES = [
  {
    title: "In-person Consultation",
    price: "£200",
    description:
      "In this initial consultation, with one of our experienced specialists you will discuss the reasons why you are seeking an iron infusion. We will review your recent blood results, answer any questions you may have and discuss if an Iron infusion would be suitable and appropriate for you. You will also receive a comprehensive overview of the iron infusion procedure.",
  },
  {
    title: "Online Consultation",
    price: "£200",
    description:
      "Same as a face to face but online. You will connect with one of our experienced specialists.",
  },
  {
    title: "Iron Infusion Treatment",
    price: "£720",
    description:
      "During the iron infusion procedure, the iron is administered through a thin tube called a cannula. The infusion lasts for up to an hour. You will be under continuous supervision and blood pressure and pulse measurements are taken at intervals. Feel free to bring something with you to keep yourself occupied if you wish.",
  },
  {
    title: "Consultation & Infusion Treatment",
    price: "£920",
    description:
      "This is the consultation and iron infusion in one visit. You will meet with one of our specialists to discuss your need for an infusion and review your blood test results, followed by the iron infusion treatment. If you are happy to proceed with the iron infusion and if our doctor is satisfied you have understood the information given and the iron infusion is indicated, the iron infusion can be given at the same appointment. You have the option to pause and reconsider after the consultation, making this a flexible, one – stop, ‘see and treat’ service. The treatment will only proceed if both you and the specialist feel it is appropriate.",
  },
  {
    title: "Blood Test",
    price: "£149",
    description:
      "Our clinic provides blood tests which you can book prior to your consultation with us, helping streamline and expedite your care. We offer specific tests for the infusion, including a full blood count, iron panel (serum iron, transferrin saturation, total iron binding capacity, ferritin), vitaminB12, folate, vitamin D, and thyroid function. Additionally, at very reasonable extra fees, our blood test service offers a comprehensive blood test to assess your overall health if you wish to explore a more complete picture of your well-being.",
  },
  {
    title: "Nutrition Consultation",
    price: "£120",
    description:
      "Consult with our qualified nutritionist, either as a follow-up post-infusion or as a standalone service. Our nutritionist provide tailored, iron-specific guidance on maintaining healthy iron levels, along with a holistic approach to enhancing your overall health and well-being and addressing your individual nutritonal needs and diet (such as Vegan or Vegetarian).",
  },
];
const IRON_CLINIC_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: "Interface Iron Clinic",
  description:
    "Private clinic specialising in the diagnosis and treatment of iron deficiency in Sutton, Surrey and South West London.",
  url: `${SITE_URL}/private/interface-iron-clinic-consultations-infusions-and-care/`,
  telephone: "+44-20-8395-7985",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Interface Iron Clinic Services",
    itemListElement: IRON_SERVICES.map((s) => ({
      "@type": "Offer",
      name: s.title,
      price: s.price.replace("£", ""),
      priceCurrency: "GBP",
      description: s.description,
    })),
  },
};
const IRON_BREADCRUMB_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/private-new/` },
    {
      "@type": "ListItem",
      position: 2,
      name: "Interface Iron Clinic",
      item: `${SITE_URL}/private/interface-iron-clinic-consultations-infusions-and-care/`,
    },
  ],
};

export default function InterfaceIronClinicNewPage() {
  return (
    <div style={PRIVATE_STYLES} className="flex min-h-screen flex-col bg-white text-ink">
      <JsonLdScript data={IRON_CLINIC_JSON_LD} />
      <PrivateHeader subBarStyle="refined" linkOverrides={PRIVATE_PREVIEW_LINKS} activeTab="None" showSubBar subBarVariant="services" />
      <main className="flex-1">
        {/* Full-width photo banner, as on the live page: text over the image on a dark overlay. */}
        <JsonLdScript data={IRON_BREADCRUMB_JSON_LD} />
        <section aria-labelledby="iron-title" className="relative isolate overflow-hidden bg-[#2b2b2b] text-white">
          <Image
            src="/images/private/iron-hero.png"
            alt=""
            fill
            sizes="100vw"
            className="-z-10 object-cover object-[70%_center] lg:object-right"
            preload
            loading="eager"
            fetchPriority="high"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/55 lg:bg-gradient-to-r lg:from-black/75 lg:via-black/45 lg:to-black/5" />
          <Container className="flex min-h-[420px] flex-col justify-center py-14 sm:min-h-[480px] lg:min-h-[560px] lg:py-20">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-[14px] text-white/80">
                <li className="flex items-center gap-1.5">
                  <Link href="/private-new/" className="hover:text-white hover:underline underline-offset-4">Home</Link>
                  <ChevronRight aria-hidden="true" className="size-3.5 opacity-70" />
                </li>
                <li><span aria-current="page" className="text-white">Interface Iron Clinic</span></li>
              </ol>
            </nav>
            <h1 id="iron-title" className="mt-5 max-w-[16ch] text-[38px] font-bold leading-[1.08] tracking-[-0.025em] sm:text-[48px] lg:text-[60px]">
              Interface Iron Clinic
            </h1>
            <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.7] text-white/90 sm:text-[18px]">
              Private clinic specialising in the diagnosis and treatment of
              iron deficiency. Services include consultations, blood tests,
              and iron infusions.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/private/contact-us-new/"
                className="inline-flex min-h-12 items-center rounded-full bg-white px-6 text-[15px] font-bold text-private-burgundy transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Make an Enquiry
              </Link>
              <a
                href="#iron-services"
                className="inline-flex min-h-12 items-center rounded-full px-6 text-[15px] font-bold text-white ring-1 ring-inset ring-white/60 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Scroll to Services
              </a>
            </div>
          </Container>
        </section>
        <ArticleLayout toc={IRON_TOC} accent="private">
          <Section id="why-do-you-need-iron">
            <h2>
              Why Do You Need Iron?
            </h2>
            <p>
              Iron is essential for maintaining proper mental and physical
              health, acting as the cornerstone of your body&rsquo;s ability
              to thrive.
            </p>
            <p>
              It supports a healthy immune system, helps the body to fight
              diseases and infections, contributes to better concentration,
              improves energy levels and muscle strength.
            </p>
            <p>
              Iron is a central component of haemoglobin, a protein in red
              blood cells responsible for carrying oxygen from the lungs to
              the rest of the body. We need iron to produce enough healthy
              red blood cells to support overall health.
            </p>
            <div className="pt-2">
              <Image
                src="/images/private/iron-1.jpeg"
                alt="Why do you need iron"
                width={1024}
                height={1024}
                sizes="(min-width: 1024px) 720px, 100vw"
                className="block h-auto w-full rounded-2xl"
              />
            </div>
          </Section>
          <Section id="what-happens-if-not-enough-iron">
            <h2>
              What Happens If You Do Not Have Enough Iron?
            </h2>
            <p>
              When your body&rsquo;s iron level is too low, you develop a
              condition called iron deficiency, the most common nutrient
              deficiency in the world. Iron deficiency means you produce
              fewer healthy red blood cells which lowers the levels of
              haemoglobin in the blood. When the levels of haemoglobin drop
              too low, you develop Iron Deficiency Anemia.
            </p>
            <p>
              While related, iron deficiency and iron deficiency anemia are
              distinct conditions. They both arise from the root cause of
              low iron levels in the blood and result in several
              physiological and psychological health issues. Symptoms
              include:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 marker:text-[#771D39]">
              <li>fatigue</li>
              <li>lack of energy</li>
              <li>pale skin</li>
              <li>brittle nails</li>
              <li>hair thinning and hair loss</li>
              <li>heart palpitations</li>
              <li>dizziness</li>
              <li>cold intolerance</li>
            </ul>
            <p>
              If not treated, symptoms worsen and can lead to long term
              health consequences like:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 marker:text-[#771D39]">
              <li>brain fog</li>
              <li>depression</li>
              <li>a weakened immune system</li>
              <li>restless legs</li>
              <li>heart problems</li>
              <li>reduced libido</li>
              <li>mouth sores</li>
              <li>pregnancy complications</li>
            </ul>
          </Section>
          <Section id="who-is-at-risk">
            <h2>
              Who Is at Risk of Low Iron?
            </h2>
            <p>
              Adolescent girls and women with heavy periods (menorrhagia)
              due to regular and heavy blood loss. It is important to
              maintain sufficient iron levels to avoid excessive fatigue,
              irritability, and brain fog during menstruation.
            </p>
            <p>
              Pregnant women require additional iron to support the growth
              and development of the fetus as well as support their health
              and well-being. Insufficient iron during pregnancy, risks
              maternal illness, premature births, and low birth weight.
            </p>
            <p>
              Iron deficiency is also commonly seen in individuals with
              gastric conditions or gastrointestinal diseases, heart
              patients, cancer treatment, vegetarians and vegans, the
              elderly population, and those undergoing surgery.
            </p>
            <div className="pt-2">
              <Image
                src="/images/private/iron-2.jpg"
                alt="Who is at risk of low iron"
                width={512}
                height={512}
                sizes="(min-width: 1024px) 720px, 100vw"
                className="block h-auto w-full rounded-2xl"
              />
            </div>
          </Section>
          <Section id="how-is-it-diagnosed">
            <h2>
              How Are Iron Deficiency and Iron Deficiency Anemia Diagnosed?
            </h2>
            <p>
              An Iron Panel is a group of blood tests used to assess your
              body&rsquo;s iron levels. The test typically measures:
            </p>
            <ul className="list-disc pl-6 space-y-2 marker:text-[#771D39]">
              <li>
                <strong>Serum Iron:</strong> The amount of iron in the
                blood.
              </li>
              <li>
                <strong>Transferrin Saturation:</strong> The percentage of
                iron in the body that is bound to a protein called
                Transferrin, which transports iron through the bloodstream
                to various tissues.
              </li>
              <li>
                <strong>Total Iron-Binding Capacity (TIBC):</strong> A
                measure of the blood&apos;s ability to bind and transport
                iron. This test helps determine if there is too much or too
                little iron in the blood.
              </li>
              <li>
                <strong>Ferritin:</strong> The level of ferritin, a protein
                that stores iron. This test indicates your body&rsquo;s iron
                stores.
              </li>
            </ul>
            <p>
              Additionally, Hemoglobin (Hb) levels are measured through a
              blood test, which helps diagnose anemia. Anemia is indicated
              by the following hemoglobin levels:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 marker:text-[#771D39]">
              <li>
                <strong>Hb &lt; 120 g/L</strong> for women
              </li>
              <li>
                <strong>Hb &lt; 130 g/L</strong> for men
              </li>
            </ul>
            <p>
              The Interface Iron Clinic offers blood tests, please{" "}
              <Link
                href="/private/contact-us-new/"
                className="text-[#771D39] font-semibold underline hover:text-[#550921]"
              >
                contact the clinic
              </Link>{" "}
              to enquire.
            </p>
            <div className="pt-2">
              <Image
                src="/images/private/iron-3.jpeg"
                alt="Iron deficiency blood test diagnosis"
                width={1024}
                height={1024}
                sizes="(min-width: 1024px) 720px, 100vw"
                className="block h-auto w-full rounded-2xl"
              />
            </div>
          </Section>
          <Section id="what-is-iv-iron">
            <h2>
              What Is an Intravenous Iron Infusion?
            </h2>
            <p>
              Intravenous means &lsquo;into the vein&rsquo;. An intravenous
              iron infusion is the administration of iron directly into the
              vein, where it is then delivered into the body directly
              through the blood. Intravenous iron rapidly replaces deficient
              iron stores, helping you to feel better and more energised
              within days of treatment.
            </p>
            <div className="pt-2">
              <Image
                src="/images/private/iron-4.jpeg"
                alt="Intravenous iron infusion"
                width={1024}
                height={1024}
                sizes="(min-width: 1024px) 720px, 100vw"
                className="block h-auto w-full rounded-2xl"
              />
            </div>
          </Section>
          <Section id="how-do-i-know">
            <h2>
              How Do I Know If I Need an Intravenous Iron Infusion?
            </h2>
            <p>
              If your symptoms and blood tests show that you have low iron,
              are iron deficient, or have iron deficiency anemia, the first
              and simplest step is to increase iron levels through your
              diet. This includes eating more leafy green vegetables like
              spinach and kale, legumes like lentils, beans, and chickpeas,
              wholegrain foods, nuts and seeds, and fortified cereals and
              grains.
            </p>
            <p>
              If such dietary changes are insufficient, the next step is to
              try oral supplements which can be prescribed by your GP. These
              come in various forms: Ferrous fumarate, Ferrous sulphate,
              Ferrous gluconate, and Ferrous malate. Individuals may
              experience unresponsiveness, intolerance, or ineffectiveness
              to oral iron supplementation and dietary adjustments which is
              when you may consider intravenous iron infusion.
            </p>
            <div className="pt-2">
              <Image
                src="/images/private/iron-5.jpeg"
                alt="Iron rich diet and supplements"
                width={1536}
                height={1024}
                sizes="(min-width: 1024px) 720px, 100vw"
                className="block h-auto w-full rounded-2xl"
              />
            </div>
          </Section>
          <Section id="what-does-treatment-involve">
            <h2>
              What Does the Treatment Involve?
            </h2>
            <p>
              The treatment involves a slow infusion of iron into the vein
              via a thin tube called a cannula. Before treatment, you will
              consult with a specialist where your recent blood tests and
              medical history will be reviewed. You will need a blood test
              completed before your consultation and this must be up-to-date
              within the last three months.
            </p>
            <p>
              Following your infusion, you can consult with one of the
              Interface Iron Clinic Nutritionists who will provide tailored,
              specific advice on how to sustain healthy iron levels through
              personalised dietary and lifestyle recommendations, and
              guidance on enhancing overall well-being specific to your
              needs.
            </p>
            <p>
              This comprehensive approach ensures patients receive the
              necessary support to manage their iron levels effectively
              post-infusion.
            </p>
          </Section>
          <Section id="iron-services">
            <h2>Iron Services</h2>
            <p>Please <Link href="/private/contact-us-new/">contact us</Link> to make a booking.</p>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {IRON_SERVICES.map((service) => (
                <div key={service.title} className="space-y-4 py-7 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                    <h3 className="max-w-[26ch]">{service.title}</h3>
                    <span className="text-[26px] font-bold text-private-burgundy">{service.price}</span>
                  </div>
                  <p>{service.description}</p>
                </div>
              ))}
            </div>
            <div className="pt-6">
              <Link
                href="/private/contact-us-new/"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-private-burgundy px-6 py-3 text-[16px] font-semibold text-white! no-underline! transition-colors hover:bg-private-maroon focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-private-burgundy"
              >
                Make Enquiry
              </Link>
            </div>
          </Section>
        </ArticleLayout>
      </main>
      <PrivateFooter linkOverrides={PRIVATE_PREVIEW_LINKS} />
    </div>
  );
}
