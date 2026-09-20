import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/data/siteConfig";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-4 md:px-6 md:py-24">
        <div className="md:col-span-2 space-y-4">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-[var(--muted)]">
            {siteConfig.footer.tagline}
          </p>
        </div>

        {siteConfig.footer.columns.map((column) => (
          <div key={column.title}>
            <p className="mb-4 text-sm font-semibold tracking-tight">
              {column.title}
            </p>
            <ul className="space-y-2">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[var(--muted)] transition hover:text-[var(--fg)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-3 border-t border-[var(--border)] px-4 py-6 text-xs text-[var(--muted)] md:flex-row md:items-center md:justify-between md:px-6">
        <p>© {new Date().getFullYear()} {siteConfig.footer.copyright}</p>
        <p className="font-display tracking-tight">Слушайте ритм, а не шум.</p>
      </div>
    </footer>
  );
}
