type ContactEmail = {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  message: string;
};

export const isEmailConfigured = Boolean(
  process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL,
);

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Envia o contato por e-mail via Resend. Retorna true em caso de sucesso. */
export async function sendContactEmail(c: ContactEmail): Promise<boolean> {
  if (!isEmailConfigured) return false;

  const html = `
    <h2>Novo contato pelo site</h2>
    <p><strong>Nome:</strong> ${esc(c.name)}</p>
    <p><strong>E-mail:</strong> ${esc(c.email)}</p>
    <p><strong>Telefone:</strong> ${esc(c.phone || "-")}</p>
    <p><strong>Serviço:</strong> ${esc(c.service || "-")}</p>
    <p><strong>Mensagem:</strong></p>
    <p style="white-space:pre-wrap">${esc(c.message)}</p>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL,
        to: [process.env.CONTACT_TO_EMAIL],
        reply_to: c.email,
        subject: `Novo contato: ${c.name}${c.service ? ` - ${c.service}` : ""}`.replace(/[\r\n]/g, " "),
        html,
      }),
    });
    if (!res.ok) {
      console.error("[contact] resend error:", res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error("[contact] resend fetch failed:", err);
    return false;
  }
}
