"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import Logo from "./Logo";

const KEY = "nt_view_counted";

export default function ViewCounter() {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      // Conta no máximo 1 visualização por sessão do navegador.
      let counted = false;
      try {
        counted = sessionStorage.getItem(KEY) === "1";
      } catch {
        /* sessionStorage indisponível */
      }

      try {
        const res = await fetch("/api/views", { method: counted ? "GET" : "POST", cache: "no-store" });
        const json = (await res.json()) as { ok: boolean; views: number | null };
        if (!cancelled && json.ok && typeof json.views === "number") setViews(json.views);
        if (!counted && json.ok) {
          try {
            sessionStorage.setItem(KEY, "1");
          } catch {
            /* ignora */
          }
        }
      } catch {
        /* sem rede: mantém "—" */
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-muted"
      title="Visualizações da página"
    >
      <Logo showText={false} size={14} />
      <Eye size={14} className="text-accent" aria-hidden="true" />
      <span aria-live="polite">
        <span className="font-semibold tabular-nums text-fg">
          {views === null ? "—" : views.toLocaleString("pt-BR")}
        </span>{" "}
        visualizações
      </span>
    </div>
  );
}
