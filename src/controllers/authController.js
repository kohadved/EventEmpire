import { login, signup } from "../services/authService";
import { live, startSession } from "../services/session";
export function makeAuthController(run, say, switchRole, navigate) {
  return function auth(data, register = false) {
    return run(async () => {
      // Confirm password is a form check only. Send just the credentials.
      const credentials = { email: data.email.trim(), password: data.password };
      if (register) {
        if (live) await signup(credentials);
        say(
          live
            ? "Account created. Please sign in."
            : "Demo signup complete. Sign in with sample details.",
        );
        navigate("/login", {
          replace: true,
          state: { email: credentials.email },
        });
        return;
      }
      const response = live ? await login(credentials) : {};
      switchRole(startSession(response));
      navigate("/", { replace: true });
    });
  };
}
