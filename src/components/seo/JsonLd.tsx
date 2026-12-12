import { SITE_NAME, SITE_URL } from "@/lib/seo";

export function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function GlobalClinicJsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description:
          "Expert dermatology, mole checks, minor surgery, and iron infusions for NHS & private patients in Sutton, Leatherhead & Mitcham.",
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-GB",
      },
      {
        "@type": ["Organization", "MedicalClinic", "LocalBusiness"],
        "@id": `${SITE_URL}/#organization`,
        name: "Interface Specialist Care Ltd (Interface Clinic)",
        alternateName: "Interface Clinic",
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/footer-logo.png`,
          width: 500,
          height: 250,
        },
        image: `${SITE_URL}/images/nhs-hero.jpeg`,
        telephone: "+44-20-8395-7985",
        medicalSpecialty: ["Dermatology", "MinorSurgery"],
        foundingDate: "2010",
        founder: {
          "@type": "Physician",
          name: "Dr. Manu Mehra",
          jobTitle: "Lead Clinician",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "55 Carshalton Road",
          addressLocality: "Sutton",
          addressRegion: "Surrey",
          postalCode: "SM1 4LH",
          addressCountry: "GB",
        },
        areaServed: [
          "Sutton",
          "Merton",
          "Mitcham",
          "Leatherhead",
          "Epsom",
          "Surrey",
          "South West London",
        ],
        department: [
          {
            "@type": "MedicalClinic",
            name: "The Interface Clinic (Sutton)",
            telephone: "+44-20-8395-7985",
            address: {
              "@type": "PostalAddress",
              streetAddress: "55 Carshalton Road",
              addressLocality: "Sutton",
              postalCode: "SM1 4LH",
              addressCountry: "GB",
            },
          },
          {
            "@type": "MedicalClinic",
            name: "Cricket Green Medical Practice (Mitcham)",
            telephone: "+44-20-8395-7985",
            address: {
              "@type": "PostalAddress",
              streetAddress: "75-79 Miles Road",
              addressLocality: "Mitcham",
              postalCode: "CR4 3DA",
              addressCountry: "GB",
            },
          },
          {
            "@type": "MedicalClinic",
            name: "Leatherhead Community Hospital",
            telephone: "+44-1372-735-120",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Poplar Road",
              addressLocality: "Leatherhead",
              postalCode: "KT22 8SD",
              addressCountry: "GB",
            },
          },
        ],
      },
    ],
  };

  return <JsonLdScript data={graph} />;
}

export function buildTreatmentJsonLd({
  slug,
  name,
  description,
  image,
  faqs,
  preview = false,
}: {
  slug: string;
  name: string;
  description: string;
  image: string;
  faqs: { question: string; answers: string[] }[];
  preview?: boolean;
}) {
  const url = `${SITE_URL}/services/${slug}${preview ? "-new" : ""}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}${image}`,
        },
        inLanguage: "en-GB",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}${preview ? "/private-new/" : "/"}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Private Care",
            item: `${SITE_URL}${preview ? "/private-new/" : "/private/"}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Minor Surgery & Treatments",
            item: `${SITE_URL}/private/minor-surgery-and-treatments-interface-clinic${preview ? "-new" : ""}/`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name,
            item: url,
          },
        ],
      },
      {
        "@type": "MedicalProcedure",
        name,
        description,
        url,
        image: `${SITE_URL}${image}`,
        procedureType: "https://schema.org/SurgicalProcedure",
        provider: { "@id": `${SITE_URL}/#organization` },
      },
      ...(faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answers.join(" "),
                },
              })),
            },
          ]
        : []),
    ],
  };
}
