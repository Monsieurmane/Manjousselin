import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3";
import { deliverContactEmails } from "../_shared/contactEmails.ts";

const Body = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(40).regex(/^[+0-9 ()-]*$/).optional().default(""),
  project_type: z.string().trim().min(1).max(100),
  message: z.string().trim().min(1).max(5000),
});

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);
    const v = parsed.data;

    const url = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !serviceKey) return json({ error: "Contact service is not configured" }, 503);
    const supabase = createClient(url, serviceKey);
    const { data: row, error } = await supabase.from("contact_requests").insert({
      name: v.name, email: v.email, project_type: v.project_type, message: v.message,
      ...(v.phone ? { phone: v.phone } : {}),
    }).select("id,name,email,phone,project_type,message,owner_email_status,visitor_email_status,email_attempts").single();
    if (error || !row) { console.error("Insert failed", error); return json({ error: "Save failed" }, 500); }

    let emailed = false;
    try { emailed = await deliverContactEmails(supabase, row); }
    catch (error) { console.error("Email attempt failed after request was saved", error); }
    return json({ saved: true, emailed });
  } catch (e) {
    console.error(e);
    return json({ error: "Unexpected error" }, 500);
  }
});
