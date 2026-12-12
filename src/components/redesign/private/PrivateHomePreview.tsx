import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { Container } from "@/components/redesign/ui";
import { GoogleReviewsWidget } from "@/components/nhs/GoogleReviewsWidget";
import { PRIVATE_HOME, PRIVATE_STAFF_LEFT, PRIVATE_STAFF_RIGHT } from "@/data/private-preview-content";
import { PrivatePreviewFrame, PrivatePhoto, PrivateContactBand, PRIVATE_BODY, PRIVATE_BUTTON, PRIVATE_FOCUS, PRIVATE_HEADING, PRIVATE_LINK } from "./PrivatePreviewFrame";

const HIGHLIGHTS = [
  { title: "Minor surgery and treatments", image: "/images/private/minor-surgery-feature.jpg", text: PRIVATE_HOME.minorSurgery, href: "/private/minor-surgery-and-treatments-interface-clinic-new/", link: "View treatments" },
  { title: "Skin cancer assessments and mole checks", image: "/images/private/skin-assessment-feature.jpg", text: PRIVATE_HOME.skinChecks, href: "/private/skin-assessment-and-mole-checks-interface-clinic-new/", link: "Read about skin assessments" },
  { title: "General patient information", image: "/images/private/general-info-feature.jpg", text: PRIVATE_HOME.generalInformation, href: "/private/general-information-for-patients-interface-clinic-new/", link: "Read patient information" },
];

export function PrivateHomePreview() {
  return (
    <PrivatePreviewFrame path="/private/" activeTab="Home" subBarVariant="home">
      <section aria-labelledby="private-home-title" className="border-b border-line bg-surface-soft">
        <Container className="grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-2 lg:gap-14 lg:py-16">
          <div>
            <p className="text-[14px] font-semibold text-private-burgundy">Interface Specialist Care · Private patients</p>
            <h1 id="private-home-title" className="mt-5 max-w-[17ch] text-[38px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[48px] lg:text-[56px]">Private dermatology and minor surgery</h1>
            <p className={`mt-6 max-w-[54ch] ${PRIVATE_BODY}`}>{PRIVATE_HOME.intro}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <Link href="/private/contact-us-new/" className={PRIVATE_BUTTON}>Make an enquiry</Link>
              <Link href="/private/private-patient-information-new/" className={`justify-center sm:justify-start ${PRIVATE_LINK}`}>Private patient information</Link>
            </div>
            <div className="mt-8 flex items-center gap-5 border-t border-line pt-6">
              <a href="https://www.cqc.org.uk/" target="_blank" rel="noopener noreferrer" className={`block ${PRIVATE_FOCUS}`}><Image src="/images/regulated-by-cqc.svg" alt="Regulated by Care Quality Commission" width={140} height={66} className="h-auto w-[126px]" /></a>
              <a href="https://www.cqc.org.uk/location/1-12611257514/inspection-summary" target="_blank" rel="noopener noreferrer" className={`block ${PRIVATE_FOCUS}`}><Image src="/images/good-rating-cqc.svg" alt="CQC Inspected and Rated Good" width={95} height={66} className="h-auto w-[95px]" /></a>
            </div>
          </div>
          <PrivatePhoto src="/images/private/private-hero.jpeg" alt="Private care at Interface Clinic" className="aspect-[4/3] lg:aspect-[6/5]" eager />
        </Container>
      </section>

      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="mb-10 sm:mb-12">
          <h2 className={PRIVATE_HEADING}>Clinic overview</h2>
          <p className={`mt-4 ${PRIVATE_BODY}`}>{PRIVATE_HOME.overview}</p>
        </div>
        <div className="space-y-12 sm:space-y-16">
          {HIGHLIGHTS.map((highlight) => (
            <section key={highlight.href} className="grid items-start gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:gap-14">
              <PrivatePhoto src={highlight.image} alt={highlight.title} className="aspect-[4/3] lg:col-span-5" />
              <div className="lg:col-span-7">
                <h3 className="max-w-[28ch] text-[26px] font-bold leading-[1.25] tracking-[-0.015em] sm:text-[30px]">{highlight.title}</h3>
                <p className={`mt-5 ${PRIVATE_BODY}`}>{highlight.text}</p>
                <Link href={highlight.href} className={`mt-5 ${PRIVATE_LINK}`}>{highlight.link}</Link>
              </div>
            </section>
          ))}
        </div>
      </Container>

      <section aria-labelledby="private-home-locations" className="border-y border-line bg-surface-soft py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 id="private-home-locations" className={PRIVATE_HEADING}>Clinic locations</h2>
            <p className={`mt-5 ${PRIVATE_BODY}`}>{PRIVATE_HOME.locations}</p>
            <Link href="/private/clinic-locations-interface-clinic-new/" className={`mt-6 ${PRIVATE_LINK}`}>Private clinic location information</Link>
          </div>
          <aside aria-label="CQC rating" className="rounded-2xl border border-line bg-white p-6 sm:p-8 lg:col-span-5">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-[23px] font-bold">CQC rating</h2>
              <span className="text-[30px] font-bold text-cqc-green">Good</span>
            </div>
            <p className="mt-3 text-[16px] leading-[1.65] text-ink-muted">{PRIVATE_HOME.cqcNote}</p>
            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-6">{["Safe", "Effective", "Caring", "Responsive", "Well-led"].map((item) => <li key={item} className="flex items-center gap-2 text-[16px]"><Check aria-hidden="true" className="size-4 shrink-0 text-cqc-green" />{item}</li>)}</ul>
            <a href="https://www.cqc.org.uk/location/1-12611257514/inspection-summary" target="_blank" rel="noopener noreferrer" className={`mt-5 ${PRIVATE_LINK}`}>Read inspection report<span className="sr-only"> (opens in a new tab)</span></a>
          </aside>
        </Container>
      </section>

      <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-16 lg:py-20">
        <div className="lg:col-span-4"><PrivatePhoto src="/images/team/dr-manu-mehra.jpg" alt="Dr Manu Mehra, Lead Clinician" className="aspect-[700/747]" /></div>
        <section aria-labelledby="private-home-staff" className="lg:col-span-8">
          <h2 id="private-home-staff" className={PRIVATE_HEADING}>Our staff</h2>
          <p className={`mt-5 ${PRIVATE_BODY}`}>{PRIVATE_HOME.staff}</p>
          <ul className="mt-7 grid gap-x-8 gap-y-5 border-t border-line pt-7 sm:grid-cols-2">{[...PRIVATE_STAFF_LEFT, ...PRIVATE_STAFF_RIGHT].map((person) => <li key={person.name}><p className="text-[16px] font-bold leading-[1.4]">{person.name}</p><p className="mt-1 text-[15px] leading-[1.6] text-ink-muted">{person.role}</p></li>)}</ul>
          <Link href="/private/our-team-interface-clinic-new/" className={`mt-6 ${PRIVATE_LINK}`}>Meet our team</Link>
        </section>
      </Container>

      <section aria-labelledby="private-home-reviews" className="border-t border-line py-12 sm:py-16">
        <Container>
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4"><h2 id="private-home-reviews" className={PRIVATE_HEADING}>Patient reviews</h2><Link href="/private/reviews-new/" className={PRIVATE_LINK}>Read patient reviews</Link></div>
          <GoogleReviewsWidget redesign />
        </Container>
      </section>
      <PrivateContactBand description={PRIVATE_HOME.consultation} />
    </PrivatePreviewFrame>
  );
}
