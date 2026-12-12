import { NHS_PREVIEW_LINKS } from "@/data/nhs-preview-navigation";
import { PRIVATE_PREVIEW_LINKS } from "@/data/private-preview-navigation";

/** Every original page that has a redesigned "-new" twin, old path -> new path. */
export const OLD_TO_NEW: Readonly<Record<string, string>> = {
  ...NHS_PREVIEW_LINKS,
  ...PRIVATE_PREVIEW_LINKS,
  "/nhs-patients/": "/nhs-patients-new/",
  "/services/": "/services-new/",
  "/private/general-patient-information/": "/private/general-patient-information-new/",
};

export const NEW_TO_OLD: Readonly<Record<string, string>> = Object.fromEntries(
  Object.entries(OLD_TO_NEW).map(([oldPath, newPath]) => [newPath, oldPath]),
);

export const NEW_HOME = "/home-new/";
export const OLD_HOME = "/";

/** Paths are compared with one trailing slash, as the site's links use. */
export const withSlash = (path: string) => (path.endsWith("/") ? path : `${path}/`);
