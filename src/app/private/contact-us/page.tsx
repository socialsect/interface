import { buildPageMetadata } from "@/lib/seo";
import { Phone } from "lucide-react";
import { PrivateHeader } from "@/components/private/PrivateHeader";
import { NhsPageTitleBanner } from "@/components/nhs/NhsPageTitleBanner";
import { PrivateContactForm } from "@/components/private/PrivateContactForm";
import { PrivateFooter } from "@/components/private/PrivateFooter";

export const metadata = buildPageMetadata({
  path: "/private/contact-us/",
  title: 'Contact Interface Clinic | Private Appointments',
  description: 'Contact Interface Clinic to enquire about private consultations, procedures, clinic locations, or patient information.',
});

export default function PrivateContactUsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <PrivateHeader
        activeTab="Patient Info"
        showSubBar
        subBarVariant="patient-info"
      />

      <main className="flex-1">
        <NhsPageTitleBanner title="Contact Interface Clinic for Private Appointments" />

        <section className="w-full bg-white py-6 lg:py-10 pb-16">
          <div className="w-[92%] max-w-[980px] mx-auto space-y-8">
            {/* NHS Query Notice */}
            <div className="bg-[#F8F4F5] border-l-4 border-[#771D39] rounded-r-[8px] p-5 sm:p-6">
              <h2 className="text-[18px] sm:text-[20px] font-semibold leading-[1.5] text-black">
                To avoid delays, please do not use this form for NHS queries.
                Please call{" "}
                <a
                  href="tel:02083957985"
                  className="text-[#771D39] font-bold underline hover:text-[#550921]"
                >
                  020 8395 7985
                </a>
                . We will answer your call or reply to your voicemail promptly.
              </h2>
            </div>

            <div className="space-y-3">
              <h2 className="text-[28px] lg:text-[34px] font-bold leading-[1.2] text-black">
                Contact Us...
              </h2>
              <p className="text-[17px] leading-[1.6] text-black">
                Send us a message on the form below, and we will call you back
                as soon as possible. Alternatively, you can call us directly on
                the number below.
              </p>
              <p className="pt-1">
                <a
                  href="tel:02083957985"
                  className="inline-flex items-center gap-2.5 text-[18px] font-bold text-[#771D39] hover:text-[#550921] transition-colors"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>020 8395 7985</span>
                </a>
              </p>
            </div>

            <div className="bg-white rounded-[12px] shadow-[0_2px_16px_rgba(0,0,0,0.1)] border border-black/5 p-6 sm:p-8">
              <PrivateContactForm />
            </div>
          </div>
        </section>
      </main>

      <PrivateFooter />
    </div>
  );
}
