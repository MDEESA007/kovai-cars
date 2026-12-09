import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Admin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleAdminLogin = (e) => {
    e.preventDefault();
    setError("");

    if (
      email.trim() === "admin@kovaicars.com" &&
      password === "Admin@123"
    ) {
      localStorage.setItem("kovaiAdminLoggedIn", "true");
      navigate("/admin-dashboard");
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">

        <Link to="/" className="admin-login-logo">
          KOVAI<span>CARS.</span>
          <small>PREMIUM AUTOMOBILES</small>
        </Link>

        <div className="admin-login-icon">♙</div>

        <span className="admin-label">RESTRICTED ACCESS</span>

        <h1>Admin Login</h1>

        <p className="admin-login-description">
          Welcome back. Sign in to manage your Kovai Cars administration panel.
        </p>

        <form onSubmit={handleAdminLogin}>

          <label>Admin Email</label>

          <input
            type="email"
            placeholder="Enter admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <div className="admin-password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {error && <div className="admin-error">{error}</div>}

          <button type="submit" className="admin-login-submit">
            Access Dashboard <span>↗</span>
          </button>

        </form>

        <Link to="/login" className="admin-back-link">
          ← Back to Customer Login
        </Link>

        <div className="admin-login-footer">
          KOVAI CARS ADMINISTRATION
        </div>

      </div>
    </div>
  );
}

export default AdminLogin;