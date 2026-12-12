import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PrivateHeader } from "@/components/private/PrivateHeader";
import { PrivateFooter } from "@/components/private/PrivateFooter";

export const metadata = buildPageMetadata({
  path: "/private/complaints/",
  title: 'Private Patient Complaints | Interface Clinic',
  description: 'Information on how private patients can raise concerns or complaints at Interface Clinic.',
});

export default function PrivateComplaintsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <PrivateHeader activeTab="Feedback" showSubBar subBarVariant="feedback" />

      <main className="flex-1 flex items-center">
        <section className="w-full bg-white py-14 lg:py-20">
          <div className="w-[92%] max-w-[860px] mx-auto text-center space-y-5">
            <h1 className="text-[28px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.25] text-black">
              How to Make a Complaint as a Private Patient
            </h1>

            <h2 className="text-[26px] lg:text-[32px] font-semibold leading-[1.2] text-black pt-2">
              Complaints
            </h2>

            <p className="text-[17px] lg:text-[18px] leading-[1.6] text-black">
              If you have a concern or complaint about your private care at
              Interface Clinic, please contact our Practice Manager, Mrs Deepti
              Mehra, on{" "}
              <a
                href="tel:02083957985"
                className="text-[#771D39] font-semibold underline hover:text-[#550921]"
              >
                020 8395 7985
              </a>{" "}
              in the first instance so we can investigate and respond promptly.
            </p>

            <p className="text-[17px] lg:text-[18px] leading-[1.6] text-black">
              Our full complaints policy and procedure is available below:
            </p>

            <div className="pt-3">
              <Link
                href="/private/complaints-policy/"
                className="inline-block bg-[#771D39] hover:bg-[#550921] text-white text-[16px] font-semibold leading-none px-[28px] py-[14px] rounded-[5px] shadow-[0_0_10px_0_rgba(119,29,57,0.4)] transition-colors"
              >
                Complaints Policy
              </Link>
            </div>
          </div>
        </section>
      </main>

      <PrivateFooter />
    </div>
  );
}
