import Image from "next/image";
import { HOME_CQC, HOME_INTRO, HOME_LOCATIONS } from "@/data/home-content";
import { ButtonLink, Container, Eyebrow } from "@/components/redesign/ui";

interface HomeHeroProps {
  intro?: { company: string; title: string; lede: string };
  primaryLink?: { href: string; label: string };
  image?: { src: string; alt: string };
}

export function HomeHero({
  intro = HOME_INTRO,
  primaryLink = HOME_LOCATIONS.cta,
  image = { src: "/images/nhs-hero.jpeg", alt: "Interface Clinic Consultation" },
}: HomeHeroProps = {}) {
  return (
    <section
      aria-labelledby="home-hero-title"
      className="relative overflow-hidden border-b border-line bg-surface-soft"
    >
      <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16 lg:py-20">
        <div className="max-w-[560px]">
          <Eyebrow>{intro.company}</Eyebrow>

          <h1
            id="home-hero-title"
            className="mt-5 text-[42px] font-bold leading-[1.04] tracking-[-0.025em] text-ink sm:text-[56px] lg:text-[68px]"
          >
            {intro.title}
          </h1>

          <p className="mt-5 max-w-[30ch] text-[18px] leading-[1.55] text-ink sm:text-[20px]">
            {intro.lede}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={primaryLink.href}>
              {primaryLink.label}
            </ButtonLink>
            <ButtonLink href={HOME_CQC.reportHref} variant="secondary" external>
              {HOME_CQC.reportLabel}
            </ButtonLink>
          </div>

          <ul className="mt-10 flex flex-wrap items-center gap-4 border-t border-line pt-8">
            {HOME_CQC.badges.map((badge) => (
              <li key={badge.src}>
                <a
                  href={HOME_CQC.badgeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-md bg-white ring-1 ring-line transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nhs-blue"
                >
                  <Image
                    src={badge.src}
                    alt={badge.alt}
                    width={badge.width}
                    height={badge.height}
                    className="block h-[60px] w-auto sm:h-[66px]"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-line lg:aspect-[6/5]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              fetchPriority="high"
              loading="eager"
              sizes="(min-width: 1280px) 680px, (min-width: 1024px) 54vw, 100vw"
              className="object-cover object-[30%_center]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
