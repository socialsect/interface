import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOME_STAFF, type HomeStaffMember } from "@/data/home-content";
import { Container } from "@/components/redesign/ui";

function initials(name: string) {
  return name
    .replace(/^Dr\.?\s+/i, "")
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function StaffCard({ member }: { member: HomeStaffMember }) {
  return (
    <li className="min-w-0 [overflow-wrap:anywhere]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface-soft">
        {member.image ? (
          <Image
            src={member.image}
            alt={member.name}
            fill
            sizes="(min-width: 1280px) 240px, (min-width: 768px) 30vw, 50vw"
            className="object-cover object-top"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center text-[40px] font-semibold tracking-[-0.02em] text-nhs-blue/50"
          >
            {initials(member.name)}
          </span>
        )}
      </div>
      <p className="mt-4 text-[16px] font-bold leading-snug text-ink">
        {member.name}
      </p>
      <p className="mt-1 text-[14px] leading-[1.5] text-ink-muted">{member.role}</p>
    </li>
  );
}

export function HomeStaff({ staff = HOME_STAFF }: {
  staff?: { heading: string; paragraphs: string[]; teamLink: { href: string; label: string }; members: HomeStaffMember[] };
} = {}) {
  return (
    <section aria-labelledby="home-staff" className="bg-white py-16 sm:py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-10 lg:col-span-4 lg:self-start">
          <h2
            id="home-staff"
            className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[36px] lg:text-[42px]"
          >
            {staff.heading}
          </h2>
          <div className="mt-5 space-y-4 text-[17px] leading-[1.7] text-ink">
            {staff.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Link
            href={staff.teamLink.href}
            className="group mt-8 inline-flex items-center gap-2 text-[15px] font-bold text-nhs-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-nhs-blue"
          >
            {staff.teamLink.label}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5"
              strokeWidth={2.25}
            />
          </Link>
        </div>

        <ul className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:col-span-8">
          {staff.members.map((member) => (
            <StaffCard key={member.name} member={member} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
