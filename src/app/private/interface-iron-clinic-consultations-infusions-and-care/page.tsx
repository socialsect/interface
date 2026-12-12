import { buildPageMetadata, SITE_URL } from "@/lib/seo";
import { JsonLdScript } from "@/components/seo/JsonLd";
import Link from "next/link";
import { PrivateHeader } from "@/components/private/PrivateHeader";
import {
  StickyTocSidebar,
  type TocItem,
} from "@/components/nhs/StickyTocSidebar";
import { PrivateFooter } from "@/components/private/PrivateFooter";

export const metadata = buildPageMetadata({
  path: "/private/interface-iron-clinic-consultations-infusions-and-care/",
  title: 'Iron Infusions | Interface Clinic',
  description: 'Interface Clinic provides intravenous iron therapy and iron infusion services to treat iron deficiency safely and effectively.',
  ogImage: "/images/private/iron-1.jpeg",
});

const IRON_TOC: TocItem[] = [
  { id: "why-do-you-need-iron", label: "Why Do You Need Iron?", indent: 0 },
  {
    id: "what-happens-if-not-enough-iron",
    label: "What Happens If You Do Not Have Enough Iron?",
    indent: 0,
  },
  {
    id: "who-is-at-risk",
    label: "Who Is at Risk of Low Iron?",
    indent: 0,
  },
  {
    id: "how-is-it-diagnosed",
    label: "How Are Iron Deficiency and Iron Deficiency Anemia Diagnosed?",
    indent: 0,
  },
  {
    id: "what-is-iv-iron",
    label: "What Is an Intravenous Iron Infusion?",
    indent: 0,
  },
  {
    id: "how-do-i-know",
    label: "How Do I Know If I Need an Intravenous Iron Infusion?",
    indent: 0,
  },
  {
    id: "what-does-treatment-involve",
    label: "What Does the Treatment Involve?",
    indent: 0,
  },
  { id: "iron-services", label: "Iron Services & Pricing", indent: 0 },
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
      "This is the consultation and iron infusion in one visit. You will meet with one of our specialists to discuss your need for an infusion and review your blood test results, followed by the iron infusion treatment. If you are happy to proceed with the iron infusion and if our doctor is satisfied you have understood the information given and the iron infusion is indicated, the iron infusion can be given at the same appointment. You have the option to pause and reconsider after the consultation, making this a flexible, one-stop, ‘see and treat’ service. The treatment will only proceed if both you and the specialist feel it is appropriate.",
  },
  {
    title: "Blood Test",
    price: "£149",
    description:
      "Our clinic provides blood tests which you can book prior to your consultation with us, helping streamline and expedite your care. We offer specific tests for the infusion, including a full blood count, iron panel (serum iron, transferrin saturation, total iron binding capacity, ferritin), vitamin B12, folate, vitamin D, and thyroid function. Additionally, at very reasonable extra fees, our blood test service offers a comprehensive blood test to assess your overall health if you wish to explore a more complete picture of your well-being.",
  },
  {
    title: "Nutrition Consultation",
    price: "£120",
    description:
      "Consult with our qualified nutritionist, either as a follow-up post-infusion or as a standalone service. Our nutritionists provide tailored, iron-specific guidance on maintaining healthy iron levels, along with a holistic approach to enhancing your overall health and well-being and addressing your individual nutritional needs and diet (such as Vegan or Vegetarian).",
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

export default function InterfaceIronClinicPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <JsonLdScript data={IRON_CLINIC_JSON_LD} />
      <PrivateHeader activeTab="None" showSubBar subBarVariant="services" />

      <main className="flex-1">
        {/* Hero Section (100vh desktop, dark overlay 0.6) */}
        <section
          className="w-full relative min-h-[420px] sm:min-h-[540px] lg:min-h-screen bg-cover bg-right bg-no-repeat flex items-center"
          style={{
            backgroundImage: "url('/images/private/iron-hero.png')",
          }}
        >
          <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
          <div className="relative z-10 w-[92%] max-w-[1360px] mx-auto py-16">
            <div className="max-w-[640px] space-y-5 text-white">
              <h1 className="text-[36px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.15]">
                Interface Iron Clinic
              </h1>
              <p className="text-[18px] lg:text-[21px] leading-[1.55] text-white/95">
                Private clinic specialising in the diagnosis and treatment of
                iron deficiency. Services include consultations, blood tests,
                and iron infusions.
              </p>
              <div className="pt-2">
                <Link
                  href="/private/contact-us/"
                  className="inline-block bg-white hover:bg-[#EEEEEE] text-[#550921] text-[16px] font-semibold leading-none px-[28px] py-[14px] rounded-[5px] shadow-[0_0_10px_0_rgba(0,0,0,0.4)] transition-colors"
                >
                  Make an Enquiry
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Grey Scroll-to-Services Divider Strip */}
        <div className="w-full bg-[#CCCCCC] py-4 text-center">
          <a
            href="#iron-services"
            className="text-[18px] font-semibold text-black hover:text-[#771D39] underline transition-colors"
          >
            Scroll to Services
          </a>
        </div>

        {/* Sticky TOC + Educational Guide */}
        <section className="w-full bg-white py-10 lg:py-14">
          <div className="w-[92%] max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[30%_66%] gap-10 lg:gap-[4%] items-start">
            <StickyTocSidebar items={IRON_TOC} accent="private" />

            <div className="space-y-10 text-[17px] lg:text-[18px] leading-[1.65] text-black">
              {/* 1 */}
              <div id="why-do-you-need-iron" className="scroll-mt-8 space-y-4">
                <h2 className="text-[26px] lg:text-[32px] font-semibold leading-[1.2] text-black">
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
                  <img
                    src="/images/private/iron-1.jpeg"
                    alt="Why do you need iron"
                    width={1024}
                    height={1024}
                    className="w-full max-w-[540px] h-auto rounded-[8px] shadow-[0_2px_12px_rgba(0,0,0,0.1)] block"
                  />
                </div>
              </div>

              {/* 2 */}
              <div
                id="what-happens-if-not-enough-iron"
                className="scroll-mt-8 space-y-4"
              >
                <h2 className="text-[26px] lg:text-[32px] font-semibold leading-[1.2] text-black">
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
              </div>

              {/* 3 */}
              <div id="who-is-at-risk" className="scroll-mt-8 space-y-4">
                <h2 className="text-[26px] lg:text-[32px] font-semibold leading-[1.2] text-black">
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
                  <img
                    src="/images/private/iron-2.jpg"
                    alt="Who is at risk of low iron"
                    width={512}
                    height={512}
                    className="w-full max-w-[440px] h-auto rounded-[8px] shadow-[0_2px_12px_rgba(0,0,0,0.1)] block"
                  />
                </div>
              </div>

              {/* 4 */}
              <div id="how-is-it-diagnosed" className="scroll-mt-8 space-y-4">
                <h2 className="text-[26px] lg:text-[32px] font-semibold leading-[1.2] text-black">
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
                    measure of the blood&rsquo;s ability to bind and transport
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
                    href="/private/contact-us/"
                    className="text-[#771D39] font-semibold underline hover:text-[#550921]"
                  >
                    contact the clinic
                  </Link>{" "}
                  to enquire.
                </p>
                <div className="pt-2">
                  <img
                    src="/images/private/iron-3.jpeg"
                    alt="Iron deficiency blood test diagnosis"
                    width={1024}
                    height={1024}
                    className="w-full max-w-[540px] h-auto rounded-[8px] shadow-[0_2px_12px_rgba(0,0,0,0.1)] block"
                  />
                </div>
              </div>

              {/* 5 */}
              <div id="what-is-iv-iron" className="scroll-mt-8 space-y-4">
                <h2 className="text-[26px] lg:text-[32px] font-semibold leading-[1.2] text-black">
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
                  <img
                    src="/images/private/iron-4.jpeg"
                    alt="Intravenous iron infusion"
                    width={1024}
                    height={1024}
                    className="w-full max-w-[540px] h-auto rounded-[8px] shadow-[0_2px_12px_rgba(0,0,0,0.1)] block"
                  />
                </div>
              </div>

              {/* 6 */}
              <div id="how-do-i-know" className="scroll-mt-8 space-y-4">
                <h2 className="text-[26px] lg:text-[32px] font-semibold leading-[1.2] text-black">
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
                  <img
                    src="/images/private/iron-5.jpeg"
                    alt="Iron rich diet and supplements"
                    width={1536}
                    height={1024}
                    className="w-full max-w-[600px] h-auto rounded-[8px] shadow-[0_2px_12px_rgba(0,0,0,0.1)] block"
                  />
                </div>
              </div>

              {/* 7 */}
              <div
                id="what-does-treatment-involve"
                className="scroll-mt-8 space-y-4"
              >
                <h2 className="text-[26px] lg:text-[32px] font-semibold leading-[1.2] text-black">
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
              </div>
            </div>
          </div>
        </section>

        {/* Iron Services & Pricing Section */}
        <section
          id="iron-services"
          className="w-full bg-[#F8F8F8] border-t border-black/10 py-12 lg:py-16 scroll-mt-4"
        >
          <div className="w-[92%] max-w-[1360px] mx-auto">
            <div className="mb-10 space-y-2">
              <h2 className="text-[32px] lg:text-[40px] font-bold leading-[1.2] text-black">
                Iron Services
              </h2>
              <p className="text-[18px] text-black">
                Please{" "}
                <Link
                  href="/private/contact-us/"
                  className="text-[#771D39] font-semibold underline hover:text-[#550921]"
                >
                  contact us
                </Link>{" "}
                to make a booking.
              </p>
            </div>

            <div className="space-y-6">
              {IRON_SERVICES.map((service) => (
                <article
                  key={service.title}
                  className="bg-white rounded-[10px] shadow-[0_2px_14px_rgba(0,0,0,0.08)] border border-black/5 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-[75%_22%] gap-6 lg:gap-[3%] items-center"
                >
                  <div className="space-y-3">
                    <h3 className="text-[22px] lg:text-[26px] font-bold text-black">
                      {service.title}
                    </h3>
                    <p className="text-[16px] leading-[1.65] text-black/90">
                      {service.description}
                    </p>
                    <div className="pt-2">
                      <Link
                        href="/private/contact-us/"
                        className="inline-block bg-[#550921] hover:bg-[#771D39] text-white text-[15px] font-semibold leading-none px-6 py-3 rounded-[5px] shadow-[0_0_8px_rgba(85,9,33,0.35)] transition-colors"
                      >
                        Make Enquiry
                      </Link>
                    </div>
                  </div>

                  <div className="lg:text-right border-t lg:border-t-0 lg:border-l border-black/10 pt-4 lg:pt-0 lg:pl-6">
                    <span className="text-[36px] lg:text-[44px] font-bold text-[#771D39]">
                      {service.price}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <PrivateFooter />
    </div>
  );
}
