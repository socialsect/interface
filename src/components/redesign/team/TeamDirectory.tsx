import Image from "next/image";
import { Container } from "@/components/redesign/ui";

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string[];
}

/**
 * Team page body shared by the NHS and private previews: the "Our Team"
 * intro, full profile rows for the lead clinician and practice manager, then
 * a grid for the rest of the staff. The accent follows --nhs-blue, which the
 * private pages point at the private burgundy.
 */
export function TeamDirectory({
  profiles,
  staff,
}: {
  profiles: TeamMember[];
  staff: TeamMember[];
}) {
  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-16">
        <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[36px] lg:col-span-4 lg:text-[42px]">
          Our Team
        </h2>
        <div className="space-y-4 text-[17px] leading-[1.7] text-ink lg:col-span-8 lg:max-w-[680px] lg:text-[18px]">
          <p>
            We are a training practice with GP, medical students, and nurse
            trainees being regularly sent to us. All our staff are local
            practitioners from hospital or GP practices.
          </p>
          <p>
            We are an equal opportunities employer and respect our duties of
            good practice towards our patients.
          </p>
        </div>
      </div>

      <ul className="mt-14 border-t border-line lg:mt-20">
        {profiles.map((member, index) => (
          <li
            key={member.name}
            className="grid gap-6 border-b border-line py-10 sm:grid-cols-[280px_1fr] sm:gap-10 lg:grid-cols-12 lg:gap-16 lg:py-16"
          >
            <div className="max-w-[400px] sm:max-w-none lg:col-span-5">
              <Portrait
                member={member}
                sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, (min-width: 640px) 280px, 400px"
                eager={index === 0}
              />
            </div>
            <div className="lg:col-span-7 lg:col-start-6 lg:max-w-[680px] lg:self-center">
              <h3 className="text-[26px] font-bold leading-[1.2] tracking-[-0.015em] text-ink sm:text-[30px]">
                {member.name}
              </h3>
              <p className="mt-1.5 text-[14px] font-bold uppercase tracking-[0.1em] text-nhs-blue">
                {member.role}
              </p>
              <div className="mt-5 space-y-4 text-[17px] leading-[1.75] text-ink">
                {member.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-x-10">
        {staff.map((member) => (
          <li key={member.name}>
            <div className="max-w-[240px] sm:max-w-none">
              <Portrait
                member={member}
                sizes="(min-width: 1280px) 380px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 240px"
              />
            </div>
            <h3 className="mt-5 text-[22px] font-bold leading-[1.25] text-ink">
              {member.name}
            </h3>
            <p className="mt-1 text-[14px] font-bold uppercase tracking-[0.1em] text-nhs-blue">
              {member.role}
            </p>
            {member.bio.length > 0 && (
              <div className="mt-3 space-y-3 text-[16px] leading-[1.7] text-ink">
                {member.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </Container>
  );
}

function Portrait({
  member,
  sizes,
  eager,
}: {
  member: TeamMember;
  sizes: string;
  eager?: boolean;
}) {
  return (
    <div className="relative aspect-[700/747] overflow-hidden rounded-2xl bg-surface-soft">
      <Image
        src={member.image}
        alt={member.name}
        fill
        sizes={sizes}
        className="object-cover object-top"
        {...(eager
          ? {
              preload: true,
              fetchPriority: "high" as const,
              loading: "eager" as const,
            }
          : {})}
      />
    </div>
  );
}
