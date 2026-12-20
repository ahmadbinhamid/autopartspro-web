// This site has no backend; the demo form posts to the dashboard API.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:7001/api/v1";

export type DemoRequestPayload = {
  fullName: string;
  businessName: string;
  phone?: string;
  workEmail: string;
  message?: string;
};

export class ApiError extends Error {}

// No tenant to resolve, so the lead lands in the platform inbox.
export async function submitDemoRequest(payload: DemoRequestPayload): Promise<void> {
  const res = await fetch(`${API_URL}/demo-request`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      full_name: payload.fullName,
      business_name: payload.businessName,
      phone: payload.phone || undefined,
      work_email: payload.workEmail,
      message: payload.message || undefined,
    }),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new ApiError(body?.message || "Something went wrong. Please try again.");
  }
}
