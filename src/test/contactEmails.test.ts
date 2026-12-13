import { beforeEach, describe, expect, it, vi } from "vitest";

const env = vi.hoisted(() => {
  const values = { key: "test-key" as string | undefined };
  vi.stubGlobal("Deno", { env: { get: (name: string) => name === "RESEND_API_KEY" ? values.key : undefined } });
  return values;
});
import { deliverContactEmails } from "../../supabase/functions/_shared/contactEmails";

const row = {
  id: "51f1993d-ad47-4a66-a028-6e2f73455321", name: "Email tracking test", email: "visitor@example.com",
  phone: null, project_type: "other", message: "A project", owner_email_status: "pending",
  visitor_email_status: "pending", email_attempts: 0,
};
function client() {
  const select = vi.fn().mockResolvedValue({ data: [{ id: row.id }], error: null });
  const eq = vi.fn(() => ({ select }));
  const update = vi.fn((_patch: Record<string, unknown>) => ({ eq }));
  return { db: { from: vi.fn(() => ({ update })) }, update };
}

describe("contact email tracking", () => {
  beforeEach(() => { env.key = "test-key"; vi.stubGlobal("fetch", vi.fn()); });
  it("records separate provider errors and one attempt without failing a saved request", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(new Response('{"message":"Verify a domain"}', { status: 403 }))
      .mockResolvedValueOnce(new Response('{"message":"Invalid recipient"}', { status: 422 }));
    const c = client();
    expect(await deliverContactEmails(c.db as never, row)).toBe(false);
    expect(c.update).toHaveBeenCalledWith(expect.objectContaining({
      owner_email_status: "failed", owner_email_error: "[403] Verify a domain",
      visitor_email_status: "failed", visitor_email_error: "[422] Invalid recipient", email_attempts: 1,
    }));
  });
  it("retries only the failed visitor email, retains the successful owner status and records the provider id", async () => {
    vi.mocked(fetch).mockResolvedValue(new Response('{"id":"resend-visitor-id"}'));
    const c = client();
    expect(await deliverContactEmails(c.db as never, { ...row, owner_email_status: "sent", visitor_email_status: "failed", email_attempts: 1 })).toBe(true);
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith("https://api.resend.com/emails", expect.objectContaining({
      headers: expect.objectContaining({ "Idempotency-Key": `contact/${row.id}/visitor` }),
    }));
    const patch = c.update.mock.calls[0]?.[0];
    expect(patch).toMatchObject({ visitor_email_status: "sent", visitor_email_error: null, visitor_email_id: "resend-visitor-id", email_attempts: 2 });
    expect(patch).not.toHaveProperty("owner_email_status");
  });
  it("does not resend or count an attempt when both emails are already sent", async () => {
    const c = client();
    expect(await deliverContactEmails(c.db as never, { ...row, owner_email_status: "sent", visitor_email_status: "sent" })).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
    expect(c.update).not.toHaveBeenCalled();
  });
  it("records missing credentials for both pending emails without sending", async () => {
    env.key = undefined;
    const c = client();
    expect(await deliverContactEmails(c.db as never, row)).toBe(false);
    expect(fetch).not.toHaveBeenCalled();
    expect(c.update).toHaveBeenCalledWith(expect.objectContaining({ owner_email_status: "failed", owner_email_error: "RESEND_API_KEY is not configured", visitor_email_status: "failed", email_attempts: 1 }));
  });
  it("records network failures rather than rejecting the saved request", async () => {
    vi.mocked(fetch).mockRejectedValue(new Error("Connection lost"));
    const c = client();
    expect(await deliverContactEmails(c.db as never, row)).toBe(false);
    expect(c.update).toHaveBeenCalledWith(expect.objectContaining({ owner_email_status: "failed", owner_email_error: "Network error: Error: Connection lost", visitor_email_status: "failed" }));
  });
});