export default function logout() {
  ["token", "refreshToken", "role", "user"].forEach((k) =>
    localStorage.removeItem(k),
  );
}
