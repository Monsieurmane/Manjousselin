DROP POLICY IF EXISTS "Visitors can submit contact requests" ON public.contact_requests;
CREATE POLICY "Visitors can submit contact requests" ON public.contact_requests
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 100
  AND char_length(btrim(email)) BETWEEN 3 AND 255
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND (phone IS NULL OR (char_length(phone) <= 40 AND phone ~ '^[+0-9 ()-]*$'))
  AND char_length(btrim(project_type)) BETWEEN 1 AND 100
  AND char_length(btrim(message)) BETWEEN 1 AND 5000
);