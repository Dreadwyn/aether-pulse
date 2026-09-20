import type { HTMLAttributes, ReactNode } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  shimmer?: boolean;
  padded?: boolean;
};

/** Стеклянная карточка с опциональной переливающейся рамкой. */
export function Card({
  children,
  className = "",
  shimmer = false,
  padded = true,
  ...props
}: CardProps) {
  return (
    <div
      className={[
        "relative overflow-hidden rounded-3xl glass shadow-glass",
        shimmer ? "border-shimmer" : "",
        padded ? "p-6 md:p-7" : "",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}
