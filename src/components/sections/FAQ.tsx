import { Accordion } from "@/components/ui/Accordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/siteConfig";

export function FAQ() {
  const { faq } = siteConfig;

  return (
    <section id="faq" className="px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow={faq.eyebrow} title={faq.title} />
        <div className="mt-10">
          <Accordion items={[...faq.items]} />
        </div>
      </div>
    </section>
  );
}
