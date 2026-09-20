import type { HTMLAttributes, ReactNode } from "react";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  tone?: "aurora" | "pulse" | "ember" | "muted";
};

const tones: Record<NonNullable<BadgeProps["tone"]>, string> = {
  aurora: "bg-aurora/15 text-aurora-muted dark:text-aurora",
  pulse: "bg-pulse/15 text-pulse-muted dark:text-pulse",
  ember: "bg-ember/15 text-ember",
  muted: "bg-black/5 text-[var(--muted)] dark:bg-white/10",
};

/** Компактный бейдж для eyebrow-заголовков и меток тарифов. */
export function Badge({
  children,
  className = "",
  tone = "aurora",
  ...props
}: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium tracking-wide",
        tones[tone],
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </span>
  );
}
