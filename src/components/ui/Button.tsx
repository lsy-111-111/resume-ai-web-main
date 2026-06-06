import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "darkOutline";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-card shadow-soft hover:bg-ink/90 focus-visible:outline-ink",
  secondary: "bg-gold text-ink hover:bg-brand-300 focus-visible:outline-gold",
  ghost: "bg-transparent text-ink/75 hover:bg-sand focus-visible:outline-ink/40",
  outline: "border border-ink/20 bg-card text-ink hover:border-gold hover:text-gold-dark",
  darkOutline: "border border-card/25 bg-transparent text-card hover:border-gold hover:text-gold"
};

const baseClass =
  "inline-flex min-h-12 items-center justify-center rounded-button px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

type SharedProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
};

type ButtonProps = SharedProps & ButtonHTMLAttributes<HTMLButtonElement>;

type ButtonLinkProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export function Button({ children, variant = "primary", className, type = "button", ...props }: ButtonProps) {
  return (
    <button className={cn(baseClass, variants[variant], className)} type={type} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({ children, variant = "primary", className, href, ...props }: ButtonLinkProps) {
  return (
    <Link className={cn(baseClass, variants[variant], className)} href={href} {...props}>
      {children}
    </Link>
  );
}
