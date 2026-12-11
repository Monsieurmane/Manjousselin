# Architecture rules

- Contact requests go through the `contact-request` edge function (validates, inserts with the service role, then emails owner + visitor via Resend using RESEND_API_KEY); visitors keep insert-only table access and never read requests back, because they are private.
- Email failures never fail a saved contact request; they are logged so the visitor still sees success.
