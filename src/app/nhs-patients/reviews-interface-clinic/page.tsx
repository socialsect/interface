import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { NhsPageTitleBanner } from "@/components/nhs/NhsPageTitleBanner";
import { GoogleReviewsWidget } from "@/components/nhs/GoogleReviewsWidget";
import { NhsFooter } from "@/components/nhs/NhsFooter";

export const metadata = buildPageMetadata({
  path: "/nhs-patients/reviews-interface-clinic/",
  title: 'NHS Patient Reviews | Interface Clinic',
  description: 'Read reviews from NHS patients about their experience at Interface Clinic, focusing on care, communication, and safety.',
});

const GOOGLE_REVIEW_LINK =
  "https://www.google.com/maps/place/Interface+Specialist+Care+Ltd/@51.3627885,-0.1849086,17z/data=!3m1!4b1!4m6!3m5!1s0x487607e18892f795:0x5101ffaf0949d6a4!8m2!3d51.3627885!4d-0.1849086!16s%2Fg%2F11g6vfx7yf";

export default function NhsReviewsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <NhsHeader activeTab="Feedback" showSubBar subBarVariant="feedback" />

      <main className="flex-1">
        <NhsPageTitleBanner title="NHS Patient Reviews of Interface Clinic" />

        <section className="w-full bg-white py-6 lg:py-8">
          <div className="w-[92%] max-w-[920px] mx-auto text-center space-y-4">
            <h2 className="text-[28px] lg:text-[32px] font-semibold leading-[1.2] text-black">
              Reviews
            </h2>

            <p className="text-[17px] lg:text-[18px] leading-[1.6] text-black">
              Here are some of our Google reviews, leave your own{" "}
              <a
                href="https://g.page/r/CaTWSQmv_wFREAE/review"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#005EB8] font-semibold underline hover:text-[#004B93]"
              >
                here
              </a>
              …
            </p>

            <p className="text-[17px] lg:text-[18px] leading-[1.6] text-black">
              If you would like to make a formal complaint, please read the
              instructions in our{" "}
              <Link
                href="/nhs-patients/complaints-policy/"
                className="text-[#005EB8] font-semibold underline hover:text-[#004B93]"
              >
                complaints policy
              </Link>
              .
            </p>

            <div className="pt-3">
              <a
                href={GOOGLE_REVIEW_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#69727D] hover:bg-[#555E68] text-white text-[16px] font-semibold leading-none px-[26px] py-[13px] rounded-[5px] shadow-[0_0_10px_0_rgba(0,0,0,0.3)] transition-colors"
              >
                Leave a Review
              </a>
            </div>
          </div>
        </section>

        <GoogleReviewsWidget />
      </main>

      <NhsFooter />
    </div>
  );
}
