export const live = Boolean(window.API_BASE);
const key = live ? "empire-api:" + window.API_BASE : "empire-demo-session";

// Expiry is a client-side hint. The server verifies signatures and permissions.
function jwtExpiry(token) {
  try {
    const parts = token.split(".");
    if (
      parts.length !== 3 ||
      parts.some((part) => !/^[-_a-zA-Z0-9]+$/.test(part))
    )
      return 0;
    const payload = JSON.parse(
      atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")),
    );
    return Number.isFinite(payload.exp) ? payload.exp * 1000 : 0;
  } catch {
    return 0;
  }
}
export function clearSession() {
  sessionStorage.removeItem(key);
  sessionStorage.removeItem("event-token");
  sessionStorage.removeItem("role");
}
export function startSession(response = {}) {
  const token = live ? response.token : undefined;
  const expires = live ? jwtExpiry(token) : Date.now() + 3600000;
  if (!(expires > Date.now()))
    throw Error(
      "Missing, invalid or expired login token. Please sign in again.",
    );
  const role =
    (response.role ?? response.user?.role)?.toLowerCase() === "planner"
      ? "Planner"
      : "Customer";
  sessionStorage.setItem(key, JSON.stringify({ role, token, expires }));
  return role;
}
export function readSession() {
  let session;
  try {
    session = JSON.parse(sessionStorage.getItem(key));
  } catch {}
  if (
    !session ||
    !["Customer", "Planner"].includes(session.role) ||
    !(session.expires > Date.now()) ||
    (live && jwtExpiry(session.token) !== session.expires)
  ) {
    clearSession();
    return null;
  }
  return session;
}
export function logout() {
  clearSession();
  location.replace(location.href.split("#")[0] + "#/login");
  location.reload();
}
export function watchExpiry() {
  let timer;
  function check() {
    const session = readSession();
    if (!session) return logout();
    clearTimeout(timer);
    timer = setTimeout(
      check,
      Math.min(2147483647, session.expires - Date.now()),
    );
  }
  check();
  window.addEventListener("focus", check);
  return () => {
    clearTimeout(timer);
    window.removeEventListener("focus", check);
  };
}
