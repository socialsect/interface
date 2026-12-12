import type { FooterColumn, NavLinkItem } from "@/data/nhs-navigation";

export interface PrivateMegaMenuGroup {
  id: "patient-info" | "about-us" | "feedback";
  label: string;
  items: NavLinkItem[];
}

export const PRIVATE_MEGAMENUS: PrivateMegaMenuGroup[] = [
  {
    id: "patient-info",
    label: "Patient Info",
    items: [
      {
        label: "Private Patient Information",
        href: "/private/private-patient-information/",
      },
      {
        label: "General Information for Patients",
        href: "/private/general-information-for-patients-interface-clinic/",
      },
      {
        label: "Clinic Locations",
        href: "/private/clinic-locations-interface-clinic/",
      },
      {
        label: "Make an Enquiry",
        href: "/private/contact-us/",
      },
    ],
  },
  {
    id: "about-us",
    label: "About us",
    items: [
      {
        label: "Our Team",
        href: "/private/our-team-interface-clinic/",
      },
      {
        label: "About Us",
        href: "/private/about-us/",
      },
    ],
  },
  {
    id: "feedback",
    label: "Feedback",
    items: [
      {
        label: "Review",
        href: "/private/reviews/",
      },
      {
        label: "Complaints",
        href: "/private/complaints/",
      },
    ],
  },
];

export const PRIVATE_HOME_SUBBAR_LINKS: NavLinkItem[] = [
  {
    label: "Minor Surgery And Treatments",
    href: "/private/minor-surgery-and-treatments-interface-clinic/",
  },
  {
    label: "Skin Assessment And Mole Checks",
    href: "/private/skin-assessment-and-mole-checks-interface-clinic/",
  },
  {
    label: "Interface Iron Clinic",
    href: "/private/interface-iron-clinic-consultations-infusions-and-care/",
  },
  {
    label: "Make an Enquiry",
    href: "/private/contact-us/",
  },
];

export const PRIVATE_SERVICES_SUBBAR_LINKS: NavLinkItem[] = [
  {
    label: "Minor Surgery And Treatments",
    href: "/private/minor-surgery-and-treatments-interface-clinic/",
  },
  {
    label: "Skin Assessment And Mole Checks",
    href: "/private/skin-assessment-and-mole-checks-interface-clinic/",
  },
  {
    label: "Interface Iron Clinic",
    href: "/private/interface-iron-clinic-consultations-infusions-and-care/",
  },
];

export const PRIVATE_PATIENT_INFO_SUBBAR_LINKS: NavLinkItem[] = [
  {
    label: "Private Patient Information",
    href: "/private/private-patient-information/",
  },
  {
    label: "General Information for Patients",
    href: "/private/general-information-for-patients-interface-clinic/",
  },
  {
    label: "Clinic Locations",
    href: "/private/clinic-locations-interface-clinic/",
  },
  {
    label: "Make an Enquiry",
    href: "/private/contact-us/",
  },
];

export const PRIVATE_ABOUT_SUBBAR_LINKS: NavLinkItem[] = [
  { label: "Our Team", href: "/private/our-team-interface-clinic/" },
  { label: "About Us", href: "/private/about-us/" },
];

export const PRIVATE_FEEDBACK_SUBBAR_LINKS: NavLinkItem[] = [
  { label: "Review", href: "/private/reviews/" },
  { label: "Complaints", href: "/private/complaints/" },
];

export const PRIVATE_POLICY_SUBBAR_ROW_1: NavLinkItem[] = [
  {
    label: "Equality & Diversity",
    href: "/private/equality-diversity-policy/",
  },
  { label: "Complaints Policy", href: "/private/complaints-policy/" },
  { label: "Data Protection", href: "/private/data-protection-policy/" },
  { label: "Chaperone Policy", href: "/private/chaperone-policy/" },
];

export const PRIVATE_POLICY_SUBBAR_ROW_2: NavLinkItem[] = [
  { label: "Duty of Candour", href: "/private/duty-of-candour-policy/" },
  { label: "PSIRF Policy", href: "/private/psirf-policy/" },
];

export const PRIVATE_FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Patient Info",
    links: [
      {
        label: "Private Patient Info",
        href: "/private/private-patient-information/",
      },
      {
        label: "Minor Surgery & Treatments",
        href: "/private/minor-surgery-and-treatments-interface-clinic/",
      },
      {
        label: "Skin & Mole Checks",
        href: "/private/skin-assessment-and-mole-checks-interface-clinic/",
      },
      {
        label: "Interface Iron Clinic",
        href: "/private/interface-iron-clinic-consultations-infusions-and-care/",
      },
      {
        label: "General Patient Information",
        href: "/private/general-information-for-patients-interface-clinic/",
      },
    ],
  },
  {
    heading: "About Us",
    links: [
      { label: "Background", href: "/private/about-us/" },
      {
        label: "Clinic Locations",
        href: "/private/clinic-locations-interface-clinic/",
      },
      { label: "Contact Us", href: "/private/contact-us/" },
      { label: "Our Team", href: "/private/our-team-interface-clinic/" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "020 8395 7985", href: "tel:02083957985", external: true },
      { label: "Make an Enquiry", href: "/private/contact-us/" },
    ],
  },
  {
    heading: "Feedback",
    links: [
      { label: "Read our Reviews", href: "/private/reviews/" },
      { label: "Complaints", href: "/private/complaints/" },
      {
        label: "Leave a Review",
        href: "https://www.google.com/maps/place/Interface+Specialist+Care+Ltd/@51.3627885,-0.1849086,17z/data=!3m1!4b1!4m6!3m5!1s0x487607e18892f795:0x5101ffaf0949d6a4!8m2!3d51.3627885!4d-0.1849086!16s%2Fg%2F11g6vfx7yf",
        external: true,
      },
    ],
  },
  {
    heading: "Policies",
    links: [
      {
        label: "Equality & Diversity",
        href: "/private/equality-diversity-policy/",
      },
      { label: "Complaints Policy", href: "/private/complaints-policy/" },
      { label: "Data Protection", href: "/private/data-protection-policy/" },
      { label: "Chaperone Policy", href: "/private/chaperone-policy/" },
      { label: "Duty of Candour", href: "/private/duty-of-candour-policy/" },
      { label: "PSIRF Policy", href: "/private/psirf-policy/" },
    ],
  },
];

export const PRIVATE_SEARCHABLE_PAGES: {
  title: string;
  category: string;
  href: string;
}[] = [
  { title: "Private Patients Home", category: "Private", href: "/private/" },
  {
    title: "Minor Surgery And Treatments",
    category: "Private Services",
    href: "/private/minor-surgery-and-treatments-interface-clinic/",
  },
  {
    title: "Skin Assessment And Mole Checks",
    category: "Private Services",
    href: "/private/skin-assessment-and-mole-checks-interface-clinic/",
  },
  {
    title: "Interface Iron Clinic (Infusions & Blood Tests)",
    category: "Private Services",
    href: "/private/interface-iron-clinic-consultations-infusions-and-care/",
  },
  {
    title: "Private Patient Information",
    category: "Private Patient Info",
    href: "/private/private-patient-information/",
  },
  {
    title: "General Information for Private Patients",
    category: "Private Patient Info",
    href: "/private/general-information-for-patients-interface-clinic/",
  },
  {
    title: "Private Clinic Locations",
    category: "Private",
    href: "/private/clinic-locations-interface-clinic/",
  },
  {
    title: "Make an Enquiry / Contact Us",
    category: "Private",
    href: "/private/contact-us/",
  },
  {
    title: "Our Private Clinical Team",
    category: "Private",
    href: "/private/our-team-interface-clinic/",
  },
  {
    title: "About Interface Clinic (Private)",
    category: "Private",
    href: "/private/about-us/",
  },
  {
    title: "Private Patient Reviews",
    category: "Private Feedback",
    href: "/private/reviews/",
  },
  {
    title: "Private Patient Complaints",
    category: "Private Feedback",
    href: "/private/complaints/",
  },
  {
    title: "Private Policies & Procedures",
    category: "Private Policies",
    href: "/private/policies/",
  },
  { title: "Mole Removal", category: "Treatments", href: "/services/mole-removal/" },
  { title: "Skin Tag Removal", category: "Treatments", href: "/services/skin-tag-removal/" },
  { title: "Cyst Removal", category: "Treatments", href: "/services/cyst-removal/" },
  { title: "Lipoma Removal", category: "Treatments", href: "/services/lipoma-removal/" },
  { title: "Dermatofibroma Removal", category: "Treatments", href: "/services/dermatofibroma-removal/" },
  { title: "Seborrhoeic Keratoses Removal", category: "Treatments", href: "/services/seborrhoeic-keratoses-removal/" },
  { title: "Haemangioma Removal", category: "Treatments", href: "/services/haemangioma-removal/" },
  { title: "Dermatosis Papulosa Nigra", category: "Treatments", href: "/services/dermatosis-papulosa-nigra/" },
  { title: "Sebaceous Hyperplasia", category: "Treatments", href: "/services/sebaceous-hyperplasia/" },
  { title: "Xanthelasma", category: "Treatments", href: "/services/xanthelasma/" },
  { title: "Foreign Body Removal", category: "Treatments", href: "/services/foreign-body-removal/" },
  { title: "NHS Patients Home", category: "NHS", href: "/" },
];
