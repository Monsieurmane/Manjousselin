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

// Saving and email notifications happen server-side; visitors never read requests back.
export async function saveContactRequest(input: ContactRequestInput) {
  const values = contactRequestSchema.parse(input);
  const { data, error } = await supabase.functions.invoke("contact-request", { body: values });
  if (error) throw error;
  if (!data?.saved) throw new Error("Save failed");
}
