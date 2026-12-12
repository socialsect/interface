import { PRIVATE_PREVIEW_LINKS } from "@/data/private-preview-navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { Container } from "@/components/redesign/ui";
import { ArticleLayout, ArticleSection } from "@/components/redesign/article/ArticleLayout";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/seo";
import { ALTERNATIVE_NAMES, MOLE_CHECK_FAQS, MOLE_CHECK_JSON_LD, PRIVATE_BENEFITS, PRIVATE_TEAM_MEMBERS, SKIN_CHECK_COPY, TREATMENT_CARDS } from "@/data/private-preview-content";
import { TeamDirectory } from "@/components/redesign/team/TeamDirectory";
import { AboutBody } from "@/components/redesign/about/AboutBody";
import { ClinicLocationList } from "@/components/redesign/locations/ClinicLocationList";
import { SUTTON_CLINIC } from "@/data/clinic-locations";
import { PrivatePreviewFrame, PrivatePhoto, PrivateNeedMoreInfo, PRIVATE_BODY, PRIVATE_BUTTON, PRIVATE_FOCUS, PRIVATE_HEADING, PRIVATE_LINK } from "./PrivatePreviewFrame";

export function PrivateAboutPreview() {
  return (
    <PrivatePreviewFrame title="About Interface Clinic Private Care" path="/private/about-us/" activeTab="About us" subBarVariant="about-us">
      <AboutBody teamHref="/private/our-team-interface-clinic-new/" imageAlt="Interface Clinic team">
        <ArticleSection>
          <h2>Our History</h2>
          <p>Interface Specialist Care Limited has provided medical services to the NHS and private patients since 2010. The mainstay of our work is patients referred by primary and secondary care NHS services. We work closely with our referring GP and consultant colleagues and provide a high level of service.</p>
        </ArticleSection>
        <ArticleSection>
          <h2>Locations</h2>
          <p>The service currently operates from three centres in Sutton, Leatherhead, and Mitcham. All three have been site inspected by the CQC, and we have received a good rating in all five of their assessment categories.</p>
        </ArticleSection>
      </AboutBody>
      <PrivateNeedMoreInfo />
    </PrivatePreviewFrame>
  );
}

export function PrivateTeamPreview() {
  const profiles = PRIVATE_TEAM_MEMBERS.slice(0, 2);
  const staff = PRIVATE_TEAM_MEMBERS.slice(2);
  const teamJsonLd = {
    "@context": "https://schema.org", "@type": "ItemList", name: "Our Private Clinical Team",
    itemListElement: PRIVATE_TEAM_MEMBERS.map((member, index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "Person", name: member.name, jobTitle: member.role, image: `${SITE_URL}${member.image}`, worksFor: { "@id": `${SITE_URL}/#organization` } } })),
  };
  return (
    <PrivatePreviewFrame title="Our Private Clinical Team" path="/private/our-team-interface-clinic/" activeTab="About us" subBarVariant="about-us" crumbs={[{ label: "About Us", href: "/private/about-us-new/" }]}>
      <JsonLdScript data={teamJsonLd} />
      <TeamDirectory profiles={profiles} staff={staff} />
      <PrivateNeedMoreInfo />
    </PrivatePreviewFrame>
  );
}

export function PrivateLocationsPreview() {
  return (
    <PrivatePreviewFrame title="Interface Clinic Private Locations" path="/private/clinic-locations-interface-clinic/" activeTab="Patient Info" subBarVariant="patient-info">
      <ClinicLocationList clinics={[SUTTON_CLINIC]} />
    </PrivatePreviewFrame>
  );
}

export function PrivatePatientInfoPreview() {
  return (
    <PrivatePreviewFrame title="Private Patient Information" path="/private/private-patient-information/" activeTab="Patient Info" subBarVariant="patient-info">
      <Container className="py-10 sm:py-14 lg:py-16">
        <section aria-label="Private patient care" className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <ul className="divide-y divide-line border-y border-line">
              {PRIVATE_BENEFITS.map((benefit) => <li key={benefit} className="flex items-start gap-3 py-4 text-[17px] font-semibold leading-[1.6]"><Check aria-hidden="true" className="mt-1.5 size-4 shrink-0 text-private-burgundy" />{benefit}</li>)}
            </ul>
            <div className={`mt-7 space-y-4 ${PRIVATE_BODY}`}>
              <p>Some patients may not meet the NHS criteria for skin lesion treatment or prefer not to wait for an NHS appointment. Others are unable to obtain a GP referral for assessment or treatment.</p>
              <p>Private care offers an alternative for those seeking timely access to minor surgery and skin assessments.</p>
            </div>
            <Link href="/private/contact-us-new/" className={`mt-7 ${PRIVATE_BUTTON}`}>Make an Enquiry</Link>
          </div>
          <PrivatePhoto src="/images/private/private-patient-info-hero.jpeg" alt="Private patient consultation at Interface Clinic" className="aspect-[4/3] lg:aspect-[4/5]" eager />
        </section>
        <section aria-label="All services" className="mt-12 border-t border-line pt-12 sm:mt-16 sm:pt-16">
          {/* Live page: an "All services" button leading to the treatments page. */}
          <Link href="/private/minor-surgery-and-treatments-interface-clinic-new/" className={PRIVATE_BUTTON}>All services</Link>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
          <article className="flex flex-col rounded-2xl border border-line p-6 sm:p-8">
            <h3 className="text-[24px] font-bold leading-[1.3]">Skin Cancer Assessment And Mole Checks</h3>
            <p className={`mt-4 mb-6 ${PRIVATE_BODY}`}>For patients concerned about a skin lesion and wanting a skin cancer check, a full top-to-toe skin check is also included in the consultation if the patient chooses to have one.</p>
            <Link href="/private/skin-assessment-and-mole-checks-interface-clinic-new/" className={`mt-auto ${PRIVATE_LINK}`}>View more<span className="sr-only">: Skin Cancer Assessment And Mole Checks</span></Link>
          </article>
          <article className="flex flex-col rounded-2xl border border-line p-6 sm:p-8">
            <h3 className="text-[24px] font-bold leading-[1.3]">Minor Surgery And Treatments</h3>
            <p className={`mt-4 ${PRIVATE_BODY}`}>We offer private treatment for lesions and conditions which do not fulfil NHS criteria or are of an aesthetic (cosmetic) concern.</p>
            <p className={`mt-4 mb-6 ${PRIVATE_BODY}`}>These services are not exhaustive, please <Link href="/private/contact-us-new/" className="font-semibold text-private-burgundy underline underline-offset-4">contact us</Link> for further information.</p>
            <Link href="/private/minor-surgery-and-treatments-interface-clinic-new/" className={`mt-auto ${PRIVATE_LINK}`}>View all<span className="sr-only">: Minor Surgery And Treatments</span></Link>
          </article>
          </div>
        </section>
      </Container>
    </PrivatePreviewFrame>
  );
}

export function PrivateTreatmentsPreview() {
  return (
    <PrivatePreviewFrame title="Minor Surgery and Treatments at Interface Clinic" path="/private/minor-surgery-and-treatments-interface-clinic/" subBarVariant="services" image={{ src: "/images/private/minor-surgery-hero.jpg", alt: "Minor surgery at Interface Clinic" }}>
      <Container className="py-10 sm:py-14 lg:py-16">
        <div className="mb-9 flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <p className={`max-w-[65ch] ${PRIVATE_BODY}`}>The conditions listed below are not exhaustive, we treat many more, please <Link href="/private/contact-us-new/" className="font-semibold text-private-burgundy underline underline-offset-4">contact us</Link> for further information.</p>
          <Link href="/private/contact-us-new/" className={`shrink-0 ${PRIVATE_BUTTON}`}>Make an Enquiry</Link>
        </div>
        {/* Compact photo grid: image, name and "Learn More" sit close together, the whole tile is the link. */}
        <ul aria-label="Treatments available" className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-12 xl:grid-cols-4">
          {TREATMENT_CARDS.map((treatment) => (
            <li key={treatment.href}>
              <Link href={PRIVATE_PREVIEW_LINKS[treatment.href] ?? treatment.href} className={`group block rounded-2xl ${PRIVATE_FOCUS}`}>
                <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-surface-soft">
                  <Image src={treatment.image} alt="" fill sizes="(min-width: 1280px) 330px, (min-width: 640px) 31vw, 46vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none" />
                </span>
                <h2 className="mt-4 text-[16px] font-bold leading-[1.35] text-ink transition-colors group-hover:text-private-burgundy sm:text-[19px]">{treatment.title}</h2>
                <span className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold text-private-burgundy sm:text-[15px]">
                  Learn More<span className="sr-only">: {treatment.title}</span>
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" strokeWidth={2.25} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-col items-start gap-6 border-t border-line pt-10 lg:flex-row lg:items-center lg:justify-between">
          <p className={`max-w-[65ch] ${PRIVATE_BODY}`}>These services are not exhaustive, please contact us for further information.</p>
          <Link href="/private/contact-us-new/" className={`shrink-0 ${PRIVATE_BUTTON}`}>Make an Enquiry</Link>
        </div>
      </Container>
    </PrivatePreviewFrame>
  );
}

export function PrivateSkinChecksPreview() {
  return (
    <PrivatePreviewFrame title="Skin Assessments and Mole Checks" path="/private/skin-assessment-and-mole-checks-interface-clinic/" subBarVariant="services">
      <JsonLdScript data={MOLE_CHECK_JSON_LD} />
      <ArticleLayout accent="private" toc={[{ id: "skin-assessment", label: "Skin Assessment And Mole Checks" }, { id: "skin-procedure", label: "Procedure" }, { id: "skin-faqs", label: "FAQs" }, { id: "skin-other-names", label: "Alternative Names" }]}>
        <ArticleSection id="skin-assessment">
          <h2>Skin Assessment And Mole Checks</h2>
          <PrivatePhoto src="/images/private/skin-assessment-feature.jpg" alt="Skin assessment and mole checks at Interface Clinic" className="aspect-video" eager />
          {SKIN_CHECK_COPY.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </ArticleSection>
        <ArticleSection id="skin-procedure">
          <h2>Procedure</h2>
          <p>{SKIN_CHECK_COPY.procedure}</p>
          <PrivatePhoto src="/images/private/mole-check-patients.jpg" alt="Mole check patient consultation" className="aspect-square max-w-[420px]" />
        </ArticleSection>
        <ArticleSection id="skin-faqs">
          <h2>FAQs</h2>
          <p>Answers to your frequently asked questions…</p>
          <div className="divide-y divide-line border-y border-line">
            {MOLE_CHECK_FAQS.map((faq) => (
              <details key={faq.question} className="group py-1">
                <summary className={`flex min-h-16 cursor-pointer list-none items-start justify-between gap-5 py-5 text-[17px] font-semibold leading-[1.6] [&::-webkit-details-marker]:hidden ${PRIVATE_FOCUS}`}>
                  {faq.question}<ChevronDown aria-hidden="true" className="mt-1 size-5 shrink-0 text-private-burgundy transition-transform group-open:rotate-180" />
                </summary>
                <div className="space-y-4 pb-6 text-[16px] leading-[1.75]">{faq.answers.map((answer, index) => <p key={index}>{answer}</p>)}</div>
              </details>
            ))}
          </div>
          <p><Link href="/private/contact-us-new/">Contact us</Link></p>
        </ArticleSection>
        <ArticleSection id="skin-other-names">
          <h2>Alternative Names for Top-To-Toe Skin Cancer Assessment</h2>
          <ul className="list-disc space-y-2 pl-5 marker:text-private-burgundy">{ALTERNATIVE_NAMES.map((name) => <li key={name}>{name}</li>)}</ul>
        </ArticleSection>
      </ArticleLayout>
    </PrivatePreviewFrame>
  );
}
