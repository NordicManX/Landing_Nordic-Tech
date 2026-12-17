import { ArrowRight, ShieldCheck, Zap, Headset } from "lucide-react";
import { siteConfig, whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "./icons";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-glow blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-medium text-accent-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Soluções em TI para empresas e pessoas
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-fg sm:text-5xl lg:text-6xl">
          {siteConfig.tagline.split(" ").slice(0, 2).join(" ")}{" "}
          <span className="text-gradient">{siteConfig.tagline.split(" ").slice(2).join(" ")}</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
          Formatação, backup, gerenciamento de servidores e redes, montagem de PCs sob medida e desenvolvimento de sites e sistemas.
          Atendimento próximo, preços transparentes e foco em resultado.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 font-semibold text-[#04130a] shadow-lg shadow-[#25D366]/20 transition hover:brightness-110"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Chamar no WhatsApp
          </a>
          <a
            href="#servicos"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-7 py-3.5 font-semibold text-fg transition hover:bg-hover"
          >
            Ver serviços e valores
            <ArrowRight size={18} />
          </a>
        </div>

        <ul className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { icon: Zap, text: "Atendimento ágil" },
            { icon: ShieldCheck, text: "Dados protegidos" },
            { icon: Headset, text: "Suporte pós-serviço" },
          ].map(({ icon: Icon, text }) => (
            <li
              key={text}
              className="flex items-center justify-center gap-3 rounded-xl border border-line bg-surface shadow-card px-5 py-4 text-sm font-medium text-soft"
            >
              <Icon size={20} className="text-accent" />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
