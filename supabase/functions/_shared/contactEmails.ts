// Sends the owner notification + visitor confirmation for one contact request
// and records each email's delivery status on the row.
type StatusClient = {
  from: (table: "contact_requests") => {
    update: (patch: Record<string, unknown>) => {
      eq: (column: string, value: string) => PromiseLike<{ error: unknown }> & {
        select: (columns: string) => PromiseLike<{ data: { id: string }[] | null; error: unknown }>;
      };
    };
  };
};
const runtime = globalThis as typeof globalThis & { Deno: { env: { get: (name: string) => string | undefined } } };

export const OWNER_EMAIL = "consult@manejousselin.com";
const FROM = runtime.Deno.env.get("RESEND_FROM_EMAIL") ?? "MAISON DE DESIGN <onboarding@resend.dev>";

export type ContactRow = {
  id: string; name: string; email: string; phone: string | null; project_type: string; message: string;
  owner_email_status: string; visitor_email_status: string; email_attempts: number;
};

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] ?? c));

type Result = { ok: true; id: string | null } | { ok: false; error: string };

async function sendEmail(key: string, idempotencyKey: string, payload: Record<string, unknown>): Promise<Result> {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}`, "Idempotency-Key": idempotencyKey },
      body: JSON.stringify({ from: FROM, ...payload }),
    });
    const text = await res.text();
    if (!res.ok) {
      console.error(`Resend failed [${res.status}]: ${text}`);
      let detail = text;
      try { detail = JSON.parse(text).message ?? text; } catch { /* keep raw */ }
      return { ok: false, error: `[${res.status}] ${detail}`.slice(0, 1000) };
    }
    let id: string | null = null;
    try { id = JSON.parse(text).id ?? null; } catch { /* no id */ }
    return { ok: true, id };
  } catch (e) {
    return { ok: false, error: `Network error: ${String(e)}`.slice(0, 1000) };
  }
}

export async function deliverContactEmails(supabase: StatusClient, r: ContactRow) {
  if (r.owner_email_status === "sent" && r.visitor_email_status === "sent") return true;
  const key = runtime.Deno.env.get("RESEND_API_KEY");
  const now = new Date().toISOString();
  if (!key) {
    console.error("RESEND_API_KEY is not configured");
    const err = "RESEND_API_KEY is not configured";
    const patch: Record<string, unknown> = { email_attempts: r.email_attempts + 1, last_email_attempt_at: now };
    if (r.owner_email_status !== "sent") Object.assign(patch, { owner_email_status: "failed", owner_email_error: err });
    if (r.visitor_email_status !== "sent") Object.assign(patch, { visitor_email_status: "failed", visitor_email_error: err });
    const { error } = await supabase.from("contact_requests").update(patch).eq("id", r.id);
    if (error) console.error("Email status could not be saved", error);
    return false;
  }

  const phone = r.phone || "—";
  const rows = [["Nom", r.name], ["Email", r.email], ["Téléphone", phone], ["Type de projet", r.project_type]]
    .map(([k, val]) => `<tr><td style="padding:4px 12px 4px 0;color:#888">${k}</td><td>${esc(val)}</td></tr>`).join("");
  const msg = esc(r.message).replace(/\n/g, "<br>");

  const skip = Promise.resolve(null);
  const [owner, visitor] = await Promise.all([
    r.owner_email_status === "sent" ? skip : sendEmail(key, `contact/${r.id}/owner`, {
      to: [OWNER_EMAIL], reply_to: r.email,
      subject: `Nouvelle demande de contact — ${r.name}`,
      html: `<h2 style="font-family:Georgia,serif">Nouvelle demande de contact</h2><table>${rows}</table><p style="margin-top:16px">${msg}</p>`,
    }),
    r.visitor_email_status === "sent" ? skip : sendEmail(key, `contact/${r.id}/visitor`, {
      to: [r.email], reply_to: OWNER_EMAIL,
      subject: "Votre demande a bien été reçue — MAISON DE DESIGN",
      html: `<div style="font-family:Georgia,serif;color:#222"><p>Bonjour ${esc(r.name)},</p><p>Merci pour votre message. Nous avons bien reçu votre demande et vous répondrons très prochainement.</p><p style="color:#888">Votre message :</p><blockquote style="border-left:2px solid #C5A56A;padding-left:12px;color:#555">${msg}</blockquote><p>Pour un échange plus rapide : WhatsApp +49 155 68 58 00 42</p><p>— MAISON DE DESIGN</p></div>`,
    }),
  ]);

  const patch: Record<string, unknown> = { email_attempts: r.email_attempts + 1, last_email_attempt_at: now };
  if (owner) Object.assign(patch, owner.ok
    ? { owner_email_status: "sent", owner_email_error: null, owner_email_id: owner.id }
    : { owner_email_status: "failed", owner_email_error: owner.error });
  if (visitor) Object.assign(patch, visitor.ok
    ? { visitor_email_status: "sent", visitor_email_error: null, visitor_email_id: visitor.id }
    : { visitor_email_status: "failed", visitor_email_error: visitor.error });
  const { data: upd, error } = await supabase.from("contact_requests").update(patch).eq("id", r.id).select("id");
  if (error || !upd?.length) {
    console.error("Email status could not be saved", r.id, error);
    return false;
  }

  return (owner?.ok ?? true) && (visitor?.ok ?? true);
}
