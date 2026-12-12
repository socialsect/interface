import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, Stethoscope } from "lucide-react";
import { ButtonLink, Container, Eyebrow, IconTile } from "@/components/redesign/ui";
import { GoogleReviewsWidget } from "@/components/nhs/GoogleReviewsWidget";
import { HomeHero } from "@/components/redesign/home/HomeHero";
import { HomeFacts } from "@/components/redesign/home/HomeFacts";
import { HomeLocationsCqc } from "@/components/redesign/home/HomeLocationsCqc";
import { HomeStaff } from "@/components/redesign/home/HomeStaff";
import { HOME_STAFF } from "@/data/home-content";
import { PRIVATE_HOME, PRIVATE_STAFF_LEFT, PRIVATE_STAFF_RIGHT } from "@/data/private-preview-content";
import { PrivatePreviewFrame, PRIVATE_FOCUS } from "./PrivatePreviewFrame";

// Use the approved homepage components and their exact layout tokens. Only the
// accent and private content change; the NHS homepage keeps its defaults.
const PRIVATE_THEME = {
  "--nhs-blue": "var(--private-burgundy)",
  "--nhs-dark-blue": "var(--private-dark-maroon)",
} as CSSProperties;

const HIGHLIGHTS = [
  { title: "Minor surgery and treatments", image: "/images/private/minor-surgery-feature.jpg", text: PRIVATE_HOME.minorSurgery, href: "/private/minor-surgery-and-treatments-interface-clinic-new/", link: "View treatments" },
  { title: "Skin assessments and mole checks", image: "/images/private/skin-assessment-feature.jpg", text: PRIVATE_HOME.skinChecks, href: "/private/skin-assessment-and-mole-checks-interface-clinic-new/", link: "Explore skin assessments" },
  { title: "General patient information", image: "/images/private/general-info-feature.jpg", text: PRIVATE_HOME.generalInformation, href: "/private/general-information-for-patients-interface-clinic-new/", link: "Read patient information" },
];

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
          intro={{ company: "Private dermatology & minor surgery", title: "Clinic Overview", lede: PRIVATE_HOME.overview }}
          primaryLink={{ href: "/private/contact-us-new/", label: "Make an Enquiry" }}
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

        <section aria-labelledby="private-home-care" className="border-y border-line bg-surface-soft py-16 sm:py-20 lg:py-28">
          <Container>
            <Eyebrow>Private patient care</Eyebrow>
            <h2 id="private-home-care" className="mt-4 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[36px] lg:text-[42px]">Care at Interface Clinic</h2>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {HIGHLIGHTS.map((item) => {
                const sentences = item.text.match(/[^.!?]+[.!?]+(?:\s|$)/g) ?? [item.text];
                return (
                  <article key={item.href} className="flex flex-col overflow-hidden rounded-[20px] border border-line bg-white">
                    <Link href={item.href} tabIndex={-1} aria-hidden="true" className="group relative block aspect-[16/10] overflow-hidden bg-line">
                      <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                    </Link>
                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <h3 className="text-[23px] font-bold leading-[1.25] tracking-[-0.015em]">{item.title}</h3>
                      <p className="mt-4 text-[16px] leading-[1.7]">{sentences.slice(0, 2).join("").trim()}</p>
                      {sentences.length > 2 && <details className="mt-4 text-[16px] leading-[1.7]"><summary className={`cursor-pointer py-2 text-[14px] font-semibold text-private-burgundy ${PRIVATE_FOCUS}`}>More about our approach</summary><p className="mt-2">{sentences.slice(2).join("").trim()}</p></details>}
                      <Link href={item.href} className={`group mt-auto inline-flex min-h-11 items-center gap-2 pt-6 text-[15px] font-bold text-private-burgundy underline-offset-4 hover:underline ${PRIVATE_FOCUS}`}>{item.link}<ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" /></Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </Container>
        </section>

        <GoogleReviewsWidget />
        <section aria-labelledby="private-contact-title" className="border-t border-line bg-surface-soft py-16 sm:py-20 lg:py-24">
          <Container className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">
              <Eyebrow>Get in touch</Eyebrow>
              <h2 id="private-contact-title" className="mt-4 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[36px] lg:text-[42px]">Book your consultation</h2>
              <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.7]">{PRIVATE_HOME.consultation}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <ButtonLink href="/private/contact-us-new/">Make an Enquiry</ButtonLink>
              <ButtonLink href="tel:02083957985" variant="secondary">020 8395 7985</ButtonLink>
            </div>
          </Container>
        </section>
      </div>
    </PrivatePreviewFrame>
  );
}
