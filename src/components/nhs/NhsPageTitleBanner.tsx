interface NhsPageTitleBannerProps {
  title: string;
}

export function NhsPageTitleBanner({ title }: NhsPageTitleBannerProps) {
  return (
    <section className="w-full bg-white pt-8 pb-5 lg:pt-10 lg:pb-6">
      <div className="w-[92%] max-w-[1360px] mx-auto text-center">
        <h1 className="text-[28px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.2] text-black">
          {title}
        </h1>
      </div>
    </section>
  );
}
