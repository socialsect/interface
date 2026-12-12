import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Shared building blocks for the redesigned (-new) pages.
 * Colour tokens live in globals.css under the "redesign" block.
 */

export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1280px] px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}

/** Small label that sits above a heading. */
export function Eyebrow({
  children,
  className,
  tone = "brand",
}: {
  children: ReactNode;
  className?: string;
  tone?: "brand" | "light";
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.14em]",
        tone === "brand" ? "text-nhs-blue" : "text-white/80",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("h-px w-8", tone === "brand" ? "bg-nhs-blue" : "bg-white/60")}
      />
      {children}
    </p>
  );
}

type ButtonVariant = "primary" | "secondary";

const BUTTON_BASE =
  "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-5 py-3.5 text-[14px] font-semibold leading-none sm:px-6 sm:text-[15px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3";

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-nhs-blue text-white hover:bg-nhs-dark focus-visible:outline-nhs-blue",
  secondary:
    "border border-ink/15 bg-white text-ink hover:border-nhs-blue hover:text-nhs-blue focus-visible:outline-nhs-blue",
};

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  external?: boolean;
  className?: string;
}

/** Internal links use next/link; external ones open in a new tab. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className,
}: ButtonLinkProps) {
  const classes = cn(BUTTON_BASE, BUTTON_VARIANTS[variant], className);

  if (href.startsWith("tel:")) {
    return (
      <a href={href} className={classes}>
        <Phone aria-hidden="true" strokeWidth={2.25} className="size-4" />
        {children}
      </a>
    );
  }

  const Icon = external ? ArrowUpRight : ArrowRight;
  const icon = (
    <Icon
      aria-hidden="true"
      strokeWidth={2.25}
      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
    />
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {icon}
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      {icon}
    </Link>
  );
}

/** Square tile that holds a section icon. */
export function IconTile({
  children,
  className,
  ...rest
}: ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-12 items-center justify-center rounded-xl bg-nhs-blue/8 text-nhs-blue",
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
