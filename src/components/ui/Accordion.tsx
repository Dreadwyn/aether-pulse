"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";

export type AccordionItemData = {
  question: string;
  answer: string;
};

type AccordionProps = {
  items: AccordionItemData[];
};

/** FAQ-аккордеон: одновременно открыт один пункт, доступен с клавиатуры. */
export function Accordion({ items }: AccordionProps) {
  const [open, setOpen] = useState<number>(0);
  const baseId = useId();

  return (
    <div className="divide-y divide-[var(--border)] rounded-3xl glass">
      {items.map((item, index) => {
        const isOpen = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-btn-${index}`;

        return (
          <div key={item.question} className="px-5 md:px-7">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium tracking-tight md:text-lg"
                onClick={() => setOpen(isOpen ? -1 : index)}
              >
                {item.question}
                <ChevronDown
                  className={[
                    "h-5 w-5 shrink-0 text-aurora transition-transform duration-300",
                    isOpen ? "rotate-180" : "",
                  ].join(" ")}
                  aria-hidden
                />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 text-sm leading-relaxed text-[var(--muted)] md:text-[15px]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
