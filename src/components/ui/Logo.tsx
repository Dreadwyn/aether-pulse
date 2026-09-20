import { siteConfig } from "@/data/siteConfig";

/** Живой знак бренда: кольца пульса + монограмма. */
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#top" className="group inline-flex items-center gap-3">
      <span className="relative grid h-9 w-9 place-items-center">
        <span className="absolute inset-0 rounded-full bg-aurora/30 blur-md transition group-hover:bg-pulse/30" />
        <span className="relative grid h-9 w-9 place-items-center rounded-full bg-ink-900 text-[11px] font-semibold tracking-wider text-paper-50 ring-1 ring-white/15">
          {siteConfig.brand.mark}
        </span>
      </span>
      {!compact ? (
        <span className="font-display text-lg font-semibold tracking-tight">
          {siteConfig.brand.name}
        </span>
      ) : null}
    </a>
  );
}
