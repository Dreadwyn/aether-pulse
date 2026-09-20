import { Badge } from "@/components/ui/Badge";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

/** Повторяющийся ритм заголовков секций. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={[
        "mx-auto max-w-2xl space-y-4",
        align === "center" ? "text-center" : "text-left",
      ].join(" ")}
    >
      <div className={align === "center" ? "flex justify-center" : ""}>
        <Badge tone="pulse">{eyebrow}</Badge>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-balance md:text-5xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="text-base leading-relaxed text-[var(--muted)] md:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
