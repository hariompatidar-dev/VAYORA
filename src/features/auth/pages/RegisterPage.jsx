import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import BrandMark from "../../../components/common/BrandMark.jsx";
import { useAuth } from "../../../hooks/useAuth.js";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const { signIn } = useAuth();
  const navigate = useNavigate();

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    const name = form.name.trim();
    const email = form.email.trim();

    if (!name) nextErrors.name = "Please enter your name.";
    if (!emailPattern.test(email))
      nextErrors.email = "Enter a valid email address.";
    if (form.password.length < 8)
      nextErrors.password = "Use at least 8 characters.";
    if (!form.confirmPassword)
      nextErrors.confirmPassword = "Please confirm your password.";
    else if (form.password !== form.confirmPassword)
      nextErrors.confirmPassword = "Your passwords do not match.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    signIn({ name, email, role: "traveler" });
    navigate("/itinerary", { replace: true });
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="register-title">
        <BrandMark href="/" />
        <p className="eyebrow eyebrow--dark auth-card__eyebrow">
          <span /> YOUR NEXT JOURNEY STARTS HERE
        </p>
        <h1 id="register-title">
          Make room for
          <br />
          <em>somewhere new.</em>
        </h1>
        <p className="auth-card__intro">
          Create a Vayora demo account and begin shaping your next journey.
        </p>
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="register-name">Name</label>
          <input
            id="register-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={updateField}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "register-name-error" : undefined}
          />
          {errors.name && (
            <span
              className="auth-field-error"
              id="register-name-error"
              role="alert"
            >
              {errors.name}
            </span>
          )}

          <label htmlFor="register-email">Email address</label>
          <input
            id="register-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={updateField}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "register-email-error" : undefined}
          />
          {errors.email && (
            <span
              className="auth-field-error"
              id="register-email-error"
              role="alert"
            >
              {errors.email}
            </span>
          )}

          <label htmlFor="register-password">Password</label>
          <input
            id="register-password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
            value={form.password}
            onChange={updateField}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password ? "register-password-error" : undefined
            }
          />
          {errors.password && (
            <span
              className="auth-field-error"
              id="register-password-error"
              role="alert"
            >
              {errors.password}
            </span>
          )}

          <label htmlFor="register-confirm-password">Confirm password</label>
          <input
            id="register-confirm-password"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            value={form.confirmPassword}
            onChange={updateField}
            aria-invalid={Boolean(errors.confirmPassword)}
            aria-describedby={
              errors.confirmPassword
                ? "register-confirm-password-error"
                : undefined
            }
          />
          {errors.confirmPassword && (
            <span
              className="auth-field-error"
              id="register-confirm-password-error"
              role="alert"
            >
              {errors.confirmPassword}
            </span>
          )}

          <button className="button button--gold" type="submit">
            Create account <ArrowRight size={17} />
          </button>
        </form>
        <p className="auth-card__note">
          Frontend demo only. Your name and email stay in this browser;
          passwords are not stored.
        </p>
        <p className="auth-card__switch">
          Already have a demo account? <Link to="/auth/login">Sign in</Link>
        </p>
      </section>
    </main>
  );
}
