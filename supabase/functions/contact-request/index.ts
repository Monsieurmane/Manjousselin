import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3";

const OWNER_EMAIL = "consult@manejousselin.com";
const FROM = Deno.env.get("RESEND_FROM_EMAIL") ?? "MAISON DE DESIGN <onboarding@resend.dev>";

const Body = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(40).regex(/^[+0-9 ()-]*$/).optional().default(""),
  project_type: z.string().trim().min(1).max(100),
  message: z.string().trim().min(1).max(5000),
});

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

async function sendEmail(key: string, payload: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({ from: FROM, ...payload }),
  });
  if (!res.ok) console.error(`Resend failed [${res.status}]: ${await res.text()}`);
  return res.ok;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);
    const v = parsed.data;

    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { error } = await supabase.from("contact_requests").insert({
      name: v.name, email: v.email, project_type: v.project_type, message: v.message,
      ...(v.phone ? { phone: v.phone } : {}),
    });
    if (error) { console.error("Insert failed", error); return json({ error: "Save failed" }, 500); }

    const key = Deno.env.get("RESEND_API_KEY");
    if (!key) { console.error("RESEND_API_KEY is not configured"); return json({ saved: true, emailed: false }); }

    const rows = [["Nom", v.name], ["Email", v.email], ["Téléphone", v.phone || "—"], ["Type de projet", v.project_type]]
      .map(([k, val]) => `<tr><td style="padding:4px 12px 4px 0;color:#888">${k}</td><td>${esc(val)}</td></tr>`).join("");
    const msg = esc(v.message).replace(/\n/g, "<br>");

    const [owner, visitor] = await Promise.all([
      sendEmail(key, {
        to: [OWNER_EMAIL], reply_to: v.email,
        subject: `Nouvelle demande de contact — ${v.name}`,
        html: `<h2 style="font-family:Georgia,serif">Nouvelle demande de contact</h2><table>${rows}</table><p style="margin-top:16px">${msg}</p>`,
      }),
      sendEmail(key, {
        to: [v.email], reply_to: OWNER_EMAIL,
        subject: "Votre demande a bien été reçue — MAISON DE DESIGN",
        html: `<div style="font-family:Georgia,serif;color:#222"><p>Bonjour ${esc(v.name)},</p><p>Merci pour votre message. Nous avons bien reçu votre demande et vous répondrons très prochainement.</p><p style="color:#888">Votre message :</p><blockquote style="border-left:2px solid #C5A56A;padding-left:12px;color:#555">${msg}</blockquote><p>Pour un échange plus rapide : WhatsApp +49 155 68 58 00 42</p><p>— MAISON DE DESIGN</p></div>`,
      }),
    ]);
    return json({ saved: true, emailed: owner && visitor });
  } catch (e) {
    console.error(e);
    return json({ error: "Unexpected error" }, 500);
  }
});
