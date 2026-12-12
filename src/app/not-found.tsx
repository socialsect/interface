import Link from "next/link";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { NhsFooter } from "@/components/nhs/NhsFooter";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <NhsHeader activeTab="None" showSubBar subBarVariant="patient-info" />

      <main className="flex-1 flex items-center justify-center py-16 px-4">
        <div className="max-w-[680px] mx-auto text-center space-y-5">
          <p className="text-[72px] sm:text-[96px] font-bold leading-none text-[#005EB8]">
            404
          </p>
          <h1 className="text-[28px] sm:text-[34px] font-bold text-black">
            OOPS! Page not found
          </h1>
          <p className="text-[17px] leading-[1.6] text-black/80">
            The page you are looking for may have been moved or does not exist.
            Please choose one of our main sections below or call us on{" "}
            <a
              href="tel:02083957985"
              className="text-[#005EB8] font-semibold underline"
            >
              020 8395 7985
            </a>
            .
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/"
              className="inline-block bg-[#005EB8] hover:bg-[#004B93] text-white text-[16px] font-semibold px-6 py-3 rounded-[5px] shadow-[0_0_10px_0_rgba(0,0,0,0.25)] transition-colors"
            >
              NHS Homepage
            </Link>
            <Link
              href="/private/"
              className="inline-block bg-[#771D39] hover:bg-[#550921] text-white text-[16px] font-semibold px-6 py-3 rounded-[5px] shadow-[0_0_10px_0_rgba(0,0,0,0.25)] transition-colors"
            >
              Private Care Homepage
            </Link>
          </div>
        </div>
      </main>

      <NhsFooter />
    </div>
  );
}
