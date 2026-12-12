import { PRIVATE_PREVIEW_LINKS } from "@/data/private-preview-navigation";
import Image from "next/image";
import Link from "next/link";
import { Bus, Car, Check, ChevronDown, MapPin, TrainFront } from "lucide-react";
import { Container } from "@/components/redesign/ui";
import { ArticleLayout, ArticleSection } from "@/components/redesign/article/ArticleLayout";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/seo";
import { ALTERNATIVE_NAMES, MOLE_CHECK_FAQS, MOLE_CHECK_JSON_LD, PRIVATE_BENEFITS, PRIVATE_TEAM_MEMBERS, SKIN_CHECK_COPY, TREATMENT_CARDS } from "@/data/private-preview-content";
import { PrivatePreviewFrame, PrivatePhoto, PrivateContactBand, PRIVATE_BODY, PRIVATE_BUTTON, PRIVATE_FOCUS, PRIVATE_HEADING, PRIVATE_LINK } from "./PrivatePreviewFrame";

export function PrivateAboutPreview() {
  return (
    <PrivatePreviewFrame title="About Interface Clinic" description="Read a little about our history and clinic locations." path="/private/about-us/" activeTab="About us" subBarVariant="about-us">
      <Container className="grid gap-10 py-10 sm:py-14 lg:grid-cols-12 lg:gap-16 lg:py-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-10">
            <PrivatePhoto src="/images/about-us-team.jpeg" alt="Interface Clinic team" eager />
            <Link href="/private/our-team-interface-clinic-new/" className={`mt-5 ${PRIVATE_LINK}`}>Meet our team</Link>
          </div>
        </div>
        <div className="space-y-10 lg:col-span-7">
          <section aria-labelledby="private-history-title">
            <h2 id="private-history-title" className={PRIVATE_HEADING}>Our history</h2>
            <p className={`mt-5 ${PRIVATE_BODY}`}>Interface Specialist Care Limited has provided medical services to the NHS and private patients since 2010. The mainstay of our work is patients referred by primary and secondary care NHS services. We work closely with our referring GP and consultant colleagues and provide a high level of service.</p>
          </section>
          <section aria-labelledby="private-about-locations" className="border-t border-line pt-10">
            <h2 id="private-about-locations" className={PRIVATE_HEADING}>Locations</h2>
            <p className={`mt-5 ${PRIVATE_BODY}`}>The service currently operates from three centres in Sutton, Leatherhead, and Mitcham. All three have been site inspected by the CQC, and we have received a good rating in all five of their assessment categories.</p>
            <Link href="/private/clinic-locations-interface-clinic-new/" className={`mt-5 ${PRIVATE_LINK}`}>View private clinic location</Link>
          </section>
        </div>
      </Container>
      <PrivateContactBand />
    </PrivatePreviewFrame>
  );
}

function TeamPortrait({ member, lead = false }: { member: (typeof PRIVATE_TEAM_MEMBERS)[number]; lead?: boolean }) {
  return (
    <div className="relative aspect-[700/747] overflow-hidden rounded-2xl bg-surface-soft">
      <Image src={member.image} alt={member.name} fill sizes={lead ? "(min-width: 1024px) 360px, 100vw" : "(min-width: 1024px) 240px, (min-width: 768px) 40vw, 100vw"} className="object-cover object-top" {...(lead ? { preload: true, fetchPriority: "high" as const, loading: "eager" as const } : {})} />
    </div>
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
    <PrivatePreviewFrame title="Our private clinical team" path="/private/our-team-interface-clinic/" activeTab="About us" subBarVariant="about-us">
      <JsonLdScript data={teamJsonLd} />
      <Container className="py-10 sm:py-14 lg:py-16">
        <div className="mb-12 grid gap-6 border-b border-line pb-12 lg:grid-cols-12 lg:gap-16">
          <h2 className={`lg:col-span-4 ${PRIVATE_HEADING}`}>Our team</h2>
          <div className={`space-y-4 lg:col-span-8 ${PRIVATE_BODY}`}>
            <p>We are a training practice with GP, medical students, and nurse trainees being regularly sent to us. All our staff are local practitioners from hospital or GP practices.</p>
            <p>We are an equal opportunities employer and respect our duties of good practice towards our patients.</p>
          </div>
        </div>
        <div className="space-y-12 sm:space-y-16">
          {profiles.map((member, index) => (
            <article key={member.name} className="grid gap-7 border-b border-line pb-12 sm:grid-cols-12 lg:gap-16 lg:pb-16">
              <div className="sm:col-span-4"><TeamPortrait member={member} lead={index === 0} /></div>
              <div className="sm:col-span-8 sm:self-center">
                <p className="mb-3 text-[15px] font-semibold text-private-burgundy">{member.role}</p>
                <h2 className={PRIVATE_HEADING}>{member.name}</h2>
                <div className={`mt-5 space-y-4 ${PRIVATE_BODY}`}>{member.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:gap-x-16">
          {staff.map((member) => (
            <article key={member.name} className="grid content-start gap-6 border-b border-line pb-10 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <TeamPortrait member={member} />
              <div>
                <h2 className="text-[23px] font-bold leading-[1.3] text-ink">{member.name}</h2>
                <p className="mt-2 text-[15px] font-semibold text-private-burgundy">{member.role}</p>
                <div className="mt-4 space-y-3 text-[16px] leading-[1.75] text-ink">{member.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              </div>
            </article>
          ))}
        </div>
      </Container>
      <PrivateContactBand />
    </PrivatePreviewFrame>
  );
}

const DIRECTIONS = "https://www.google.com/maps/search/?api=1&query=55+Carshalton+Road+Sutton+SM1+4LH";
const MAP_EMBED = "https://maps.google.com/maps?q=55%20Carshalton%20Rd%2C%20Sutton%20SM1%204LH%2C%20United%20Kingdom&t=m&z=18&output=embed&iwloc=near";
const CQC_REPORT = "https://www.cqc.org.uk/location/1-12611257514/inspection-summary";
const TRAVEL = [
  { label: "Bus routes", icon: Bus, text: "407, S3, 627 and 151 are the closest. There are others that come into Sutton and would be typically more than a 10 mins walk." },
  { label: "Train", icon: TrainFront, text: "Sutton Station (British Rail) – 10 minute walk." },
  { label: "Car", icon: Car, text: "There is ample ‘Pay & Display’ parking, on Lind Road, and ‘Blue Badge’ parking at the side of our clinic, on Lind Road." },
];

export function PrivateLocationsPreview() {
  return (
    <PrivatePreviewFrame title="Private clinic location" description="Directions and travel information for your appointment at our Sutton clinic." path="/private/clinic-locations-interface-clinic/" activeTab="Patient Info" subBarVariant="patient-info">
      <Container className="py-10 sm:py-14 lg:py-16">
        <section aria-labelledby="sutton-clinic-title" className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="mb-4 flex items-center gap-2 text-[15px] font-semibold text-private-burgundy"><MapPin aria-hidden="true" className="size-5" />Sutton</p>
            <h2 id="sutton-clinic-title" className={PRIVATE_HEADING}>The Interface Clinic</h2>
            <address className="mt-4 text-[18px] not-italic leading-[1.75] text-ink">55 Carshalton Road<br />Sutton, SM1 4LH</address>
            <p className="mt-6 rounded-xl border border-line bg-surface-soft p-5 text-[16px] font-semibold leading-[1.6]">This clinic is by appointment only. It is not a walk-in centre.</p>
            <dl className="mt-7 divide-y divide-line border-y border-line">
              {TRAVEL.map(({ label, icon: Icon, text }) => (
                <div key={label} className="grid grid-cols-[auto_1fr] gap-x-4 py-5">
                  <Icon aria-hidden="true" className="mt-0.5 size-5 text-private-burgundy" />
                  <dt className="text-[16px] font-semibold">{label}</dt>
                  <dd className="col-start-2 mt-2 text-[16px] leading-[1.75] text-ink-muted">{text}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={DIRECTIONS} target="_blank" rel="noopener noreferrer" className={PRIVATE_BUTTON}>Get directions<span className="sr-only"> (opens in a new tab)</span></a>
              <a href="tel:02083957985" className={PRIVATE_LINK}>020 8395 7985</a>
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">
            <a href={CQC_REPORT} target="_blank" rel="noopener noreferrer" className={`flex w-fit items-center gap-5 self-start rounded-xl border border-line bg-white px-5 py-4 text-[15px] font-semibold text-private-burgundy ${PRIVATE_FOCUS}`}>
              <Image src="/images/good-rating-cqc.svg" alt="CQC Inspected and Rated Good" width={95} height={66} className="h-auto w-[95px]" />
              Read inspection report<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <div className="min-h-[360px] flex-1 overflow-hidden rounded-2xl bg-surface-soft">
              <iframe title="Google Map for The Interface Clinic, Sutton" src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-[360px] w-full border-0 sm:h-[460px] lg:h-full lg:min-h-[580px]" />
            </div>
          </div>
        </section>
      </Container>
    </PrivatePreviewFrame>
  );
}

export function PrivatePatientInfoPreview() {
  return (
    <PrivatePreviewFrame title="Private patient information" description="Information about private skin assessments, minor surgery and the care available at Interface Clinic." path="/private/private-patient-information/" activeTab="Patient Info" subBarVariant="patient-info">
      <Container className="py-10 sm:py-14 lg:py-16">
        <section aria-labelledby="private-care-title" className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="private-care-title" className={PRIVATE_HEADING}>Private care at Interface Clinic</h2>
            <div className={`mt-5 space-y-4 ${PRIVATE_BODY}`}>
              <p>Some patients may not meet the NHS criteria for skin lesion treatment or prefer not to wait for an NHS appointment. Others are unable to obtain a GP referral for assessment or treatment.</p>
              <p>Private care offers an alternative for those seeking timely access to minor surgery and skin assessments.</p>
            </div>
            <ul className="mt-7 divide-y divide-line border-y border-line">
              {PRIVATE_BENEFITS.map((benefit) => <li key={benefit} className="flex items-start gap-3 py-4 text-[16px] font-medium leading-[1.6]"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-private-burgundy" />{benefit}</li>)}
            </ul>
            <Link href="/private/contact-us-new/" className={`mt-7 ${PRIVATE_BUTTON}`}>Make an enquiry</Link>
          </div>
          <PrivatePhoto src="/images/private/private-patient-info-hero.jpeg" alt="Private patient consultation at Interface Clinic" className="aspect-[4/3] lg:aspect-[4/5]" eager />
        </section>
        <section aria-label="Private services" className="mt-12 grid gap-6 border-t border-line pt-12 sm:mt-16 sm:pt-16 md:grid-cols-2">
          <article className="flex flex-col rounded-2xl border border-line p-6 sm:p-8">
            <h2 className="text-[24px] font-bold leading-[1.3]">Skin cancer assessment and mole checks</h2>
            <p className={`mt-4 mb-6 ${PRIVATE_BODY}`}>For patients concerned about a skin lesion and wanting a skin cancer check, a top-to-toe skin check is also included in the consultation if the patient chooses to have one.</p>
            <Link href="/private/skin-assessment-and-mole-checks-interface-clinic-new/" className={`mt-auto ${PRIVATE_LINK}`}>Read about skin assessments</Link>
          </article>
          <article className="flex flex-col rounded-2xl border border-line p-6 sm:p-8">
            <h2 className="text-[24px] font-bold leading-[1.3]">Minor surgery and treatments</h2>
            <p className={`mt-4 ${PRIVATE_BODY}`}>We offer private treatment for lesions and conditions which do not fulfil NHS criteria or are of an aesthetic (cosmetic) concern.</p>
            <p className={`mt-4 mb-6 ${PRIVATE_BODY}`}>These services are not exhaustive, please <Link href="/private/contact-us-new/" className="font-semibold text-private-burgundy underline underline-offset-4">contact us</Link> for further information.</p>
            <Link href="/private/minor-surgery-and-treatments-interface-clinic-new/" className={`mt-auto ${PRIVATE_LINK}`}>View all treatments</Link>
          </article>
        </section>
      </Container>
    </PrivatePreviewFrame>
  );
}

export function PrivateTreatmentsPreview() {
  return (
    <PrivatePreviewFrame title="Minor surgery & treatments" description="Private treatment for skin lesions and conditions, with clinical assessment and aftercare." path="/private/minor-surgery-and-treatments-interface-clinic/" subBarVariant="services">
      <Container className="py-10 sm:py-14 lg:py-16">
        <div className="mb-9 flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <p className={`max-w-[65ch] ${PRIVATE_BODY}`}>The conditions listed below are not exhaustive, we treat many more, please <Link href="/private/contact-us-new/" className="font-semibold text-private-burgundy underline underline-offset-4">contact us</Link> for further information.</p>
          <Link href="/private/contact-us-new/" className={`shrink-0 ${PRIVATE_BUTTON}`}>Make an enquiry</Link>
        </div>
        <section aria-label="Treatments available" className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {TREATMENT_CARDS.map((treatment) => (
            <Link key={treatment.href} href={PRIVATE_PREVIEW_LINKS[treatment.href] ?? treatment.href} className={`group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-[border-color,transform] hover:-translate-y-0.5 hover:border-private-burgundy motion-reduce:transform-none ${PRIVATE_FOCUS}`}>
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-soft"><Image src={treatment.image} alt={treatment.title} fill sizes="(min-width: 1280px) 390px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transform-none" /></div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="mb-5 text-[22px] font-bold leading-[1.3]">{treatment.title}</h2>
                <span className="mt-auto inline-flex min-h-11 items-center text-[15px] font-semibold text-private-burgundy underline decoration-transparent underline-offset-4 group-hover:decoration-current">Read about treatment<span className="sr-only">: {treatment.title}</span></span>
              </div>
            </Link>
          ))}
        </section>
      </Container>
    </PrivatePreviewFrame>
  );
}

export function PrivateSkinChecksPreview() {
  return (
    <PrivatePreviewFrame title="Skin assessments & mole checks" path="/private/skin-assessment-and-mole-checks-interface-clinic/" subBarVariant="services">
      <JsonLdScript data={MOLE_CHECK_JSON_LD} />
      <ArticleLayout accent="private" toc={[{ id: "skin-assessment", label: "Skin assessment and mole checks" }, { id: "skin-procedure", label: "Procedure" }, { id: "skin-faqs", label: "Frequently asked questions" }, { id: "skin-other-names", label: "Alternative names" }]}>
        <ArticleSection id="skin-assessment">
          <h2>Skin assessment and mole checks</h2>
          <PrivatePhoto src="/images/private/skin-assessment-feature.jpg" alt="Skin assessment and mole checks at Interface Clinic" className="aspect-video" eager />
          {SKIN_CHECK_COPY.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </ArticleSection>
        <ArticleSection id="skin-procedure">
          <h2>Procedure</h2>
          <p>{SKIN_CHECK_COPY.procedure}</p>
          <PrivatePhoto src="/images/private/mole-check-patients.jpg" alt="Mole check patient consultation" className="aspect-square max-w-[420px]" />
        </ArticleSection>
        <ArticleSection id="skin-faqs">
          <h2>Frequently asked questions</h2>
          <p>Answers to your frequently asked questions.</p>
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
          <h2>Alternative names for top-to-toe skin cancer assessment</h2>
          <ul className="list-disc space-y-2 pl-5 marker:text-private-burgundy">{ALTERNATIVE_NAMES.map((name) => <li key={name}>{name}</li>)}</ul>
        </ArticleSection>
      </ArticleLayout>
    </PrivatePreviewFrame>
  );
}
