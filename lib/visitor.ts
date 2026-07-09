const visitorKey = "linkrVid";
const cookieName = "linkr_vid";

export async function getVisitorId(): Promise<string> {
  if (typeof window === "undefined") {
    return "";
  }

  const existing = localStorage.getItem(visitorKey);
  if (existing) {
    syncVisitorCookie(existing);
    return existing;
  }

  let visitorId = "";
  try {
    const FingerprintJS = await import("@fingerprintjs/fingerprintjs");
    const agent = await FingerprintJS.load();
    const result = await agent.get();
    visitorId = result.visitorId;
  } catch {
    visitorId = crypto.randomUUID();
  }

  localStorage.setItem(visitorKey, visitorId);
  syncVisitorCookie(visitorId);
  return visitorId;
}

export function syncVisitorCookie(visitorId: string) {
  const maxAge = 365 * 24 * 60 * 60;
  document.cookie = `${cookieName}=${visitorId}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

export function getVisitorIdSync() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(visitorKey);
}
