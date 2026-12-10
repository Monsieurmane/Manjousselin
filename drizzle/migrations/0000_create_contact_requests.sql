CREATE TABLE public.contact_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 100),
  email text NOT NULL CHECK (char_length(email) <= 255 AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  phone text CHECK (phone IS NULL OR (char_length(phone) <= 40 AND phone ~ '^[+0-9 ()-]*$')),
  project_type text NOT NULL CHECK (char_length(btrim(project_type)) BETWEEN 1 AND 100),
  message text NOT NULL CHECK (char_length(btrim(message)) BETWEEN 1 AND 5000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.contact_requests TO anon, authenticated;
GRANT ALL ON public.contact_requests TO service_role;
ALTER TABLE public.contact_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can submit contact requests" ON public.contact_requests FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE INDEX contact_requests_created_at_idx ON public.contact_requests (created_at DESC);