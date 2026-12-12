import { buildPageMetadata } from "@/lib/seo";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { NhsPageTitleBanner } from "@/components/nhs/NhsPageTitleBanner";
import { TeamCardGrid, type TeamMember } from "@/components/nhs/TeamCardGrid";
import { NhsFooter } from "@/components/nhs/NhsFooter";

export const metadata = buildPageMetadata({
  path: "/nhs-patients/our-team/",
  title: 'Our Clinical Team | Interface Clinic NHS',
  description: 'Meet the Interface Clinic clinical team delivering NHS dermatology and minor surgery services with patient safety at the centre.',
  ogImage: "/images/team/dr-manu-mehra.jpg",
});

const NHS_TEAM_MEMBERS: TeamMember[] = [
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
  {
    name: "Riza-Mae",
    role: "Healthcare Assistant",
    image: "/images/team/riza-mae.jpg",
    bio: [],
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
    bio: [],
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
    bio: [],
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

export default function OurTeamPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <NhsHeader activeTab="About us" showSubBar subBarVariant="about-us" />

      <main className="flex-1">
        <NhsPageTitleBanner title="Our NHS Clinical Team" />

        <section className="w-full bg-white py-6 lg:py-10 pb-16">
          <div className="w-[92%] max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[31%_65%] gap-10 lg:gap-[4%] items-start">
            {/* Left Sticky Intro Column */}
            <aside className="lg:sticky lg:top-8 space-y-5">
              <h2 className="text-[32px] lg:text-[40px] font-bold leading-[1.2] text-black">
                Our Team
              </h2>
              <p className="text-[17px] leading-[1.6] text-black">
                We are a training practice with GP, medical students, and nurse
                trainees being regularly sent to us. All our staff are local
                practitioners from hospital or GP practices.
              </p>
              <p className="text-[17px] leading-[1.6] text-black">
                We are an equal opportunities employer and respect our duties of
                good practice towards our patients.
              </p>
            </aside>

            {/* Right 2-Column Staff Cards Grid */}
            <TeamCardGrid members={NHS_TEAM_MEMBERS} />
          </div>
        </section>
      </main>

      <NhsFooter />
    </div>
  );
}
