// Owner-only: re-sends failed/pending contact emails. Requires the
// CONTACT_RETRY_SECRET in the x-retry-secret header.
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3";
import { deliverContactEmails } from "../_shared/contactEmails.ts";

const Body = z.object({ id: z.string().uuid().optional(), limit: z.number().int().min(1).max(50).optional().default(20) });
const headers = { ...corsHeaders, "Access-Control-Allow-Headers": `${corsHeaders["Access-Control-Allow-Headers"]}, x-retry-secret`, "Content-Type": "application/json" };
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  const secret = Deno.env.get("CONTACT_RETRY_SECRET");
  if (!secret || req.headers.get("x-retry-secret") !== secret) return json({ error: "Unauthorized" }, 401);
  try {
    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);
    const url = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !serviceKey) return json({ error: "Contact service is not configured" }, 503);
    const supabase = createClient(url, serviceKey);
    let q = supabase.from("contact_requests")
      .select("id,name,email,phone,project_type,message,owner_email_status,visitor_email_status,email_attempts")
      .or("owner_email_status.neq.sent,visitor_email_status.neq.sent")
      .order("created_at", { ascending: true }).limit(parsed.data.limit);
    if (parsed.data.id) q = q.eq("id", parsed.data.id);
    const { data, error } = await q;
    if (error) { console.error(error); return json({ error: "Load failed" }, 500); }
    const results = [];
    for (const row of data ?? []) results.push({ id: row.id, emailed: await deliverContactEmails(supabase, row) });
    return json({ retried: results.length, results });
  } catch (e) {
    console.error(e);
    return json({ error: "Unexpected error" }, 500);
  }
});
