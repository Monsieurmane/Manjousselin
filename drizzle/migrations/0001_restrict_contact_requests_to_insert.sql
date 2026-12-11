REVOKE ALL ON public.contact_requests FROM anon, authenticated;
GRANT INSERT ON public.contact_requests TO anon, authenticated;