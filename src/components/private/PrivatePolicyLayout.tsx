import { PrivateHeader } from "@/components/private/PrivateHeader";
import { NhsPageTitleBanner } from "@/components/nhs/NhsPageTitleBanner";
import { PrivateFooter } from "@/components/private/PrivateFooter";

interface PrivatePolicyLayoutProps {
  title: string;
  children: React.ReactNode;
}

export function PrivatePolicyLayout({
  title,
  children,
}: PrivatePolicyLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <PrivateHeader activeTab="None" showSubBar subBarVariant="policies" />
      <main className="flex-1">
        <NhsPageTitleBanner title={title} />
        <article className="w-[92%] max-w-[1360px] mx-auto pb-16 pt-2">
          <div className="max-w-[1060px] mx-auto space-y-6 text-[16px] sm:text-[17px] leading-[1.65] text-black">
            {children}
          </div>
        </article>
      </main>
      <PrivateFooter />
    </div>
  );
}
