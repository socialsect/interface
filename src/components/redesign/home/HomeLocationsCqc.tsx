import { Check, MapPin } from "lucide-react";
import { HOME_CQC, HOME_LOCATIONS } from "@/data/home-content";
import { ButtonLink, Container, IconTile } from "@/components/redesign/ui";

export function HomeLocationsCqc() {
  return (
    <section className="bg-surface-soft py-16 sm:py-20 lg:py-28">
      <Container className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        {/* Clinic locations */}
        <article
          aria-labelledby="home-locations"
          className="flex flex-col rounded-[20px] border border-line bg-white p-6 sm:p-10"
        >
          <IconTile>
            <MapPin className="size-6" strokeWidth={1.75} />
          </IconTile>
          <h2
            id="home-locations"
            className="mt-6 text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[34px]"
          >
            {HOME_LOCATIONS.heading}
          </h2>
          <p className="mt-4 text-[17px] leading-[1.7] text-ink">
            {HOME_LOCATIONS.body}
          </p>
          <div className="mt-8 lg:mt-auto lg:pt-10">
            <ButtonLink href={HOME_LOCATIONS.cta.href}>
              {HOME_LOCATIONS.cta.label}
            </ButtonLink>
          </div>
        </article>

        {/* CQC rating */}
        <article
          aria-labelledby="home-cqc"
          className="flex flex-col overflow-hidden rounded-[20px] border border-line bg-white"
        >
          <div className="flex flex-col gap-5 bg-cqc-green p-6 text-white sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:p-10">
            <div>
              <h2
                id="home-cqc"
                className="text-[22px] font-bold leading-tight sm:text-[24px]"
              >
                {HOME_CQC.heading}
              </h2>
              <p className="mt-2 max-w-[26ch] text-[15px] leading-[1.5] text-white/85">
                {HOME_CQC.note}
              </p>
            </div>
            <p className="text-[48px] font-bold leading-none tracking-[-0.02em] sm:text-[64px]">
              {HOME_CQC.rating}
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-x-6 gap-y-4 p-6 sm:grid-cols-3 sm:p-10">
            {HOME_CQC.categories.map((category) => (
              <li
                key={category}
                className="flex items-center gap-3 text-[16px] font-medium text-ink"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-cqc-green/10 text-cqc-green"
                >
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {category}
              </li>
            ))}
          </ul>

          <div className="mt-auto border-t border-line p-6 sm:px-10 sm:py-8">
            <ButtonLink
              href={HOME_CQC.reportHref}
              external
              className="w-full bg-cqc-green hover:bg-[#016239] focus-visible:outline-cqc-green sm:w-auto"
            >
              {HOME_CQC.reportLabel}
            </ButtonLink>
          </div>
        </article>
      </Container>
    </section>
  );
}
