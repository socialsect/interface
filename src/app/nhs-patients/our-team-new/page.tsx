import { NHS_PREVIEW_LINKS } from "@/data/nhs-preview-navigation";
import Image from "next/image";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { NhsFooter } from "@/components/nhs/NhsFooter";
import { ArticleHeader } from "@/components/redesign/article/ArticleHeader";
import { Container } from "@/components/redesign/ui";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { SITE_URL, buildPageMetadata } from "@/lib/seo";

/**
 * Redesigned NHS team page, served at /nhs-patients/our-team-new/ for client
 * review. Copy is word-for-word from /nhs-patients/our-team/; bios are shown
 * in full (the original hides them behind "Read More.."). The Riza-Mae, Jay Kim
 * and Kajan bios were missing from the clone and are taken from the live site.
 * Preview only: noindex and not in the sitemap. When it goes live, move it
 * over the original route, switch path back and drop noIndex.
 */
export const metadata = buildPageMetadata({
  path: "/nhs-patients/our-team-new/",
  title: "Our Clinical Team | Interface Clinic NHS",
  description:
    "Meet the Interface Clinic clinical team delivering NHS dermatology and minor surgery services with patient safety at the centre.",
  ogImage: "/images/team/dr-manu-mehra.jpg",
  noIndex: true,
});

interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string[];
}

/** Clinicians and practice manager: long bios, shown as full profile rows. */
const PROFILES: TeamMember[] = [
  {
    name: "Dr. Manu Mehra",
    role: "Lead Clinician",
    image: "/images/team/dr-manu-mehra.jpg",
    bio: [
      "Dr. Manu Mehra qualified as a doctor in 1993 from University College London and became a fellow of the Royal College of Surgeons in Dublin in 1999. He has been working as a hospital Specialty Doctor in Dermatology since 2004 and a Locum Consultant in Dermatology since 2009. He is also accredited as a GP with Extended Role in Dermatology level 3.",
      "Since 2002, Dr. Mehra has been advancing dermatological and general minor surgery in the community. He is commissioned by both primary and secondary care providers to assess and treat skin lesions. On average, he carries out 2,200 procedures per year.",
      "In addition to his clinical work, Dr. Mehra trains both GPs and dermatologists in the diagnosis and treatment of skin and subcutaneous lesions. He is on the GMC General Medical Register.",
    ],
  },
  {
    name: "Dr. Grace Wong",
    role: "Clinician",
    image: "/images/team/dr-grace-wong.jpg",
    bio: [
      "Dr. Wong MRCGP BSc MBBS CertLM PGCert is qualified as a doctor from St George’s University of London and is a GP based in Sutton and Merton with experience in minor surgery.",
      "She is currently with us on a fellowship programme to enhance her knowledge and skills. Dr. Wong consults and treats patients referred to our service by their GP.",
      "She consistently receives positive feedback from patients and her work is of a high standard. Dr. Wong is on the GMC General Medical Register.",
    ],
  },
  {
    name: "Dr. Bhavika Patel",
    role: "Clinician",
    image: "/images/team/dr-bhavika-patel.jpg",
    bio: [
      "MRCGP MBChB BSc (Hons) DRCOG",
      "She is a qualified GP working in South West London, with additional skills in minor surgery and dermatology investigations.",
      "She is completing a fellowship programme in minor surgery and is continuing her clinical sessions.",
      "She is completing her Diploma for Dermatology in Clinical Practice with The University of South Wales.",
      "She constantly receives positive feedback from patients.",
      "Dr Patel is on the GMC General Medical Register.",
    ],
  },
  {
    name: "Deepti Mehra",
    role: "Practice Manager",
    image: "/images/team/deepti-mehra.jpg",
    bio: [
      "Deepti Mehra is the Practice Manager and a healthcare assistant. She has run and developed Interface Specialist Care since 2010. Before this role, she was a PE and Yoga teacher and completed a PhD thesis in Yoga and balance disorders in India.",
      "Deepti trains both administrative and nursing staff while also carrying out her clinical duties. She plays a key role in maintaining our quality standards and CQC ratings.",
    ],
  },
];

/** Clinical support and front-desk staff, in the original page's order. */
const STAFF: TeamMember[] = [
  {
    name: "Riza-Mae",
    role: "Healthcare Assistant",
    image: "/images/team/riza-mae.jpg",
    bio: [
      "Riza-Mae is working as a healthcare assistant.",
      "Riza-Mae graduated from St. George\u2019s, University of London, with a BSc in Clinical Pharmacology And MSc in Genomic Medicine in 2025.",
      "From being an HCA, she enjoys the hands-on exposure of working as a Health Care Assistant and finds the patient interaction rewarding.",
    ],
  },
  {
    name: "Theodora Cantea",
    role: "Healthcare Assistant",
    image: "/images/team/theodora-cantea.jpg",
    bio: [
      "Theodora is a healthcare assistant who is currently studying postgraduate medicine at St George’s.",
      "She enjoys the interaction with patients and creates a calm and reassuring clinical environment.",
    ],
  },
  {
    name: "Jay Kim",
    role: "Healthcare Assistant",
    image: "/images/team/jay-kim.jpg",
    bio: [
      "Jay Kim is a healthcare assistant and medical administration/Receptionist. He graduated from St George\u2019s with a BSc in clinical pharmacology and has 3 years of NHS care experience from SWLSTG mental health ward. He is eager to learn new skills from the clinics, always happy to help, and provides good care to patients.",
    ],
  },
  {
    name: "Barbara Dziobek-Weir",
    role: "Assistant Practitioner",
    image: "/images/team/barbara-dziobek-weir.jpg",
    bio: [
      "Barbara is an Assistant Practitioner with 16 years of experience, including 8 years in Dermatology Clinics and Minor Operations, with the NHS and private sector.",
      "She has excellent patient communication skills and creates a calm, friendly and safe clinical environment.",
    ],
  },
  {
    name: "Kajan Kailayanathan",
    role: "Medical Administration/Receptionist",
    image: "/images/team/kajan-kailayanathan.jpg",
    bio: [
      "Kajan is a Medical Administration/Receptionist.",
      "He graduated with BSc(Hons) Clinical Pharmacology from St. George\u2019s and is now studying for a Masters in Public Health at Imperial College, London.",
      "He brings a calm, professional presence to the front desk as well as his experience in clinical administration.",
    ],
  },
  {
    name: "Olivia Lindo",
    role: "Medical Administration/Receptionist",
    image: "/images/team/olivia-lindo.jpg",
    bio: [
      "Olivia is a Medical Administration/Receptionist. She has a BSc in Neuroscience and MSc in Global Health from St George’s. She has a patient and helpful manner, including on the phone, and brings a professional presence to the front desk.",
    ],
  },
];

const teamJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Our NHS Clinical Team",
  itemListElement: [...PROFILES, ...STAFF].map((member, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Person",
      name: member.name,
      jobTitle: member.role,
      image: `${SITE_URL}${member.image}`,
      worksFor: { "@type": "MedicalClinic", name: "Interface Clinic", url: SITE_URL },
    },
  })),
};

function Portrait({ member, sizes, eager }: { member: TeamMember; sizes: string; eager?: boolean }) {
  return (
    <div className="relative aspect-[700/747] overflow-hidden rounded-2xl bg-surface-soft">
      <Image
        src={member.image}
        alt={member.name}
        fill
        sizes={sizes}
        className="object-cover object-top"
        {...(eager ? { preload: true, fetchPriority: "high" as const, loading: "eager" as const } : {})}
      />
    </div>
  );
}

export default function OurTeamNewPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <NhsHeader activeTab="About us" showSubBar subBarVariant="about-us" linkOverrides={NHS_PREVIEW_LINKS} />
      <JsonLdScript data={teamJsonLd} />

      <main className="flex-1">
        <ArticleHeader
          title="Our NHS Clinical Team"
          currentPath="/nhs-patients/our-team/"
          crumbs={[
            { label: "Home", href: "/home-new/" },
            { label: "About Us", href: "/nhs-patients/about-us-new/" },
            { label: "Our Team" },
          ]}
        />

        <Container className="py-12 sm:py-16 lg:py-20">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-16">
            <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[36px] lg:col-span-4 lg:text-[42px]">
              Our Team
            </h2>
            <div className="space-y-4 text-[17px] leading-[1.7] text-ink lg:col-span-8 lg:max-w-[680px] lg:text-[18px]">
              <p>
                We are a training practice with GP, medical students, and nurse trainees being
                regularly sent to us. All our staff are local practitioners from hospital or GP
                practices.
              </p>
              <p>
                We are an equal opportunities employer and respect our duties of good practice
                towards our patients.
              </p>
            </div>
          </div>

          <ul className="mt-14 border-t border-line lg:mt-20">
            {PROFILES.map((member, index) => (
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
            {STAFF.map((member) => (
              <li key={member.name}>
                <div className="max-w-[240px] sm:max-w-none">
                  <Portrait
                    member={member}
                    sizes="(min-width: 1280px) 380px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 240px"
                  />
                </div>
                <h3 className="mt-5 text-[22px] font-bold leading-[1.25] text-ink">{member.name}</h3>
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
      </main>

      <NhsFooter linkOverrides={NHS_PREVIEW_LINKS} />
    </div>
  );
}
