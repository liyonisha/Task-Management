
import Cookies from "js-cookie";

export async function apiFetch(
  path: string,
  opts?: { method?: string; body?: any; auth?: boolean; headers?: Record<string, string> }
) {
  const base = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

  const headers: Record<string, string> = { "Content-Type": "application/json" };

  if (opts?.headers) {
    Object.assign(headers, opts.headers);
  }

  if (opts?.auth) {
    let token: string | null = null;
    if (typeof window !== "undefined") {
      token = localStorage.getItem("token") || Cookies.get("access_token") || null;
    }
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  let body: any = undefined;
  if (opts?.body) {
    body = typeof opts.body === "string" ? opts.body : JSON.stringify(opts.body);
  }

  const res = await fetch(`${base}${path}`, {
    method: opts?.method || "GET",
    headers,
    body,
  });

  if (res.status === 204) return null;

  let data: any = null;
  try { data = await res.json(); } catch {}

  if (!res.ok) {
    const msg = (data && (data.detail || data.message)) || "Request failed";
  }

  return data;
}
