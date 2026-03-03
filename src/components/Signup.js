import React, { useState } from "react";

function Signup({ onLogin, onNavigate }) {
  const [form, setForm] = useState({
    name: "", email: "", password: "", confirm: ""
  });
  const [error, setError]   = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm(function (prev) {
      return Object.assign({}, prev, { [e.target.name]: e.target.value });
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password || !form.confirm) {
      setError("Please fill in all fields."); return;
    }
    if (!form.email.includes("@")) {
      setError("Please enter a valid email."); return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters."); return;
    }
    if (form.password !== form.confirm) {
      setError("Passwords do not match."); return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(function () {
      const newUser = {
        name:     form.name,
        email:    form.email,
        password: form.password,      // NOTE: never store plain passwords in real apps!
        joined:   new Date().toLocaleDateString("en-US", {
          year: "numeric", month: "long", day: "numeric"
        }),
        avatar:   null,
      };
      // Save to localStorage so Login can find it
      localStorage.setItem("fv_user", JSON.stringify(newUser));
      onLogin(newUser);
    }, 800);
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon">🚀</div>
          <h2>Create Account</h2>
          <p>Start uploading and managing files</p>
        </div>

        {error && <div className="auth-error">⚠️ {error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="At least 6 characters"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirm"
              placeholder="Repeat your password"
              value={form.confirm}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn-auth" disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <span
            className="auth-link"
            onClick={function () { onNavigate("login"); }}
          >
            Log in
          </span>
        </p>
      </div>
    </div>
  );
}

export default Signup;