import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { live } from "../../services/session";
import { validateAuth } from "../../models/auth";
import { icon } from "../shared/Icon";

export function AuthForm({ controller, signup = false }) {
  const { state } = useLocation();
  const [errors, setErrors] = useState({});
  const [visible, toggle] = useState(false);
  const title = signup ? "Create account" : "Sign in";
  function validate(form) {
    const values = Object.fromEntries(new FormData(form));
    const issues = validateAuth(values, signup);
    setErrors(issues);
    return { values, issues };
  }
  // Focus the first invalid field so keyboard users can correct it immediately.
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const { values, issues } = validate(form);
    const first = Object.keys(issues)[0];
    if (first) return form.elements.namedItem(first).focus();
    controller.auth(values, signup);
  }
  function field(name, label) {
    const email = name === "email";
    return (
      <div className="mb-3">
        <label htmlFor={name} className="form-label fw-semibold">
          {label}
        </label>
        <input
          id={name}
          name={name}
          type={email ? "email" : visible ? "text" : "password"}
          className={"form-control " + (errors[name] ? "is-invalid" : "")}
          required
          autoComplete={
            email ? "email" : signup ? "new-password" : "current-password"
          }
          defaultValue={email && !signup ? state?.email : undefined}
          aria-invalid={!!errors[name]}
          aria-describedby={name + "-help"}
        />
        <div
          id={name + "-help"}
          aria-live="polite"
          className={errors[name] ? "invalid-feedback" : "form-text"}
        >
          {errors[name] ||
            (signup && name === "password"
              ? "Use at least 8 characters, including a letter and a number."
              : "")}
        </div>
      </div>
    );
  }
  return (
    <div className="container-fluid min-vh-100 bg-light d-flex align-items-center justify-content-center py-5">
      <section className="card rounded-4 overflow-hidden border-0 shadow p-4 col-12 col-sm-9 col-md-7 col-lg-5 col-xl-4 col-xxl-3">
        <div className="text-primary fs-4 fw-bold mb-4">
          {icon("calendar-heart-fill")} Eventempire
        </div>
        <h1 className="h4 fw-semibold mb-2">
          {signup ? "Sign up" : "Sign in"}
        </h1>
        {!live && (
          <p className="small text-secondary">
            Use sample details for this demo. Passwords are not saved.
          </p>
        )}
        <form
          noValidate
          onSubmit={submit}
          onChange={(e) => {
            if (Object.keys(errors).length) validate(e.currentTarget);
          }}
        >
          {field("email", "Email address")}
          {field("password", "Password")}
          {signup && field("confirmPassword", "Confirm password")}
          <label className="mb-3">
            <input
              className="form-check-input me-2"
              type="checkbox"
              checked={visible}
              onChange={() => toggle(!visible)}
            />
            Show password{signup ? "s" : ""}
          </label>
          <button className="btn btn-primary w-100" disabled={controller.busy}>
            {controller.busy ? "Please wait..." : title}
          </button>
        </form>
        <p className="text-center mt-3 mb-0">
          {signup ? "Already registered? " : "New to Eventempire? "}
          <Link to={signup ? "/login" : "/signup"}>
            {signup ? "Sign in" : "Create account"}
          </Link>
        </p>
        {!live && (
          <button
            className="btn btn-outline-secondary w-100 mt-3"
            type="button"
            disabled={controller.busy}
            onClick={() => controller.auth({ email: "" })}
          >
            Skip to demo
          </button>
        )}
      </section>
    </div>
  );
}
