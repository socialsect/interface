import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, Stethoscope } from "lucide-react";
import { ButtonLink, Container, IconTile } from "@/components/redesign/ui";
import { GoogleReviewsWidget } from "@/components/nhs/GoogleReviewsWidget";
import { HomeHero } from "@/components/redesign/home/HomeHero";
import { HomeFacts } from "@/components/redesign/home/HomeFacts";
import { HomeLocationsCqc } from "@/components/redesign/home/HomeLocationsCqc";
import { HomeStaff } from "@/components/redesign/home/HomeStaff";
import { HOME_CLINICS, HOME_STAFF } from "@/data/home-content";
import { HomeClinics } from "@/components/redesign/home/HomeClinics";
import { SUTTON_CLINIC } from "@/data/clinic-locations";
import { PRIVATE_PREVIEW_LINKS } from "@/data/private-preview-navigation";
import { PRIVATE_HOME, PRIVATE_STAFF_LEFT, PRIVATE_STAFF_RIGHT, TREATMENT_CARDS } from "@/data/private-preview-content";
import { PrivatePreviewFrame, PRIVATE_FOCUS } from "./PrivatePreviewFrame";

// Use the approved homepage components and their exact layout tokens. Only the
// accent and private content change; the NHS homepage keeps its defaults.
const PRIVATE_THEME = {
  "--nhs-blue": "var(--private-burgundy)",
  "--nhs-dark-blue": "var(--private-dark-maroon)",
} as CSSProperties;

const HIGHLIGHTS = [
  { title: "Minor Surgery And Treatment", image: "/images/private/minor-surgery-feature.jpg", text: PRIVATE_HOME.minorSurgery, href: "/private/minor-surgery-and-treatments-interface-clinic-new/" },
  { title: "Skin Cancer Assessments And Mole Checks", image: "/images/private/skin-assessment-feature.jpg", text: PRIVATE_HOME.skinChecks, href: "/private/skin-assessment-and-mole-checks-interface-clinic-new/" },
  { title: "General Patient Information", image: "/images/private/general-info-feature.jpg", text: PRIVATE_HOME.generalInformation, href: "/private/general-information-for-patients-interface-clinic-new/" },
];

/** Private patients are seen at the Sutton clinic only. */
const PRIVATE_CLINICS = {
  ...HOME_CLINICS,
  heading: "Interface Clinic Private Locations",
  clinics: HOME_CLINICS.clinics.filter((clinic) => clinic.town === "Sutton"),
  moreLink: { label: "Clinic Locations", href: "/private/clinic-locations-interface-clinic-new/" },
};

const STAFF = {
  heading: "Our Staff",
  paragraphs: PRIVATE_HOME.staff.split(/(?<=conditions\.) /),
  teamLink: { label: "Our Team", href: "/private/our-team-interface-clinic-new/" },
  members: [...PRIVATE_STAFF_LEFT, ...PRIVATE_STAFF_RIGHT].map((member) => ({
    ...member,
    image: HOME_STAFF.members.find((person) => person.name === member.name)?.image,
  })),
};

export function PrivateHomePreview() {
  return (
    <PrivatePreviewFrame path="/private/" activeTab="Home" subBarVariant="home">
      <div style={PRIVATE_THEME}>
        <HomeHero
          intro={{ company: "Clinic Overview", title: "Private Dermatology and Minor Surgery at Interface Clinic", lede: PRIVATE_HOME.overview }}
          primaryLink={{ href: "/private/contact-us-new/", label: "Make an Enquiry" }}
          image={{ src: "/images/private/private-hero.jpeg", alt: "Private consultation at Interface Clinic" }}
        />
        <HomeFacts facts={[
          { value: "Since 2010", caption: "Delivering medical services to both NHS and private patients." },
          { value: "Sutton", caption: "Private appointments at The Interface Clinic." },
          { value: "Good", caption: "CQC rating across all five assessment categories." },
        ]} />

        <section aria-labelledby="private-home-services" className="bg-white py-16 sm:py-20 lg:py-28">
          <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <IconTile><Stethoscope className="size-6" strokeWidth={1.75} /></IconTile>
              <h2 id="private-home-services" className="mt-6 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[36px] lg:text-[42px]">Minor Surgery and Treatments</h2>
              <p className="mt-5 max-w-[62ch] text-[17px] leading-[1.7] lg:text-[18px]">{PRIVATE_HOME.intro}</p>
            </div>
            <nav aria-label="Private patient information" className="lg:col-span-6 lg:self-end">
              <ul className="border-t border-line">
                {HIGHLIGHTS.map((item) => (
                  <li key={item.href} className="border-b border-line">
                    <Link href={item.href} className={`group flex items-center justify-between gap-6 py-6 text-[18px] font-bold leading-snug transition-colors hover:text-private-burgundy sm:text-[20px] ${PRIVATE_FOCUS}`}>
                      <span>{item.title}</span>
                      <span aria-hidden="true" className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-private-burgundy transition-colors group-hover:border-private-burgundy group-hover:bg-private-burgundy group-hover:text-white"><ArrowRight className="size-[18px]" strokeWidth={2.25} /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Container>
        </section>

        <HomeLocationsCqc locations={{ heading: "Clinic Locations", body: PRIVATE_HOME.locations, cta: { label: "Clinic Location Information", href: "/private/clinic-locations-interface-clinic-new/" } }} />
        <HomeStaff staff={STAFF} />

        <section aria-label="Private care at Interface Clinic" className="border-y border-line bg-surface-soft py-16 sm:py-20 lg:py-28">
          <Container className="space-y-16 sm:space-y-20 lg:space-y-28">
            {HIGHLIGHTS.map((item, index) => (
              <article key={item.href} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
                <Link href={item.href} tabIndex={-1} aria-hidden="true" className={`group relative block aspect-[4/3] overflow-hidden rounded-[20px] bg-line lg:col-span-6 ${index % 2 ? "lg:order-2" : ""}`}>
                  <Image src={item.image} alt="" fill sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none" />
                </Link>
                <div className={`lg:col-span-6 ${index % 2 ? "lg:order-1" : ""}`}>
                  <h2 className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] sm:text-[34px] lg:text-[38px]">
                    <Link href={item.href} className={`transition-colors hover:text-private-burgundy ${PRIVATE_FOCUS}`}>{item.title}</Link>
                  </h2>
                  <div className="mt-6 h-[3px] w-14 rounded-full bg-private-burgundy" aria-hidden="true" />
                  <p className="mt-6 max-w-[62ch] text-[17px] leading-[1.8] lg:text-[18px]">{item.text}</p>
                </div>
              </article>
            ))}
          </Container>
        </section>

        <section aria-labelledby="private-home-treatments" className="bg-white py-16 sm:py-20 lg:py-28">
          <Container>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <h2 id="private-home-treatments" className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[36px] lg:text-[42px]">Minor Surgery &amp; Treatments</h2>
              <ButtonLink href="/private/minor-surgery-and-treatments-interface-clinic-new/" variant="secondary">View all</ButtonLink>
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
              {TREATMENT_CARDS.map((treatment) => (
                <li key={treatment.href}>
                  <Link href={PRIVATE_PREVIEW_LINKS[treatment.href] ?? treatment.href} className={`group block ${PRIVATE_FOCUS}`}>
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-line">
                      <Image src={treatment.image} alt="" fill sizes="(min-width: 1280px) 290px, (min-width: 1024px) 23vw, (min-width: 640px) 31vw, 48vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none" />
                    </span>
                    <span className="mt-4 flex items-start justify-between gap-3 text-[17px] font-bold leading-[1.35] text-ink transition-colors group-hover:text-private-burgundy sm:text-[18px]">
                      {treatment.title}
                      <ArrowRight aria-hidden="true" className="mt-1 size-[18px] shrink-0 text-private-burgundy transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" strokeWidth={2.25} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-[17px] leading-[1.7] text-ink">These services are not exhaustive, please contact us for further information.</p>
          </Container>
        </section>

        <GoogleReviewsWidget />
        <section aria-labelledby="private-contact-title" className="border-t border-line bg-surface-soft py-16 sm:py-20 lg:py-24">
          <Container className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">
              <h2 id="private-contact-title" className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[36px] lg:text-[42px]">Book your consultation</h2>
              <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.7]">{PRIVATE_HOME.consultation}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <ButtonLink href="/private/contact-us-new/">Send Inquiry</ButtonLink>
              <ButtonLink href="tel:02083957985" variant="secondary">Call: 020 8395 7985</ButtonLink>
            </div>
          </Container>
        </section>
        <HomeClinics content={PRIVATE_CLINICS} mapEmbedUrl={SUTTON_CLINIC.mapEmbedUrl} linkOverrides={PRIVATE_PREVIEW_LINKS} />
      </div>
    </PrivatePreviewFrame>
  );
}
