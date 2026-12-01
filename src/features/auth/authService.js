import { request } from "@/services/api";

const post = (path, payload) =>
  request(path, { method: "POST", body: JSON.stringify(payload) });

export const loginParent = (payload) => post("/api/auth/login", payload);

export const loginDoctor = (payload) => post("/api/admin/login", payload);
export const signupDoctor = (payload) => post("/api/admin/signup", payload);

export const forgotPassword = (payload) =>
  post("/api/auth/forgot-password", payload);
export const verifyCode = (payload) =>
  post("/api/auth/verify-reset-code", payload);
export const resetPassword = (payload) =>
  post("/api/auth/reset-password", payload);
