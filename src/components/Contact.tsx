import { Clock, Mail, MapPin, type LucideIcon } from "lucide-react";
import { siteConfig, whatsappLink } from "@/config/site";
import SectionHeading from "./SectionHeading";
import ContactForm from "./ContactForm";
import { InstagramIcon, WhatsAppIcon } from "./icons";

type Item = {
  label: string;
  value: string;
  href?: string;
  icon: LucideIcon | React.ComponentType<{ className?: string }>;
};

export default function Contact() {
  const c = siteConfig.contact;
  const items: Item[] = [
    { label: "WhatsApp", value: c.whatsappDisplay, href: whatsappLink(), icon: WhatsAppIcon },
    { label: "E-mail", value: c.email, href: `mailto:${c.email}`, icon: Mail },
    { label: "Instagram", value: c.instagramHandle, href: c.instagram, icon: InstagramIcon },
    { label: "Endereço", value: c.address, icon: MapPin },
    { label: "Horário", value: c.hours, icon: Clock },
  ];

  return (
    <section id="contato" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contato"
          title="Vamos conversar?"
          subtitle="Escolha o canal que preferir ou envie uma mensagem pelo formulário."
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <ul className="space-y-4">
            {items.map(({ label, value, href, icon: Icon }) => {
              const content = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-subtle">{label}</span>
                    <span className="block break-words font-medium text-fg">{value}</span>
                  </span>
                </>
              );
              const base = "flex items-center gap-4 rounded-2xl border border-line bg-surface shadow-card p-4";
              return (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className={`${base} transition hover:border-ice-400/40`}
                    >
                      {content}
                    </a>
                  ) : (
                    <div className={base}>{content}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
