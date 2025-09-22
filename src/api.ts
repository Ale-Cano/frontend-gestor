const BASE = import.meta.env.VITE_API_URL || "http://localhost:5441"

export async function api<T = unknown>(
  path: string,
  { method = "GET", body, token }: { method?: string; body?: any; token?: string } = {}
): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!res.ok) {
    let msg = res.statusText
    try {
      const data = await res.json()
      msg = Array.isArray(data?.message) ? data.message.join(", ") : (data?.message || msg)
    } catch {}
    throw new Error(msg)
  }

  try { return await res.json() } catch { return {} as T }
}
