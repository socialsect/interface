import { buildPageMetadata } from "@/lib/seo";
import { MapPin, Phone } from "lucide-react";
import { PrivateHeader } from "@/components/private/PrivateHeader";
import { NhsPageTitleBanner } from "@/components/nhs/NhsPageTitleBanner";
import { PrivateFooter } from "@/components/private/PrivateFooter";

export const metadata = buildPageMetadata({
  path: "/private/clinic-locations-interface-clinic/",
  title: 'Clinic Locations | Interface Clinic Private Care',
  description: 'Find Interface Clinic private clinic locations, directions, and access information before your appointment.',
});

export default function PrivateClinicLocationsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <PrivateHeader
        activeTab="Patient Info"
        showSubBar
        subBarVariant="patient-info"
      />

      <main className="flex-1">
        <NhsPageTitleBanner title="Interface Clinic Private Locations" />

        <section className="w-full bg-white pb-16 pt-4">
          <div className="w-[92%] max-w-[1360px] mx-auto">
            {/* Single Active Tab Header matching Private Locations */}
            <div className="max-w-[540px] mx-auto mb-6">
              <div className="p-6 rounded-[8px] text-center bg-white border-2 border-[#771D39] shadow-[0_4px_16px_rgba(0,0,0,0.12)]">
                <span className="block text-[22px] font-bold leading-[1.3] text-black">
                  The Interface Clinic
                </span>
                <span className="block text-[15px] text-black/80 mt-2 leading-[1.45]">
                  <span className="block">55 Carshalton Road</span>
                  <span className="block">Sutton</span>
                  <span className="block">SM1 4LH</span>
                </span>
              </div>
            </div>

            {/* Details + Map Card */}
            <div className="bg-white rounded-[12px] shadow-[0_2px_18px_rgba(0,0,0,0.14)] border border-black/5 p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-[52%_44%] gap-8 lg:gap-[4%] items-start">
                <div>
                  <h2 className="text-[17px] sm:text-[19px] font-bold leading-[1.35] text-[#771D39] uppercase tracking-wide mb-4">
                    THIS CLINIC IS BY APPOINTMENT ONLY, IT IS NOT A WALK IN
                    CENTRE.
                  </h2>

                  <h3 className="text-[26px] sm:text-[30px] font-bold leading-[1.2] text-black mb-5">
                    The Interface Clinic
                  </h3>

                  <div className="space-y-3 text-[16px] sm:text-[17px] leading-[1.6] text-black">
                    <p>
                      <strong className="font-semibold underline">
                        Bus Routes:
                      </strong>{" "}
                      <strong>407, S3, 627</strong> and <strong>151</strong> are
                      the closest. There are others that come into Sutton and
                      would be typically more than a 10 mins walk.
                    </p>
                    <p>
                      <strong className="font-semibold underline">Train:</strong>{" "}
                      Sutton Station (British Rail) – 10 minute walk.
                    </p>
                    <p>
                      <strong className="font-semibold underline">Car:</strong>{" "}
                      There is ample &lsquo;Pay &amp; Display&rsquo; parking, on
                      Lind Road, and &lsquo;Blue Badge&rsquo; parking at the
                      side of our clinic, on Lind Road.
                    </p>
                  </div>

                  <ul className="mt-8 space-y-4 border-t border-black/10 pt-6">
                    <li>
                      <a
                        href="tel:02083957985"
                        className="inline-flex items-center gap-3 text-[16px] sm:text-[17px] font-semibold text-black hover:text-[#771D39] transition-colors"
                      >
                        <Phone
                          className="w-5 h-5 text-[#771D39] shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          <strong>Phone</strong>{" "}
                          <span className="underline">020 8395 7985</span>
                        </span>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.google.com/maps/place/Interface+Specialist+Care+Ltd/@51.3627885,-0.1849086,17z/data=!3m1!4b1!4m6!3m5!1s0x487607e18892f795:0x5101ffaf0949d6a4!8m2!3d51.3627885!4d-0.1849086!16s%2Fg%2F11g6vfx7yf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-start gap-3 text-[16px] sm:text-[17px] font-semibold text-black hover:text-[#771D39] transition-colors"
                      >
                        <MapPin
                          className="w-5 h-5 text-[#771D39] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span className="underline">
                          Location 55 Carshalton Road, Sutton. SM1 4LH
                        </span>
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col gap-5">
                  <div className="flex justify-start lg:justify-end">
                    <a
                      href="https://www.cqc.org.uk/location/1-12611257514/inspection-summary"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block rounded-[5px] shadow-[0_0_10px_0_rgba(0,0,0,0.3)] overflow-hidden bg-white"
                    >
                      <img
                        src="/images/good-rating-cqc.svg"
                        alt="CQC Inspected and Rated Good"
                        width={105}
                        height={73}
                        className="w-[105px] h-auto block"
                      />
                    </a>
                  </div>

                  <div className="w-full rounded-[8px] overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.12)] bg-[#EEEEEE]">
                    <iframe
                      title="55 Carshalton Rd, Sutton SM1 4LH, United Kingdom"
                      src="https://maps.google.com/maps?q=55%20Carshalton%20Rd%2C%20Sutton%20SM1%204LH%2C%20United%20Kingdom&t=m&z=18&output=embed&iwloc=near"
                      className="w-full h-[360px] sm:h-[420px] border-0 block"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PrivateFooter />
    </div>
  );
}
