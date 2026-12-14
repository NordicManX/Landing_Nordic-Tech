import { steps } from "@/config/site";
import SectionHeading from "./SectionHeading";

export default function Process() {
  return (
    <section id="processo" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Como funciona"
          title="Simples do início ao fim"
          subtitle="Um processo direto para você resolver tudo sem burocracia."
        />
        <ol className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-line bg-surface shadow-card p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ice-500/15 text-sm font-bold text-accent">
                {i + 1}
              </span>
              <h3 className="mt-4 font-semibold text-fg">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
