import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import { GlobalClinicJsonLd } from "@/components/seo/JsonLd";
import { SiteVersionSwitch } from "@/components/redesign/SiteVersionSwitch";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Interface Clinic Minor Surgery Centres in Surrey and London",
  description:
    "Expert dermatology, mole checks, and minor surgery for NHS & private patients in Sutton, Leatherhead & Mitcham. Trusted care with experienced clinicians. | Interface Clinic",
  applicationName: SITE_NAME,
  icons: {
    icon: [
      { url: "/images/favicon-150.png", sizes: "32x32", type: "image/png" },
      { url: "/images/favicon-300.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/images/favicon-300.png", sizes: "180x180", type: "image/png" },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${montserrat.variable} ${poppins.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-white text-black font-sans overflow-x-hidden"
      >
        <GlobalClinicJsonLd />
        {children}
        <SiteVersionSwitch />
      </body>
    </html>
  );
}
