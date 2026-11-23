// Small client for the Grinbid API, used by the seller plan page
// (/subscribe). Seller plans are sold only on the website, never inside the
// mobile apps.

export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.grinbid.com/api/v1"
).replace(/\/+$/, "");

const TOKENS_KEY = "grinbid.web.tokens";

export type Tokens = { access_token: string; refresh_token: string };

export type ApiEnvelope<T> = { status: boolean; message: string; data: T };

export class ApiError extends Error {
  status: number;
  data: unknown;
  constructor(message: string, status: number, data: unknown) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

// Tokens live in sessionStorage (cleared when the tab closes). Storage can be
// unavailable (private mode), so every access is guarded.
export function loadTokens(): Tokens | null {
  try {
    const raw = window.sessionStorage.getItem(TOKENS_KEY);
    return raw ? (JSON.parse(raw) as Tokens) : null;
  } catch {
    return null;
  }
}

export function saveTokens(tokens: Tokens | null) {
  try {
    if (tokens) window.sessionStorage.setItem(TOKENS_KEY, JSON.stringify(tokens));
    else window.sessionStorage.removeItem(TOKENS_KEY);
  } catch {
    // ignore
  }
}

async function rawRequest<T>(
  method: string,
  path: string,
  body?: unknown,
  accessToken?: string,
): Promise<T> {
  const headers: Record<string, string> = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (accessToken) headers["Authorization"] = `Bearer ${accessToken}`;

  let res: Response;
  try {
    res = await fetch(API_BASE_URL + path, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError("Can't reach Grinbid right now. Check your connection and try again.", 0, null);
  }

  let json: ApiEnvelope<T> | null = null;
  try {
    json = (await res.json()) as ApiEnvelope<T>;
  } catch {
    // non-JSON body
  }
  if (!res.ok || (json && json.status === false)) {
    throw new ApiError(json?.message || `Request failed (${res.status})`, res.status, json?.data ?? null);
  }
  return (json?.data ?? null) as T;
}

let refreshing: Promise<Tokens | null> | null = null;

async function refreshTokens(): Promise<Tokens | null> {
  const current = loadTokens();
  if (!current?.refresh_token) return null;
  if (!refreshing) {
    refreshing = rawRequest<Tokens>("POST", "/auth/refresh-token", {
      refresh_token: current.refresh_token,
    })
      .then((t) => {
        const next = { access_token: t.access_token, refresh_token: t.refresh_token || current.refresh_token };
        saveTokens(next);
        return next;
      })
      .catch(() => {
        saveTokens(null);
        return null;
      })
      .finally(() => {
        refreshing = null;
      });
  }
  return refreshing;
}

/** Authenticated request; refreshes the access token once on 401. */
export async function api<T>(method: string, path: string, body?: unknown): Promise<T> {
  const tokens = loadTokens();
  try {
    return await rawRequest<T>(method, path, body, tokens?.access_token);
  } catch (err) {
    if (err instanceof ApiError && err.status === 401 && tokens) {
      const next = await refreshTokens();
      if (next) return rawRequest<T>(method, path, body, next.access_token);
    }
    throw err;
  }
}

/** Unauthenticated request. */
export function publicApi<T>(method: string, path: string, body?: unknown): Promise<T> {
  return rawRequest<T>(method, path, body);
}

// ---- Types (subset of the API responses used by the page)

export type Vendor = {
  id: string;
  vendor_type: "individual" | "business";
  vendor_status: "pending" | "approved" | "rejected";
  subscription_status: "inactive" | "paid_pending" | "active" | "past_due" | "expired";
  is_subscribed: boolean;
  sub_expires_at: string;
  plan: "individual" | "standard";
  auto_renew: boolean;
  renewal_method: "wallet" | "card";
  has_saved_card: boolean;
  card_type: string;
  card_last4: string;
  full_name?: string;
  business_name?: string;
};

export type Subscription = {
  vendor: Vendor;
  plan: "individual" | "standard";
  price: number;
  currency: string;
  interval: string;
  grace_days: number;
  wallet_balance: number;
};

export type Plan = { plan: "individual" | "standard"; price: number; currency: string; interval: string };

export type LoginResponse = Tokens & {
  user: { id: string; full_name: string; email: string };
  vendor: Vendor | null;
};

export type Presign = {
  upload_url: string;
  method: string;
  headers: Record<string, string>;
  url: string;
};

/** Uploads an ID/CAC image through the API's presigned upload and returns its public URL. */
export async function uploadKycImage(file: File): Promise<string> {
  const presign = await api<Presign>("POST", "/uploads/presign", {
    folder: "vendor-kyc",
    content_type: file.type || "image/jpeg",
    size: file.size,
  });
  let res: Response;
  try {
    res = await fetch(presign.upload_url, {
      method: presign.method || "PUT",
      headers: presign.headers || { "Content-Type": file.type },
      body: file,
    });
  } catch {
    throw new ApiError("Couldn't upload your image. Please try again.", 0, null);
  }
  if (!res.ok) throw new ApiError("Couldn't upload your image. Please try again.", res.status, null);
  return presign.url;
}

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(amount || 0);
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (isNaN(d.getTime()) || d.getFullYear() < 2000) return "";
  return d.toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" });
}
