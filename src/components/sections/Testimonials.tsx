"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/siteConfig";

export function Testimonials() {
  const { testimonials } = siteConfig;

  return (
    <section id="stories" className="px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={testimonials.eyebrow}
          title={testimonials.title}
          subtitle={testimonials.subtitle}
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {testimonials.items.map((item, i) => (
            <motion.blockquote
              key={item.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Card className="h-full">
                <p className="text-sm leading-relaxed md:text-[15px]">“{item.quote}”</p>
                <footer className="mt-6 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-aurora to-pulse text-xs font-semibold text-white">
                    {item.initials}
                  </span>
                  <div>
                    <cite className="not-italic text-sm font-medium">{item.name}</cite>
                    <p className="text-xs text-[var(--muted)]">
                      {item.role}, {item.company}
                    </p>
                  </div>
                </footer>
              </Card>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
