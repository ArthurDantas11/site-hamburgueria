import type { AnchorHTMLAttributes } from "react";

type Variant = "primary" | "outline" | "whatsapp";

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  size?: "md" | "lg";
}

const variants: Record<Variant, string> = {
  primary: "bg-amber text-ink hover:bg-amber-dark",
  outline: "border border-line text-cream hover:border-amber hover:text-amber",
  whatsapp: "bg-ember text-cream hover:bg-ember-dark",
};

const sizes = { md: "h-11 px-5 text-sm", lg: "h-13 px-7 text-base" };

export function Button({ variant = "primary", size = "md", className = "", ...props }: ButtonProps) {
  return (
    <a
      className={`inline-flex items-center justify-center rounded-pill font-semibold transition-colors ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  );
}
