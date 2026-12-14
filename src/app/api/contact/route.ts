import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import { isEmailConfigured, sendContactEmail } from "@/lib/email";

export const runtime = "nodejs";

type Body = {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
  website?: string; // honeypot
};

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: "Requisição inválida." }, { status: 400 });
  }

  // Honeypot: bots preenchem; respondemos sucesso sem salvar.
  if (body.website) return NextResponse.json({ ok: true });

  const name = clean(body.name, 100);
  const email = clean(body.email, 150);
  const phone = clean(body.phone, 30);
  const service = clean(body.service, 120);
  const message = clean(body.message, 2000);

  if (name.length < 2 || message.length < 5 || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Preencha nome, e-mail válido e mensagem." }, { status: 400 });
  }

  const supabase = getSupabase();
  if (!supabase && !isEmailConfigured) {
    return NextResponse.json(
      {
        ok: false,
        error: "Formulário ainda não configurado. Por favor, fale conosco pelo WhatsApp ou e-mail.",
      },
      { status: 503 },
    );
  }

  // Salva no Supabase (se configurado) e envia e-mail (se configurado).
  // Considera sucesso se ao menos um dos dois funcionar.
  const [saved, emailed] = await Promise.all([
    (async () => {
      if (!supabase) return false;
      const { error } = await supabase
        .from("contacts")
        .insert({ name, email, phone: phone || null, service: service || null, message });
      if (error) console.error("[contact] supabase error:", error.message);
      return !error;
    })(),
    sendContactEmail({ name, email, phone, service, message }),
  ]);

  if (!saved && !emailed) {
    return NextResponse.json({ ok: false, error: "Não foi possível enviar agora. Tente novamente." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
