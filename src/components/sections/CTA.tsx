"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { siteConfig } from "@/data/siteConfig";

export function CTA() {
  const { cta } = siteConfig;
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  }

  return (
    <section id="cta" className="px-4 py-16 md:px-6 md:py-24">
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] px-6 py-14 text-center md:px-12 md:py-20">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-aurora/30 via-transparent to-pulse/25" />
        <div className="pointer-events-none absolute inset-0 glass" />
        <div className="relative">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-balance md:text-5xl">
            {cta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[var(--muted)]">{cta.subtitle}</p>

          {sent ? (
            <p className="mt-8 text-pulse">Кабинет почти готов — проверьте почту.</p>
          ) : (
            <form
              onSubmit={onSubmit}
              className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
            >
              <label className="sr-only" htmlFor="cta-email">
                Email
              </label>
              <Input
                id="cta-email"
                type="email"
                required
                placeholder={cta.placeholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Button type="submit" className="shrink-0 sm:w-auto">
                {cta.button}
              </Button>
            </form>
          )}
          <p className="mt-4 text-xs text-[var(--muted)]">{cta.note}</p>
        </div>
      </div>
    </section>
  );
}
