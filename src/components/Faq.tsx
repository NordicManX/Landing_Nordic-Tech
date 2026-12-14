import { ChevronDown } from "lucide-react";
import { faqs } from "@/config/site";
import SectionHeading from "./SectionHeading";

export default function Faq() {
  return (
    <section id="faq" className="bg-ink-900/60 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" />
        <div className="mt-12 space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-xl border border-white/10 bg-white/[0.03] px-6 py-4 open:border-ice-400/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">
                {f.q}
                <ChevronDown
                  size={18}
                  className="shrink-0 text-ice-400 transition group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 text-sm text-slate-400">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
