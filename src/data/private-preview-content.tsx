import type { TeamMember } from "@/components/nhs/TeamCardGrid";
import type { FaqItem } from "@/components/private/PrivateFaqAccordion";
import { SITE_URL } from "@/lib/seo";

/** Existing clinic content reused verbatim by the private redesign previews. */
export const PRIVATE_TEAM_MEMBERS: TeamMember[] = [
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
      "Riza-Mae graduated from St. George’s,University of London, with a BSc in Clinical Pharmacology And MSc in Genomic Medicine in 2025.",
      "From being an HCA, she enjoys the hands-on exposure of working as a Health Care Assistant and finds the patient interaction rewarding.",
    ],
  },
  {
    name: "Theodora Cantea",
    role: "Healthcare Assistant",
    image: "/images/team/theodora-cantea.jpg",
    bio: [
      "Theodora is a healthcare assistant who is currently studying postgraduate medicine at St George’s.",
      "She enjoys the interaction with patients and creats a calm and reassuring clinical environment.",
    ],
  },
  {
    name: "Jay kim",
    role: "Healthcare Assistant",
    image: "/images/team/jay-kim.jpg",
    bio: [
      "Jay Kim is a healthcare assistant and medical administration/Receptionist. He graduated from St George’s with a BSc in clinical pharmacology and has 3 years of NHS care experience from SWLSTG mental health ward . He is eager to learn new skills from the clinics, always happy to help, and provides good care to patients.",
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
      "He graduated with BSc(Hons) Clinical Pharmacology from St. George’s and is now studying for a Masters in Public Health at Imperial College, London.",
      "He brings a calm, professional presence to the front desk aswell as his experience in clinical administration.",
    ],
  },
  {
    name: "Olivia lindo",
    role: "Medical Administration/Receptionist",
    image: "/images/team/olivia-lindo.jpg",
    bio: [
      "Olivia is a Medical Administration/Receptionist. She has a BSc in Neuroscience and MSc in Global Health from St George’s. She is has a patient and helpful manner, including on the phone, and brings a professional presence to the front desk.",
    ],
  },
];

export const PRIVATE_BENEFITS = [
  "Aftercare Provided at Our Clinics",
  "Histology by UK-Accredited Labs",
  "Treatment for Aesthetic Concerns",
  "No GP Referral Required",
  "Shorter Waiting Times",
];

export const TREATMENT_CARDS = [
  {
    title: "Mole Removal",
    image: "/images/treatments/mole-removal.jpg",
    href: "/services/mole-removal/",
  },
  {
    title: "Skin Tag Removal",
    image: "/images/treatments/skin-tag-removal.jpg",
    href: "/services/skin-tag-removal/",
  },
  {
    title: "Cyst Removal",
    image: "/images/treatments/cyst-removal.jpg",
    href: "/services/cyst-removal/",
  },
  {
    title: "Lipoma Removal",
    image: "/images/treatments/lipoma-removal.jpg",
    href: "/services/lipoma-removal/",
  },
  {
    title: "Dermatofibroma Removal",
    image: "/images/treatments/dermatofibroma-removal.jpg",
    href: "/services/dermatofibroma-removal/",
  },
  {
    title: "Seborrhoeic Keratoses Removal",
    image: "/images/treatments/seborrhoeic-keratoses-removal.jpg",
    href: "/services/seborrhoeic-keratoses-removal/",
  },
  {
    title: "Haemangioma Removal",
    image: "/images/treatments/haemangioma-removal.jpg",
    href: "/services/haemangioma-removal/",
  },
  {
    title: "Dermatosis Papulosa Nigra",
    image: "/images/treatments/dermatosis-papulosa-nigra.jpg",
    href: "/services/dermatosis-papulosa-nigra/",
  },
  {
    title: "Sebaceous Hyperplasia",
    image: "/images/treatments/sebaceous-hyperplasia.jpg",
    href: "/services/sebaceous-hyperplasia/",
  },
  {
    title: "Xanthelasma",
    image: "/images/treatments/xanthelasma.jpg",
    href: "/services/xanthelasma/",
  },
  {
    title: "Foreign Body Removal",
    image: "/images/treatments/foreign-body-removal.jpg",
    href: "/services/foreign-body-removal/",
  },
];

export const MOLE_CHECK_FAQS: FaqItem[] = [
  {
    question:
      "What happens if you find a suspicious mole or other skin lesion as a result of the examination?",
    answers: [
      "We mark the lesion and take a photograph of it.",
      "You have the choice of further management privately or on the NHS.",
      "We give you a clinic summary which you can take to your GP and seek their advice on NHS treatment and referral. We can email most GP practices in our locality on your behalf also. It is helpful if you also have the email address your GP accepts confidential information on. We do not email information to external, non NHS email addresses.",
      "In some cases where the degree of suspicion is low, we may advise that the mole be left alone for now and then reassessed in 3 months’ time. If there are any changes at that stage then it can be removed.",
    ],
  },
  {
    question:
      "Can I have the lesion removed at the Interface Clinic by yourselves?",
    answers: [
      "We can offer you biopsy of the lesion and histological analysis. Quite often the biopsy procedure is full removal of the lesion but sometimes, and in appropriate cases, it means taking a part of the lesion to send for analysis to see if it is cancerous or benign. The choice of procedure would be fully explained to you before carrying it out.",
    ],
  },
  {
    question: "What is mole mapping?",
    answers: [
      "Mole mapping is a taking of photographs of sections of body to show moles on the skin.",
      "Mole mapping can be a useful aid in monitoring moles, particularly in individuals who have many of them. It is only useful if regular monitoring is being carried out, by and experienced dermatologist, hello so that these pictures are being used for comparison at later dates.",
      "For individuals with fewer moles, it is more useful to photograph the individual lesions.",
      "We can arrange mole mapping if needed.",
    ],
  },
  {
    question:
      "Where can I get information on monitoring my skin lesions myself?",
    answers: [
      <span key="abcde-leaflet">
        Information can be found{" "}
        <a
          href="https://www.skinhealthinfo.org.uk/wp-content/uploads/2020/10/ABCDEasy-Leaflet.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#771D39] font-semibold underline hover:text-[#550921]"
        >
          here
        </a>
        .
      </span>,
    ],
  },
];

export const ALTERNATIVE_NAMES = [
  "Mole Check",
  "Skin Cancer Examination",
  "Skin Lesion Assessment",
  "Skin Examination",
  "Skin Lesion Screening",
];

export const MOLE_CHECK_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalProcedure",
      name: "Top-to-Toe Skin Cancer Assessment & Mole Check",
      description:
        "Professional skin assessments and mole checks at Interface Clinic, carried out by experienced NHS dermatologists with a chaperone present throughout.",
      url: `${SITE_URL}/private/skin-assessment-and-mole-checks-interface-clinic/`,
      provider: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What happens if you find a suspicious mole or other skin lesion as a result of the examination?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We mark the lesion and take a photograph of it. You have the choice of further management privately or on the NHS. We give you a clinic summary which you can take to your GP and seek their advice on NHS treatment and referral.",
          },
        },
        {
          "@type": "Question",
          name: "Can I have the lesion removed at the Interface Clinic by yourselves?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We can offer you biopsy of the lesion and histological analysis. The choice of procedure would be fully explained to you before carrying it out.",
          },
        },
        {
          "@type": "Question",
          name: "What is mole mapping?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Mole mapping is taking photographs of sections of the body to show moles on the skin for comparison at later dates by an experienced dermatologist. We can arrange mole mapping if needed.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I get information on monitoring my skin lesions myself?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Information can be found in the British Association of Dermatologists ABCDEasy Leaflet at https://www.skinhealthinfo.org.uk/wp-content/uploads/2020/10/ABCDEasy-Leaflet.pdf.",
          },
        },
      ],
    },
  ],
};

export const PRIVATE_STAFF_LEFT = [
  { name: "Dr. Manu Mehra", role: "Lead Clinician" },
  { name: "Deepti Mehra", role: "Practice Manager and Health Care Assistant" },
  { name: "Barbara Dziobek-Weir", role: "Assistant Practitioner" },
  { name: "Aanya Mehra", role: "Health Care Assistant" },
  { name: "Riza-Mae", role: "Healthcare Assistant" },
];

export const PRIVATE_STAFF_RIGHT = [
  { name: "Theodora Cantea", role: "Healthcare Assistant" },
  { name: "Jay kim", role: "Healthcare Assistant" },
  {
    name: "Kajan Kailayanathan",
    role: "Medical Administration/Receptionist",
  },
  { name: "Olivia lindo", role: "Medical Administration/Receptionist" },
];

export const PRIVATE_HOME = {
  "overview": "Look at our history, clinic locations, team, and CQC Rating.",
  "intro": "Some minor surgical procedures and skin lesion treatments may not be available on the NHS. Some may not fulfil NHS treatment criteria. In these cases, we offer private treatment options to ensure patients can still access the care they need.",
  "locations": "Our service operates across three clinics located in Sutton, Leatherhead, and Mitcham. Each center has been inspected by the CQC, earning a ‘Good’ rating across all five assessment categories.",
  "cqcNote": "You can see full details of our inspection below…",
  "staff": "Interface Clinic is led by Dr Manu Mehra, with a highly trained clinical team specialising in the diagnosis and treatment of skin, hair, and nail conditions. Our approach is rooted in careful assessment and clinical accuracy, taking into account medical history, lifestyle, and environmental factors. This allows us to create personalised treatment plans that are safe, evidence-based, and tailored to each patient’s individual needs.",
  "minorSurgery": "At Interface Clinic, minor surgery and treatments are carried out with a strong focus on safety, precision, and patient comfort. Led by Dr Manu Mehra, each procedure begins with a thorough clinical assessment to ensure the treatment is appropriate and clearly explained. Common conditions such as cysts, lipomas, moles, skin tags, and other benign skin lesions are treated using evidence-based techniques in a clean, regulated clinical setting. Wherever clinically indicated, removed tissue is sent for histology to check for rare suspicious cells, reflecting our commitment to patient safety and accurate diagnosis. Our goal is to provide effective treatment with minimal disruption, clear aftercare advice, and reassurance at every step of the process.",
  "skinChecks": "At Interface Clinic, skin cancer assessments and mole checks are carried out with a careful, methodical approach focused on early detection and patient reassurance. Dr Manu Mehra performs detailed examinations of moles and skin lesions, assessing changes in size, colour, shape, and symptoms, while also considering personal risk factors such as sun exposure and medical history. Where there is any concern, further investigation or removal may be advised, with all removed lesions sent for histology to check for rare suspicious cells. Patients are given clear explanations, honest guidance, and a management plan tailored to their individual findings, ensuring clarity and confidence at every stage of assessment.",
  "generalInformation": "At Interface Clinic, we aim to make every step of your care clear, calm, and well-informed. From your initial consultation through to treatment and aftercare, Dr Manu Mehra ensures that patients understand their condition, available options, and what to expect at each stage. Appointments are unhurried, questions are encouraged, and treatment decisions are made collaboratively, based on clinical need and patient preference. We prioritise safety, clear communication, and realistic expectations, providing written aftercare guidance and follow-up advice where required to support a smooth and confident recovery.",
  "consultation": "For more information, or to book an appointment with one of our dermatologists, please call the clinic or contact us."
};

export const SKIN_CHECK_COPY = {
  "intro": [
    "A full top to toe skin cancer assessment looks not just at coloured moles but also other skin lesions that may possibly be a problem.",
    "The majority of skin cancers arise from skin lesions that are not dark moles and a full skin cancer assessment should be able to highlight these lesions too.",
    "Our skin cancer assessments are carried out by experience dermatologist who run skin cancer assessment and skin lesions clinics within the NHS.",
    "Again, it is important to point out that if you are concerned about a skin lesion which is rapidly changing or becoming symptomatic then please see your GP first.",
    "If generally concerned about your moles or have not had the reassurance you were looking for on a particular lesion then please book an appointment with us.",
    "It is very often the case that screening for moles and suspicious skin lesions is not offered on the NHS unless there are defined, guidelines medical reasons for having regular skin assessments."
  ],
  "procedure": "It is entirely your choice if you want to show us one skin lesion, particular ones or have a full top to toe skin check. A chaperone is present throughout the skin cancer assessments and consultations."
};
