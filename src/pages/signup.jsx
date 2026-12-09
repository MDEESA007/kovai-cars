import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import "../styles/InnerPages.css";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("kovaiUsers")) || [];

    const exists = users.some((user) => user.email === form.email);

    if (exists) {
      alert("This email is already registered.");
      return;
    }

    const newUser = {
      name: form.name,
      phone: form.phone,
      email: form.email,
      password: form.password
    };

    users.push(newUser);

    localStorage.setItem("kovaiUsers", JSON.stringify(users));

    alert("Account created successfully! Please login.");

    navigate("/login");
  };

  return (
    <>
      <Navbar />

      <section className="auth-page">
        <div className="auth-card signup-card">

          <span className="gold-label">JOIN KOVAI CARS</span>
          <h2>Create Your Account</h2>
          <p>Register to explore our premium car collection.</p>

          <form onSubmit={handleSignup}>
            <label>Full Name</label>
            <input
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <input
              name="phone"
              type="tel"
              placeholder="Enter your phone number"
              pattern="[0-9]{10}"
              maxLength="10"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label>Password</label>
            <input
              name="password"
              type="password"
              placeholder="Create a password"
              minLength="6"
              value={form.password}
              onChange={handleChange}
              required
            />

            <label>Confirm Password</label>
            <input
              name="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />

            <button type="submit" className="primary-btn">
              Create Account
            </button>
          </form>

          <div className="auth-bottom">
            Already registered? <Link to="/login">Login Here</Link>
          </div>

        </div>
      </section>
    </>
  );
}

export default Signup;