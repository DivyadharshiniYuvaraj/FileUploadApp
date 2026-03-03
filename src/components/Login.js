import React, { useState } from "react";

function Login({ onLogin, onNavigate }) {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email.");
      return;
    }

    setLoading(true);

    // Simulate API call (replace with real fetch() later)
    setTimeout(function () {
      // Check localStorage for a saved user (from signup)
      const saved = localStorage.getItem("fv_user");
      if (saved) {
        const savedUser = JSON.parse(saved);
        if (savedUser.email === email && savedUser.password === password) {
          onLogin(savedUser);
          return;
        }
      }
      setError("Invalid email or password.");
      setLoading(false);
    }, 800);
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon">🔐</div>
          <h2>Welcome Back</h2>
          <p>Log in to access your files</p>
        </div>

        {error && <div className="auth-error">⚠️ {error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={function (e) { setEmail(e.target.value); }}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={function (e) { setPassword(e.target.value); }}
            />
          </div>

          <button
            type="submit"
            className="btn-auth"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account?{" "}
          <span
            className="auth-link"
            onClick={function () { onNavigate("signup"); }}
          >
            Sign up free
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;