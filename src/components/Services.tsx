import {
  Check,
  Database,
  HardDrive,
  Monitor,
  Network,
  RefreshCw,
  Server,
  Gamepad2,
  type LucideIcon,
} from "lucide-react";
import { services, whatsappLink, type ServiceIcon } from "@/config/site";
import SectionHeading from "./SectionHeading";

const icons: Record<ServiceIcon, LucideIcon> = {
  format: RefreshCw,
  backupSmall: HardDrive,
  backupLarge: Database,
  server: Server,
  network: Network,
  office: Monitor,
  gamer: Gamepad2,
};

export default function Services() {
  return (
    <section id="servicos" className="relative bg-ink-900/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Serviços e valores"
          title="Soluções completas, preços claros"
          subtitle="Valores de referência. Solicite um orçamento personalizado sem compromisso."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = icons[s.icon];
            return (
              <article
                key={s.id}
                className={`relative flex flex-col rounded-2xl border p-7 transition hover:-translate-y-1 ${
                  s.highlight
                    ? "border-ice-400/60 bg-gradient-to-b from-ice-500/10 to-transparent shadow-lg shadow-ice-500/10"
                    : "border-white/10 bg-white/[0.03] hover:border-ice-400/40"
                }`}
              >
                {s.highlight && (
                  <span className="absolute -top-3 right-6 rounded-full bg-ice-500 px-3 py-1 text-xs font-semibold text-white">
                    Mais procurado
                  </span>
                )}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ice-400/10 text-ice-400">
                  <Icon size={24} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{s.description}</p>

                <ul className="mt-5 space-y-2 text-sm text-slate-300">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check size={16} className="mt-0.5 shrink-0 text-ice-400" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <div className="border-t border-white/10 pt-5">
                    <p className="text-2xl font-extrabold text-white">{s.price}</p>
                    {s.priceNote && <p className="text-xs text-slate-500">{s.priceNote}</p>}
                  </div>
                  <a
                    href={whatsappLink(`Olá! Gostaria de um orçamento para: ${s.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-4 block rounded-full px-5 py-2.5 text-center text-sm font-semibold transition ${
                      s.highlight
                        ? "bg-ice-500 text-white hover:bg-ice-600"
                        : "border border-white/15 text-white hover:bg-white/5"
                    }`}
                  >
                    Solicitar orçamento
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
