import { Coffee, Mail } from "lucide-react";
import Logo from "./Logo";
import ViewCounter from "./ViewCounter";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { siteConfig, whatsappLink } from "@/config/site";

export default function Footer() {
  const c = siteConfig.contact;
  const year = new Date().getFullYear();
  const social = [
    { label: "WhatsApp", href: whatsappLink(), Icon: WhatsAppIcon },
    { label: "Instagram", href: c.instagram, Icon: InstagramIcon },
  ];

  return (
    <footer className="border-t border-line bg-base">
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6">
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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-soft transition hover:border-ice-400/50 hover:text-accent"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
            <a
              href={`mailto:${c.email}`}
              aria-label="E-mail"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-soft transition hover:border-ice-400/50 hover:text-accent"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-line pt-6 text-sm text-subtle sm:flex-row">
          <p>
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <p className="flex items-center gap-1.5">
            Feito com muito café <Coffee size={14} className="text-amber-600" />
          </p>
        </div>

        <div className="mt-4 flex flex-col items-center justify-between gap-3 text-sm text-subtle sm:flex-row">
          <p>
            Desenvolvido por <span className="font-semibold text-soft">Nordic Tech</span>
          </p>
          <ViewCounter />
        </div>
      </div>
    </footer>
  );
}
