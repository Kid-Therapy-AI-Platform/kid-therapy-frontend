import { request } from "@/services/api";

export function registerUser(payload) {
  return request("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
export function loginUser(payload) {
  return request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
export function forgetPassword(payload) {
  return request("/api/auth/forget-password", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
