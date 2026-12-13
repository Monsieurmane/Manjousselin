# Architecture rules

- Contact requests go through the `contact-request` edge function (validates, inserts with the service role, then emails owner + visitor via Resend using RESEND_API_KEY); visitors keep insert-only table access and never read requests back, because they are private.
- Email failures never fail a saved contact request; they are logged so the visitor still sees success.
- Each contact request row records owner/visitor email submission status, provider error and Resend id; shared delivery logic skips sent recipients and uses stable per-recipient idempotency keys because retries must not resend known successes. `sent` means Resend accepted the message, not confirmed inbox delivery.
- Gate `contact-request-retry` with the server-only CONTACT_RETRY_SECRET in x-retry-secret and never expose it in frontend code, because saved requests and provider errors are private.
- Reuse ConsultationBooking for consultation actions; load the official Cal.com embed only inside its open dialog and retain a direct-link fallback, so booking stays on-site without loading a third-party calendar for every visitor.
