ALTER TABLE public.contact_requests
  ADD COLUMN owner_email_status text NOT NULL DEFAULT 'pending' CHECK (owner_email_status IN ('pending','sent','failed','skipped')),
  ADD COLUMN owner_email_error text,
  ADD COLUMN owner_email_id text,
  ADD COLUMN visitor_email_status text NOT NULL DEFAULT 'pending' CHECK (visitor_email_status IN ('pending','sent','failed','skipped')),
  ADD COLUMN visitor_email_error text,
  ADD COLUMN visitor_email_id text,
  ADD COLUMN email_attempts integer NOT NULL DEFAULT 0,
  ADD COLUMN last_email_attempt_at timestamptz;
CREATE INDEX contact_requests_email_failed_idx ON public.contact_requests (created_at)
  WHERE owner_email_status <> 'sent' OR visitor_email_status <> 'sent';