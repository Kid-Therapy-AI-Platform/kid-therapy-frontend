const BASE_URL = import.meta.env.VITE_API_URL;

export class ApiError extends Error {
  constructor(message, status, fieldErrors = {}) {
    super(message);
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

export async function request(path, options = {}) {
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
  } catch {
    // الرد مفيهوش JSON
  }

  if (!response.ok || body?.success === false) {
    // الباك بيكتب "messsage" في أخطاء الـ validation، فبنقرأ الاتنين
    const message = body?.message || body?.messsage || "حدث خطأ، حاول مرة أخرى";

    const fieldErrors = {};
    body?.errors?.forEach((e) => {
      if (e.path && !fieldErrors[e.path]) fieldErrors[e.path] = e.msg;
    });

    throw new ApiError(message, response.status, fieldErrors);
  }

  return body.data;
}
