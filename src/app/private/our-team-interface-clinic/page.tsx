import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PrivateHeader } from "@/components/private/PrivateHeader";
import { NhsPageTitleBanner } from "@/components/nhs/NhsPageTitleBanner";
import { TeamCardGrid, type TeamMember } from "@/components/nhs/TeamCardGrid";
import { PrivateFooter } from "@/components/private/PrivateFooter";

export const metadata = buildPageMetadata({
  path: "/private/our-team-interface-clinic/",
  title: 'Our Private Clinical Team | Interface Clinic',
  description: 'Meet the Interface Clinic clinical and administrative team delivering private dermatology, mole checks, minor surgery, and iron clinic care.',
  ogImage: "/images/team/dr-manu-mehra.jpg",
});

const PRIVATE_TEAM_MEMBERS: TeamMember[] = [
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
    bio: [
      "Riza-Mae is working as a healthcare assistant.",
      "Riza-Mae graduated from St. George’s, University of London, with a BSc in Clinical Pharmacology and MSc in Genomic Medicine in 2025.",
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
      "Jay Kim is a healthcare assistant and medical administration/Receptionist. He graduated from St George’s with a BSc in clinical pharmacology and has 3 years of NHS care experience from SWLSTG mental health ward. He is eager to learn new skills from the clinics, always happy to help, and provides good care to patients.",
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
      "He graduated with BSc (Hons) Clinical Pharmacology from St. George’s and is now studying for a Masters in Public Health at Imperial College, London.",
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

export default function PrivateOurTeamPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <PrivateHeader activeTab="About us" showSubBar subBarVariant="about-us" />

      <main className="flex-1">
        <NhsPageTitleBanner title="Our Private Clinical Team" />

        <section className="w-full bg-white py-6 lg:py-10 pb-16">
          <div className="w-[92%] max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[31%_65%] gap-10 lg:gap-[4%] items-start">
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

            <TeamCardGrid members={PRIVATE_TEAM_MEMBERS} />
          </div>
        </section>

        {/* Bottom Need More Information Banner */}
        <section className="w-full bg-[#550921] text-white py-14 px-4 text-center">
          <div className="max-w-[760px] mx-auto space-y-5">
            <h2 className="text-[30px] lg:text-[38px] font-bold leading-[1.2]">
              Need more information?
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
              <a
                href="tel:02083957985"
                className="inline-block bg-white hover:bg-[#EEEEEE] text-[#550921] text-[16px] font-semibold leading-none px-7 py-3.5 rounded-[5px] transition-colors"
              >
                Telephone
              </a>
              <Link
                href="/private/contact-us/"
                className="inline-block bg-[#771D39] hover:bg-[#8E2445] border border-white/40 text-white text-[16px] font-semibold leading-none px-7 py-3.5 rounded-[5px] transition-colors"
              >
                Send an Enquiry
              </Link>
            </div>
          </div>
        </section>
      </main>

      <PrivateFooter />
    </div>
  );
}
