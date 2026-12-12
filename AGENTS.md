# Architecture rules

- Contact requests go through the `contact-request` edge function (validates, inserts with the service role, then emails owner + visitor via Resend using RESEND_API_KEY); visitors keep insert-only table access and never read requests back, because they are private.
- Email failures never fail a saved contact request; they are logged so the visitor still sees success.
- Each contact request row records owner/visitor email status, error and Resend id (shared logic in `supabase/functions/_shared/contactEmails.ts`); retries go through `contact-request-retry`, gated by the CONTACT_RETRY_SECRET header, and only resend emails not yet sent, so nobody gets duplicates.
