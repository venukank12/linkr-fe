import { apiRequest } from "@/lib/api";
import type {
  AnalyticsOverview,
  Link,
  LinkListResponse,
  LinkStats,
  LoginResponse,
} from "@/lib/types";

export function login(email: string, password: string) {
  return apiRequest<LoginResponse>("/api/auth/login", {
    method: "POST",
    body: { email, password },
  });
}

export function fetchOverview(token: string) {
  return apiRequest<AnalyticsOverview>("/api/analytics/overview", { token });
}

export function fetchLinks(token: string, cursor?: string, limit = 20) {
  const params = new URLSearchParams({ limit: String(limit) });
  if (cursor) params.set("cursor", cursor);
  return apiRequest<LinkListResponse>(`/api/links?${params.toString()}`, { token });
}

export function createLink(token: string, originalUrl: string, alias?: string) {
  return apiRequest<Link>("/api/links", {
    method: "POST",
    token,
    body: { originalUrl, alias: alias || undefined },
  });
}

export function fetchLink(token: string, code: string) {
  return apiRequest<Link>(`/api/links/${code}`, { token });
}

export function updateLink(
  token: string,
  code: string,
  originalUrl: string,
  alias?: string,
) {
  return apiRequest<Link>(`/api/links/${code}`, {
    method: "PATCH",
    token,
    body: { originalUrl, alias: alias || undefined },
  });
}

export function fetchLinkStats(token: string, code: string) {
  return apiRequest<LinkStats>(`/api/links/${code}/stats`, { token });
}

export function checkAlias(token: string, alias: string, excludeCode?: string) {
  const params = new URLSearchParams({ alias });
  if (excludeCode) params.set("excludeCode", excludeCode);
  return apiRequest<{ available: boolean }>(`/api/links/check-alias?${params}`, { token });
}
