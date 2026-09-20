"use client";

import { siteConfig } from "@/data/siteConfig";

/** Лента доверия: вымышленные бренды, легко заменить в siteConfig.logos */
export function LogoCloud() {
  return (
    <section aria-label="Команды" className="px-4 pb-8 md:px-6">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-4 border-y border-[var(--border)] py-8">
        {siteConfig.logos.map((name) => (
          <span
            key={name}
            className="font-display text-sm tracking-wide text-[var(--muted)] opacity-80"
          >
            {name}
          </span>
        ))}
      </div>
    </section>
  );
}
