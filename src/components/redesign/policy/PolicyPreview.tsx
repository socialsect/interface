import { Children, cloneElement, isValidElement, type CSSProperties, type ReactElement, type ReactNode } from "react";
import { NhsHeader } from "@/components/nhs/NhsHeader";
import { NhsFooter } from "@/components/nhs/NhsFooter";
import { PrivateHeader } from "@/components/private/PrivateHeader";
import { PrivateFooter } from "@/components/private/PrivateFooter";
import { ArticleHeader } from "@/components/redesign/article/ArticleHeader";
import { ArticleLayout, ArticleSection } from "@/components/redesign/article/ArticleLayout";
import { NHS_PREVIEW_LINKS } from "@/data/nhs-preview-navigation";
import { PRIVATE_PREVIEW_LINKS } from "@/data/private-preview-navigation";
import { POLICY_LIVE_TEXT } from "@/data/policy-live-text";
import { PRIVATE_STYLES } from "@/components/redesign/private/PrivatePreviewFrame";

type ContentProps = { children?: ReactNode; className?: string; href?: string };
type PolicySource = ReactElement<{ title: string; children: ReactNode }>;

/** Corrections that bring a preview back in line with the live page, where
 * the cloned original differs from it. Originals are never edited. */
export interface PolicyPatches {
  /** Substring replacements applied to every text node. */
  replace?: ReadonlyArray<readonly [string, string]>;
  /** Whole text nodes (trimmed) replaced exactly, e.g. table headers. */
  exact?: ReadonlyArray<readonly [string, string]>;
  /** Sections dropped when their heading starts with one of these. */
  removeSections?: readonly string[];
  /** Single elements (headings, paragraphs) dropped when their whole text is one of these. */
  removeElements?: readonly string[];
}

function patchText(text: string, patches?: PolicyPatches): string {
  if (!patches) return text;
  const exact = patches.exact?.find(([from]) => text.trim() === from);
  if (exact) return exact[1];
  return (patches.replace ?? []).reduce((out, [from, to]) => out.split(from).join(to), text);
}

function textContent(node: ReactNode): string {
  return Children.toArray(node).map((child): string => {
    if (typeof child === "string" || typeof child === "number") return String(child);
    return isValidElement<ContentProps>(child) ? textContent(child.props.children) : "";
  }).join("").replace(/\s+/g, " ").trim();
}

/** Reuse the authored policy body, including tables and lists, with preview
 * typography. Original page components and their content are left intact. */
function stylePolicyContent(node: ReactNode, links: Readonly<Record<string, string>>, patches?: PolicyPatches): ReactNode {
  return Children.map(node, (child) => {
    if (typeof child === "string") return patchText(child, patches);
    if (!isValidElement<ContentProps>(child) || typeof child.type !== "string") return child;
    if (patches?.removeElements?.includes(textContent(child))) return null;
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
    return cloneElement(child, props, stylePolicyContent(child.props.children, links, patches));
  });
}

export function PolicyPreview({ source, audience, slug }: {
  source: PolicySource;
  audience: "nhs" | "private";
  slug: string;
}) {
  const patches = POLICY_LIVE_TEXT[`${audience}/${slug}`];
  const isPrivate = audience === "private";
  const prefix = isPrivate ? "/private" : "/nhs-patients";
  const links = isPrivate ? PRIVATE_PREVIEW_LINKS : NHS_PREVIEW_LINKS;
  const styles = (isPrivate ? PRIVATE_STYLES : { "--support-accent": "var(--nhs-blue)" }) as CSSProperties;
  const headingOf = (section: ReactElement<ContentProps>) => {
    const heading = Children.toArray(section.props.children).find((child) => isValidElement(child) && child.type === "h2");
    if (!heading || patches?.removeElements?.includes(textContent(heading))) return "";
    return patchText(textContent(heading), patches);
  };
  const sections = Children.toArray(source.props.children)
    .filter(isValidElement<ContentProps>)
    .filter((section) => !patches?.removeSections?.some((start) => headingOf(section).startsWith(start)));
  const ids = sections.map((_, index) => `policy-section-${index + 1}`);
  // Sections without their own heading stay on the page but out of the list.
  const toc = sections
    .map((section, index) => ({ id: ids[index], label: headingOf(section) }))
    .filter((item) => item.label);

  return (
    <div style={styles} className="flex min-h-screen flex-col bg-white text-ink">
      <a href="#policy-content" className="sr-only z-[150] bg-white px-5 py-3 font-semibold focus:not-sr-only focus:absolute focus:left-5 focus:top-5">Skip to content</a>
      {isPrivate
        ? <PrivateHeader subBarStyle="refined" activeTab="None" showSubBar subBarVariant="policies" linkOverrides={links} />
        : <NhsHeader subBarStyle="refined" activeTab="None" showSubBar subBarVariant="policies" linkOverrides={links} />}
      <main id="policy-content" className="flex-1">
        <ArticleHeader title={patchText(source.props.title, patches)} currentPath={`${prefix}/${slug}-new/`} crumbs={[{ label: "Home", href: isPrivate ? "/private-new/" : "/home-new/" }, { label: "Policies", href: `${prefix}/policies-new/` }, { label: patchText(source.props.title, patches) }]} />
        <ArticleLayout toc={toc} accent={audience}>
          {sections.map((section, index) => <ArticleSection key={ids[index]} id={ids[index]}>{stylePolicyContent(section.props.children, links, patches)}</ArticleSection>)}
        </ArticleLayout>
      </main>
      {isPrivate ? <PrivateFooter linkOverrides={links} /> : <NhsFooter linkOverrides={links} />}
    </div>
  );
}
