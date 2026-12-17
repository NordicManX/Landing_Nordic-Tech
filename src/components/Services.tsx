import {
  Check,
  Database,
  HardDrive,
  Monitor,
  Network,
  RefreshCw,
  Server,
  Gamepad2,
  Globe,
  AppWindow,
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
  web: Globe,
  system: AppWindow,
};

export default function Services() {
  return (
    <section id="servicos" className="relative bg-base-alt py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Serviços e valores"
          title="Soluções completas, preços claros"
          subtitle="Valores de referência. Solicite um orçamento personalizado sem compromisso."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = icons[s.icon];
            return (
              <article
                key={s.id}
                className={`relative flex flex-col rounded-2xl border p-7 transition hover:-translate-y-1 ${
                  s.highlight
                    ? "border-ice-400/60 bg-gradient-to-b from-ice-500/10 to-transparent shadow-lg shadow-ice-500/10"
                    : "border-line bg-surface shadow-card hover:border-ice-400/40"
                }`}
              >
                {s.highlight && (
                  <span className="absolute -top-3 right-6 rounded-full bg-ice-600 px-3 py-1 text-xs font-semibold text-white">
                    Mais procurado
                  </span>
                )}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon size={24} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-fg">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.description}</p>

                <ul className="mt-5 space-y-2 text-sm text-soft">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <div className="border-t border-line pt-5">
                    <p className="break-words text-xl font-extrabold text-fg sm:text-2xl">{s.price}</p>
                    {s.priceNote && <p className="text-xs text-subtle">{s.priceNote}</p>}
                  </div>
                  <a
                    href={whatsappLink(`Olá! Gostaria de um orçamento para: ${s.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-4 block rounded-full px-5 py-2.5 text-center text-sm font-semibold transition ${
                      s.highlight
                        ? "bg-ice-600 text-white hover:bg-ice-700"
                        : "border border-line-strong text-fg hover:bg-hover"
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
