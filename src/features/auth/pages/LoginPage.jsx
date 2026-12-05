import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import BrandMark from "../../../components/common/BrandMark.jsx";
import { useAuth } from "../../../hooks/useAuth.js";

export default function LoginPage() {
  const [email, setEmail] = useState("admin@vayora.demo");
  const [role, setRole] = useState("admin");
  const { signIn } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    const user = signIn({ email: email.trim(), role });
    const intendedPath = location.state?.from?.pathname;
    navigate(intendedPath || (user.role === "admin" ? "/admin" : "/"), {
      replace: true,
    });
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="auth-title">
        <BrandMark href="/" />
        <p className="eyebrow eyebrow--dark auth-card__eyebrow">
          <span /> FRONTEND DEMO ACCESS
        </p>
        <h1 id="auth-title">
          Welcome to
          <br />
          <em>your Vayora.</em>
        </h1>
        <p className="auth-card__intro">
          Choose a demo role to explore the frontend. This sign-in is stored
          only in this browser.
        </p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="demo-email">Email address</label>
          <input
            id="demo-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <label htmlFor="demo-role">Demo role</label>
          <select
            id="demo-role"
            value={role}
            onChange={(event) => setRole(event.target.value)}
          >
            <option value="traveler">Traveler</option>
            <option value="admin">Administrator</option>
          </select>
          <button className="button button--gold" type="submit">
            Continue <ArrowRight size={17} />
          </button>
        </form>
        <p className="auth-card__note">
          No server, password, or account is used.
        </p>
        <p className="auth-card__switch">
          New to Vayora? <Link to="/auth/register">Create your account</Link>
        </p>
      </section>
    </main>
  );
}
