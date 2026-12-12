import { NHS_PREVIEW_LINKS } from "@/data/nhs-preview-navigation";
import { Bus, Car, MapPin, TrainFront, type LucideIcon } from "lucide-react";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { NhsFooter } from "@/components/nhs/NhsFooter";
import { ArticleHeader } from "@/components/redesign/article/ArticleHeader";
import { ButtonLink, Container } from "@/components/redesign/ui";
import { buildPageMetadata } from "@/lib/seo";

/**
 * Redesigned NHS clinic locations page, served at
 * /nhs-patients/clinic-locations-new/ for client review.
 * Copy is word-for-word from /nhs-patients/clinic-locations/; both venues are
 * shown in full instead of behind tabs.
 * Preview only: noindex and not in the sitemap. When it goes live, move it
 * over the original route, switch path back and drop noIndex.
 */
export const metadata = buildPageMetadata({
  path: "/nhs-patients/clinic-locations-new/",
  title: "Clinic Locations | Interface Clinic NHS Services",
  description:
    "View Interface Clinic NHS clinic locations, including directions and accessibility information for referred NHS patients.",
  noIndex: true,
});

const CQC_REPORT_URL = "https://www.cqc.org.uk/location/1-12611257514/inspection-summary";
const NOTICE = "THIS CLINIC IS BY APPOINTMENT ONLY, IT IS NOT A WALK IN CENTRE.";
const PHONE = { label: "020 8395 7985", href: "tel:02083957985" };

interface Clinic {
  id: string;
  name: string;
  town: string;
  addressLines: string[];
  travel: { label: "Bus Routes" | "Train" | "Car"; text: string }[];
  mapsUrl: string;
  mapEmbedUrl: string;
}

const TRAVEL_ICONS: Record<Clinic["travel"][number]["label"], LucideIcon> = {
  "Bus Routes": Bus,
  Train: TrainFront,
  Car: Car,
};

const CLINICS: Clinic[] = [
  {
    id: "interface-clinic",
    name: "The Interface Clinic",
    town: "Sutton",
    addressLines: ["55 Carshalton Road", "Sutton", "SM1 4LH"],
    travel: [
      {
        label: "Bus Routes",
        text: "407, S3, 627 and 151 are the closest. There are others that come into Sutton and would be typically more than a 10 mins walk",
      },
      { label: "Train", text: "Sutton Station (British Rail) – 10 minute walk." },
      {
        label: "Car",
        text: "There is ample ‘Pay & Display’ parking, on Lind Road, and ‘Blue Badge’ parking at the side of our clinic, on Lind Road.",
      },
    ],
    mapsUrl:
      "https://www.google.com/maps/place/Interface+Specialist+Care+Ltd/@51.3627885,-0.1849086,17z/data=!3m1!4b1!4m6!3m5!1s0x487607e18892f795:0x5101ffaf0949d6a4!8m2!3d51.3627885!4d-0.1849086!16s%2Fg%2F11g6vfx7yf",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=55%20Carshalton%20Rd%2C%20Sutton%20SM1%204LH%2C%20United%20Kingdom&t=m&z=18&output=embed&iwloc=near",
  },
  {
    id: "cricket-green",
    name: "Cricket Green Medical Practice",
    town: "Mitcham",
    addressLines: ["75-79 Miles Road", "Mitcham", "CR4 3DA"],
    travel: [
      { label: "Bus Routes", text: "200, 118, 127" },
      { label: "Train", text: "Phipps Bridge and Belgrave Walk" },
      { label: "Car", text: "Roadside spaces, unmetered." },
    ],
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=75-79+Miles+Road+Mitcham+CR4+3DA",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=75-79%20Miles%20Rd%2C%20Mitcham%20CR4%203DA%2C%20United%20Kingdom&t=m&z=18&output=embed&iwloc=near",
  },
];

export default function ClinicLocationsNewPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <NhsHeader activeTab="Patient Info" showSubBar subBarVariant="patient-info" linkOverrides={NHS_PREVIEW_LINKS} />

      <main className="flex-1">
        <ArticleHeader
          title="Interface Clinic NHS Locations"
          currentPath="/nhs-patients/clinic-locations/"
          crumbs={[{ label: "Home", href: "/home-new/" }, { label: "Clinic Locations" }]}
        />

        <Container className="py-10 sm:py-14 lg:py-16">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <nav aria-label="Clinics on this page">
              <ul className="flex flex-wrap gap-3">
                {CLINICS.map((clinic) => (
                  <li key={clinic.id}>
                    <a
                      href={`#${clinic.id}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#ECEFF3] px-5 py-3 text-[15px] font-bold text-ink transition-colors hover:bg-[#E2E7ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nhs-blue"
                    >
                      <MapPin aria-hidden="true" className="size-4 text-nhs-blue" strokeWidth={2.25} />
                      {clinic.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <a
              href={CQC_REPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block self-start overflow-hidden rounded-[5px] bg-white shadow-[0_0_10px_0_rgba(0,0,0,0.3)] sm:self-auto"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG badge */}
              <img
                src="/images/good-rating-cqc.svg"
                alt="CQC Inspected and Rated Good (opens in a new tab)"
                width={95}
                height={66}
                className="block h-auto w-[105px]"
              />
            </a>
          </div>

          <div className="mt-10 sm:mt-14">
            {CLINICS.map((clinic) => (
              <section
                key={clinic.id}
                id={clinic.id}
                aria-labelledby={`${clinic.id}-name`}
                className="grid scroll-mt-8 gap-8 border-t border-line py-12 first:border-t-0 first:pt-0 last:pb-0 lg:grid-cols-12 lg:gap-12 lg:py-16"
              >
                <div className="lg:col-span-5">
                  <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] text-nhs-blue">
                    <MapPin aria-hidden="true" className="size-4" strokeWidth={2.25} />
                    {clinic.town}
                  </p>
                  <h2
                    id={`${clinic.id}-name`}
                    className="mt-4 text-[28px] font-bold leading-[1.15] tracking-[-0.015em] text-ink sm:text-[34px]"
                  >
                    {clinic.name}
                  </h2>
                  <address className="mt-3 text-[17px] not-italic leading-[1.6] text-ink">
                    {clinic.addressLines.map((line, i) => (
                      <span key={line} className="whitespace-nowrap">
                        {line}
                        {i < clinic.addressLines.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </address>

                  <p className="mt-6 border-l-2 border-nhs-blue pl-4 text-[14px] font-bold leading-[1.5] tracking-[0.02em] text-ink">
                    {NOTICE}
                  </p>

                  <dl className="mt-8 divide-y divide-line border-y border-line">
                    {clinic.travel.map((item) => {
                      const Icon = TRAVEL_ICONS[item.label];
                      return (
                        <div key={item.label} className="grid grid-cols-[auto_1fr] gap-x-4 py-4">
                          <Icon aria-hidden="true" className="mt-0.5 size-5 text-nhs-blue" strokeWidth={1.75} />
                          <dt className="text-[16px] font-bold text-ink">{item.label}</dt>
                          <dd className="col-start-2 mt-1 text-[16px] leading-[1.6] text-ink">{item.text}</dd>
                        </div>
                      );
                    })}
                  </dl>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <ButtonLink href={PHONE.href}>{PHONE.label}</ButtonLink>
                    <ButtonLink href={clinic.mapsUrl} variant="secondary" external>
                      Get directions
                    </ButtonLink>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl bg-surface-soft lg:col-span-7">
                  <iframe
                    title={`Google Map for ${clinic.name}`}
                    src={clinic.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block h-[320px] w-full border-0 sm:h-[400px] lg:h-full lg:min-h-[480px]"
                  />
                </div>
              </section>
            ))}
          </div>
        </Container>
      </main>

      <NhsFooter linkOverrides={NHS_PREVIEW_LINKS} />
    </div>
  );
}
