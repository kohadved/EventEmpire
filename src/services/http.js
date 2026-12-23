import { live, readSession, logout } from "./session";
export { live };
async function request(path, method = "GET", body) {
  const protectedRequest = live && !path.startsWith("/auth/");
  const token = protectedRequest ? readSession()?.token : null;
  if (protectedRequest && !token) {
    logout();
    throw Error("Please sign in again.");
  }
  const res = await fetch(window.API_BASE + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  // A delayed response from an old session must not sign out a new session.
  if (res.status === 401 && protectedRequest && readSession()?.token === token)
    logout();
  if (!res.ok)
    throw Error(
      data.error || data.message || "Request failed (" + res.status + ")",
    );
  return data;
}

export const http = {
  get: (path) => request(path),
  post: (path, data) => request(path, "POST", data),
  put: (path, data) => request(path, "PUT", data),
  patch: (path, data) => request(path, "PATCH", data),
  delete: (path) => request(path, "DELETE"),
};
