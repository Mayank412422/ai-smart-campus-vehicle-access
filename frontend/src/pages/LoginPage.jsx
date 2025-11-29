import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const { login, hasUsers } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!hasUsers) {
      navigate("/setup");
    }
  }, [hasUsers, navigate]);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      setLoading(true);
      await login(form.email, form.password);
      const from = location.state?.from?.pathname || "/";
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      <div className="auth-hero">
        <h1>Welcome back</h1>
        <p>Monitor gate traffic, unknown vehicles, and alerts from a single smart dashboard.</p>
        <ul>
          <li>📈 View today's entries in real-time</li>
          <li>🚨 Instant alerts for unknown or denied vehicles</li>
          <li>📚 Maintain registered vehicle directory</li>
        </ul>
      </div>
      <div className="auth-panel">
        <div className="auth-card auth-card-elevated">
          <h2>Sign in to continue</h2>
          <p className="auth-subtitle">
            Use your campus admin / security account credentials.
          </p>
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-row">
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@campus.edu"
                  required
                />
              </label>
            </div>
            <div className="form-row">
              <label>
                Password
                <input
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                />
              </label>
            </div>
            <button className="btn-primary btn-block" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
          <p className="auth-footer-note">
            Having trouble logging in? Contact your campus system administrator.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
