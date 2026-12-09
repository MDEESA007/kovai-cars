
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import "../styles/InnerPages.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const enteredEmail = email.trim().toLowerCase();

    // ADMIN LOGIN
    if (
      enteredEmail === "admin@kovaicars.com" &&
      password === "Admin@123"
    ) {
      localStorage.setItem("kovaiAdminLoggedIn", "true");

      // Remove any previous customer login session
      localStorage.removeItem("kovaiLoggedInUser");

      navigate("/admin-dashboard");
      return;
    }

    // CUSTOMER LOGIN
    let users = [];

    try {
      users = JSON.parse(localStorage.getItem("kovaiUsers") || "[]");
    } catch {
      users = [];
    }

    const user = users.find(
      (item) =>
        item.email?.trim().toLowerCase() === enteredEmail &&
        item.password === password
    );

    if (user) {
      localStorage.setItem("kovaiLoggedInUser", JSON.stringify(user));

      // Customer login should not retain an admin session
      localStorage.removeItem("kovaiAdminLoggedIn");

      navigate("/");
    } else {
      setError("Invalid email or password. Please check your details.");
    }
  };

  return (
    <>
      <Navbar />

      <section className="auth-page">
        <div className="auth-container">

          {/* LEFT INFORMATION SECTION */}

          <div className="auth-info">
            <span className="gold-label">
              WELCOME TO KOVAI CARS
            </span>

            <h1>
              Every Journey
              <br />
              Begins with
              <br />
              <span>Your Perfect Car.</span>
            </h1>

            <p>
              Access your Kovai Cars account to explore premium
              automobiles, manage your enquiries and enjoy a
              seamless car-buying experience.
            </p>

            <div className="login-trust-points">
              <div>
                <span>✓</span>
                <p>Premium Car Collection</p>
              </div>

              <div>
                <span>✓</span>
                <p>Trusted Customer Experience</p>
              </div>

              <div>
                <span>✓</span>
                <p>Dedicated Customer Support</p>
              </div>
            </div>
          </div>

          {/* LOGIN FORM */}

          <div className="auth-card">
            <div className="login-brand">
              <div className="login-brand-icon"></div>

              <div>
                <h3>KOVAI CARS</h3>
                <span>PREMIUM AUTOMOBILES</span>
              </div>
            </div>

            <div className="login-card-heading">
              <h2>Welcome Back</h2>
              <p>
                Sign in with your registered account to continue.
              </p>
            </div>

            <form onSubmit={handleLogin}>
              <label htmlFor="login-email">
                Email Address
              </label>

              <input
                id="login-email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                required
              />

              <label htmlFor="login-password">
                Password
              </label>

              <div className="password-field">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {error && (
                <div className="login-error" role="alert">
                  {error}
                </div>
              )}

              <button type="submit" className="primary-btn login-submit">
                Sign In <span>→</span>
              </button>
            </form>

            <div className="auth-bottom">
              Don't have an account?{" "}
              <Link to="/signup">Create Account</Link>
            </div>

            <div className="login-security-note">
              <span>🔒</span>
              <p>Secure access to your Kovai Cars account.</p>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default Login;