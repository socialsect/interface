import Image from "next/image";
import type { ReactNode } from "react";
import { ButtonLink, Container } from "@/components/redesign/ui";

/**
 * About page body shared by the NHS and private previews: a sticky intro with
 * the team photo on the left, the readable sections on the right. Accent
 * colours follow --nhs-blue, which private pages point at the burgundy.
 */
export function AboutBody({ teamHref, imageAlt, children }: { teamHref: string; imageAlt: string; children: ReactNode }) {
  return (
    <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-12 lg:gap-16 lg:py-20">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-10">
          <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.015em] text-ink sm:text-[32px]">About Us</h2>
          <p className="mt-3 text-[17px] leading-[1.7] text-ink lg:text-[18px]">
            Read a little about our history and clinic locations.
          </p>
          <ButtonLink href={teamHref} className="mt-6">
            Meet our team!
          </ButtonLink>
          <Image
            src="/images/about-us-team.jpeg"
            alt={imageAlt}
            width={800}
            height={600}
            sizes="(min-width: 1280px) 460px, (min-width: 1024px) 38vw, 100vw"
            preload
            fetchPriority="high"
            loading="eager"
            className="mt-10 block h-auto w-full rounded-2xl"
          />
        </div>
      </div>

      <div className="space-y-10 lg:col-span-7 lg:max-w-[680px]">{children}</div>
    </Container>
  );
}
