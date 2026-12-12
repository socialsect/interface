import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { TREATMENTS_DATA } from "@/data/treatments";

const CORE_ROUTES: {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}[] = [
  // Homepages
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/private/", priority: 1.0, changeFrequency: "weekly" },

  // Private Core Services
  {
    path: "/private/minor-surgery-and-treatments-interface-clinic/",
    priority: 0.9,
    changeFrequency: "weekly",
  },
  {
    path: "/private/skin-assessment-and-mole-checks-interface-clinic/",
    priority: 0.9,
    changeFrequency: "weekly",
  },
  {
    path: "/private/interface-iron-clinic-consultations-infusions-and-care/",
    priority: 0.9,
    changeFrequency: "weekly",
  },

  // NHS Core Pages (excludes /nhs-patients/complaints/ which is noindex on live)
  {
    path: "/nhs-patients/epsom-st-helier-patients/",
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    path: "/nhs-patients/sutton-and-merton-gp-referred-patients/",
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    path: "/nhs-patients/general-patient-information/",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/nhs-patients/clinic-locations/",
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    path: "/nhs-patients/about-us/",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/nhs-patients/our-team/",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/nhs-patients/contact-us/",
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    path: "/nhs-patients/reviews-interface-clinic/",
    priority: 0.75,
    changeFrequency: "weekly",
  },
  {
    path: "/nhs-patients/policies/",
    priority: 0.6,
    changeFrequency: "yearly",
  },

  // Private Core Info Pages
  {
    path: "/private/private-patient-information/",
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    path: "/private/general-information-for-patients-interface-clinic/",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/private/clinic-locations-interface-clinic/",
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    path: "/private/contact-us/",
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    path: "/private/our-team-interface-clinic/",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/private/about-us/",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/private/reviews/",
    priority: 0.75,
    changeFrequency: "weekly",
  },
  {
    path: "/private/complaints/",
    priority: 0.5,
    changeFrequency: "yearly",
  },
  {
    path: "/private/policies/",
    priority: 0.6,
    changeFrequency: "yearly",
  },

  // NHS Policy Pages
  {
    path: "/nhs-patients/equality-diversity-policy/",
    priority: 0.5,
    changeFrequency: "yearly",
  },
  {
    path: "/nhs-patients/complaints-policy/",
    priority: 0.5,
    changeFrequency: "yearly",
  },
  {
    path: "/nhs-patients/data-protection-policy/",
    priority: 0.5,
    changeFrequency: "yearly",
  },
  {
    path: "/nhs-patients/chaperone-policy/",
    priority: 0.5,
    changeFrequency: "yearly",
  },
  {
    path: "/nhs-patients/duty-of-candour-policy/",
    priority: 0.5,
    changeFrequency: "yearly",
  },
  {
    path: "/nhs-patients/psirf-policy/",
    priority: 0.5,
    changeFrequency: "yearly",
  },

  // Private Policy Pages
  {
    path: "/private/equality-diversity-policy/",
    priority: 0.5,
    changeFrequency: "yearly",
  },
  {
    path: "/private/complaints-policy/",
    priority: 0.5,
    changeFrequency: "yearly",
  },
  {
    path: "/private/data-protection-policy/",
    priority: 0.5,
    changeFrequency: "yearly",
  },
  {
    path: "/private/chaperone-policy/",
    priority: 0.5,
    changeFrequency: "yearly",
  },
  {
    path: "/private/duty-of-candour-policy/",
    priority: 0.5,
    changeFrequency: "yearly",
  },
  {
    path: "/private/psirf-policy/",
    priority: 0.5,
    changeFrequency: "yearly",
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = CORE_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const treatmentEntries: MetadataRoute.Sitemap = TREATMENTS_DATA.map((t) => ({
    url: `${SITE_URL}/services/${t.slug}/`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [...staticEntries, ...treatmentEntries];
}
