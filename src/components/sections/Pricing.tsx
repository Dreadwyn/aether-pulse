"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/siteConfig";

export function Pricing() {
  const { pricing } = siteConfig;
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className="px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={pricing.eyebrow}
          title={pricing.title}
          subtitle={pricing.subtitle}
        />

        <div className="mt-10 flex flex-col items-center gap-3">
          <div
            role="group"
            aria-label="Период оплаты"
            className="inline-flex rounded-full glass p-1"
          >
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={[
                "rounded-full px-5 py-2 text-sm transition",
                !yearly ? "bg-aurora text-white" : "text-[var(--muted)]",
              ].join(" ")}
            >
              {pricing.monthlyLabel}
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={[
                "rounded-full px-5 py-2 text-sm transition",
                yearly ? "bg-aurora text-white" : "text-[var(--muted)]",
              ].join(" ")}
            >
              {pricing.yearlyLabel}
              <span className="ml-2 text-[11px] text-pulse">{pricing.yearlyHint}</span>
            </button>
          </div>
          <p className="text-xs text-[var(--muted)]">{pricing.yearlyNote}</p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {pricing.plans.map((plan, i) => {
            const price = yearly ? plan.yearly : plan.monthly;
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={plan.highlighted ? "lg:-mt-3 lg:mb-[-12px]" : ""}
              >
                <Card
                  shimmer={plan.highlighted}
                  className={[
                    "flex h-full flex-col",
                    plan.highlighted
                      ? "ring-1 ring-aurora/50 shadow-[0_20px_60px_-24px_rgba(139,108,255,0.65)]"
                      : "",
                  ].join(" ")}
                >
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-display text-2xl font-semibold">{plan.name}</h3>
                    {plan.highlighted ? (
                      <span className="text-xs text-pulse">Рекомендуем</span>
                    ) : null}
                  </div>
                  <p className="mt-2 min-h-[48px] text-sm text-[var(--muted)]">
                    {plan.blurb}
                  </p>
                  <p className="mt-6 flex items-end gap-1">
                    <span className="font-display text-5xl tracking-tight">${price}</span>
                    <span className="mb-1 text-sm text-[var(--muted)]">/ мес</span>
                  </p>
                  <ul className="mt-6 flex-1 space-y-2.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-pulse" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    href={siteConfig.links.signup}
                    variant={plan.highlighted ? "primary" : "outline"}
                    className="mt-8 w-full"
                  >
                    {plan.cta}
                  </Button>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
