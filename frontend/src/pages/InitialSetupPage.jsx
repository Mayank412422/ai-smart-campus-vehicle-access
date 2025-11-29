import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const InitialSetupPage = () => {
  const { registerInitial } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      setLoading(true);
      await registerInitial(form.name, form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create admin");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      <div className="auth-hero">
        <h1>AI Smart Campus</h1>
        <p>Set up your first Administrator to start managing smart vehicle access, real-time alerts, and campus security.</p>
        <ul>
          <li>🔐 Secure role-based access</li>
          <li>🚘 AI-powered number plate detection</li>
          <li>📊 Live dashboard & alerts</li>
        </ul>
      </div>
      <div className="auth-panel">
        <div className="auth-card auth-card-elevated">
          <h2>Create Admin Account</h2>
          <p className="auth-subtitle">
            This step runs only once for the entire system.
          </p>
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-row">
              <label>
                Full Name
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Rohan Sharma"
                  required
                />
              </label>
            </div>
            <div className="form-row">
              <label>
                Work Email
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="admin@campus.edu"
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
                  placeholder="Min 6 characters"
                  required
                  minLength={6}
                />
              </label>
            </div>
            <button className="btn-primary btn-block" disabled={loading}>
              {loading ? "Creating Admin..." : "Complete Setup"}
            </button>
          </form>
          <p className="auth-footer-note">
            Once created, you can add security and management users later from backend tools.
          </p>
        </div>
      </div>
    </div>
  );
};

export default InitialSetupPage;
