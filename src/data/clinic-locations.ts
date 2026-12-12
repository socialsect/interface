import type { Clinic } from "@/components/redesign/locations/ClinicLocationList";

/** Clinic venues, word for word from the live clinic location pages. */
export const SUTTON_CLINIC: Clinic = {
  id: "interface-clinic",
  name: "The Interface Clinic",
  town: "Sutton",
  addressLines: ["55 Carshalton Road", "Sutton", "SM1 4LH"],
  travel: [
    {
      label: "Bus Routes",
      text: "407, S3, 627 and 151 are the closest. There are others that come into Sutton and would be typically more than a 10 mins walk",
    },
    { label: "Train", text: "Sutton Station (British Rail) – 10 minute walk." },
    {
      label: "Car",
      text: "There is ample ‘Pay & Display’ parking, on Lind Road, and ‘Blue Badge’ parking at the side of our clinic, on Lind Road.",
    },
  ],
  mapsUrl:
    "https://www.google.com/maps/place/Interface+Specialist+Care+Ltd/@51.3627885,-0.1849086,17z/data=!3m1!4b1!4m6!3m5!1s0x487607e18892f795:0x5101ffaf0949d6a4!8m2!3d51.3627885!4d-0.1849086!16s%2Fg%2F11g6vfx7yf",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=55%20Carshalton%20Rd%2C%20Sutton%20SM1%204LH%2C%20United%20Kingdom&t=m&z=18&output=embed&iwloc=near",
};

export const MITCHAM_CLINIC: Clinic = {
  id: "cricket-green",
  name: "Cricket Green Medical Practice",
  town: "Mitcham",
  addressLines: ["75-79 Miles Road", "Mitcham", "CR4 3DA"],
  travel: [
    { label: "Bus Routes", text: "200, 118, 127" },
    { label: "Train", text: "Phipps Bridge and Belgrave Walk" },
    { label: "Car", text: "Roadside spaces, unmetered." },
  ],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=75-79+Miles+Road+Mitcham+CR4+3DA",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=75-79%20Miles%20Rd%2C%20Mitcham%20CR4%203DA%2C%20United%20Kingdom&t=m&z=18&output=embed&iwloc=near",
};
