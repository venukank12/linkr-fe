const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export function getApiUrl() {
  return apiUrl;
}

export function getShortUrlBase() {
  return process.env.NEXT_PUBLIC_SHORT_URL_BASE ?? apiUrl;
}

type RequestOptions = {
  method?: string;
  body?: unknown;
  token?: string | null;
  visitorId?: string | null;
};

export class ApiClientError extends Error {
  code: string;
  status: number;

  constructor(message: string, code: string, status: number) {
    super(message);
    this.code = code;
    this.status = status;
  }
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }
  if (options.visitorId) {
    headers["X-Visitor-Id"] = options.visitorId;
  }

  const response = await fetch(`${apiUrl}${path}`, {
    method: options.method ?? "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    let code = "UNKNOWN_ERROR";
    let message = "Request failed";
    try {
      const payload = await response.json();
      code = payload.error?.code ?? code;
      message = payload.error?.message ?? message;
    } catch {
      // ignore parse errors
    }
    throw new ApiClientError(message, code, response.status);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}
