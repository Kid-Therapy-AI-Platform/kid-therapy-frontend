const BASE_URL = import.meta.env.VITE_API_URL ?? "";

export class ApiError extends Error {
  constructor(message, status, fieldErrors = {}) {
    super(message);
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

const clearSession = () => {
  ["token", "refreshToken", "role", "user"].forEach((k) =>
    localStorage.removeItem(k),
  );
};

async function tryRefresh() {
  const refreshToken = localStorage.getItem("refreshToken");
  if (!refreshToken) return false;
  try {
    const res = await fetch(`${BASE_URL}/api/auth/refresh-token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
    });
    const body = await res.json();
    if (!res.ok || !body?.success) return false;
    localStorage.setItem("token", body.data.accessToken);
    localStorage.setItem("refreshToken", body.data.refreshToken);
    return true;
  } catch {
    return false;
  }
}

export async function request(path, options = {}, retried = false) {
  const token = localStorage.getItem("token");
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  let body = null;
  try {
    body = await response.json();
  } catch {}

  if (
    response.status === 401 &&
    token &&
    !retried &&
    !path.includes("/login")
  ) {
    if (await tryRefresh()) return request(path, options, true);
    clearSession();
  }

  if (!response.ok || body?.success === false) {
    const message = body?.message || body?.messsage || "حدث خطأ، حاول مرة أخرى";
    const fieldErrors = {};
    body?.errors?.forEach((e) => {
      if (e.path && !fieldErrors[e.path]) fieldErrors[e.path] = e.msg;
    });
    throw new ApiError(message, response.status, fieldErrors);
  }
  return body.data;
}
