import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { HOME_NHS_SERVICES } from "@/data/home-content";
import { Container, IconTile } from "@/components/redesign/ui";

export function HomeNhsServices({ linkOverrides }: { linkOverrides?: Readonly<Record<string, string>> } = {}) {
  return (
    <section aria-labelledby="home-nhs-services" className="bg-white py-16 sm:py-20 lg:py-28">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <IconTile>
            <FileText className="size-6" strokeWidth={1.75} />
          </IconTile>
          <h2
            id="home-nhs-services"
            className="mt-6 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[36px] lg:text-[42px]"
          >
            {HOME_NHS_SERVICES.heading}
          </h2>
          <p className="mt-5 max-w-[62ch] text-[17px] leading-[1.7] text-ink lg:text-[18px]">
            {HOME_NHS_SERVICES.body}
          </p>
        </div>

        <nav aria-label="NHS patient information" className="lg:col-span-6 lg:self-end">
          <ul className="border-t border-line">
            {HOME_NHS_SERVICES.links.map((link) => (
              <li key={link.href} className="border-b border-line">
                <Link
                  href={linkOverrides?.[link.href] ?? link.href}
                  className="group flex items-center justify-between gap-6 py-6 text-[18px] font-bold leading-snug text-ink transition-colors hover:text-nhs-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-nhs-blue sm:text-[20px]"
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-nhs-blue transition-colors duration-200 group-hover:border-nhs-blue group-hover:bg-nhs-blue group-hover:text-white"
                  >
                    <ArrowRight className="size-[18px]" strokeWidth={2.25} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
