import { beforeEach, describe, expect, it, vi } from "vitest";

const { invoke } = vi.hoisted(() => ({ invoke: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke } } }));
import { contactRequestSchema, saveContactRequest } from "./contactRequests";

const request = { name: "Contact test", email: "contact@example.com", phone: "+221 77 123 45 67", project_type: "interior", message: "A living room project" };

describe("contact requests", () => {
  beforeEach(() => { vi.clearAllMocks(); });
  it("sends all requested fields to the contact-request function", async () => {
    invoke.mockResolvedValue({ data: { saved: true }, error: null });
    await saveContactRequest(request);
    expect(invoke).toHaveBeenCalledWith("contact-request", { body: request });
  });
  it("rejects invalid email before sending a request", async () => {
    expect(contactRequestSchema.safeParse({ ...request, email: "not-an-email" }).success).toBe(false);
    await expect(saveContactRequest({ ...request, email: "not-an-email" })).rejects.toThrow();
    expect(invoke).not.toHaveBeenCalled();
  });
  it("propagates a failed save instead of reporting success", async () => {
    invoke.mockResolvedValue({ data: null, error: new Error("Save failed") });
    await expect(saveContactRequest(request)).rejects.toThrow("Save failed");
  });
});
