import { ArrowUpRight, Bus, Car, Info, MapPin, TrainFront, type LucideIcon } from "lucide-react";
import { CLINIC_PHONE, HOME_CLINICS } from "@/data/home-content";
import { ButtonLink, Container, Eyebrow } from "@/components/redesign/ui";

const TRAVEL_ICONS: Record<string, LucideIcon> = {
  "Bus Routes": Bus,
  Train: TrainFront,
  Car: Car,
};

type ClinicsContent = Omit<typeof HOME_CLINICS, "clinics"> & {
  clinics: readonly (typeof HOME_CLINICS)["clinics"][number][];
};

/**
 * Clinic venues with travel details, placed just above the footer. The NHS
 * home shows its two venues side by side; with a single venue (private home)
 * the card sits beside that clinic's map.
 */
export function HomeClinics({
  linkOverrides,
  content = HOME_CLINICS,
  mapEmbedUrl,
}: {
  linkOverrides?: Readonly<Record<string, string>>;
  content?: ClinicsContent;
  /** Map shown next to the card when there is only one clinic. */
  mapEmbedUrl?: string;
} = {}) {
  const HOME_CLINICS = content;
  const single = content.clinics.length === 1 && mapEmbedUrl;
  return (
    <section
      aria-labelledby="home-clinics"
      className="border-t border-line bg-surface-soft py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>{HOME_CLINICS.eyebrow}</Eyebrow>
            <h2
              id="home-clinics"
              className="mt-4 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[36px] lg:text-[42px]"
            >
              {HOME_CLINICS.heading}
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={CLINIC_PHONE.href}>{CLINIC_PHONE.label}</ButtonLink>
            <ButtonLink href={linkOverrides?.[HOME_CLINICS.moreLink.href] ?? HOME_CLINICS.moreLink.href} variant="secondary">
              {HOME_CLINICS.moreLink.label}
            </ButtonLink>
          </div>
        </div>

        <ul className="mt-10 grid gap-5 lg:grid-cols-2">
          {HOME_CLINICS.clinics.map((clinic) => (
            <li
              key={clinic.name}
              className="flex flex-col rounded-[20px] border border-line bg-white p-6 sm:p-9"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] text-nhs-blue">
                    <MapPin aria-hidden="true" className="size-4" strokeWidth={2.25} />
                    {clinic.town}
                  </p>
                  <h3 className="mt-4 text-[22px] font-bold leading-snug text-ink sm:text-[24px]">
                    {clinic.name}
                  </h3>
                  <address className="mt-2 text-[16px] not-italic leading-[1.6] text-ink">
                    {clinic.addressLines.map((line, i) => (
                      <span key={line} className="whitespace-nowrap">
                        {line}
                        {i < clinic.addressLines.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </address>
                </div>
                <a
                  href={clinic.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-line px-4 py-2.5 text-[14px] font-bold text-nhs-blue transition-colors hover:border-nhs-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nhs-blue"
                >
                  {HOME_CLINICS.directionsLabel}
                  <span className="sr-only"> to {clinic.name} (opens in a new tab)</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={2.25}
                  />
                </a>
              </div>

              <p className="mt-6 flex items-start gap-2.5 rounded-lg bg-nhs-blue/6 px-4 py-3 text-[13.5px] font-medium leading-[1.5] text-ink">
                <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-nhs-blue" strokeWidth={2.25} />
                {HOME_CLINICS.notice}
              </p>

              <dl className="mt-6 divide-y divide-line border-t border-line">
                {clinic.travel.map((item) => {
                  const Icon = TRAVEL_ICONS[item.label] ?? MapPin;
                  return (
                    <div key={item.label} className="grid grid-cols-[auto_1fr] gap-x-4 py-4 sm:grid-cols-[auto_120px_1fr]">
                      <Icon aria-hidden="true" className="mt-0.5 size-5 text-nhs-blue" strokeWidth={1.75} />
                      <dt className="text-[15px] font-bold text-ink">{item.label}</dt>
                      <dd className="col-start-2 mt-1 text-[15px] leading-[1.6] text-ink sm:col-start-3 sm:mt-0">
                        {item.text}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </li>
          ))}
          {single && (
            <li aria-hidden="true" className="min-h-[320px] overflow-hidden rounded-[20px] border border-line bg-white">
              <iframe
                title={`Google Map for ${content.clinics[0].name}`}
                src={mapEmbedUrl}
                loading="lazy"
                tabIndex={-1}
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-full min-h-[320px] w-full border-0"
              />
            </li>
          )}
        </ul>
      </Container>
    </section>
  );
}
