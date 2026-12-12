import { HOME_FACTS } from "@/data/home-content";
import { Container } from "@/components/redesign/ui";

/** At-a-glance band: three facts taken directly from the homepage copy. */
export function HomeFacts({ facts = HOME_FACTS }: { facts?: { value: string; caption: string }[] } = {}) {
  return (
    <section aria-label="Clinic at a glance" className="border-b border-line bg-white">
      <Container>
        <dl className="grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {facts.map((fact) => (
            <div
              key={fact.value}
              className="flex flex-col gap-2 py-8 sm:px-8 sm:py-10 sm:first:pl-0 sm:last:pr-0"
            >
              <dt className="text-[32px] font-bold leading-none tracking-[-0.02em] text-nhs-blue lg:text-[40px]">
                {fact.value}
              </dt>
              <dd className="max-w-[28ch] text-[15px] leading-[1.55] text-ink-muted">
                {fact.caption}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
