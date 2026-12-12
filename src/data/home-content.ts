/**
 * Homepage copy, kept word-for-word with the live homepage (src/app/page.tsx).
 * The redesigned homepage (/home-new/) reads from here so the layout can
 * change without the content drifting.
 */

export const HOME_INTRO = {
  company: "Interface Specialist Care",
  title: "Clinic Overview",
  lede: "Look at our history, clinic locations, team, and CQC Rating.",
};

export const HOME_NHS_SERVICES = {
  heading: "Services for NHS-referred Patients",
  body: "Since 2010, Interface Specialist Care Limited has been delivering medical services to both NHS and private patients. Our core focus is on treating patients referred by primary and secondary care NHS services. We work closely with referring GPs and consultant colleagues to ensure a high standard of care and service.",
  links: [
    {
      label: "General Patient Information",
      href: "/nhs-patients/general-patient-information/",
    },
    {
      label: "Epsom And St Helier Referred Patients",
      href: "/nhs-patients/epsom-st-helier-patients/",
    },
    {
      label: "Sutton And Merton GP Referred Patients",
      href: "/nhs-patients/sutton-and-merton-gp-referred-patients/",
    },
  ],
};

export const HOME_LOCATIONS = {
  heading: "Clinic Locations",
  body: "Our service operates across three clinics located in Sutton, Leatherhead, and Mitcham. Each center has been inspected by the CQC, earning a ‘Good’ rating across all five assessment categories.",
  cta: { label: "Clinic Location Information", href: "/nhs-patients/contact-us/" },
};

export const HOME_CQC = {
  heading: "CQC Rating",
  rating: "Good",
  note: "You can see full details of our inspection below…",
  /** Standard CQC key-question order. */
  categories: ["Safe", "Effective", "Caring", "Responsive", "Well-led"],
  reportLabel: "See Report",
  reportHref:
    "https://www.cqc.org.uk/location/1-12611257514/inspection-summary",
  badges: [
    {
      src: "/images/regulated-by-cqc.svg",
      alt: "Regulated by Care Quality Commission",
      width: 140,
      height: 66,
    },
    {
      src: "/images/good-rating-cqc.svg",
      alt: "CQC Inspected and Rated Good",
      width: 128,
      height: 89,
    },
  ],
  badgeHref: "https://www.cqc.org.uk/",
};

/** Short facts lifted directly from the copy above, used for the summary band. */
export const HOME_FACTS = [
  {
    value: "Since 2010",
    caption: "Delivering medical services to both NHS and private patients.",
  },
  {
    value: "3 clinics",
    caption: "Sutton, Leatherhead, and Mitcham.",
  },
  {
    value: "Good",
    caption: "CQC rating across all five assessment categories.",
  },
];

export interface HomeStaffMember {
  name: string;
  role: string;
  /** Portrait from /images/team; omitted when the clinic has not supplied one. */
  image?: string;
}

export const HOME_STAFF = {
  heading: "Our Staff",
  paragraphs: [
    "Interface Specialist Care is led by Dr Manu Mehra with a highly trained clinical team specialising in the diagnosis and treatment of skin lesions and conditions and their surgical and medical management.",
    "Our approach is rooted in careful assessment, clear explanation to our patients and offering personalised treatment plans that are safe, evidence-based, and take into account each patient’s individual needs.",
  ],
  teamLink: { label: "Our Team", href: "/nhs-patients/our-team/" },
  members: [
    { name: "Dr. Manu Mehra", role: "Lead Clinician", image: "/images/team/dr-manu-mehra.jpg" },
    { name: "Dr. Grace Wong", role: "Clinician", image: "/images/team/dr-grace-wong.jpg" },
    { name: "Dr. Bhavika Patel", role: "Clinician", image: "/images/team/dr-bhavika-patel.jpg" },
    {
      name: "Deepti Mehra",
      role: "Practice Manager and Health Care Assistant",
      image: "/images/team/deepti-mehra.jpg",
    },
    {
      name: "Barbara Dziobek-Weir",
      role: "Assistant Practitioner",
      image: "/images/team/barbara-dziobek-weir.jpg",
    },
    { name: "Aanya Mehra", role: "Healthcare Assistant" },
    { name: "Riza-Mae", role: "Healthcare Assistant", image: "/images/team/riza-mae.jpg" },
    {
      name: "Theodora Cantea",
      role: "Healthcare Assistant",
      image: "/images/team/theodora-cantea.jpg",
    },
    { name: "Jay kim", role: "Healthcare Assistant", image: "/images/team/jay-kim.jpg" },
    {
      name: "Kajan Kailayanathan",
      role: "Medical Administration/Receptionist",
      image: "/images/team/kajan-kailayanathan.jpg",
    },
    {
      name: "Olivia lindo",
      role: "Medical Administration/Receptionist",
      image: "/images/team/olivia-lindo.jpg",
    },
  ] satisfies HomeStaffMember[],
};

/* ------------------------------------------------------------------------ */
/* Sections added in the redesign. Every fact below is taken from another    */
/* page of the site (source noted per block); only short UI labels are new.  */
/* ------------------------------------------------------------------------ */

export const CLINIC_PHONE = { label: "020 8395 7985", href: "tel:02083957985" };

/**
 * Source: /nhs-patients/clinic-locations/ (the two NHS venues, word for word).
 */
export const HOME_CLINICS = {
  eyebrow: "Clinic Locations",
  heading: "Interface Clinic NHS Locations",
  notice: "This clinic is by appointment only, it is not a walk in centre.",
  directionsLabel: "Get directions",
  clinics: [
    {
      name: "The Interface Clinic",
      town: "Sutton",
      addressLines: ["55 Carshalton Road", "Sutton", "SM1 4LH"],
      travel: [
        {
          label: "Bus Routes",
          text: "407, S3, 627 and 151 are the closest. There are others that come into Sutton and would be typically more than a 10 mins walk",
        },
        { label: "Train", text: "Sutton Station (British Rail) \u2013 10 minute walk." },
        {
          label: "Car",
          text: "There is ample \u2018Pay & Display\u2019 parking, on Lind Road, and \u2018Blue Badge\u2019 parking at the side of our clinic, on Lind Road.",
        },
      ],
      mapsUrl:
        "https://www.google.com/maps/place/Interface+Specialist+Care+Ltd/@51.3627885,-0.1849086,17z/data=!3m1!4b1!4m6!3m5!1s0x487607e18892f795:0x5101ffaf0949d6a4!8m2!3d51.3627885!4d-0.1849086!16s%2Fg%2F11g6vfx7yf",
    },
    {
      name: "Cricket Green Medical Practice",
      town: "Mitcham",
      addressLines: ["75-79 Miles Road", "Mitcham", "CR4 3DA"],
      travel: [
        { label: "Bus Routes", text: "200, 118, 127" },
        { label: "Train", text: "Phipps Bridge and Belgrave Walk" },
        { label: "Car", text: "Roadside spaces, unmetered." },
      ],
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=75-79+Miles+Road+Mitcham+CR4+3DA",
    },
  ],
  moreLink: { label: "Clinic Locations", href: "/nhs-patients/clinic-locations/" },
};
