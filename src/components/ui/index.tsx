import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export { ContactLink } from "./ContactLink";
export { WhatsAppIcon } from "./WhatsAppIcon";

type MaterialIconProps = {
  name: string;
  className?: string;
  filled?: boolean;
};

export function MaterialIcon({ name, className, filled = false }: MaterialIconProps) {
  return (
    <span
      className={cn("material-symbols-outlined", className)}
      style={{
        fontVariationSettings: filled
          ? "'FILL' 1, 'wght' 300, 'GRAD' 0, 'opsz' 24"
          : "'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24",
      }}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  onClick?: () => void;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-tertiary text-white hover:bg-tertiary-fixed-dim shadow-[0_8px_24px_rgba(31,29,26,0.04)] active:scale-95",
  secondary:
    "bg-transparent border border-white text-white hover:bg-white/10",
  ghost: "bg-transparent text-primary hover:text-tertiary",
};

export function Button({
  href,
  variant = "primary",
  className,
  children,
  ariaLabel,
  onClick,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-lg px-6 py-3 font-label-md transition-all duration-200",
    variantStyles[variant],
    className,
  );

  if (href) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} aria-label={ariaLabel} onClick={onClick}>
      {children}
    </button>
  );
}
