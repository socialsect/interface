export interface NavLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface MegaMenuGroup {
  id: "patient-info" | "about-us" | "feedback";
  label: string;
  items: NavLinkItem[];
}

export const NHS_MEGAMENUS: MegaMenuGroup[] = [
  {
    id: "patient-info",
    label: "Patient Info",
    items: [
      {
        label: "Epsom & St Helier Referred Patients",
        href: "/nhs-patients/epsom-st-helier-patients/",
      },
      {
        label: "General Information for Patients",
        href: "/nhs-patients/general-patient-information/",
      },
      {
        label: "Sutton & Merton GP Referred Patients",
        href: "/nhs-patients/sutton-and-merton-gp-referred-patients/",
      },
      {
        label: "Clinic Locations",
        href: "/nhs-patients/clinic-locations/",
      },
    ],
  },
  {
    id: "about-us",
    label: "About us",
    items: [
      {
        label: "Clinic Locations",
        href: "/nhs-patients/clinic-locations/",
      },
      {
        label: "Contact Info",
        href: "/nhs-patients/contact-us/",
      },
      {
        label: "Our Team",
        href: "/nhs-patients/our-team/",
      },
      {
        label: "About Us",
        href: "/nhs-patients/about-us/",
      },
    ],
  },
  {
    id: "feedback",
    label: "Feedback",
    items: [
      {
        label: "Reviews",
        href: "/nhs-patients/reviews-interface-clinic/",
      },
      {
        label: "Complaint",
        href: "/nhs-patients/complaints/",
      },
    ],
  },
];

export const NHS_SUBBAR_LINKS: NavLinkItem[] = [
  {
    label: "Epsom & St Helier Referred Patients",
    href: "/nhs-patients/epsom-st-helier-patients/",
  },
  {
    label: "General Information for Patients",
    href: "/nhs-patients/general-patient-information/",
  },
  {
    label: "Sutton & Merton GP Referred Patients",
    href: "/nhs-patients/sutton-and-merton-gp-referred-patients/",
  },
  {
    label: "Clinic Locations",
    href: "/nhs-patients/clinic-locations/",
  },
];

export const NHS_ABOUT_SUBBAR_LINKS: NavLinkItem[] = [
  { label: "Clinic Locations", href: "/nhs-patients/clinic-locations/" },
  { label: "Contact Info", href: "/nhs-patients/contact-us/" },
  { label: "Our Team", href: "/nhs-patients/our-team/" },
  { label: "About Us", href: "/nhs-patients/about-us/" },
];

export const NHS_FEEDBACK_SUBBAR_LINKS: NavLinkItem[] = [
  { label: "Reviews", href: "/nhs-patients/reviews-interface-clinic/" },
  { label: "Complaint", href: "/nhs-patients/complaints/" },
];

export const NHS_POLICY_SUBBAR_ROW_1: NavLinkItem[] = [
  {
    label: "Equality & Diversity",
    href: "/nhs-patients/equality-diversity-policy/",
  },
  { label: "Complaints Policy", href: "/nhs-patients/complaints-policy/" },
  { label: "Data Protection", href: "/nhs-patients/data-protection-policy/" },
  { label: "Chaperone Policy", href: "/nhs-patients/chaperone-policy/" },
];

export const NHS_POLICY_SUBBAR_ROW_2: NavLinkItem[] = [
  { label: "Duty of Candour", href: "/nhs-patients/duty-of-candour-policy/" },
  { label: "PSIRF Policy", href: "/nhs-patients/psirf-policy/" },
];

export interface FooterColumn {
  heading: string;
  links: NavLinkItem[];
}

export const NHS_FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Patient Info",
    links: [
      {
        label: "Epsom & St Helier",
        href: "/nhs-patients/epsom-st-helier-patients/",
      },
      {
        label: "Sutton & Merton GP",
        href: "/nhs-patients/sutton-and-merton-gp-referred-patients/",
      },
      {
        label: "General Patient Information",
        href: "/nhs-patients/general-patient-information/",
      },
    ],
  },
  {
    heading: "About Us",
    links: [
      { label: "Background", href: "/nhs-patients/about-us/" },
      { label: "Clinic Locations", href: "/nhs-patients/clinic-locations/" },
      { label: "Contact Us", href: "/nhs-patients/contact-us/" },
      { label: "Our Team", href: "/nhs-patients/our-team/" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "020 8395 7985", href: "tel:02083957985", external: true },
      { label: "Contact Details", href: "/nhs-patients/contact-us/" },
    ],
  },
  {
    heading: "Feedback",
    links: [
      {
        label: "Read our Reviews",
        href: "/nhs-patients/reviews-interface-clinic/",
      },
      {
        label: "Leave a Review",
        href: "https://www.google.com/maps/place/Interface+Specialist+Care+Ltd/@51.3627885,-0.1849086,17z/data=!3m1!4b1!4m6!3m5!1s0x487607e18892f795:0x5101ffaf0949d6a4!8m2!3d51.3627885!4d-0.1849086!16s%2Fg%2F11g6vfx7yf?entry=ttu&g_ep=EgoyMDI1MDkxMC4wIKXMDSoASAFQAw%3D%3D",
        external: true,
      },
    ],
  },
  {
    heading: "Policies",
    links: [
      {
        label: "Equality & Diversity",
        href: "/nhs-patients/equality-diversity-policy/",
      },
      {
        label: "Complaints Policy",
        href: "/nhs-patients/complaints-policy/",
      },
      {
        label: "Data Protection",
        href: "/nhs-patients/data-protection-policy/",
      },
      {
        label: "Chaperone Policy",
        href: "/nhs-patients/chaperone-policy/",
      },
      {
        label: "Duty of Candour",
        href: "/nhs-patients/duty-of-candour-policy/",
      },
      {
        label: "PSIRF Policy",
        href: "/nhs-patients/psirf-policy/",
      },
    ],
  },
];

export const SEARCHABLE_SITE_PAGES: {
  title: string;
  category: string;
  href: string;
}[] = [
  { title: "NHS Home", category: "NHS", href: "/" },
  {
    title: "Epsom & St Helier Referred Patients",
    category: "NHS Patient Info",
    href: "/nhs-patients/epsom-st-helier-patients/",
  },
  {
    title: "Sutton & Merton GP Referred Patients",
    category: "NHS Patient Info",
    href: "/nhs-patients/sutton-and-merton-gp-referred-patients/",
  },
  {
    title: "General Information for Patients",
    category: "NHS Patient Info",
    href: "/nhs-patients/general-patient-information/",
  },
  {
    title: "Clinic Locations",
    category: "NHS",
    href: "/nhs-patients/clinic-locations/",
  },
  { title: "Our Team", category: "NHS", href: "/nhs-patients/our-team/" },
  { title: "About Us", category: "NHS", href: "/nhs-patients/about-us/" },
  {
    title: "Contact Us",
    category: "NHS",
    href: "/nhs-patients/contact-us/",
  },
  {
    title: "Reviews",
    category: "NHS Feedback",
    href: "/nhs-patients/reviews-interface-clinic/",
  },
  {
    title: "Complaints",
    category: "NHS Feedback",
    href: "/nhs-patients/complaints/",
  },
  {
    title: "Policies & Procedures",
    category: "NHS Policies",
    href: "/nhs-patients/policies/",
  },
  {
    title: "Equality & Diversity Policy",
    category: "NHS Policies",
    href: "/nhs-patients/equality-diversity-policy/",
  },
  {
    title: "Complaints Policy",
    category: "NHS Policies",
    href: "/nhs-patients/complaints-policy/",
  },
  {
    title: "Data Protection Policy",
    category: "NHS Policies",
    href: "/nhs-patients/data-protection-policy/",
  },
  {
    title: "Chaperone Policy",
    category: "NHS Policies",
    href: "/nhs-patients/chaperone-policy/",
  },
  {
    title: "Duty of Candour Policy",
    category: "NHS Policies",
    href: "/nhs-patients/duty-of-candour-policy/",
  },
  {
    title: "PSIRF Policy",
    category: "NHS Policies",
    href: "/nhs-patients/psirf-policy/",
  },
  { title: "Private Patients Home", category: "Private", href: "/private/" },
  {
    title: "Minor Surgery And Treatments",
    category: "Private",
    href: "/private/minor-surgery-and-treatments-interface-clinic/",
  },
  {
    title: "Skin Assessment And Mole Checks",
    category: "Private",
    href: "/private/skin-assessment-and-mole-checks-interface-clinic/",
  },
  {
    title: "Interface Iron Clinic",
    category: "Private",
    href: "/private/interface-iron-clinic-consultations-infusions-and-care/",
  },
];
