import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

export const contactRequestSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(40).regex(/^[+0-9 ()-]*$/),
  project_type: z.string().trim().min(1).max(100),
  message: z.string().trim().min(1).max(5000),
});

export type ContactRequestInput = z.infer<typeof contactRequestSchema>;

export async function saveContactRequest(input: ContactRequestInput) {
  const values = contactRequestSchema.parse(input);
  // Do not select the inserted row: visitors deliberately have no read access.
  const { phone, ...required } = values;
  const { error } = await supabase.from("contact_requests").insert(phone ? { ...required, phone } : required);
  if (error) throw error;
}