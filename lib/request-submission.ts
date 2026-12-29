"use client";

export async function submitWebsiteRequest(request: Record<string, string>) {
  const isLocalDevelopment = ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);
  const localEndpoint = new URL("/api/contact", window.location.origin);
  localEndpoint.port = "3001";
  const endpoint = isLocalDevelopment ? localEndpoint.toString() : "https://everspan.in/api/contact";
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });
  let result: unknown;
  try {
    result = await response.json();
  } catch {
    throw new Error("Unable to send your enquiry. Please try again.");
  }
  const payload = result && typeof result === "object" && !Array.isArray(result)
    ? result as Record<string, unknown>
    : {};

  if (!response.ok) {
    const validationDetails = payload.details && typeof payload.details === "object"
      ? Object.values(payload.details).filter((detail): detail is string => typeof detail === "string")
      : [];
    const serverMessage = typeof payload.error === "string" ? payload.error : "";
    throw new Error(validationDetails.join(" ") || serverMessage || "Unable to send your enquiry. Please try again.");
  }
}
