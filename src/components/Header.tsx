"use client";

import { useState } from "react";
import { LogIn, Menu, X } from "lucide-react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { clientArea, whatsappLink } from "@/config/site";

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#processo", label: "Como funciona" },
  { href: "#faq", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-header backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" aria-label="Nordic Tech - início">
          <Logo />
        </a>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Principal">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-soft transition hover:text-fg"
            >
              {l.label}
            </a>
          ))}
          {clientArea.url && (
            <a
              href={clientArea.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-accent/50 px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent/10"
            >
              <LogIn size={16} />
              {clientArea.label}
            </a>
          )}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-ice-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-ice-700"
          >
            Orçamento grátis
          </a>
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-soft hover:bg-hover"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-base px-4 pb-4 sm:px-6 xl:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col py-2">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-soft hover:bg-hover"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          {clientArea.url && (
            <a
              href={clientArea.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 rounded-full border border-accent/50 px-5 py-3 font-semibold text-accent"
            >
              <LogIn size={18} />
              {clientArea.label}
            </a>
          )}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block rounded-full bg-ice-600 px-5 py-3 text-center font-semibold text-white"
          >
            Orçamento grátis
          </a>
        </nav>
      )}
    </header>
  );
}
