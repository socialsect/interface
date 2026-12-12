import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/our-team",
        destination: "/nhs-patients/our-team/",
        permanent: true,
      },
      {
        source: "/nhs-patients/policies/complaints-policy",
        destination: "/nhs-patients/complaints-policy/",
        permanent: true,
      },
      {
        source: "/nhs-patients/suggestions",
        destination: "/nhs-patients/reviews-interface-clinic/",
        permanent: true,
      },
      {
        source: "/private/suggestions",
        destination: "/private/reviews/",
        permanent: true,
      },
      {
        source: "/private/general-patient-information",
        destination: "/private/general-information-for-patients-interface-clinic/",
        permanent: true,
      },
      {
        source: "/service-private-new",
        destination: "/private/minor-surgery-and-treatments-interface-clinic/",
        permanent: true,
      },
      {
        source: "/new-about",
        destination: "/nhs-patients/about-us/",
        permanent: true,
      },
      {
        source: "/new-about-two",
        destination: "/nhs-patients/about-us/",
        permanent: true,
      },
      {
        source: "/new-about-three",
        destination: "/nhs-patients/about-us/",
        permanent: true,
      },
      {
        source: "/private/interface-clinic-quick-links",
        destination: "/private/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
