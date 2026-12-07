const API = process.env.NEXT_PUBLIC_API_URL!;
const NO_RETRY = ["/auth/login", "/auth/register", "/auth/refresh"];

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

// กันไม่ให้ยิง /refresh ซ้อนกันหลายครั้งพร้อมกัน
let refreshing: Promise<boolean> | null = null;

function refreshTokens() {
  refreshing ??= fetch(`${API}/auth/refresh`, {
    method: "POST",
    credentials: "include",
  })
    .then((r) => r.ok)
    .catch(() => false)
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}

export async function api<T = unknown>(
  path: string,
  init: RequestInit = {}
): Promise<T> {
  const send = () =>
    fetch(`${API}${path}`, {
      ...init,
      credentials: "include", // ให้ browser แนบ/รับ cookie
      headers: {
        ...(init.body ? { "Content-Type": "application/json" } : {}),
        ...init.headers,
      },
    });

  let res = await send();

  // access token หมดอายุ → refresh แล้วลองใหม่ 1 ครั้ง
  if (res.status === 401 && !NO_RETRY.includes(path)) {
    if (await refreshTokens()) res = await send();
  }

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new ApiError(res.status, data.message ?? "เกิดข้อผิดพลาด");
  }
  return res.json();
}