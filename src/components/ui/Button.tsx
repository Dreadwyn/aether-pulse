import {
  forwardRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  children: ReactNode;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-br from-aurora to-aurora-muted text-white shadow-[0_12px_32px_-12px_rgba(139,108,255,0.85)] hover:brightness-110",
  secondary:
    "bg-pulse text-ink-950 shadow-[0_12px_32px_-14px_rgba(62,224,200,0.7)] hover:brightness-105",
  ghost:
    "bg-transparent text-current hover:bg-black/5 dark:hover:bg-white/5",
  outline:
    "border border-current/20 bg-transparent hover:bg-black/5 dark:hover:bg-white/5",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

/**
 * Универсальная кнопка/ссылка. Если передан href — рендерится <a> для якорной навигации.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "md",
      className = "",
      href,
      children,
      ...props
    },
    ref,
  ) {
    const cls = [
      "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] disabled:opacity-50",
      variants[variant],
      sizes[size],
      className,
    ].join(" ");

    if (href) {
      const rest = { ...props };
      delete (rest as { type?: unknown }).type;
      return (
        <a href={href} className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
          {children}
        </a>
      );
    }

    return (
      <button ref={ref} className={cls} {...props}>
        {children}
      </button>
    );
  },
);
