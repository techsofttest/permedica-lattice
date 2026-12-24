import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "tertiary" | "ternary";
type ButtonSize = "sm" | "md" | "lg";
type ButtonTone = "light" | "dark";

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  tone?: ButtonTone;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
}

const WRAPPER_CLASSES: Record<ButtonVariant, Record<ButtonTone, string>> = {
  primary: {
    light: "bg-clinical text-white",
    dark: "bg-white/10 text-white backdrop-blur-sm",
  },
  secondary: {
    light: "border border-clinical/20 bg-transparent text-clinical",
    dark: "border border-white/25 bg-transparent text-white",
  },
  tertiary: {
    light: "bg-transparent text-clinical",
    dark: "bg-transparent text-white",
  },
  ternary: {
    light: "bg-transparent text-clinical",
    dark: "bg-transparent text-white",
  },
};

const ICON_BOX_CLASSES: Record<ButtonVariant, Record<ButtonTone, string>> = {
  primary: {
    light: "bg-brand-red text-white",
    dark: "bg-brand-red text-white",
  },
  secondary: {
    light: "bg-clinical text-white",
    dark: "bg-white/15 text-white",
  },
  tertiary: {
    light: "bg-clinical/10 text-clinical",
    dark: "bg-white/15 text-white",
  },
  ternary: {
    light: "bg-clinical/10 text-clinical",
    dark: "bg-white/15 text-white",
  },
};

const SIZE_CLASSES: Record<ButtonSize, { btn: string; box: string }> = {
  sm: {
    btn: "gap-3 pl-3.5 pr-1.5 py-1.5 text-[11px] sm:pl-4 sm:text-xs",
    box: "h-7 w-7",
  },
  md: {
    btn: "gap-3.5 pl-4 pr-1.5 py-1.5 text-xs sm:pl-5 sm:py-2",
    box: "h-8 w-8",
  },
  lg: {
    btn: "gap-4 pl-5 pr-2 py-2 text-xs sm:pl-6 sm:text-sm",
    box: "h-9 w-9",
  },
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  tone = "light",
  href,
  target,
  rel,
  type = "button",
  onClick,
  className = "",
  ariaLabel,
}: ButtonProps) {
  const isTernary = variant === "ternary" || variant === "tertiary";
  const btnSizeClass = isTernary
    ? "gap-3 px-0 py-0 text-xs sm:text-sm"
    : SIZE_CLASSES[size].btn;
  const classes = `group inline-flex items-center justify-between rounded-md font-bold uppercase tracking-[0.14em] transition-colors duration-300 active:scale-[0.98] ${WRAPPER_CLASSES[variant][tone]} ${btnSizeClass} ${className}`;

  const content = (
    <>
      <span className="relative inline-block overflow-hidden leading-none">
        <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>

      <span
        className={`flex shrink-0 items-center justify-center rounded transition-transform duration-500 ease-out group-hover:rotate-[360deg] ${ICON_BOX_CLASSES[variant][tone]} ${SIZE_CLASSES[size].box}`}
      >
        <ArrowRight size={15} />
      </span>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        aria-label={ariaLabel}
        className={classes}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={classes}
    >
      {content}
    </button>
  );
}
