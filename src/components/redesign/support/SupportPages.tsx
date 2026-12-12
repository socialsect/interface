import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { NhsFooter } from "@/components/nhs/NhsFooter";
import { PrivateHeader } from "@/components/private/PrivateHeader";
import { PrivateFooter } from "@/components/private/PrivateFooter";
import { GoogleReviewsWidget } from "@/components/nhs/GoogleReviewsWidget";
import { ArticleHeader } from "@/components/redesign/article/ArticleHeader";
import { Container } from "@/components/redesign/ui";
import { DemoEnquiryForm } from "./DemoEnquiryForm";
import { PRIVATE_STYLES } from "@/components/redesign/private/PrivatePreviewFrame";
import { NHS_PREVIEW_LINKS } from "@/data/nhs-preview-navigation";
import { PRIVATE_PREVIEW_LINKS } from "@/data/private-preview-navigation";

export type Audience = "nhs" | "private";
export type SupportKind = "contact" | "reviews" | "complaints" | "policies";

const PHONE = { label: "020 8395 7985", href: "tel:02083957985" };
const LEAVE_REVIEW_URL = "https://g.page/r/CaTWSQmv_wFREAE/review";
const GOOGLE_URL = "https://www.google.com/maps/place/Interface+Specialist+Care+Ltd/@51.3627885,-0.1849086,17z/data=!3m1!4b1!4m6!3m5!1s0x487607e18892f795:0x5101ffaf0949d6a4!8m2!3d51.3627885!4d-0.1849086!16s%2Fg%2F11g6vfx7yf";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--support-accent)]";
const INLINE_LINK = `font-semibold text-[var(--support-accent)] underline underline-offset-4 hover:decoration-2 ${FOCUS}`;
const ACTION = `inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[var(--support-accent)] px-7 py-3 text-[16px] font-bold text-white transition-colors hover:bg-[var(--support-hover)] active:translate-y-px ${FOCUS}`;
const HEADING = "text-[26px] font-bold leading-[1.25] tracking-[-0.015em] text-ink sm:text-[32px]";
const BODY = "text-[18px] leading-[1.75] text-ink";

/** Page titles and breadcrumbs, word for word from the live site. */
const PAGES: Record<SupportKind, { crumb: string; nhs: string; private: string }> = {
  contact: { crumb: "Contact Info", nhs: "Interface Clinic Contact Information for NHS patients.", private: "Contact Interface Clinic for Private Appointments" },
  reviews: { crumb: "Reviews", nhs: "NHS Patient Reviews of Interface Clinic", private: "Private Patient Reviews of Interface Clinic" },
  complaints: { crumb: "Complaints", nhs: "How to Make a Complaint as an NHS Patient", private: "How to Make a Complaint as a Private Patient" },
  policies: { crumb: "Policies", nhs: "Policies & Procedures", private: "Policies And Procedures" },
};

export function supportPath(audience: Audience, kind: SupportKind, preview = true) {
  const slug = kind === "contact" ? "contact-us" : kind === "reviews" && audience === "nhs" ? "reviews-interface-clinic" : kind;
  return `/${audience === "nhs" ? "nhs-patients" : "private"}/${slug}${preview ? "-new" : ""}/`;
}

function Frame({ audience, kind, children }: { audience: Audience; kind: SupportKind; children: ReactNode }) {
  const isPrivate = audience === "private";
  const page = PAGES[kind];
  const styles = {
    "--support-accent": isPrivate ? "var(--private-burgundy)" : "var(--nhs-blue)",
    "--support-hover": isPrivate ? "var(--private-dark-maroon)" : "var(--nhs-dark-blue)",
    ...(isPrivate ? PRIVATE_STYLES : {}),
  } as CSSProperties;
  const activeTab = kind === "contact" ? (isPrivate ? "Patient Info" : "About us") : kind === "policies" ? "None" : "Feedback";
  const subBarVariant = kind === "policies" ? "policies" : kind === "contact" ? (isPrivate ? "patient-info" : "about-us") : "feedback";
  const subBarLinkOverrides = Object.fromEntries(
    (Object.keys(PAGES) as SupportKind[]).map((key) => [supportPath(audience, key, false), supportPath(audience, key)]),
  );

  return (
    <div style={styles} className="flex min-h-screen flex-col bg-white text-ink">
      <a href="#support-content" className="sr-only z-[150] bg-white px-5 py-3 text-[16px] font-semibold focus:not-sr-only focus:absolute focus:left-5 focus:top-5">Skip to content</a>
      {isPrivate ? (
        <PrivateHeader
          activeTab={activeTab}
          showSubBar
          subBarVariant={subBarVariant}
          subBarLinkOverrides={subBarLinkOverrides}
          linkOverrides={PRIVATE_PREVIEW_LINKS}
          subBarStyle="refined"
        />
      ) : (
        <NhsHeader subBarStyle="refined" linkOverrides={NHS_PREVIEW_LINKS} activeTab={activeTab} showSubBar subBarVariant={subBarVariant} subBarLinkOverrides={subBarLinkOverrides} />
      )}
      <main id="support-content" className="flex-1 scroll-mt-4">
        <ArticleHeader
          title={page[audience]}
          label={kind === "policies" ? "Interface Specialist Care Ltd" : undefined}
          description={kind === "policies" ? "Guidelines ensuring transparency and accountability." : undefined}
          currentPath={supportPath(audience, kind, false)}
          crumbs={[{ label: "Home", href: isPrivate ? "/private-new/" : "/home-new/" }, { label: page.crumb }]}
        />
        {children}
      </main>
      {isPrivate ? <PrivateFooter linkOverrides={PRIVATE_PREVIEW_LINKS} /> : <NhsFooter linkOverrides={NHS_PREVIEW_LINKS} />}
    </div>
  );
}

function PhoneLine({ large = false }: { large?: boolean }) {
  return (
    <a href={PHONE.href} className={`group inline-flex min-h-12 items-center gap-3 font-bold tracking-[-0.02em] text-[var(--support-accent)] ${large ? "text-[28px] sm:text-[34px]" : "text-[22px]"} ${FOCUS}`}>
      <span aria-hidden="true" className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-[var(--support-accent)] text-white"><Phone className="size-5" strokeWidth={2.25} /></span>
      <span className="underline decoration-transparent underline-offset-[6px] transition-colors group-hover:decoration-current">{PHONE.label}</span>
    </a>
  );
}

const HOSPITAL_LINES = [
  { title: "St Helier Referred Patients", phone: "0208 296 3110", href: "tel:02082963110" },
  { title: "Epsom Referred Patients", phone: "01372 735 120", href: "tel:01372735120" },
];

function NhsContact() {
  return (
    <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-12 lg:gap-16 lg:py-20">
      <div className="lg:col-span-5">
        <PhoneLine large />
        <p className="mt-6 flex items-start gap-3 text-[18px] font-semibold leading-[1.6] text-ink">
          <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-[var(--support-accent)]" />
          <span>55 Carshalton Road, Sutton. SM1 4LH</span>
        </p>
      </div>
      <section aria-labelledby="appointment-queries" className="min-w-0 border-t border-line pt-10 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-16">
        <h2 id="appointment-queries" className={HEADING}>Appointment Queries</h2>
        <p className={`mt-5 max-w-[62ch] ${BODY}`}>The appointment is booked by the administrative staff of the Department of Dermatology at Epsom and St Helier Hospitals and all appointment queries are dealt by them.</p>
        <div className="mt-10 space-y-10">
          {HOSPITAL_LINES.map((line) => (
            <section key={line.href} aria-labelledby={`${line.href.slice(4)}-title`}>
              <h3 id={`${line.href.slice(4)}-title`} className="text-[22px] font-bold leading-[1.3] text-ink sm:text-[24px]">{line.title}</h3>
              <a href={line.href} className={`mt-2 inline-flex min-h-11 items-center text-[20px] font-bold text-[var(--support-accent)] underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current ${FOCUS}`}>{line.phone}</a>
            </section>
          ))}
        </div>
      </section>
    </Container>
  );
}

function PrivateContact() {
  return (
    <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-12 lg:gap-16 lg:py-20">
      <div className="lg:col-span-5">
        <div className="border-l-4 border-[var(--support-accent)] bg-surface-soft py-5 pr-5 pl-6 text-[17px] leading-[1.7] text-ink">
          <p className="font-bold">To avoid delays, please do not use this form for NHS queries.</p>
          <p className="mt-2">Please call <a href={PHONE.href} className={INLINE_LINK}>{PHONE.label}</a>. We will answer your call or reply to your voicemail promptly.</p>
        </div>
      </div>
      <section aria-labelledby="contact-form-heading" className="min-w-0 lg:col-span-7">
        <h2 id="contact-form-heading" className={HEADING}>Contact Us...</h2>
        <p className={`mt-5 max-w-[62ch] ${BODY}`}>Send us a message on the form below, and we will call you back as soon as possible. Alternatively, you can call us directly on the number below.</p>
        <div className="mt-5"><PhoneLine /></div>
        <div className="mt-10 border-t border-line pt-10"><DemoEnquiryForm /></div>
      </section>
    </Container>
  );
}

function ReviewsContent({ audience }: { audience: Audience }) {
  const prefix = audience === "nhs" ? "/nhs-patients" : "/private";
  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <section aria-labelledby="reviews-heading" className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
        <div className="lg:col-span-8">
          <h2 id="reviews-heading" className={HEADING}>Reviews</h2>
          <div className={`mt-5 max-w-[62ch] space-y-4 ${BODY}`}>
            <p>Here are some of our Google reviews, leave your own <a href={LEAVE_REVIEW_URL} target="_blank" rel="noopener noreferrer" className={INLINE_LINK}>here<span className="sr-only"> (opens in a new tab)</span></a>…</p>
            <p>If you would like to make a formal complaint, please read the instructions in our <Link href={`${prefix}/complaints-policy-new/`} className={INLINE_LINK}>complaints policy</Link>.</p>
          </div>
        </div>
        <div className="lg:col-span-4 lg:justify-self-end">
          <a href={GOOGLE_URL} target="_blank" rel="noopener noreferrer" className={ACTION}>Leave a Review<span className="sr-only"> (opens in a new tab)</span></a>
        </div>
      </section>
      <div className="mt-12 min-w-0 border-t border-line pt-10">
        <GoogleReviewsWidget redesign />
      </div>
    </Container>
  );
}

function ComplaintsContent({ audience }: { audience: Audience }) {
  const prefix = audience === "nhs" ? "/nhs-patients" : "/private";
  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <section aria-labelledby="complaints-heading" className="max-w-[760px]">
        <h2 id="complaints-heading" className={HEADING}>Complaints</h2>
        <p className={`mt-5 ${BODY}`}>Please use the designated NHS complaint procedure for this service. In the first instance, please speak with your GP.</p>
        <div className="mt-10 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <p className="text-[18px] font-semibold leading-[1.6] text-ink">Our complaints policy is also available below:</p>
          <Link href={`${prefix}/complaints-policy-new/`} className={`shrink-0 ${ACTION}`}>Complaints Policy<ArrowRight aria-hidden="true" className="size-[18px]" strokeWidth={2.25} /></Link>
        </div>
      </section>
    </Container>
  );
}

const POLICIES = [
  { title: "Equality Diversity Policy", description: "Guidelines for promoting equality and preventing discrimination.", slug: "equality-diversity-policy" },
  { title: "Complaints", description: "Complaints Policy Patient Rights and Procedures Guide.", slug: "complaints-policy" },
  { title: "Data Protection Policy", description: "Privacy Notice Data Collection, Use, and Rights Guide.", slug: "data-protection-policy" },
  { title: "Chaperone Policy", description: "Our Chaperone Policy, Patient Rights and Staff Guidelines.", slug: "chaperone-policy" },
  { title: "Duty of Candour", description: "Ensuring transparency and accountability in patient safety.", slug: "duty-of-candour-policy" },
  { title: "PSIRF Policy", description: "Framework guiding NHS response to patient safety incidents.", slug: "psirf-policy" },
];

function PoliciesContent({ audience }: { audience: Audience }) {
  const prefix = audience === "nhs" ? "/nhs-patients" : "/private";
  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <ul aria-label="Policies" className="max-w-[920px] border-t border-line">
        {POLICIES.map((policy) => (
          <li key={policy.slug} className="border-b border-line">
            <Link href={`${prefix}/${policy.slug}-new/`} className={`group grid gap-2 py-7 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-10 sm:py-8 ${FOCUS}`}>
              <span>
                <span className="block text-[22px] font-bold leading-[1.3] tracking-[-0.01em] text-ink transition-colors group-hover:text-[var(--support-accent)] sm:text-[24px]">{policy.title}</span>
                <span className="mt-2 block text-[17px] leading-[1.65] text-ink-muted">{policy.description}</span>
              </span>
              <span className="mt-2 inline-flex min-h-11 items-center gap-2 text-[16px] font-bold text-[var(--support-accent)] sm:mt-0">
                Read More<span className="sr-only">: {policy.title}</span>
                <ArrowRight aria-hidden="true" className="size-[18px] transition-transform group-hover:translate-x-1 motion-reduce:transform-none" strokeWidth={2.25} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}

export function SupportPage({ audience, kind }: { audience: Audience; kind: SupportKind }) {
  return (
    <Frame audience={audience} kind={kind}>
      {kind === "contact" ? (audience === "nhs" ? <NhsContact /> : <PrivateContact />) : kind === "reviews" ? <ReviewsContent audience={audience} /> : kind === "complaints" ? <ComplaintsContent audience={audience} /> : <PoliciesContent audience={audience} />}
    </Frame>
  );
}
