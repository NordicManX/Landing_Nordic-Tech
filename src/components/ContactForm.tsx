"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Send } from "lucide-react";
import { services } from "@/config/site";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Falha ao enviar.");
      setStatus("success");
      setMessage("Mensagem enviada! Retornaremos em breve.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Erro inesperado. Tente novamente.");
    }
  }

  const field =
    "w-full rounded-xl border border-white/10 bg-ink-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-ice-400 focus:outline-none focus:ring-2 focus:ring-ice-400/30";

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-300">
            Nome
          </label>
          <input id="name" name="name" required minLength={2} maxLength={100} className={field} placeholder="Seu nome" />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-slate-300">
            Telefone / WhatsApp
          </label>
          <input id="phone" name="phone" maxLength={30} className={field} placeholder="(11) 99999-9999" />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-300">
          E-mail
        </label>
        <input id="email" name="email" type="email" required maxLength={150} className={field} placeholder="voce@empresa.com" />
      </div>

      <div>
        <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-slate-300">
          Serviço de interesse
        </label>
        <select id="service" name="service" defaultValue="" className={field}>
          <option value="">Selecione (opcional)</option>
          {services.map((s) => (
            <option key={s.id} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-300">
          Mensagem
        </label>
        <textarea id="message" name="message" required minLength={5} maxLength={2000} rows={5} className={field} placeholder="Conte como podemos ajudar..." />
      </div>

      {/* honeypot anti-spam */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ice-500 px-6 py-3.5 font-semibold text-white transition hover:bg-ice-600 disabled:opacity-60"
      >
        {status === "loading" ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
        {status === "loading" ? "Enviando..." : "Enviar mensagem"}
      </button>

      {message && (
        <p role="status" className={`text-sm ${status === "success" ? "text-emerald-400" : "text-red-400"}`}>
          {message}
        </p>
      )}
    </form>
  );
}
