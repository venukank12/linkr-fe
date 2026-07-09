const tokenKey = "linkrToken";
const emailKey = "linkrEmail";

export function getStoredToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(tokenKey);
}

export function getStoredEmail() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(emailKey);
}

export function storeAuth(token: string, email: string) {
  localStorage.setItem(tokenKey, token);
  localStorage.setItem(emailKey, email);
}

export function clearAuth() {
  localStorage.removeItem(tokenKey);
  localStorage.removeItem(emailKey);
}

export const demoCredentials = {
  email: "demo@linkr.com",
  password: "demo1234",
};
