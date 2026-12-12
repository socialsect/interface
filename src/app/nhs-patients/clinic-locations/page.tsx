import { buildPageMetadata } from "@/lib/seo";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { NhsPageTitleBanner } from "@/components/nhs/NhsPageTitleBanner";
import {
  DetailedLocationMapTabs,
  type DetailedLocationTab,
} from "@/components/nhs/LocationMapTabs";
import { NhsFooter } from "@/components/nhs/NhsFooter";

export const metadata = buildPageMetadata({
  path: "/nhs-patients/clinic-locations/",
  title: 'Clinic Locations | Interface Clinic NHS Services',
  description: 'View Interface Clinic NHS clinic locations, including directions and accessibility information for referred NHS patients.',
});

const NHS_LOCATIONS: DetailedLocationTab[] = [
  {
    id: "interface-clinic",
    tabTitle: "The Interface Clinic",
    tabAddressLines: ["55 Carshalton Road", "Sutton", "SM1 4LH"],
    notice: "THIS CLINIC IS BY APPOINTMENT ONLY, IT IS NOT A WALK IN CENTRE.",
    clinicName: "The Interface Clinic",
    busRoutes:
      "407, S3, 627 and 151 are the closest. There are others that come into Sutton and would be typically more than a 10 mins walk",
    train: "Sutton Station (British Rail) – 10 minute walk.",
    car: "There is ample ‘Pay & Display’ parking, on Lind Road, and ‘Blue Badge’ parking at the side of our clinic, on Lind Road.",
    phone: "020 8395 7985",
    phoneHref: "tel:02083957985",
    locationLabel: "55 Carshalton Road, Sutton. SM1 4LH",
    locationMapsUrl:
      "https://www.google.com/maps/place/Interface+Specialist+Care+Ltd/@51.3627885,-0.1849086,17z/data=!3m1!4b1!4m6!3m5!1s0x487607e18892f795:0x5101ffaf0949d6a4!8m2!3d51.3627885!4d-0.1849086!16s%2Fg%2F11g6vfx7yf",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=55%20Carshalton%20Rd%2C%20Sutton%20SM1%204LH%2C%20United%20Kingdom&t=m&z=18&output=embed&iwloc=near",
  },
  {
    id: "cricket-green",
    tabTitle: "Cricket Green Medical Practice",
    tabAddressLines: ["75-79 Miles Road", "Mitcham", "CR4 3DA"],
    notice: "THIS CLINIC IS BY APPOINTMENT ONLY, IT IS NOT A WALK IN CENTRE.",
    clinicName: "Cricket Green Medical Practice",
    busRoutes: "200, 118, 127",
    train: "Phipps Bridge and Belgrave Walk",
    car: "Roadside spaces, unmetered.",
    phone: "020 8395 7985",
    phoneHref: "tel:02083957985",
    locationLabel: "75-79 Miles Road, Mitcham. CR4 3DA",
    locationMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=75-79+Miles+Road+Mitcham+CR4+3DA",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=75-79%20Miles%20Rd%2C%20Mitcham%20CR4%203DA%2C%20United%20Kingdom&t=m&z=18&output=embed&iwloc=near",
  },
];

export default function ClinicLocationsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <NhsHeader
        activeTab="Patient Info"
        showSubBar
        subBarVariant="patient-info"
      />

      <main className="flex-1">
        <NhsPageTitleBanner title="Interface Clinic NHS Locations" />
        <DetailedLocationMapTabs tabs={NHS_LOCATIONS} />
      </main>

      <NhsFooter />
    </div>
  );
}
