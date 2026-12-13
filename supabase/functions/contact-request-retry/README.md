# Contact email status and retries

In Lovable Cloud → Database → `contact_requests`, inspect:

- `owner_email_status` / `visitor_email_status`: `pending`, `sent`, `failed`, or `skipped`.
- `owner_email_error` / `visitor_email_error`: provider status and reason for the most recent failure.
- `owner_email_id` / `visitor_email_id`: Resend message identifiers for accepted messages.
- `email_attempts` / `last_email_attempt_at`: number and time of email attempts.

`sent` means accepted by Resend, not confirmed delivery to an inbox. Use the message ID in Resend to investigate actual delivery. Existing rows from before tracking have `pending` status: their previous email outcome is unknown.

## Retry a failed request

1. Save your own strong `CONTACT_RETRY_SECRET` in Project Settings → Secrets; keep a private copy. Never put it in site code or chat.
2. In Lovable Cloud → Functions, test `contact-request-retry` with method POST.
3. Set the `x-retry-secret` header to your saved value and body to `{"id":"the-request-id"}`.
4. Read the updated row in Database. Emails already marked `sent` are not sent again.

To retry a batch, use `{"limit":20}` (maximum 50). Start with one request. Resend's test sender cannot send to other recipients: verify a sending domain in Resend and save `RESEND_FROM_EMAIL` as an address on that domain before retrying those failures.

No credentials are returned by this function. Failed email sends do not change the visitor's successful request save. Stable idempotency keys reduce duplicate sends within Resend's 24-hour idempotency window; do not retry a request with an uncertain outcome outside that window without checking its Resend records.