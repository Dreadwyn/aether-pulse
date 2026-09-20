"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PulseOrb } from "@/components/sections/PulseOrb";
import { siteConfig } from "@/data/siteConfig";

export function Hero() {
  const { hero } = siteConfig;

  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pb-16 pt-10 md:px-6 md:pb-24 md:pt-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-hero-aurora" />
      <div className="pointer-events-none absolute inset-0 bg-grid-fade bg-[size:28px_28px] opacity-40" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 inline-flex rounded-full glass px-3 py-1 text-xs font-medium text-aurora-muted dark:text-aurora"
          >
            {hero.eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {hero.title.split("\n").map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)] md:text-lg"
          >
            {hero.subtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Button href={siteConfig.links.signup} size="lg">
              {hero.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href={siteConfig.links.demo} variant="outline" size="lg">
              <Play className="h-4 w-4" />
              {hero.secondaryCta}
            </Button>
          </motion.div>
          <p className="mt-6 text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            {hero.trustLine}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <PulseOrb />
        </motion.div>
      </div>

      <dl className="relative mx-auto mt-16 grid max-w-6xl gap-4 sm:grid-cols-3">
        {hero.stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-3xl glass px-5 py-5"
          >
            <dt className="font-display text-3xl text-aurora dark:text-pulse">
              {stat.value}
            </dt>
            <dd className="mt-1 text-sm text-[var(--muted)]">{stat.label}</dd>
          </motion.div>
        ))}
      </dl>
    </section>
  );
}
