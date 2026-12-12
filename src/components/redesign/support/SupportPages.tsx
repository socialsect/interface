import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { FileText, MapPin, Phone, MessageSquare } from "lucide-react";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { NhsFooter } from "@/components/nhs/NhsFooter";
import { PrivateHeader } from "@/components/private/PrivateHeader";
import { PrivateFooter } from "@/components/private/PrivateFooter";
import { GoogleReviewsWidget } from "@/components/nhs/GoogleReviewsWidget";
import { ArticleHeader } from "@/components/redesign/article/ArticleHeader";
import { Container } from "@/components/redesign/ui";
import { DemoEnquiryForm } from "./DemoEnquiryForm";

export type Audience = "nhs" | "private";
export type SupportKind = "contact" | "reviews" | "complaints" | "policies";

const PHONE = { label: "020 8395 7985", href: "tel:02083957985" };
const REVIEW_URL = "https://g.page/r/CaTWSQmv_wFREAE/review";
const GOOGLE_URL = "https://www.google.com/maps/place/Interface+Specialist+Care+Ltd/@51.3627885,-0.1849086,17z/data=!3m1!4b1!4m6!3m5!1s0x487607e18892f795:0x5101ffaf0949d6a4!8m2!3d51.3627885!4d-0.1849086!16s%2Fg%2F11g6vfx7yf";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--support-accent)]";
const TEXT_LINK = `inline-flex min-h-11 items-center font-semibold text-[var(--support-accent)] underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current ${FOCUS}`;
const ACTION = `inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[var(--support-accent)] px-6 py-3 text-[16px] font-semibold text-white transition-colors hover:bg-[var(--support-hover)] active:translate-y-px ${FOCUS}`;
const HEADING = "text-[25px] font-bold leading-[1.25] tracking-[-0.015em] text-ink sm:text-[30px]";
const BODY = "text-[17px] leading-[1.75] text-ink";

const PAGES: Record<SupportKind, { label: string; title: string; description: string }> = {
  contact: { label: "Contact us", title: "Contact us", description: "Contact details for appointments, clinic enquiries and patient support." },
  reviews: { label: "Reviews", title: "Patient reviews", description: "Read our Google reviews and share your experience at Interface Clinic." },
  complaints: { label: "Complaints", title: "Concerns & complaints", description: "How to raise a concern about your care and find the appropriate complaints procedure." },
  policies: { label: "Policies", title: "Policies & procedures", description: "Our guidance on patient care, safety, privacy and your rights." },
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
        <PrivateHeader activeTab={activeTab} showSubBar subBarVariant={subBarVariant} subBarLinkOverrides={subBarLinkOverrides} />
      ) : (
        <NhsHeader activeTab={activeTab} showSubBar subBarVariant={subBarVariant} subBarLinkOverrides={subBarLinkOverrides} />
      )}
      <main id="support-content" className="flex-1 scroll-mt-4">
        <ArticleHeader
          title={page.title}
          description={page.description}
          label={isPrivate ? "Private patients" : "NHS patients"}
          currentPath={supportPath(audience, kind, false)}
          crumbs={[{ label: "Home", href: isPrivate ? "/private/" : "/" }, { label: page.label }]}
        />
        <div className="border-b border-line bg-white">
          <Container>
            <nav aria-label="Patient support" className="grid grid-cols-2 gap-x-6 sm:flex sm:gap-8">
              {(Object.keys(PAGES) as SupportKind[]).map((key) => (
                <Link key={key} href={supportPath(audience, key)} aria-current={kind === key ? "page" : undefined} className={`flex min-h-14 items-center border-b-2 py-4 text-[15px] font-semibold transition-colors sm:min-h-16 sm:text-[16px] ${FOCUS} ${kind === key ? "border-[var(--support-accent)] text-[var(--support-accent)]" : "border-transparent text-ink-muted hover:text-[var(--support-accent)]"}`}>
                  {PAGES[key].label}
                </Link>
              ))}
            </nav>
          </Container>
        </div>
        {children}
      </main>
      {isPrivate ? <PrivateFooter /> : <NhsFooter />}
    </div>
  );
}

function ClinicContact({ audience }: { audience: Audience }) {
  const location = audience === "nhs" ? "/nhs-patients/clinic-locations-new/" : "/private/clinic-locations-interface-clinic/";
  return (
    <aside aria-label="Clinic contact details" className="self-start rounded-2xl border border-line bg-surface-soft p-6 sm:p-8">
      <Phone aria-hidden="true" className="mb-6 size-6 text-[var(--support-accent)]" />
      <h2 className="text-[23px] font-bold leading-tight text-ink">Speak to the clinic</h2>
      <a href={PHONE.href} className={`mt-4 inline-flex min-h-12 items-center text-[23px] font-bold tracking-[-0.02em] text-[var(--support-accent)] sm:text-[25px] ${FOCUS}`}>{PHONE.label}</a>
      <div className="mt-6 border-t border-line pt-6">
        <p className="flex items-center gap-2 text-[15px] font-semibold text-ink"><MapPin aria-hidden="true" className="size-4 text-[var(--support-accent)]" />Interface Clinic, Sutton</p>
        <address className="mt-3 text-[16px] not-italic leading-[1.75] text-ink-muted">55 Carshalton Road<br />Sutton, SM1 4LH</address>
        <Link href={location} className={`mt-3 text-[15px] ${TEXT_LINK}`}>View clinic locations</Link>
      </div>
    </aside>
  );
}

function ContactContent({ audience }: { audience: Audience }) {
  return (
    <Container className="grid gap-10 py-10 sm:py-14 lg:grid-cols-12 lg:gap-16 lg:py-16">
      <div className="lg:col-span-4"><ClinicContact audience={audience} /></div>
      <section aria-labelledby="contact-heading" className="min-w-0 lg:col-span-8">
        {audience === "nhs" ? (
          <>
            <h2 id="contact-heading" className={HEADING}>Hospital appointment queries</h2>
            <p className={`mt-5 max-w-[62ch] ${BODY}`}>For Epsom and St Helier referred patients, appointments are booked by the administrative staff of the Department of Dermatology. Please direct appointment queries to the referring hospital.</p>
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {[{ title: "St Helier referred patients", phone: "0208 296 3110", href: "tel:02082963110" }, { title: "Epsom referred patients", phone: "01372 735 120", href: "tel:01372735120" }].map((contact) => (
                <div key={contact.href} className="flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <dt className="text-[18px] font-semibold text-ink">{contact.title}</dt>
                  <dd><a href={contact.href} className={`text-[18px] ${TEXT_LINK}`}>{contact.phone}</a></dd>
                </div>
              ))}
            </dl>
            <Link href="/nhs-patients/epsom-st-helier-patients-new/" className={`mt-6 text-[16px] ${TEXT_LINK}`}>Read appointment information</Link>
          </>
        ) : (
          <>
            <h2 id="contact-heading" className={HEADING}>Send an enquiry</h2>
            <p className={`mt-5 ${BODY}`}>Send us a message using the form below, or call the clinic directly.</p>
            <div className="my-7 rounded-xl border border-line bg-surface-soft p-5 text-[16px] leading-[1.7] text-ink">
              <p className="font-semibold">For NHS queries, please call the clinic.</p>
              <p className="mt-2">To avoid delays, please do not use this form for NHS queries. We will answer your call or reply to your voicemail promptly.</p>
            </div>
            <DemoEnquiryForm />
          </>
        )}
      </section>
    </Container>
  );
}

function ReviewsContent({ audience }: { audience: Audience }) {
  const prefix = audience === "nhs" ? "/nhs-patients" : "/private";
  return (
    <Container className="py-10 sm:py-14 lg:py-16">
      <section aria-labelledby="google-reviews-heading">
        <div className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <div>
            <h2 id="google-reviews-heading" className={HEADING}>Google reviews</h2>
            <p className="mt-3 max-w-[54ch] text-[17px] leading-[1.7] text-ink-muted">Here are some of our Google reviews. You can also leave your own.</p>
          </div>
          <a href={REVIEW_URL} target="_blank" rel="noopener noreferrer" className={`shrink-0 ${ACTION}`}>Leave a review<span className="sr-only"> on Google (opens in a new tab)</span></a>
        </div>
        <div className="min-w-0 overflow-hidden rounded-2xl border border-line p-4 sm:p-6">
          <GoogleReviewsWidget redesign />
          <div className="mt-5 border-t border-line pt-3"><a href={GOOGLE_URL} target="_blank" rel="noopener noreferrer" className={`text-[15px] ${TEXT_LINK}`}>Read reviews on Google<span className="sr-only"> (opens in a new tab)</span></a></div>
        </div>
      </section>
      <section aria-label="Formal complaints" className="mt-10 flex flex-col gap-4 rounded-2xl bg-surface-soft p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10 sm:p-8">
        <p className="max-w-[64ch] text-[16px] leading-[1.7] text-ink">If you would like to make a formal complaint, please read the instructions in our complaints policy.</p>
        <Link href={`${prefix}/complaints-policy/`} className={`shrink-0 text-[16px] ${TEXT_LINK}`}>Read complaints policy</Link>
      </section>
    </Container>
  );
}

function ComplaintsContent({ audience }: { audience: Audience }) {
  const prefix = audience === "nhs" ? "/nhs-patients" : "/private";
  return (
    <Container className="grid gap-10 py-10 sm:py-14 lg:grid-cols-12 lg:gap-16 lg:py-16">
      <section aria-labelledby="concern-heading" className="lg:col-span-7">
        <MessageSquare aria-hidden="true" className="mb-6 size-7 text-[var(--support-accent)]" />
        <h2 id="concern-heading" className={HEADING}>{audience === "nhs" ? "Speak with your GP first" : "Speak with our Practice Manager"}</h2>
        {audience === "nhs" ? (
          <p className={`mt-5 max-w-[58ch] ${BODY}`}>Please use the designated NHS complaint procedure for this service. In the first instance, please speak with your GP.</p>
        ) : (
          <>
            <p className={`mt-5 max-w-[58ch] ${BODY}`}>If you have a concern or complaint about your private care at Interface Clinic, please contact our Practice Manager, Mrs Deepti Mehra, in the first instance so we can investigate and respond promptly.</p>
            <a href={PHONE.href} className={`mt-5 gap-2.5 text-[20px] ${TEXT_LINK}`}><Phone aria-hidden="true" className="size-5" />{PHONE.label}</a>
          </>
        )}
      </section>
      <aside aria-labelledby="complaints-policy-heading" className="self-start rounded-2xl border border-line bg-surface-soft p-6 sm:p-8 lg:col-span-5">
        <FileText aria-hidden="true" className="mb-6 size-6 text-[var(--support-accent)]" />
        <h2 id="complaints-policy-heading" className="text-[24px] font-bold leading-tight">Our complaints policy</h2>
        <p className="mt-4 text-[16px] leading-[1.75] text-ink-muted">Our full complaints policy and procedure is available below.</p>
        <Link href={`${prefix}/complaints-policy/`} className={`mt-6 w-full sm:w-auto ${ACTION}`}>Read complaints policy</Link>
      </aside>
    </Container>
  );
}

const POLICIES = [
  { title: "Equality & diversity", description: "Guidelines for promoting equality and preventing discrimination.", slug: "equality-diversity-policy" },
  { title: "Complaints policy", description: "Patient rights and the procedure for raising a complaint.", slug: "complaints-policy" },
  { title: "Data protection", description: "How personal information is collected and used, and your privacy rights.", slug: "data-protection-policy" },
  { title: "Chaperone policy", description: "Patient rights and staff guidelines for the use of chaperones.", slug: "chaperone-policy" },
  { title: "Duty of candour", description: "Transparency and accountability in patient safety.", slug: "duty-of-candour-policy" },
  { title: "PSIRF policy", description: "Our framework for responding to patient safety incidents.", slug: "psirf-policy" },
];

function PoliciesContent({ audience }: { audience: Audience }) {
  const prefix = audience === "nhs" ? "/nhs-patients" : "/private";
  return (
    <Container className="py-10 sm:py-14 lg:py-16">
      <section aria-label="Patient policies" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {POLICIES.map((policy) => (
          <Link key={policy.slug} href={`${prefix}/${policy.slug}/`} className={`group flex flex-col rounded-2xl border border-line bg-white p-6 transition-[border-color,transform,background-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--support-accent)] hover:bg-surface-soft motion-reduce:transform-none sm:p-8 ${FOCUS}`}>
            <FileText aria-hidden="true" className="mb-7 size-6 text-[var(--support-accent)]" />
            <h2 className="text-[22px] font-bold leading-[1.3] tracking-[-0.01em] text-ink">{policy.title}</h2>
            <p className="mt-3 mb-6 text-[16px] leading-[1.75] text-ink-muted">{policy.description}</p>
            <span className="mt-auto inline-flex min-h-11 items-center text-[15px] font-semibold text-[var(--support-accent)] underline decoration-transparent underline-offset-4 group-hover:decoration-current">Read policy<span className="sr-only">: {policy.title}</span></span>
          </Link>
        ))}
      </section>
    </Container>
  );
}

export function SupportPage({ audience, kind }: { audience: Audience; kind: SupportKind }) {
  return (
    <Frame audience={audience} kind={kind}>
      {kind === "contact" ? <ContactContent audience={audience} /> : kind === "reviews" ? <ReviewsContent audience={audience} /> : kind === "complaints" ? <ComplaintsContent audience={audience} /> : <PoliciesContent audience={audience} />}
    </Frame>
  );
}
