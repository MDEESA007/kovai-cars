import { Link, NavLink } from "react-router-dom";
import "../styles/Navbar.css";

function SocialIcons() {
  return (
    <div className="nav-social-icons">
      <a
        href="https://www.instagram.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        className="social-instagram"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" className="icon-fill" />
        </svg>
      </a>

      <a
        href="https://www.facebook.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="Facebook"
        className="social-facebook"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h1.7V1.4C17 1.2 15.9 1 14.6 1 11.4 1 9.5 2.9 9.5 6.4V9H6v4h3.5v8H14z" />
        </svg>
      </a>

      <a
        href="https://www.youtube.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="YouTube"
        className="social-youtube"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M23 7a3 3 0 0 0-2.1-2.1C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7a31 31 0 0 0-.5 5 31 31 0 0 0 .5 5 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5A3 3 0 0 0 23 17a31 31 0 0 0 .5-5 31 31 0 0 0-.5-5zM9.8 15.4V8.6l5.9 3.4z" />
        </svg>
      </a>

      <a
        href="https://x.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="X"
        className="social-x"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.4l7.3-8.4L1.8 2h6.5l4.5 6.8L18.9 2zM17.8 19.8h1.7L7.1 4.1H5.3z" />
        </svg>
      </a>
    </div>
  );
}

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="navbar-brand" aria-label="Kovai Cars Home">
        <img
          src="/images/kovai-cars-logo.png"
          alt="Kovai Cars"
          className="logo-image"
        />
      </Link>

      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/buy-cars">Buy Cars</NavLink>
        <NavLink to="/sell-car">Sell Your Car</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>

      <div className="nav-actions">
        <SocialIcons />
        <Link to="/login" className="nav-login-btn">
          Login
        </Link>
      </div>
    </header>
  );
}

export default Navbar;