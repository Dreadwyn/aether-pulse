import { forwardRef, type InputHTMLAttributes } from "react";

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

/** Поле ввода под стеклянные формы (CTA, подписка). */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className = "", ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      className={[
        "h-12 w-full rounded-full border border-[var(--border)] bg-white/50 px-5 text-sm text-[var(--fg)] outline-none transition placeholder:text-[var(--muted)] focus:border-aurora/60 focus:ring-2 focus:ring-aurora/30 dark:bg-ink-800/70",
        className,
      ].join(" ")}
      {...props}
    />
  );
});
