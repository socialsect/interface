import Link from "next/link";
import { Children, cloneElement, isValidElement, type CSSProperties, type ReactElement, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { NhsFooter } from "@/components/nhs/NhsFooter";
import { PrivateHeader } from "@/components/private/PrivateHeader";
import { PrivateFooter } from "@/components/private/PrivateFooter";
import { ArticleHeader } from "@/components/redesign/article/ArticleHeader";
import { ArticleLayout, ArticleSection } from "@/components/redesign/article/ArticleLayout";
import { Container } from "@/components/redesign/ui";
import { NHS_PREVIEW_LINKS } from "@/data/nhs-preview-navigation";
import { PRIVATE_PREVIEW_LINKS } from "@/data/private-preview-navigation";

type ContentProps = { children?: ReactNode; className?: string; href?: string };
type PolicySource = ReactElement<{ title: string; children: ReactNode }>;

function textContent(node: ReactNode): string {
  return Children.toArray(node).map((child): string => {
    if (typeof child === "string" || typeof child === "number") return String(child);
    return isValidElement<ContentProps>(child) ? textContent(child.props.children) : "";
  }).join("").replace(/\s+/g, " ").trim();
}

/** Reuse the authored policy body, including tables and lists, with preview
 * typography. Original page components and their content are left intact. */
function stylePolicyContent(node: ReactNode, links: Readonly<Record<string, string>>): ReactNode {
  return Children.map(node, (child) => {
    if (!isValidElement<ContentProps>(child) || typeof child.type !== "string") return child;
    const oldClass = child.props.className ?? "";
    let className = "";
    switch (child.type) {
      case "div":
        className = oldClass.includes("overflow-x-auto")
          ? "max-w-full overflow-x-auto rounded-xl border border-line focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--article-accent)]"
          : oldClass.includes("grid")
            ? oldClass.includes("40%") ? "grid gap-4 sm:grid-cols-[40%_1fr]" : "grid gap-4 sm:grid-cols-2"
            : oldClass.includes("border") || oldClass.includes("bg-")
              ? "space-y-3 rounded-xl border border-line bg-surface-soft p-5"
              : "space-y-4";
        break;
      case "ul": className = "list-disc space-y-2 pl-6 marker:text-[var(--article-accent)]"; break;
      case "li": className = "[&>ul]:mt-3"; break;
      case "table": className = "w-full min-w-[560px] border-collapse text-left text-[14px] leading-[1.65]"; break;
      case "th": className = "border-b border-line bg-surface-soft p-4 align-top font-bold text-ink"; break;
      case "td": className = "border-b border-line p-4 align-top"; break;
      case "blockquote": className = "border-l-4 border-[var(--article-accent)] bg-surface-soft py-4 pr-5 pl-5 italic"; break;
      case "a": className = "[overflow-wrap:anywhere] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--article-accent)]"; break;
    }
    const props: ContentProps & { tabIndex?: number; role?: string; "aria-label"?: string } = { className };
    if (child.type === "a" && child.props.href) props.href = links[child.props.href] ?? child.props.href;
    if (child.type === "div" && oldClass.includes("overflow-x-auto")) {
      props.tabIndex = 0;
      props.role = "region";
      props["aria-label"] = "Policy table, scroll horizontally to read all columns";
    }
    return cloneElement(child, props, stylePolicyContent(child.props.children, links));
  });
}

export function PolicyPreview({ source, audience, slug, description }: {
  source: PolicySource;
  audience: "nhs" | "private";
  slug: string;
  description?: string;
}) {
  const isPrivate = audience === "private";
  const prefix = isPrivate ? "/private" : "/nhs-patients";
  const links = isPrivate ? PRIVATE_PREVIEW_LINKS : NHS_PREVIEW_LINKS;
  const styles = { "--support-accent": isPrivate ? "var(--private-burgundy)" : "var(--nhs-blue)" } as CSSProperties;
  const sections = Children.toArray(source.props.children).filter(isValidElement<ContentProps>);
  const toc = sections.map((section, index) => {
    const heading = Children.toArray(section.props.children).find((child) => isValidElement(child) && child.type === "h2");
    return { id: `policy-section-${index + 1}`, label: heading ? textContent(heading) : "Additional policy information" };
  });

  return (
    <div style={styles} className="flex min-h-screen flex-col bg-white text-ink">
      <a href="#policy-content" className="sr-only z-[150] bg-white px-5 py-3 font-semibold focus:not-sr-only focus:absolute focus:left-5 focus:top-5">Skip to content</a>
      {isPrivate
        ? <PrivateHeader activeTab="None" showSubBar subBarVariant="policies" linkOverrides={links} />
        : <NhsHeader activeTab="None" showSubBar subBarVariant="policies" linkOverrides={links} />}
      <main id="policy-content" className="flex-1">
        <ArticleHeader title={source.props.title} description={description} label={isPrivate ? "Private patients · Policies" : "NHS patients · Policies"} currentPath={`${prefix}/${slug}-new/`} crumbs={[{ label: "Home", href: isPrivate ? "/private-new/" : "/home-new/" }, { label: "Policies", href: `${prefix}/policies-new/` }, { label: source.props.title }]} />
        <Container className="border-b border-line py-4">
          <Link href={`${prefix}/policies-new/`} className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-[var(--support-accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--support-accent)]"><ArrowLeft aria-hidden="true" className="size-4" />All patient policies</Link>
        </Container>
        <ArticleLayout toc={toc} accent={audience}>
          {sections.map((section, index) => <ArticleSection key={toc[index].id} id={toc[index].id}>{stylePolicyContent(section.props.children, links)}</ArticleSection>)}
        </ArticleLayout>
        <section className="border-t border-line bg-surface-soft py-10 sm:py-14">
          <Container className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div><h2 className="text-[24px] font-bold leading-tight">Questions about this policy?</h2><p className="mt-3 text-[16px] leading-[1.7] text-ink-muted">Contact the clinic if you need further information.</p></div>
            <Link href={`${prefix}/contact-us-new/`} className="inline-flex min-h-12 w-fit items-center gap-3 rounded-full bg-[var(--support-accent)] px-6 py-3 text-[15px] font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--support-accent)]">Contact us<ArrowRight aria-hidden="true" className="size-4" /></Link>
          </Container>
        </section>
      </main>
      {isPrivate ? <PrivateFooter linkOverrides={links} /> : <NhsFooter linkOverrides={links} />}
    </div>
  );
}
