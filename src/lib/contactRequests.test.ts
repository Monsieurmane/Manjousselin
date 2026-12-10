import { beforeEach, describe, expect, it, vi } from "vitest";

const { insert, from } = vi.hoisted(() => {
  const insert = vi.fn();
  return { insert, from: vi.fn(() => ({ insert })) };
});
vi.mock("@/integrations/supabase/client", () => ({ supabase: { from } }));
import { contactRequestSchema, saveContactRequest } from "./contactRequests";

const request = { name: "Contact test", email: "contact@example.com", phone: "+221 77 123 45 67", project_type: "interior", message: "A living room project" };

describe("contact requests", () => {
  beforeEach(() => { vi.clearAllMocks(); });
  it("saves all requested fields to contact_requests without requesting read access", async () => {
    insert.mockResolvedValue({ error: null });
    await saveContactRequest(request);
    expect(from).toHaveBeenCalledWith("contact_requests");
    expect(insert).toHaveBeenCalledWith(request);
  });
  it("rejects invalid email before sending a request", async () => {
    expect(contactRequestSchema.safeParse({ ...request, email: "not-an-email" }).success).toBe(false);
    await expect(saveContactRequest({ ...request, email: "not-an-email" })).rejects.toThrow();
    expect(insert).not.toHaveBeenCalled();
  });
  it("propagates a failed save instead of reporting success", async () => {
    insert.mockResolvedValue({ error: new Error("Save failed") });
    await expect(saveContactRequest(request)).rejects.toThrow("Save failed");
  });
});