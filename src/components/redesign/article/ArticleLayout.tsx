import type { CSSProperties, ReactNode } from "react";
import { ArticleToc, type ArticleTocItem } from "@/components/redesign/article/ArticleToc";
import { ReadingProgress } from "@/components/redesign/article/ReadingProgress";
import { Container } from "@/components/redesign/ui";

const ARTICLE_ID = "article-body";

/** Two-column long-read layout: "On this page" list beside the article body. */
export function ArticleLayout({
  toc,
  children,
  accent = "nhs",
}: {
  toc: ArticleTocItem[];
  children: ReactNode;
  accent?: "nhs" | "private";
}) {
  const accentStyle = {
    "--article-accent": accent === "private" ? "var(--private-burgundy)" : "var(--nhs-blue)",
    "--article-accent-hover": accent === "private" ? "var(--private-dark-maroon)" : "var(--nhs-dark-blue)",
  } as CSSProperties;

  return (
    <div style={accentStyle}>
      <ReadingProgress targetId={ARTICLE_ID} />
      <Container className="grid gap-10 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
        <div className="lg:col-span-4 lg:pr-6">
          <ArticleToc items={toc} />
        </div>
        <article
          id={ARTICLE_ID}
          className="min-w-0 space-y-10 lg:col-span-8 lg:col-start-5 lg:max-w-[720px]"
        >
          {children}
        </article>
      </Container>
    </div>
  );
}

/** Top-level block of the article, divided from the previous one by a rule. */
export function ArticleSection({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <section
      id={id}
      className="rd-prose [overflow-wrap:anywhere] scroll-mt-8 border-t border-line pt-10 first:border-t-0 first:pt-0"
    >
      {children}
    </section>
  );
}

/** Sub-heading inside an ArticleSection; its id is a target of the page list. */
export function ArticleSubheading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h3 id={id} className="pt-4">
      {children}
    </h3>
  );
}
