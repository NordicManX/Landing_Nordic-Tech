import { aboutInfo } from "@/config/site";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="sobre" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Quem somos" title={aboutInfo.title} align="left" />
            <div className="mt-6 space-y-4 text-slate-400">
              {aboutInfo.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {aboutInfo.stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-3xl font-extrabold text-gradient">{s.value}</dt>
                  <dd className="mt-1 text-xs text-slate-400">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {aboutInfo.values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-ice-400/40"
              >
                <h3 className="font-semibold text-white">{v.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
