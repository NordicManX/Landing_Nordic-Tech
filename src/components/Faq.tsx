import { ChevronDown } from "lucide-react";
import { faqs } from "@/config/site";
import SectionHeading from "./SectionHeading";

export default function Faq() {
  return (
    <section id="faq" className="bg-base-alt py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" />
        <div className="mt-12 space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-xl border border-line bg-surface shadow-card px-6 py-4 open:border-ice-400/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-fg">
                {f.q}
                <ChevronDown
                  size={18}
                  className="shrink-0 text-accent transition group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 text-sm text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
