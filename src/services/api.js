const BASE_URL = import.meta.env.VITE_API_URL;

export async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    // الرد مفيهوش JSON
  }

  if (!response.ok) {
    const message = data?.message || data?.detail || "Something went wrong";
    throw new Error(message);
  }

  return data;
}
