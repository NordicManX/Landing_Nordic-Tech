import { Coffee, Mail } from "lucide-react";
import Logo from "./Logo";
import { InstagramIcon, LinkedinIcon, WhatsAppIcon } from "./icons";
import { siteConfig, whatsappLink } from "@/config/site";

export default function Footer() {
  const c = siteConfig.contact;
  const year = new Date().getFullYear();
  const social = [
    { label: "WhatsApp", href: whatsappLink(), Icon: WhatsAppIcon },
    { label: "Instagram", href: c.instagram, Icon: InstagramIcon },
    { label: "LinkedIn", href: c.linkedin, Icon: LinkedinIcon },
  ];

  return (
    <footer className="border-t border-white/10 bg-ink-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Logo size={40} />
          <div className="flex items-center gap-3">
            {social.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:border-ice-400/50 hover:text-ice-400"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
            <a
              href={`mailto:${c.email}`}
              aria-label="E-mail"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:border-ice-400/50 hover:text-ice-400"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row">
          <p>
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <p className="flex items-center gap-1.5">
            Feito com muito café <Coffee size={14} className="text-amber-400" />
          </p>
        </div>
      </div>
    </footer>
  );
}
