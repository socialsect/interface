import { buildPageMetadata } from "@/lib/seo";
import { MapPin, Phone } from "lucide-react";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { NhsFooter } from "@/components/nhs/NhsFooter";

export const metadata = buildPageMetadata({
  path: "/nhs-patients/contact-us/",
  title: 'Contact Interface Clinic | NHS Patient Enquiries',
  description: 'Get in touch with Interface Clinic for NHS referrals, appointments, clinic locations, and patient support. Clear contact details for NHS patients.',
});

export default function ContactUsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <NhsHeader activeTab="About us" showSubBar subBarVariant="about-us" />

      <main className="flex-1">
        <section className="w-full bg-white py-12 lg:py-16">
          <div className="w-[92%] max-w-[920px] mx-auto space-y-10">
            <h1 className="text-[28px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.25] text-black text-center">
              Interface Clinic Contact Information for NHS patients.
            </h1>

            {/* Primary Phone & Address Icon List */}
            <ul className="space-y-4 text-[18px] lg:text-[20px] font-medium text-black">
              <li>
                <a
                  href="tel:02083957985"
                  className="inline-flex items-center gap-3 text-black hover:text-[#005EB8] transition-colors"
                >
                  <Phone
                    className="w-6 h-6 text-[#005EB8] shrink-0"
                    aria-hidden="true"
                  />
                  <span>020 8395 7985</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  className="w-6 h-6 text-[#005EB8] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span>55 Carshalton Road, Sutton. SM1 4LH</span>
              </li>
            </ul>

            {/* Appointment Queries */}
            <div className="space-y-3 pt-2">
              <h2 className="text-[24px] lg:text-[28px] font-semibold leading-[1.25] text-black">
                Appointment Queries
              </h2>
              <p className="text-[17px] lg:text-[18px] leading-[1.6] text-black">
                The appointment is booked by the administrative staff of the
                Department of Dermatology at Epsom and St Helier Hospitals and
                all appointment queries are dealt by them.
              </p>
            </div>

            {/* 2-Column Hospital Contacts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
              <div className="space-y-3">
                <h2 className="text-[22px] lg:text-[24px] font-semibold leading-[1.25] text-black">
                  St Helier Referred Patients
                </h2>
                <a
                  href="tel:02082963110"
                  className="inline-flex items-center gap-2.5 text-[18px] font-semibold text-[#005EB8] hover:text-[#004B93] transition-colors"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>0208 296 3110</span>
                </a>
              </div>

              <div className="space-y-3">
                <h2 className="text-[22px] lg:text-[24px] font-semibold leading-[1.25] text-black">
                  Epsom Referred Patients
                </h2>
                <a
                  href="tel:01372735120"
                  className="inline-flex items-center gap-2.5 text-[18px] font-semibold text-[#005EB8] hover:text-[#004B93] transition-colors"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>01372 735 120</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <NhsFooter />
    </div>
  );
}
