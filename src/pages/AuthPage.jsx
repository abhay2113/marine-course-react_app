import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function AuthPage({ register = false }) {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = `${register ? "Register" : "Login"} | Marine Course Booking`;
  }, [register]);

  async function handleSubmit(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const payload = {
      email: values.get("email"),
      password: values.get("password"),
    };
    if (register) payload.name = values.get("name");

    setSubmitting(true);
    setMessage("");

    try {
      const response = await fetch(register ? "/api/register" : "/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      setMessage(data.message || (response.ok ? "Request completed." : "Request failed."));

      if (data.success && register) {
        window.setTimeout(() => navigate("/login"), 1000);
      } else if (data.success && data.user) {
        localStorage.setItem("globalmoveUser", JSON.stringify(data.user));
        window.setTimeout(() => navigate("/"), 800);
      }
    } catch (error) {
      console.error("Authentication request failed:", error);
      setMessage("Server connection failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-shell">
        <div className="auth-card">
          <Link className="auth-logo" to="/">Marine<span>Course</span></Link>
          <h1>{register ? "Create Account" : "Login"}</h1>
          <form className="auth-form" onSubmit={handleSubmit}>
            {register && <input className="auth-input" name="name" type="text" placeholder="Full Name" autoComplete="name" required />}
            <input className="auth-input" name="email" type="email" placeholder="Email Address" autoComplete="email" required />
            <input className="auth-input" name="password" type="password" placeholder="Password" minLength={register ? 8 : undefined} autoComplete={register ? "new-password" : "current-password"} required />
            <button className="auth-action" type="submit" disabled={submitting}>
              {submitting ? "Please wait..." : register ? "Create Account" : "Login"}
            </button>
          </form>
          <div className="auth-message" role="status" aria-live="polite">{message}</div>
          <div className="auth-link-row">
            {register ? "Already have an account?" : "Don't have an account?"}{" "}
            <Link to={register ? "/login" : "/register"}>{register ? "Login" : "Register"}</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
